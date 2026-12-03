import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InviteSchema,
  InviteRoleParameterSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  InvitationFailedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const invitesHandler = new Hono()
  .get(
    '/invites',
    describeRoute({
      operationId: 'get-invites',
      summary: 'Get all invitations',
      tags: ['invites'],
      description:
        'Fetch all unexpired [invitations](/help/invite-new-users) (i.e. email\ninvitations and reusable invitation links) that can be managed by the user.\n\nNote that administrators can manage invitations that were created by other users.\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), non-admin users could\nonly create email invitations, and therefore the response would never include\nreusable invitation links for these users.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        invites: Type.Optional(
                          Type.Array(InviteSchema, {
                            description:
                              'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            invites: [
                              {
                                email: 'example@zulip.com',
                                expiry_date: null,
                                id: 1,
                                invited: 1710606654,
                                invited_as: 200,
                                invited_by_user_id: 9,
                                notify_referrer_on_join: true,
                                is_multiuse: false,
                              },
                              {
                                expiry_date: 1711463862,
                                id: 1,
                                invited: 1710599862,
                                invited_as: 400,
                                invited_by_user_id: 9,
                                is_multiuse: true,
                                notify_referrer_on_join: true,
                                link_url:
                                  'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
                              },
                            ],
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invites',
    describeRoute({
      operationId: 'send-invites',
      summary: 'Send invitations',
      tags: ['invites'],
      description:
        'Send [invitations](/help/invite-new-users) to specified email addresses.\n\n**Changes**: In Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                      },
                      { additionalProperties: false, examples: [{ msg: '', result: 'success' }] },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      InvitationFailedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON error response for when some of the specified email addresses\nhave existing Zulip accounts.\n',
                        examples: [
                          {
                            result: 'error',
                            msg: "Some of those addresses are already using Zulip, so we didn't send them an invitation. We did send invitations to everyone else!",
                            errors: [['hamlet@zulip.com', 'Already has an account.', false]],
                            sent_invitations: true,
                            license_limit_reached: false,
                            daily_limit_reached: false,
                            code: 'INVITATION_FAILED',
                          },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "An example JSON error response for when the user doesn't have permission\nto send invitations.\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Insufficient permission', result: 'error' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON error response for when no email address is specified.\n',
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You must specify at least one email address.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON error response for when any of the specified channels\ndoes not exist or the user does not have permission to access one of\nthe targeted channels.\n',
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Invalid channel ID 11. No invites were sent.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "An example JSON error response for when the user doesn't have permission\nto subscribe other users to channels and `stream_ids` is not empty.\n",
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You do not have permission to subscribe other users to channels.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          invitee_emails: Type.String({
            description:
              'The string containing the email addresses, separated by commas or\nnewlines, that will be sent an invitation.\n',
            examples: ['example@zulip.com, logan@zulip.com'],
          }),
          invite_expires_in_minutes: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          invite_as: Type.Optional(InviteRoleParameterSchema),
          stream_ids: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            {
              description:
                'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to send invitations while lacking\npermission to [subscribe other users to channels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\nBefore Zulip 7.0 (feature level 180), specifying `stream_ids` as an\nempty list resulted in an error.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
              examples: [[1, 10]],
            },
          ),
          group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
                examples: [[]],
              },
            ),
          ),
          include_realm_default_subscriptions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          notify_referrer_on_join: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          welcome_message_custom_text: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                examples: ["Welcome to Zulip! We're excited to have you on board."],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invites/multiuse',
    describeRoute({
      operationId: 'create-invite-link',
      summary: 'Create a reusable invitation link',
      tags: ['invites'],
      description:
        'Create a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nwhich can be used to invite new users to the organization.\n\n**Changes**: In Zulip 8.0 (feature level 209), added support for non-admin\nusers [with permission](/help/restrict-account-creation#change-who-can-send-invitations)\nto use this endpoint. Previously, it was restricted to administrators only.\n\nIn Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        invite_link: Type.Optional(
                          Type.String({
                            description:
                              'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            result: 'success',
                            msg: '',
                            invite_link:
                              'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "An example JSON error response for when the user doesn't have permission\nto send invitations.\n",
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Insufficient permission', result: 'error' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'An example JSON error response for when any of the specified channels\ndoes not exist or the user does not have permission to access one of\nthe targeted channels.\n',
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Invalid channel ID 11. No invites were sent.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          "An example JSON error response for when the user doesn't have permission\nto subscribe other users to channels and `stream_ids` is not empty.\n",
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You do not have permission to subscribe other users to channels.',
                            result: 'error',
                          },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          invite_expires_in_minutes: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          invite_as: Type.Optional(InviteRoleParameterSchema),
          stream_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to create reusable invitation links while\nlacking permission to [subscribe other users to\nchannels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
                examples: [[1, 10]],
                default: [],
              },
            ),
          ),
          group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
                examples: [[]],
                default: [],
              },
            ),
          ),
          include_realm_default_subscriptions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          welcome_message_custom_text: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
                examples: ["Welcome to Zulip! We're excited to have you on board."],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invites/:invite_id',
    describeRoute({
      operationId: 'revoke-email-invite',
      summary: 'Revoke an email invitation',
      tags: ['invites'],
      description:
        'Revoke an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for an invalid email invitation ID:\n',
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invite_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/invites/multiuse/:invite_id',
    describeRoute({
      operationId: 'revoke-invite-link',
      summary: 'Revoke a reusable invitation link',
      tags: ['invites'],
      description:
        'Revoke a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), only organization\nadministrators were able to create and revoke reusable invitation links.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for an invalid invitation link ID:\n',
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ]),
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for when the invitation link has already\nbeen revoked:\n',
                        examples: [
                          {
                            result: 'error',
                            msg: 'Invitation has already been revoked',
                            code: 'BAD_REQUEST',
                          },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invite_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invites/:invite_id/resend',
    describeRoute({
      operationId: 'resend-email-invite',
      summary: 'Resend an email invitation',
      tags: ['invites'],
      description:
        'Resend an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only resend [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      CodedErrorSchema,
                      Type.Any({
                        description:
                          'A typical failed JSON response for an invalid email invitation ID:\n',
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ]),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invite_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

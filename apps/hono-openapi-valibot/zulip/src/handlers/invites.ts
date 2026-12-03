import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InviteSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  InvitationFailedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        invites: v.pipe(
                          v.array(InviteSchema),
                          v.description(
                            'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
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
                    }),
                  ),
                ]),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                      }),
                    ),
                    v.metadata({ examples: [{ msg: '', result: 'success' }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    InvitationFailedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON error response for when some of the specified email addresses\nhave existing Zulip accounts.\n',
                      ),
                      v.metadata({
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
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "An example JSON error response for when the user doesn't have permission\nto send invitations.\n",
                      ),
                      v.metadata({
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Insufficient permission', result: 'error' },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON error response for when no email address is specified.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You must specify at least one email address.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON error response for when any of the specified channels\ndoes not exist or the user does not have permission to access one of\nthe targeted channels.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Invalid channel ID 11. No invites were sent.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "An example JSON error response for when the user doesn't have permission\nto subscribe other users to channels and `stream_ids` is not empty.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You do not have permission to subscribe other users to channels.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        invitee_emails: v.pipe(
          v.string(),
          v.description(
            'The string containing the email addresses, separated by commas or\nnewlines, that will be sent an invitation.\n',
          ),
          v.metadata({ examples: ['example@zulip.com, logan@zulip.com'] }),
        ),
        invite_expires_in_minutes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
            ),
            v.metadata({ examples: [14400] }),
          ),
        ),
        invite_as: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [100, 200, 300, 400, 600] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(100),
                v.literal(200),
                v.literal(300),
                v.literal(400),
                v.literal(600),
              ]),
            ),
            '400',
          ),
          v.description(
            'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
          ),
          v.metadata({ examples: [600], default: 400 }),
        ),
        stream_ids: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to send invitations while lacking\npermission to [subscribe other users to channels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\nBefore Zulip 7.0 (feature level 180), specifying `stream_ids` as an\nempty list resulted in an error.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
          ),
          v.metadata({ examples: [[1, 10]] }),
        ),
        group_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
            ),
            v.metadata({ examples: [[]] }),
          ),
        ),
        include_realm_default_subscriptions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "Boolean indicating whether the newly created user should be subscribed\nto the [default channels][default-channels] for the organization.\n\nNote that this parameter can be `true` even if the user creating the\ninvitation does not generally have permission to [subscribe other\nusers to channels][can-subscribe-others].\n\n**Changes**: New in Zulip 9.0 (feature level 261). Previous versions\nof Zulip behaved as though this parameter was always `false`; clients\nneeded to include the organization's default channels in the\n`stream_ids` parameter for a newly created user to be automatically\nsubscribed to them.\n\n[default-channels]: /help/set-default-channels-for-new-users\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n",
          ),
          v.metadata({ examples: [false] }),
        ),
        notify_referrer_on_join: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'A boolean indicating whether the referrer would like to receive a\ndirect message from [notification\nbot](/help/configure-automated-notices) when a user account is created\nusing this invitation.\n\n**Changes**: New in Zulip 9.0 (feature level 267). Previously,\nreferrers always received such direct messages.\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        welcome_message_custom_text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
            ),
            v.metadata({ examples: ["Welcome to Zulip! We're excited to have you on board."] }),
          ),
        ),
      }),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        invite_link: v.pipe(
                          v.string(),
                          v.description(
                            'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          invite_link:
                            'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "An example JSON error response for when the user doesn't have permission\nto send invitations.\n",
                      ),
                      v.metadata({
                        examples: [
                          { code: 'BAD_REQUEST', msg: 'Insufficient permission', result: 'error' },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'An example JSON error response for when any of the specified channels\ndoes not exist or the user does not have permission to access one of\nthe targeted channels.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'Invalid channel ID 11. No invites were sent.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "An example JSON error response for when the user doesn't have permission\nto subscribe other users to channels and `stream_ids` is not empty.\n",
                      ),
                      v.metadata({
                        examples: [
                          {
                            code: 'BAD_REQUEST',
                            msg: 'You do not have permission to subscribe other users to channels.',
                            result: 'error',
                          },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.object({
        invite_expires_in_minutes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
            ),
            v.metadata({ examples: [14400] }),
          ),
        ),
        invite_as: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [100, 200, 300, 400, 600] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(100),
                v.literal(200),
                v.literal(300),
                v.literal(400),
                v.literal(600),
              ]),
            ),
            '400',
          ),
          v.description(
            'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
          ),
          v.metadata({ examples: [600], default: 400 }),
        ),
        stream_ids: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            [],
          ),
          v.description(
            'A list containing the [IDs of the channels](/api/get-stream-id) that the\nnewly created user will be automatically subscribed to if the invitation\nis accepted, in addition to any default channels that the new user may\nbe subscribed to based on the `include_realm_default_subscriptions`\nparameter.\n\nRequested channels must either be default channels for the\norganization, or ones the acting user has permission to add\nsubscribers to.\n\nThis list must be empty if the current user has the unlikely\nconfiguration of being able to create reusable invitation links while\nlacking permission to [subscribe other users to\nchannels][can-subscribe-others].\n\n**Changes**: Prior to Zulip 10.0 (feature level 342), default channels\nthat the acting user did not directly have permission to add\nsubscribers to would be rejected.\n\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n',
          ),
          v.metadata({ examples: [[1, 10]] }),
        ),
        group_ids: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            [],
          ),
          v.description(
            'A list containing the [IDs of the user groups](/api/get-user-groups) that\nthe newly created user will be automatically added to if the invitation\nis accepted. If the list is empty, then the new user will not be\nadded to any user groups. The acting user must have permission to add users\nto the groups listed in this request.\n\n**Changes**: New in Zulip 10.0 (feature level 322).\n',
          ),
          v.metadata({ examples: [[]] }),
        ),
        include_realm_default_subscriptions: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "Boolean indicating whether the newly created user should be subscribed\nto the [default channels][default-channels] for the organization.\n\nNote that this parameter can be `true` even if the current user does\nnot generally have permission to [subscribe other users to\nchannels][can-subscribe-others].\n\n**Changes**: New in Zulip 9.0 (feature level 261). Previous versions\nof Zulip behaved as though this parameter was always `false`; clients\nneeded to include the organization's default channels in the\n`stream_ids` parameter for a newly created user to be automatically\nsubscribed to them.\n\n[default-channels]: /help/set-default-channels-for-new-users\n[can-subscribe-others]: /help/configure-who-can-invite-to-channels\n",
          ),
          v.metadata({ examples: [false] }),
        ),
        welcome_message_custom_text: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Custom message text, in Zulip Markdown format, to be sent by the\nWelcome Bot to new users that join the organization via this\ninvitation.\n\nMaximum length is 8000 Unicode code points.\n\nOnly organization administrators can use this feature; for other\nusers, the value is always `null`.\n\n- `null`: the organization's default `welcome_message_custom_text` is used.\n- Empty string: no Welcome Bot custom message is sent.\n- Otherwise, the provided string is the custom message.\n\n**Changes**: New in Zulip 11.0 (feature level 416).\n",
            ),
            v.metadata({ examples: ["Welcome to Zulip! We're excited to have you on board."] }),
          ),
        ),
      }),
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
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for an invalid email invitation ID:\n',
                      ),
                      v.metadata({
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for an invalid invitation link ID:\n',
                      ),
                      v.metadata({
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ),
                  ]),
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for when the invitation link has already\nbeen revoked:\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            result: 'error',
                            msg: 'Invitation has already been revoked',
                            code: 'BAD_REQUEST',
                          },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.union([
                  v.intersect([
                    CodedErrorSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A typical failed JSON response for an invalid email invitation ID:\n',
                      ),
                      v.metadata({
                        examples: [
                          { result: 'error', msg: 'No such invitation', code: 'BAD_REQUEST' },
                        ],
                      }),
                    ),
                  ]),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        invite_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

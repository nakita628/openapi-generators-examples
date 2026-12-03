import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsConversationSchema,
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

export const conversationsInviteHandler = new Hono().post(
  '/conversations.invite',
  describeRoute({
    description: 'Invites users to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.invite',
    },
    operationId: 'conversations_invite',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: {
                    created: 1449252889,
                    creator: 'W012A3BCD',
                    id: 'C012AB3CD',
                    is_archived: false,
                    is_channel: true,
                    is_ext_shared: false,
                    is_general: true,
                    is_group: false,
                    is_im: false,
                    is_member: true,
                    is_mpim: false,
                    is_org_shared: false,
                    is_pending_ext_shared: false,
                    is_private: false,
                    is_read_only: false,
                    is_shared: false,
                    last_read: '1502126650.228446',
                    locale: 'en-US',
                    name: 'general',
                    name_normalized: 'general',
                    num_members: 23,
                    pending_shared: [],
                    previous_names: ['specifics', 'abstractions', 'etc'],
                    purpose: {
                      creator: 'W012A3BCD',
                      last_set: 1449709364,
                      value: 'This part of the workspace is for fun. Make fun here.',
                    },
                    topic: {
                      creator: 'W012A3BCD',
                      last_set: 1449709364,
                      value: 'For public discussion of generalities',
                    },
                    unlinked: 0,
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from conversations.invite method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response when an invitation is extended',
      },
      default: {
        content: {
          'application/json': {
            examples: {
              response: { value: { error: 'method_not_supported_for_channel_type', ok: false } },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Optional(
                      Type.Union([
                        Type.Literal('method_not_supported_for_channel_type'),
                        Type.Literal('missing_scope'),
                        Type.Literal('channel_not_found'),
                        Type.Literal('user_not_found'),
                        Type.Literal('no_user'),
                        Type.Literal('cant_invite_self'),
                        Type.Literal('not_in_channel'),
                        Type.Literal('already_in_channel'),
                        Type.Literal('is_archived'),
                        Type.Literal('cant_invite'),
                        Type.Literal('too_many_users'),
                        Type.Literal('ura_max_channels'),
                        Type.Literal('not_authed'),
                        Type.Literal('invalid_auth'),
                        Type.Literal('account_inactive'),
                        Type.Literal('user_is_bot'),
                        Type.Literal('user_is_restricted'),
                        Type.Literal('user_is_ultra_restricted'),
                        Type.Literal('invalid_arg_name'),
                        Type.Literal('invalid_array_arg'),
                        Type.Literal('invalid_charset'),
                        Type.Literal('invalid_form_data'),
                        Type.Literal('invalid_post_type'),
                        Type.Literal('missing_post_type'),
                        Type.Literal('invalid_json'),
                        Type.Literal('json_not_object'),
                        Type.Literal('request_timeout'),
                        Type.Literal('upgrade_required'),
                        Type.Literal('team_added_to_org'),
                        Type.Literal('missing_charset'),
                        Type.Literal('superfluous_charset'),
                      ]),
                    ),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            error: Type.Union([
                              Type.Literal('method_not_supported_for_channel_type'),
                              Type.Literal('missing_scope'),
                              Type.Literal('channel_not_found'),
                              Type.Literal('user_not_found'),
                              Type.Literal('no_user'),
                              Type.Literal('cant_invite_self'),
                              Type.Literal('not_in_channel'),
                              Type.Literal('already_in_channel'),
                              Type.Literal('is_archived'),
                              Type.Literal('cant_invite'),
                              Type.Literal('too_many_users'),
                              Type.Literal('ura_max_channels'),
                              Type.Literal('not_authed'),
                              Type.Literal('invalid_auth'),
                              Type.Literal('account_inactive'),
                              Type.Literal('user_is_bot'),
                              Type.Literal('user_is_restricted'),
                              Type.Literal('user_is_ultra_restricted'),
                              Type.Literal('invalid_arg_name'),
                              Type.Literal('invalid_array_arg'),
                              Type.Literal('invalid_charset'),
                              Type.Literal('invalid_form_data'),
                              Type.Literal('invalid_post_type'),
                              Type.Literal('missing_post_type'),
                              Type.Literal('invalid_json'),
                              Type.Literal('json_not_object'),
                              Type.Literal('request_timeout'),
                              Type.Literal('upgrade_required'),
                              Type.Literal('team_added_to_org'),
                              Type.Literal('missing_charset'),
                              Type.Literal('superfluous_charset'),
                            ]),
                            ok: DefsOkFalseSchema,
                            user: Type.Optional(DefsUserIdSchema),
                          },
                          { additionalProperties: false },
                        ),
                        { minItems: 1, uniqueItems: true },
                      ),
                    ),
                    needed: Type.Optional(Type.String()),
                    ok: DefsOkFalseSchema,
                    provided: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from conversations.invite method',
                  },
                ),
              ),
            ),
          },
        },
        description:
          'Typical error response when an invite is attempted on a conversation type that does not support it',
      },
    },
    security: [{ slackAuth: ['channels:write', 'groups:write', 'im:write', 'mpim:write'] }],
    tags: ['conversations'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(
          Type.String({
            description: 'The ID of the public or private channel to invite user(s) to.',
          }),
        ),
        users: Type.Optional(
          Type.String({
            description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsConversationSchema } from '../components'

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

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  describeRoute({
    description: 'Joins an existing conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.join',
    },
    operationId: 'conversations_join',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: {
                    created: 1449252889,
                    creator: 'U061F7AUR',
                    id: 'C061EG9SL',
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
                    is_shared: false,
                    name: 'general',
                    name_normalized: 'general',
                    pending_shared: [],
                    previous_names: [],
                    purpose: { creator: '', last_set: 0, value: 'For widget discussion' },
                    topic: { creator: '', last_set: 0, value: 'Which widget do you worry about?' },
                    unlinked: 0,
                  },
                  ok: true,
                  response_metadata: { warnings: ['already_in_channel'] },
                  warning: 'already_in_channel',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    channel: ObjsConversationSchema,
                    ok: DefsOkTrueSchema,
                    response_metadata: Type.Optional(
                      Type.Object({
                        warnings: Type.Optional(
                          Type.Array(Type.String(), { minItems: 1, uniqueItems: true }),
                        ),
                      }),
                    ),
                    warning: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from conversations.join method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'is_archived', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('method_not_supported_for_channel_type'),
                      Type.Literal('missing_scope'),
                      Type.Literal('channel_not_found'),
                      Type.Literal('is_archived'),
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
                    needed: Type.Optional(Type.String()),
                    ok: DefsOkFalseSchema,
                    provided: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from conversations.join method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response if the conversation is archived and cannot be joined',
      },
    },
    security: [{ slackAuth: ['channels:write'] }],
    tags: ['conversations'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(Type.String({ description: 'ID of conversation to join' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

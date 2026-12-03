import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const conversationsRepliesHandler = new Hono().get(
  '/conversations.replies',
  describeRoute({
    description: 'Retrieve a thread of messages posted to a conversation',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/conversations.replies',
    },
    operationId: 'conversations_replies',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  has_more: true,
                  messages: [
                    {
                      last_read: '1484678597.521003',
                      reply_count: 3,
                      subscribed: true,
                      text: 'island',
                      thread_ts: '1482960137.003543',
                      ts: '1482960137.003543',
                      type: 'message',
                      unread_count: 0,
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'one island',
                      thread_ts: '1482960137.003543',
                      ts: '1483037603.017503',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'two island',
                      thread_ts: '1482960137.003543',
                      ts: '1483051909.018632',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                    {
                      parent_user_id: 'U061F7AUR',
                      text: 'three for the land',
                      thread_ts: '1482960137.003543',
                      ts: '1483125339.020269',
                      type: 'message',
                      user: 'U061F7AUR',
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'bmV4dF90czoxNDg0Njc4MjkwNTE3MDkx' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    has_more: Type.Optional(Type.Boolean()),
                    messages: Type.Array(Type.Any()),
                    ok: DefsOkTrueSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from conversations.replies method',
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
            examples: { response: { value: { error: 'thread_not_found', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('missing_scope'),
                      Type.Literal('channel_not_found'),
                      Type.Literal('thread_not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                    ]),
                    needed: Type.Optional(Type.String()),
                    ok: DefsOkFalseSchema,
                    provided: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from conversations.replies method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['channels:history', 'groups:history', 'im:history', 'mpim:history'] }],
    tags: ['conversations'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.Optional(Type.String()),
        channel: Type.Optional(Type.String()),
        ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        latest: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        oldest: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        inclusive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

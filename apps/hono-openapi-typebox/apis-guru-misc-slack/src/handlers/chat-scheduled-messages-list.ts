import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const chatScheduledMessagesListHandler = new Hono().get(
  '/chat.scheduledMessages.list',
  describeRoute({
    description: 'Returns a list of scheduled messages.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.scheduledMessages.list',
    },
    operationId: 'chat_scheduledMessages_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  response_metadata: { next_cursor: '' },
                  scheduled_messages: [
                    {
                      channel_id: 'C1H9RESGL',
                      date_created: 1551891734,
                      id: 1298393284,
                      post_at: 1551991428,
                      text: "Here's a message for you in the future",
                    },
                  ],
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    ok: DefsOkTrueSchema,
                    response_metadata: Type.Object(
                      { next_cursor: Type.String() },
                      { additionalProperties: false },
                    ),
                    scheduled_messages: Type.Array(
                      Type.Object(
                        {
                          channel_id: DefsChannelIdSchema,
                          date_created: Type.Integer(),
                          id: Type.String({ pattern: '^[Q][A-Z0-9]{8,}$' }),
                          post_at: Type.Integer(),
                          text: Type.Optional(Type.String()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Schema for successful response from chat.scheduledMessages.list method',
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
            examples: { response: { value: { error: 'invalid_channel', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('invalid_channel'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('ekm_access_denied'),
                      Type.Literal('missing_scope'),
                      Type.Literal('invalid_arguments'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Schema for error response from chat.scheduledMessages.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response if the channel passed is invalid',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['chat.scheduledMessages', 'chat'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(Type.String()),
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
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)

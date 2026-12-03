import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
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

export const reactionsListHandler = new Hono().get(
  '/reactions.list',
  describeRoute({
    description: 'Lists reactions made by a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/reactions.list',
    },
    operationId: 'reactions_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  items: [
                    {
                      channel: 'C3UKJTQAC',
                      message: {
                        bot_id: 'B4VLRLMKJ',
                        reactions: [{ count: 1, name: 'robot_face', users: ['U2U85N1RV'] }],
                        subtype: 'bot_message',
                        text: 'Hello from Python! :tada:',
                        ts: '1507849573.000090',
                        username: 'Shipit Notifications',
                      },
                      type: 'message',
                    },
                    {
                      comment: {
                        comment: 'This is a file comment',
                        created: 1508286096,
                        id: 'Fc7LP08P1U',
                        reactions: [{ count: 1, name: 'white_check_mark', users: ['U2U85N1RV'] }],
                        timestamp: 1508286096,
                        type: 'file_comment',
                        user: 'U2U85N1RV',
                      },
                      file: {
                        channels: ['C2U7V2YA2'],
                        comments_count: 1,
                        created: 1507850315,
                        reactions: [
                          { count: 1, name: 'stuck_out_tongue_winking_eye', users: ['U2U85N1RV'] },
                        ],
                        title: 'computer.gif',
                        user: 'U2U85N1RV',
                        username: '',
                      },
                    },
                    {
                      file: {
                        channels: ['C2U7V2YA2'],
                        comments_count: 1,
                        created: 1507850315,
                        id: 'F7H0D7ZA4',
                        name: 'computer.gif',
                        reactions: [
                          { count: 1, name: 'stuck_out_tongue_winking_eye', users: ['U2U85N1RV'] },
                        ],
                        size: 1639034,
                        title: 'computer.gif',
                        user: 'U2U85N1RV',
                        username: '',
                      },
                      type: 'file',
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMUg5UkVTR0w=' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    items: Type.Array(Type.Any()),
                    ok: DefsOkTrueSchema,
                    paging: Type.Optional(ObjsPagingSchema),
                    response_metadata: Type.Optional(ObjsResponseMetadataSchema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from reactions.list method',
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
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('user_not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactiv'),
                      Type.Literal('no_permission'),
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
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from reactions.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['reactions:read'] }],
    tags: ['reactions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        user: Type.Optional(Type.String()),
        full: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        count: Type.Optional(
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
        page: Type.Optional(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

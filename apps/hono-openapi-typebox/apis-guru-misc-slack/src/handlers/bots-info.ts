import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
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

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  describeRoute({
    description: 'Gets information about a bot user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/bots.info',
    },
    operationId: 'bots_info',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  bot: {
                    app_id: 'A161CLERW',
                    deleted: false,
                    icons: {
                      image_36: 'https://...',
                      image_48: 'https://...',
                      image_72: 'https://...',
                    },
                    id: 'B061F7JD2',
                    name: 'beforebot',
                    updated: 1449272004,
                    user_id: 'U012ABCDEF',
                  },
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    bot: Type.Object(
                      {
                        app_id: DefsAppIdSchema,
                        deleted: Type.Boolean(),
                        icons: Type.Object(
                          {
                            image_36: Type.String({ format: 'uri' }),
                            image_48: Type.String({ format: 'uri' }),
                            image_72: Type.String({ format: 'uri' }),
                          },
                          { additionalProperties: false },
                        ),
                        id: DefsBotIdSchema,
                        name: Type.String(),
                        updated: Type.Integer(),
                        user_id: Type.Optional(DefsUserIdSchema),
                      },
                      { additionalProperties: false },
                    ),
                    ok: DefsOkTrueSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from bots.info method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'When successful, returns bot info by bot ID.',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'bot_not_found', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('bot_not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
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
                    description: 'Schema for error response from bots.info method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'When no bot can be found, it returns an error.',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['bots'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ token: Type.String(), bot: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)

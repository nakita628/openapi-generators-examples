import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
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

export const authTestHandler = new Hono().get(
  '/auth.test',
  describeRoute({
    description: 'Checks authentication & identity.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/auth.test',
    },
    operationId: 'auth_test',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  team: 'Subarachnoid Workspace',
                  team_id: 'T12345678',
                  url: 'https://subarachnoid.slack.com/',
                  user: 'grace',
                  user_id: 'W12345678',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    bot_id: Type.Optional(DefsBotIdSchema),
                    is_enterprise_install: Type.Optional(Type.Boolean()),
                    ok: DefsOkTrueSchema,
                    team: Type.String(),
                    team_id: DefsTeamSchema,
                    url: Type.String(),
                    user: Type.String(),
                    user_id: DefsUserIdSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response auth.test method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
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
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('token_revoked'),
                      Type.Literal('account_inactive'),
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
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response auth.test method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['auth'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)

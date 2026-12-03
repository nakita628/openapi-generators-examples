import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const oauthV2AccessHandler = new Hono().get(
  '/oauth.v2.access',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.v2.access',
    },
    operationId: 'oauth_v2_access',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxb-17653672481-19874698323-pdFZKVeTuE8sk7oOcBrzbqgy',
                  app_id: 'A0KRD7HC3',
                  authed_user: {
                    access_token: 'xoxp-1234',
                    id: 'U1234',
                    scope: 'chat:write',
                    token_type: 'user',
                  },
                  bot_user_id: 'U0KRQLJ9H',
                  enterprise: { id: 'E12345678', name: 'slack-sports' },
                  ok: true,
                  scope: 'commands,incoming-webhook',
                  team: { id: 'T9TK3CUKW', name: 'Slack Softball Team' },
                  token_type: 'bot',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Successful token request with scopes for both a bot user and a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_client_id', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['oauth.v2', 'oauth'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.Optional(Type.String()),
        client_secret: Type.Optional(Type.String()),
        code: Type.String(),
        redirect_uri: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

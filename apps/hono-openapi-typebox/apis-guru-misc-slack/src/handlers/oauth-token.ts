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

export const oauthTokenHandler = new Hono().get(
  '/oauth.token',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.token',
    },
    operationId: 'oauth_token',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxa-access-token-string',
                  app_id: 'A012345678',
                  app_user_id: 'U0AB12ABC',
                  authorizing_user_id: 'U0HTT3Q0G',
                  installer_user_id: 'U061F7AUR',
                  ok: true,
                  permissions: [
                    {
                      resource_id: 0,
                      resource_type: 'channel',
                      scopes: ['channels:read', 'chat:write:user'],
                    },
                  ],
                  single_channel_id: 'C061EG9T2',
                  team_id: 'T061EG9Z9',
                  team_name: 'Subarachnoid Workspace',
                  token_type: 'app',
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
        description:
          'Success example using a workspace app produces a very different kind of response',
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
    tags: ['oauth'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.Optional(Type.String()),
        client_secret: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        redirect_uri: Type.Optional(Type.String()),
        single_channel: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

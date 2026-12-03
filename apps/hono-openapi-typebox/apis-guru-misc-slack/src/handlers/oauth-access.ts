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

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  describeRoute({
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/oauth.access',
    },
    operationId: 'oauth_access',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  access_token: 'xoxp-XXXXXXXX-XXXXXXXX-XXXXX',
                  enterprise_id: null,
                  scope: 'groups:write',
                  team_id: 'TXXXXXXXXX',
                  team_name: 'Wyld Stallyns LLC',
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
        description: 'Successful user token negotiation for a single scope',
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

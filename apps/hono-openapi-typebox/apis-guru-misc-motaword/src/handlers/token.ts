import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TokenSchema, TokenErrorSchema, TokenRequestSchema } from '../components'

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

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    description:
      'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
    operationId: 'getAccessToken',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
        description: 'Authentication response',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenErrorSchema)) } },
        description:
          'Authentication error - for vendor auth, it will also fail if their account is not approved yet. In that case, the error response will include "account_status" key.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Retrieve an access token',
    tags: ['Auth'],
  }),
  validator('json', toStandardSchemaV1(TokenRequestSchema)),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        grant_type: Type.String({
          description:
            "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
        }),
        password: Type.Optional(
          Type.String({ description: 'MW Account password (to be used in password grant type)' }),
        ),
        refresh_token: Type.Optional(
          Type.String({ description: 'Refresh token value for refresh token flow.' }),
        ),
        scope: Type.String({
          description: "Authorization scope. Use 'privileged' for private endpoints.",
        }),
        user_id: Type.Optional(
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
        username: Type.Optional(
          Type.String({ description: 'MW Account email (to be used in password grant type)' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

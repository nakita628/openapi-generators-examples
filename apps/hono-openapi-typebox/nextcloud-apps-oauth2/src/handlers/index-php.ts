import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    describeRoute({
      operationId: 'login_redirector-authorize',
      summary: 'Authorize the user',
      tags: ['login_redirector'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Client not found',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '303': {
          description: 'Redirect to the login URL',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          state: Type.String(),
          response_type: Type.String(),
          redirect_uri: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    describeRoute({
      operationId: 'oauth_api-get-token',
      summary: 'Get a token',
      tags: ['oauth_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Token returned',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    access_token: Type.String(),
                    token_type: Type.String(),
                    expires_in: Type.Integer(),
                    refresh_token: Type.String(),
                    user_id: Type.String(),
                    'x.nc-gss.secondary_url': Type.Optional(
                      Type.Union([Type.String(), Type.Null()]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Getting token is not possible',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ error: Type.String() }))),
            },
          },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          grant_type: Type.Union(
            [Type.Literal('authorization_code'), Type.Literal('refresh_token')],
            { description: 'Token type that should be granted' },
          ),
          code: Type.Optional(
            Type.Union([Type.String({ description: 'Code of the flow' }), Type.Null()]),
          ),
          refresh_token: Type.Optional(
            Type.Union([Type.String({ description: 'Refresh token' }), Type.Null()]),
          ),
          client_id: Type.Optional(
            Type.Union([Type.String({ description: 'Client ID' }), Type.Null()]),
          ),
          client_secret: Type.Optional(
            Type.Union([Type.String({ description: 'Client secret' }), Type.Null()]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

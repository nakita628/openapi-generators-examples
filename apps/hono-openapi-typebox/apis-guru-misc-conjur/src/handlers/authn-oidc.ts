import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  BadRequestResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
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

export const authnOidcHandler = new Hono().post(
  '/authn-oidc/:service_id/:account/authenticate',
  describeRoute({
    description:
      'Use the OIDC Authenticator to leverage the identity layer\nprovided by OIDC to authenticate with Conjur.\n\nFor more information see [the documentation](https://docs.conjur.org/Latest/en/Content/OIDC/OIDC.htm).\n',
    operationId: 'getAccessTokenViaOIDC',
    responses: {
      '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
      '400': BadRequestResponse,
      '401': UnauthorizedErrorResponse,
      '404': ResourceNotFoundResponse,
    },
    security: [],
    summary:
      'Gets a short-lived access token for applications using OpenID\nConnect (OIDC) to access the Conjur API.\n',
    tags: ['authentication'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ service_id: Type.String(), account: AccountNameSchema })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        { id_token: Type.Optional(Type.String()) },
        {
          description: 'OpenID Connect ID token',
          examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

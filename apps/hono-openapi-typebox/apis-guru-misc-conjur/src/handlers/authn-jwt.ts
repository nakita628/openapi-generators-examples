import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNameSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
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

export const authnJwtHandler = new Hono()
  .post(
    '/authn-jwt/:service_id/:account/authenticate',
    describeRoute({
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
      operationId: 'getAccessTokenViaJWT',
      responses: {
        '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API.\n',
      tags: ['authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ account: AccountNameSchema, service_id: Type.String() })),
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
          { jwt: Type.Optional(Type.String()) },
          { examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authn-jwt/:service_id/:account/:id/authenticate',
    describeRoute({
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
      operationId: 'getAccessTokenViaJWTWithId',
      responses: {
        '200': { $ref: '#/paths/~1authn~1{account}~1{login}~1authenticate/post/responses/200' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API. Covers the case of use of optional URL parameter "ID"\n',
      tags: ['authentication'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account: AccountNameSchema,
          id: Type.String({
            minLength: 1,
            description: 'Represents the user/host identity',
            examples: ['SomeUserID'],
          }),
          service_id: Type.String(),
        }),
      ),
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
        Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

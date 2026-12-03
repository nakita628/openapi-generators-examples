import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountNameSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
} from '../components'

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
    validator('param', type({ account: AccountNameSchema, service_id: 'string' })),
    validator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    validator('form', type({ 'jwt?': 'string' })),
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
      type({
        account: AccountNameSchema,
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Represents the user/host identity'),
        service_id: 'string',
      }),
    ),
    validator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
    validator(
      'form',
      Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Elysia, t } from 'elysia'
import { AuthnJwtModel } from './model'

export const authnJwt = new Elysia()
  .post('/authn-jwt/:service_id/:account/authenticate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthnJwtModel.getAccessTokenViaJWTParams,
    headers: AuthnJwtModel.getAccessTokenViaJWTHeaders,
    body: AuthnJwtModel.getAccessTokenViaJWTBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API.\n',
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
      operationId: 'getAccessTokenViaJWT',
    },
  })
  .post('/authn-jwt/:service_id/:account/:id/authenticate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AuthnJwtModel.getAccessTokenViaJWTWithIdParams,
    headers: AuthnJwtModel.getAccessTokenViaJWTWithIdHeaders,
    body: AuthnJwtModel.getAccessTokenViaJWTWithIdBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary:
        'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API. Covers the case of use of optional URL parameter "ID"\n',
      description:
        'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
      operationId: 'getAccessTokenViaJWTWithId',
    },
  })

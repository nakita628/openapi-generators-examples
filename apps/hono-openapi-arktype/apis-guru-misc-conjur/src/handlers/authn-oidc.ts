import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountNameSchema,
  BadRequestResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
} from '../components'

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
  validator('param', type({ service_id: 'string', account: AccountNameSchema })),
  validator('header', type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })),
  validator('form', type({ 'id_token?': 'string' }).describe('OpenID Connect ID token')),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ service_id: v.string(), account: AccountNameSchema })),
  validator(
    'header',
    v.partial(v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) })),
  ),
  validator(
    'form',
    v.pipe(
      v.partial(v.object({ id_token: v.string() })),
      v.description('OpenID Connect ID token'),
      v.metadata({ examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

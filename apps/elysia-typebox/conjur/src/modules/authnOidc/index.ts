import { Elysia, t } from 'elysia'
import { AuthnOidcModel } from './model'

export const authnOidc = new Elysia().post(
  '/authn-oidc/:service_id/:account/authenticate',
  ({ params, headers, body }) => { throw new Error('Not implemented') },
  {
    params: AuthnOidcModel.getAccessTokenViaOIDCParams,
    headers: AuthnOidcModel.getAccessTokenViaOIDCHeaders,
    body: AuthnOidcModel.getAccessTokenViaOIDCBody,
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
        'Gets a short-lived access token for applications using OpenID\nConnect (OIDC) to access the Conjur API.\n',
      description:
        'Use the OIDC Authenticator to leverage the identity layer\nprovided by OIDC to authenticate with Conjur.\n\nFor more information see [the documentation](https://docs.conjur.org/Latest/en/Content/OIDC/OIDC.htm).\n',
      operationId: 'getAccessTokenViaOIDC',
    },
  },
)

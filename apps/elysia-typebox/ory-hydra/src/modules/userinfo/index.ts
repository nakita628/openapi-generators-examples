import { Elysia } from 'elysia'
import { ErrorOAuth2Schema, OidcUserInfoSchema } from '../../components/schemas'
import { UserinfoModel } from './model'

export const userinfo = new Elysia()
  .model({ ErrorOAuth2: ErrorOAuth2Schema, OidcUserInfo: OidcUserInfoSchema })
  .get('/userinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OidcUserInfo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oidc'],
      summary: 'OpenID Connect Userinfo',
      description:
        "This endpoint returns the payload of the ID Token, including `session.id_token` values, of\nthe provided OAuth 2.0 Access Token's consent request.\n\nIn the case of authentication error, a WWW-Authenticate header might be set in the response\nwith more information about the error. See [the spec](https://datatracker.ietf.org/doc/html/rfc6750#section-3)\nfor more details about header format.",
      operationId: 'getOidcUserInfo',
      security: [{ oauth2: [] }],
    },
  })

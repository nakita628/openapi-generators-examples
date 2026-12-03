import { Elysia, t } from 'elysia'
import {
  JSONRawMessageSchema,
  NullDurationSchema,
  DeviceAuthorizationSchema,
  ErrorOAuth2Schema,
  GenericErrorSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  OAuth2ClientSchema,
  OAuth2TokenExchangeSchema,
} from '../../components/schemas'
import { Oauth2Model } from './model'

export const oauth2 = new Elysia()
  .model({
    JSONRawMessage: JSONRawMessageSchema,
    NullDuration: NullDurationSchema,
    DeviceAuthorization: DeviceAuthorizationSchema,
    ErrorOAuth2: ErrorOAuth2Schema,
    GenericError: GenericErrorSchema,
    JsonWebKey: JsonWebKeySchema,
    JsonWebKeySet: JsonWebKeySetSchema,
    OAuth2Client: OAuth2ClientSchema,
    OAuth2TokenExchange: OAuth2TokenExchangeSchema,
  })
  .get('/oauth2/auth', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'OAuth 2.0 Authorize Endpoint',
      description:
        'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries at https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
      operationId: 'oAuth2Authorize',
    },
  })
  .post('/oauth2/device/auth', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DeviceAuthorization', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'The OAuth 2.0 Device Authorize Endpoint',
      description:
        'This endpoint is not documented here because you should never use your own implementation to perform OAuth2 flows.\nOAuth2 is a very popular protocol and a library for your programming language will exist.\n\nTo learn more about this flow please refer to the specification: https://tools.ietf.org/html/rfc8628',
      operationId: 'oAuth2DeviceFlow',
    },
  })
  .get('/oauth2/device/verify', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'OAuth 2.0 Device Verification Endpoint',
      description:
        'This is the device user verification endpoint. The user is redirected here when trying to log in using the device flow.',
      operationId: 'performOAuth2DeviceVerificationFlow',
    },
  })
  .post('/oauth2/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuth2Client',
    response: { 201: 'OAuth2Client', 400: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oidc'],
      summary: 'Register OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        'This endpoint behaves like the administrative counterpart (`createOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nPlease note that using this endpoint you are not able to choose the `client_secret` nor the `client_id` as those\nvalues will be server generated when specifying `token_endpoint_auth_method` as `client_secret_basic` or\n`client_secret_post`.\n\nThe `client_secret` will be returned in the response and you will not be able to retrieve it later on.\nWrite the secret down and keep it somewhere safe.',
      operationId: 'createOidcDynamicClient',
    },
  })
  .get('/oauth2/register/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.getOidcDynamicClientParams,
    response: { 200: 'OAuth2Client', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oidc'],
      summary: 'Get OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        "This endpoint behaves like the administrative counterpart (`getOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.",
      operationId: 'getOidcDynamicClient',
      security: [{ bearer: [] }],
    },
  })
  .put('/oauth2/register/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.setOidcDynamicClientParams,
    body: 'OAuth2Client',
    response: { 200: 'OAuth2Client', 404: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oidc'],
      summary: 'Set OAuth2 Client using OpenID Dynamic Client Registration',
      description:
        "This endpoint behaves like the administrative counterpart (`setOAuth2Client`) but is capable of facing the\npublic internet directly to be used by third parties. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nThis feature is disabled per default. It can be enabled by a system administrator.\n\nIf you pass `client_secret` the secret is used, otherwise the existing secret is used. If set, the secret is echoed in the response.\nIt is not possible to retrieve it later on.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      operationId: 'setOidcDynamicClient',
      security: [{ bearer: [] }],
    },
  })
  .delete('/oauth2/register/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: Oauth2Model.deleteOidcDynamicClientParams,
    response: { 204: t.Void(), default: 'GenericError' },
    detail: {
      tags: ['oidc'],
      summary:
        'Delete OAuth 2.0 Client using the OpenID Dynamic Client Registration Management Protocol',
      description:
        "This endpoint behaves like the administrative counterpart (`deleteOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      operationId: 'deleteOidcDynamicClient',
      security: [{ bearer: [] }],
    },
  })
  .post('/oauth2/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.revokeOAuth2TokenBody,
    response: { 200: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Revoke OAuth 2.0 Access or Refresh Token',
      description:
        'Revoking a token (both access and refresh) means that the tokens will be invalid. A revoked access token can no\nlonger be used to make access requests, and a revoked refresh token can no longer be used to refresh an access token.\nRevoking a refresh token also invalidates the access token that was created with it. A token may only be revoked by\nthe client the token was generated for.',
      operationId: 'revokeOAuth2Token',
      security: [{ basic: [] }, { oauth2: [] }],
    },
  })
  .get('/oauth2/sessions/logout', () => { throw new Error('Not implemented') }, {
    response: { 302: t.Void() },
    detail: {
      tags: ['oidc'],
      summary: 'OpenID Connect Front- and Back-channel Enabled Logout',
      description:
        'This endpoint initiates and completes user logout at the Ory OAuth2 & OpenID provider and initiates OpenID Connect Front- / Back-channel logout:\n\nhttps://openid.net/specs/openid-connect-frontchannel-1_0.html\nhttps://openid.net/specs/openid-connect-backchannel-1_0.html\n\nBack-channel logout is performed asynchronously and does not affect logout flow.',
      operationId: 'revokeOidcSession',
    },
  })
  .post('/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: Oauth2Model.oauth2TokenExchangeBody,
    response: { 200: 'OAuth2TokenExchange', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'The OAuth 2.0 Token Endpoint',
      description:
        'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries here https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
      operationId: 'oauth2TokenExchange',
      security: [{ basic: [] }, { oauth2: [] }],
    },
  })

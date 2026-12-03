import { Elysia, t } from 'elysia'
import {
  JSONRawMessageSchema,
  NullDurationSchema,
  NullTime2Schema,
  AcceptDeviceUserCodeRequestSchema,
  AcceptOAuth2ConsentRequestSchema,
  AcceptOAuth2ConsentRequestSessionSchema,
  AcceptOAuth2LoginRequestSchema,
  CreateJsonWebKeySetSchema,
  ErrorOAuth2Schema,
  GenericErrorSchema,
  IntrospectedOAuth2TokenSchema,
  JsonPatchSchema,
  JsonPatchDocumentSchema,
  JsonWebKeySchema,
  JsonWebKeySetSchema,
  OAuth2ClientSchema,
  OAuth2ClientTokenLifespansSchema,
  OAuth2ConsentRequestSchema,
  OAuth2ConsentRequestOpenIDConnectContextSchema,
  OAuth2ConsentSessionSchema,
  OAuth2ConsentSessionsSchema,
  OAuth2LoginRequestSchema,
  OAuth2LogoutRequestSchema,
  OAuth2RedirectToSchema,
  RejectOAuth2RequestSchema,
  TrustOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuerSchema,
  TrustedOAuth2JwtGrantIssuersSchema,
  TrustedOAuth2JwtGrantJsonWebKeySchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    JSONRawMessage: JSONRawMessageSchema,
    NullDuration: NullDurationSchema,
    NullTime2: NullTime2Schema,
    AcceptDeviceUserCodeRequest: AcceptDeviceUserCodeRequestSchema,
    AcceptOAuth2ConsentRequest: AcceptOAuth2ConsentRequestSchema,
    AcceptOAuth2ConsentRequestSession: AcceptOAuth2ConsentRequestSessionSchema,
    AcceptOAuth2LoginRequest: AcceptOAuth2LoginRequestSchema,
    CreateJsonWebKeySet: CreateJsonWebKeySetSchema,
    ErrorOAuth2: ErrorOAuth2Schema,
    GenericError: GenericErrorSchema,
    IntrospectedOAuth2Token: IntrospectedOAuth2TokenSchema,
    JsonPatch: JsonPatchSchema,
    JsonPatchDocument: JsonPatchDocumentSchema,
    JsonWebKey: JsonWebKeySchema,
    JsonWebKeySet: JsonWebKeySetSchema,
    OAuth2Client: OAuth2ClientSchema,
    OAuth2ClientTokenLifespans: OAuth2ClientTokenLifespansSchema,
    OAuth2ConsentRequest: OAuth2ConsentRequestSchema,
    OAuth2ConsentRequestOpenIDConnectContext: OAuth2ConsentRequestOpenIDConnectContextSchema,
    OAuth2ConsentSession: OAuth2ConsentSessionSchema,
    OAuth2ConsentSessions: OAuth2ConsentSessionsSchema,
    OAuth2LoginRequest: OAuth2LoginRequestSchema,
    OAuth2LogoutRequest: OAuth2LogoutRequestSchema,
    OAuth2RedirectTo: OAuth2RedirectToSchema,
    RejectOAuth2Request: RejectOAuth2RequestSchema,
    TrustOAuth2JwtGrantIssuer: TrustOAuth2JwtGrantIssuerSchema,
    TrustedOAuth2JwtGrantIssuer: TrustedOAuth2JwtGrantIssuerSchema,
    TrustedOAuth2JwtGrantIssuers: TrustedOAuth2JwtGrantIssuersSchema,
    TrustedOAuth2JwtGrantJsonWebKey: TrustedOAuth2JwtGrantJsonWebKeySchema,
  })
  .get('/admin/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listOAuth2ClientsQuery,
    response: { 200: AdminModel.listOAuth2ClientsResponse200, default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'List OAuth 2.0 Clients',
      description:
        'This endpoint lists all clients in the database, and never returns client secrets.\nAs a default it lists the first 100 clients.',
      operationId: 'listOAuth2Clients',
    },
  })
  .post('/admin/clients', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuth2Client',
    response: { 201: 'OAuth2Client', 400: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Create OAuth 2.0 Client',
      description:
        'Create a new OAuth 2.0 client. If you pass `client_secret` the secret is used, otherwise a random secret\nis generated. The secret is echoed in the response. It is not possible to retrieve it later on.',
      operationId: 'createOAuth2Client',
    },
  })
  .get('/admin/clients/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getOAuth2ClientParams,
    response: { 200: 'OAuth2Client', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Get an OAuth 2.0 Client',
      description:
        'Get an OAuth 2.0 client by its ID. This endpoint never returns the client secret.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'getOAuth2Client',
    },
  })
  .put('/admin/clients/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.setOAuth2ClientParams,
    body: 'OAuth2Client',
    response: {
      200: 'OAuth2Client',
      400: 'ErrorOAuth2',
      404: 'ErrorOAuth2',
      default: 'ErrorOAuth2',
    },
    detail: {
      tags: ['oAuth2'],
      summary: 'Set OAuth 2.0 Client',
      description:
        'Replaces an existing OAuth 2.0 Client with the payload you send. If you pass `client_secret` the secret is used,\notherwise the existing secret is used. Rotated secrets will be cleared if you pass a new `client_secret`.\n\nIf set, the secret is echoed in the response. It is not possible to retrieve it later on.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'setOAuth2Client',
    },
  })
  .delete('/admin/clients/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteOAuth2ClientParams,
    response: { 204: t.Void(), default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Delete OAuth 2.0 Client',
      description:
        'Delete an existing OAuth 2.0 Client by its ID.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.\n\nMake sure that this endpoint is well protected and only callable by first-party components.',
      operationId: 'deleteOAuth2Client',
    },
  })
  .patch('/admin/clients/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.patchOAuth2ClientParams,
    body: 'JsonPatchDocument',
    response: { 200: 'OAuth2Client', 404: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Patch OAuth 2.0 Client',
      description:
        'Patch an existing OAuth 2.0 Client using JSON Patch. If you update\n`client_secret`, the secret will be updated and returned via the API. This is\nthe only time you will be able to retrieve the client secret. Passing a new\n`client_secret` will clear all rotated secrets.\n\nTo perform a seamless client secret rotation, use the `rotateOAuth2ClientSecret` endpoint instead.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
      operationId: 'patchOAuth2Client',
    },
  })
  .put('/admin/clients/:id/lifespans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.setOAuth2ClientLifespansParams,
    body: 'OAuth2ClientTokenLifespans',
    response: { 200: 'OAuth2Client', default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Set OAuth2 Client Token Lifespans',
      description:
        'Set lifespans of different token types issued for this OAuth 2.0 client. Does not modify other fields.',
      operationId: 'setOAuth2ClientLifespans',
    },
  })
  .post('/admin/clients/:id/secrets/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.rotateOAuth2ClientSecretParams,
    response: { 200: 'OAuth2Client', 404: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Rotate OAuth 2.0 Client Secret',
      description:
        "Rotates an OAuth 2.0 client's secrets. The old secret will remain valid for\nauthentication, allowing for zero-downtime secret rotations. A new secret\nwill be generated and returned in the response.\n\nUp to five rotated secrets are retained. Use the\n`deleteRotatedOAuth2ClientSecrets` endpoint to remove old rotated secrets\nwhen they are no longer needed.",
      operationId: 'rotateOAuth2ClientSecret',
    },
  })
  .delete('/admin/clients/:id/secrets/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteRotatedOAuth2ClientSecretsParams,
    response: { 200: 'OAuth2Client', 404: 'ErrorOAuth2', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Delete Rotated OAuth 2.0 Client Secrets',
      description:
        'Removes all rotated secrets from an OAuth 2.0 client. This should be called after all services\nhave been updated to use the new secret and the old secrets are no longer needed.',
      operationId: 'deleteRotatedOAuth2ClientSecrets',
    },
  })
  .get('/admin/keys/:set', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getJsonWebKeySetParams,
    response: { 200: 'JsonWebKeySet', default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Retrieve a JSON Web Key Set',
      description:
        'This endpoint can be used to retrieve JWK Sets stored in ORY Hydra.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'getJsonWebKeySet',
    },
  })
  .put('/admin/keys/:set', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.setJsonWebKeySetParams,
    body: 'JsonWebKeySet',
    response: { 200: 'JsonWebKeySet', default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Update a JSON Web Key Set',
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nThis operation replaces the entire JSON Web Key Set: keys that exist in the set but are not part of the request body are deleted. To add a newly generated key to the set while keeping the existing keys, use the `createJsonWebKeySet` operation (`POST /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'setJsonWebKeySet',
    },
  })
  .post('/admin/keys/:set', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.createJsonWebKeySetParams,
    body: 'CreateJsonWebKeySet',
    response: { 201: 'JsonWebKeySet', default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Create JSON Web Key',
      description:
        'This endpoint is capable of generating JSON Web Key Sets for you. There are different strategies available, such as symmetric cryptographic keys (HS256, HS512) and asymmetric cryptographic keys (RS256, ECDSA). If the specified JSON Web Key Set does not exist, it will be created.\n\nIf the set already exists, the newly generated key is added to it and all existing keys are kept. This allows you to rotate keys: tokens signed with an older key in the set remain verifiable. Exception: when Ory Hydra is configured to use a Hardware Security Module (HSM), generating a key replaces the set, which then contains only the new key. To replace a set and all of its keys instead, use the `setJsonWebKeySet` operation (`PUT /admin/keys/{set}`).\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'createJsonWebKeySet',
    },
  })
  .delete('/admin/keys/:set', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteJsonWebKeySetParams,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Delete JSON Web Key Set',
      description:
        'Use this endpoint to delete a complete JSON Web Key Set and all the keys in that set.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'deleteJsonWebKeySet',
    },
  })
  .get('/admin/keys/:set/:kid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getJsonWebKeyParams,
    response: { 200: 'JsonWebKeySet', default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Get JSON Web Key',
      description:
        'This endpoint returns a singular JSON Web Key contained in a set. It is identified by the set and the specific key ID (kid).',
      operationId: 'getJsonWebKey',
    },
  })
  .put('/admin/keys/:set/:kid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.setJsonWebKeyParams,
    body: 'JsonWebKey',
    response: { 200: 'JsonWebKey', default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Set JSON Web Key',
      description:
        'Use this method if you do not want to let Hydra generate the JWKs for you, but instead save your own.\n\nWarning: the key is created or updated under the `kid` given in the request body. The `{kid}` path parameter exists for historical reasons only: it is ignored and not validated against the body.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A JWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses this functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens), and allows storing user-defined keys as well.',
      operationId: 'setJsonWebKey',
    },
  })
  .delete('/admin/keys/:set/:kid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteJsonWebKeyParams,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['jwk'],
      summary: 'Delete JSON Web Key',
      description:
        'Use this endpoint to delete a single JSON Web Key.\n\nA JSON Web Key (JWK) is a JavaScript Object Notation (JSON) data structure that represents a cryptographic key. A\nJWK Set is a JSON data structure that represents a set of JWKs. A JSON Web Key is identified by its set and key id. ORY Hydra uses\nthis functionality to store cryptographic keys used for TLS and JSON Web Tokens (such as OpenID Connect ID tokens),\nand allows storing user-defined keys as well.',
      operationId: 'deleteJsonWebKey',
    },
  })
  .get('/admin/oauth2/auth/requests/consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getOAuth2ConsentRequestQuery,
    response: { 200: 'OAuth2ConsentRequest', 410: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'getOAuth2ConsentRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/consent/accept', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.acceptOAuth2ConsentRequestQuery,
    body: 'AcceptOAuth2ConsentRequest',
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider includes additional information, such as session data for access and ID tokens, and if the\nconsent request should be used as basis for future requests.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'acceptOAuth2ConsentRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/consent/reject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.rejectOAuth2ConsentRequestQuery,
    body: 'RejectOAuth2Request',
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Consent Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell Ory now about it. If the subject authenticated, he/she must now be asked if\nthe OAuth 2.0 Client which initiated the flow should be allowed to access the resources on the subject's behalf.\n\nThe consent challenge is appended to the consent provider's URL to which the subject's user-agent (browser) is redirected to. The consent\nprovider uses that challenge to fetch information on the OAuth2 request and then tells Ory if the subject accepted\nor rejected the request.\n\nThis endpoint tells Ory that the subject has not authorized the OAuth 2.0 client to access resources on his/her behalf.\nThe consent provider must include a reason why the consent was not granted.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.\n\nThe default consent provider is available via the Ory Managed Account Experience. To customize the consent provider, please\nhead over to the OAuth 2.0 documentation.",
      operationId: 'rejectOAuth2ConsentRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/device/accept', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.acceptUserCodeRequestQuery,
    body: 'AcceptDeviceUserCodeRequest',
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Accepts a device grant user_code request',
      description: 'Accepts a device grant user_code request',
      operationId: 'acceptUserCodeRequest',
    },
  })
  .get('/admin/oauth2/auth/requests/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getOAuth2LoginRequestQuery,
    response: { 200: 'OAuth2LoginRequest', 410: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Login Request',
      description:
        'When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nPer default, the login provider is Ory itself. You may use a different login provider which needs to be a web-app\nyou write and host, and it must be able to authenticate ("show the subject a login screen")\na subject (in OAuth2 the proper name for subject is "resource owner").\n\nThe authentication challenge is appended to the login provider URL to which the subject\'s user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.',
      operationId: 'getOAuth2LoginRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/login/accept', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.acceptOAuth2LoginRequestQuery,
    body: 'AcceptOAuth2LoginRequest',
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Login Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has successfully authenticated and includes additional information such as\nthe subject's ID and if Ory should remember the subject's subject agent for future authentication attempts by setting\na cookie.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      operationId: 'acceptOAuth2LoginRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/login/reject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.rejectOAuth2LoginRequestQuery,
    body: 'RejectOAuth2Request',
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Login Request',
      description:
        "When an authorization code, hybrid, or implicit OAuth 2.0 Flow is initiated, Ory asks the login provider\nto authenticate the subject and then tell the Ory OAuth2 Service about it.\n\nThe authentication challenge is appended to the login provider URL to which the subject's user-agent (browser) is redirected to. The login\nprovider uses that challenge to fetch information on the OAuth2 request and then accept or reject the requested authentication process.\n\nThis endpoint tells Ory that the subject has not authenticated and includes a reason why the authentication\nwas denied.\n\nThe response contains a redirect URL which the login provider should redirect the user-agent to.",
      operationId: 'rejectOAuth2LoginRequest',
    },
  })
  .get('/admin/oauth2/auth/requests/logout', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getOAuth2LogoutRequestQuery,
    response: { 200: 'OAuth2LogoutRequest', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Get OAuth 2.0 Session Logout Request',
      description: 'Use this endpoint to fetch an Ory OAuth 2.0 logout request.',
      operationId: 'getOAuth2LogoutRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/logout/accept', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.acceptOAuth2LogoutRequestQuery,
    response: { 200: 'OAuth2RedirectTo', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Accept OAuth 2.0 Session Logout Request',
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to confirm that logout request.\n\nThe response contains a redirect URL which the consent provider should redirect the user-agent to.',
      operationId: 'acceptOAuth2LogoutRequest',
    },
  })
  .put('/admin/oauth2/auth/requests/logout/reject', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.rejectOAuth2LogoutRequestQuery,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Reject OAuth 2.0 Session Logout Request',
      description:
        'When a user or an application requests Ory OAuth 2.0 to remove the session state of a subject, this endpoint is used to deny that logout request.\nNo HTTP request body is required.\n\nThe response is empty as the logout provider has to chose what action to perform next.',
      operationId: 'rejectOAuth2LogoutRequest',
    },
  })
  .get('/admin/oauth2/auth/sessions/consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listOAuth2ConsentSessionsQuery,
    response: { 200: 'OAuth2ConsentSessions', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'List OAuth 2.0 Consent Sessions of a Subject',
      description:
        "This endpoint lists all subject's granted consent sessions, including client and granted scope.\nIf the subject is unknown or has not granted any consent sessions yet, the endpoint returns an\nempty JSON array with status code 200 OK.",
      operationId: 'listOAuth2ConsentSessions',
    },
  })
  .delete('/admin/oauth2/auth/sessions/consent', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.revokeOAuth2ConsentSessionsQuery,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Revoke OAuth 2.0 Consent Sessions of a Subject',
      description:
        "This endpoint revokes a subject's granted consent sessions and invalidates all\nassociated OAuth 2.0 Access Tokens. You may also only revoke sessions for a specific OAuth 2.0 Client ID.",
      operationId: 'revokeOAuth2ConsentSessions',
    },
  })
  .delete('/admin/oauth2/auth/sessions/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.revokeOAuth2LoginSessionsQuery,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Revokes OAuth 2.0 Login Sessions by either a Subject or a SessionID',
      description:
        'This endpoint invalidates authentication sessions. After revoking the authentication session(s), the subject\nhas to re-authenticate at the Ory OAuth2 Provider. This endpoint does not invalidate any tokens.\n\nIf you send the subject in a query param, all authentication sessions that belong to that subject are revoked.\nNo OpenID Connect Front- or Back-channel logout is performed in this case.\n\nAlternatively, you can send a SessionID via `sid` query param, in which case, only the session that is connected\nto that SessionID is revoked. OpenID Connect Back-channel logout is performed in this case.\n\nWhen using Ory for the identity provider, the login provider will also invalidate the session cookie.',
      operationId: 'revokeOAuth2LoginSessions',
    },
  })
  .post('/admin/oauth2/introspect', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.introspectOAuth2TokenBody,
    response: { 200: 'IntrospectedOAuth2Token', default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Introspect OAuth2 Access and Refresh Tokens',
      description:
        'The introspection endpoint allows to check if a token (both refresh and access) is active or not. An active token\nis neither expired nor revoked. If a token is active, additional information on the token will be included. You can\nset additional data for a token by setting `session.access_token` during the consent flow.',
      operationId: 'introspectOAuth2Token',
    },
  })
  .delete('/admin/oauth2/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.deleteOAuth2TokenQuery,
    response: { 204: t.Void(), default: 'ErrorOAuth2' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Delete OAuth 2.0 Access Tokens from specific OAuth 2.0 Client',
      description:
        'This endpoint deletes OAuth2 access tokens issued to an OAuth 2.0 Client from the database.',
      operationId: 'deleteOAuth2Token',
    },
  })
  .get('/admin/trust/grants/jwt-bearer/issuers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listTrustedOAuth2JwtGrantIssuersQuery,
    response: { 200: 'TrustedOAuth2JwtGrantIssuers', default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'List Trusted OAuth2 JWT Bearer Grant Type Issuers',
      description: 'Use this endpoint to list all trusted JWT Bearer Grant Type Issuers.',
      operationId: 'listTrustedOAuth2JwtGrantIssuers',
    },
  })
  .post('/admin/trust/grants/jwt-bearer/issuers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TrustOAuth2JwtGrantIssuer',
    response: { 201: 'TrustedOAuth2JwtGrantIssuer', default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Trust OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to establish a trust relationship for a JWT issuer\nto perform JSON Web Token (JWT) Profile for OAuth 2.0 Client Authentication\nand Authorization Grants [RFC7523](https://datatracker.ietf.org/doc/html/rfc7523).',
      operationId: 'trustOAuth2JwtGrantIssuer',
    },
  })
  .get('/admin/trust/grants/jwt-bearer/issuers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getTrustedOAuth2JwtGrantIssuerParams,
    response: { 200: 'TrustedOAuth2JwtGrantIssuer', default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Get Trusted OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to get a trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.',
      operationId: 'getTrustedOAuth2JwtGrantIssuer',
    },
  })
  .delete('/admin/trust/grants/jwt-bearer/issuers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteTrustedOAuth2JwtGrantIssuerParams,
    response: { 204: t.Void(), default: 'GenericError' },
    detail: {
      tags: ['oAuth2'],
      summary: 'Delete Trusted OAuth2 JWT Bearer Grant Type Issuer',
      description:
        'Use this endpoint to delete trusted JWT Bearer Grant Type Issuer. The ID is the one returned when you\ncreated the trust relationship.\n\nOnce deleted, the associated issuer will no longer be able to perform the JSON Web Token (JWT) Profile\nfor OAuth 2.0 Client Authentication and Authorization Grant.',
      operationId: 'deleteTrustedOAuth2JwtGrantIssuer',
    },
  })

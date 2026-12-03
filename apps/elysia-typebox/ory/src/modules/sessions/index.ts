import { Elysia, t } from 'elysia'
import {
  JSONRawMessageSchema,
  NullTime2Schema,
  NullUUIDSchema,
  AuthenticatorAssuranceLevelSchema,
  ContinueWithSchema,
  ContinueWithDeviceAuthnPinEntryUiSchema,
  ContinueWithDeviceAuthnPinEntryUiDataSchema,
  ContinueWithRecoveryUiSchema,
  ContinueWithRecoveryUiFlowSchema,
  ContinueWithRedirectBrowserToSchema,
  ContinueWithSetOrySessionTokenSchema,
  ContinueWithSettingsUiSchema,
  ContinueWithSettingsUiFlowSchema,
  ContinueWithVerificationUiSchema,
  ContinueWithVerificationUiFlowSchema,
  DeleteMySessionsCountSchema,
  ErrorGenericSchema,
  GenericErrorSchema,
  IdentitySchema,
  IdentityCredentialsSchema,
  IdentityTraitsSchema,
  IdentityVerifiableAddressStatusSchema,
  NullJsonRawMessageSchema,
  RecoveryIdentityAddressSchema,
  SessionSchema,
  SessionAuthenticationMethodSchema,
  SessionAuthenticationMethodsSchema,
  SessionDeviceSchema,
  SuccessfulNativeLoginSchema,
  VerifiableIdentityAddressSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    JSONRawMessage: JSONRawMessageSchema,
    NullTime2: NullTime2Schema,
    NullUUID: NullUUIDSchema,
    AuthenticatorAssuranceLevel: AuthenticatorAssuranceLevelSchema,
    ContinueWith: ContinueWithSchema,
    ContinueWithDeviceAuthnPinEntryUi: ContinueWithDeviceAuthnPinEntryUiSchema,
    ContinueWithDeviceAuthnPinEntryUiData: ContinueWithDeviceAuthnPinEntryUiDataSchema,
    ContinueWithRecoveryUi: ContinueWithRecoveryUiSchema,
    ContinueWithRecoveryUiFlow: ContinueWithRecoveryUiFlowSchema,
    ContinueWithRedirectBrowserTo: ContinueWithRedirectBrowserToSchema,
    ContinueWithSetOrySessionToken: ContinueWithSetOrySessionTokenSchema,
    ContinueWithSettingsUi: ContinueWithSettingsUiSchema,
    ContinueWithSettingsUiFlow: ContinueWithSettingsUiFlowSchema,
    ContinueWithVerificationUi: ContinueWithVerificationUiSchema,
    ContinueWithVerificationUiFlow: ContinueWithVerificationUiFlowSchema,
    DeleteMySessionsCount: DeleteMySessionsCountSchema,
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    Identity: IdentitySchema,
    IdentityCredentials: IdentityCredentialsSchema,
    IdentityTraits: IdentityTraitsSchema,
    IdentityVerifiableAddressStatus: IdentityVerifiableAddressStatusSchema,
    NullJsonRawMessage: NullJsonRawMessageSchema,
    RecoveryIdentityAddress: RecoveryIdentityAddressSchema,
    Session: SessionSchema,
    SessionAuthenticationMethod: SessionAuthenticationMethodSchema,
    SessionAuthenticationMethods: SessionAuthenticationMethodsSchema,
    SessionDevice: SessionDeviceSchema,
    SuccessfulNativeLogin: SuccessfulNativeLoginSchema,
    VerifiableIdentityAddress: VerifiableIdentityAddressSchema,
  })
  .get('/sessions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.listMySessionsQuery,
    headers: SessionsModel.listMySessionsHeaders,
    response: {
      200: SessionsModel.listMySessionsResponse200,
      400: 'ErrorGeneric',
      401: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get My Active Sessions',
      description:
        'This endpoints returns all other active sessions that belong to the logged-in user.\nThe current session can be retrieved by calling the `/sessions/whoami` endpoint.',
      operationId: 'listMySessions',
    },
  })
  .delete('/sessions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SessionsModel.disableMyOtherSessionsHeaders,
    response: {
      200: 'DeleteMySessionsCount',
      400: 'ErrorGeneric',
      401: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Disable my other sessions',
      description:
        'Calling this endpoint invalidates all except the current session that belong to the logged-in user.\nSession data are not deleted.',
      operationId: 'disableMyOtherSessions',
    },
  })
  .get('/sessions/token-exchange', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.exchangeSessionTokenQuery,
    response: {
      200: 'SuccessfulNativeLogin',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      410: 'ErrorGeneric',
      422: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Exchange Session Token',
      operationId: 'exchangeSessionToken',
    },
  })
  .get('/sessions/whoami', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.toSessionQuery,
    headers: SessionsModel.toSessionHeaders,
    response: { 200: 'Session', 401: 'ErrorGeneric', 403: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Check Who the Current HTTP Session Belongs To',
      description:
        'Uses the HTTP Headers in the GET request to determine (e.g. by using checking the cookies) who is authenticated.\nReturns a session object in the body or 401 if the credentials are invalid or no credentials were sent.\nWhen the request it successful it adds the user ID to the \'X-Kratos-Authenticated-Identity-Id\' header\nin the response.\n\nIf you call this endpoint from a server-side application, you must forward the HTTP Cookie Header to this endpoint:\n\n```js\npseudo-code example\nrouter.get(\'/protected-endpoint\', async function (req, res) {\nconst session = await client.toSession(undefined, req.header(\'cookie\'))\n\nconsole.log(session)\n})\n```\n\nWhen calling this endpoint from a non-browser application (e.g. mobile app) you must include the session token:\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token")\n\nconsole.log(session)\n```\n\nWhen using a token template, the token is included in the `tokenized` field of the session.\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token", { tokenize_as: "example-jwt-template" })\n\nconsole.log(session.tokenized) // The JWT\n```\n\nDepending on your configuration this endpoint might return a 403 status code if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nThis endpoint is useful for:\n\nAJAX calls. Remember to send credentials and set up CORS correctly!\nReverse proxies and API Gateways\nServer-side calls - use the `X-Session-Token` header!\n\nThis endpoint authenticates users by checking:\n\nif the `Cookie` HTTP header was set containing an Ory Kratos Session Cookie;\nif the `Authorization: bearer <ory-session-token>` HTTP header was set with a valid Ory Kratos Session Token;\nif the `X-Session-Token` HTTP header was set with a valid Ory Kratos Session Token.\n\nIf none of these headers are set or the cookie or token are invalid, the endpoint returns a HTTP 401 status code.\n\nAs explained above, this request may fail due to several reasons. The `error.id` can be one of:\n\n`session_inactive`: No active session was found in the request (e.g. no Ory Session Cookie / Ory Session Token).\n`session_aal2_required`: An active session was found but it does not fulfil the Authenticator Assurance Level, implying that the session must (e.g.) authenticate the second factor.',
      operationId: 'toSession',
    },
  })
  .delete('/sessions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.disableMySessionParams,
    headers: SessionsModel.disableMySessionHeaders,
    response: { 204: t.Void(), 400: 'ErrorGeneric', 401: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Disable one of my sessions',
      description:
        'Calling this endpoint invalidates the specified session. The current session cannot be revoked.\nSession data are not deleted.',
      operationId: 'disableMySession',
    },
  })

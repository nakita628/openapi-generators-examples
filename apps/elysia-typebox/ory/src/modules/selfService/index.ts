import { Elysia, t } from 'elysia'
import {
  IDSchema,
  JSONRawMessageSchema,
  NullTime2Schema,
  NullUUIDSchema,
  OAuth2ClientSchema,
  OAuth2ConsentRequestOpenIDConnectContextSchema,
  OAuth2LoginRequestSchema,
  ProviderSchema,
  UpdateFedcmFlowBodySchema,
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
  CreateFedcmFlowResponseSchema,
  ErrorBrowserLocationChangeRequiredSchema,
  ErrorGenericSchema,
  FlowErrorSchema,
  GenericErrorSchema,
  IdentitySchema,
  IdentityCredentialsSchema,
  IdentityTraitsSchema,
  IdentityVerifiableAddressStatusSchema,
  LoginFlowSchema,
  LoginFlowTestContextSchema,
  LoginFlowTestDebugPayloadSchema,
  LoginFlowTestSchemaValidationErrorSchema,
  LoginFlowTestStepErrorSchema,
  LogoutFlowSchema,
  NullJsonRawMessageSchema,
  PerformNativeLogoutBodySchema,
  RecoveryFlowSchema,
  RecoveryIdentityAddressSchema,
  RegistrationFlowSchema,
  SelfServiceFlowTypeSchema,
  SessionSchema,
  SessionAuthenticationMethodSchema,
  SessionAuthenticationMethodsSchema,
  SessionDeviceSchema,
  SettingsFlowSchema,
  SuccessfulNativeLoginSchema,
  SuccessfulNativeRegistrationSchema,
  UiContainerSchema,
  UiNodeSchema,
  UiNodeAnchorAttributesSchema,
  UiNodeAttributesSchema,
  UiNodeDivisionAttributesSchema,
  UiNodeImageAttributesSchema,
  UiNodeInputAttributesSchema,
  UiNodeInputAttributesOptionSchema,
  UiNodeMetaSchema,
  UiNodeScriptAttributesSchema,
  UiNodeTextAttributesSchema,
  UiNodesSchema,
  UiTextSchema,
  UiTextsSchema,
  UpdateLoginFlowBodySchema,
  UpdateLoginFlowWithCodeMethodSchema,
  UpdateLoginFlowWithIdentifierFirstMethodSchema,
  UpdateLoginFlowWithLookupSecretMethodSchema,
  UpdateLoginFlowWithOidcMethodSchema,
  UpdateLoginFlowWithPasskeyMethodSchema,
  UpdateLoginFlowWithPasswordMethodSchema,
  UpdateLoginFlowWithSamlMethodSchema,
  UpdateLoginFlowWithTotpMethodSchema,
  UpdateLoginFlowWithWebAuthnMethodSchema,
  UpdateRecoveryFlowBodySchema,
  UpdateRecoveryFlowWithCodeMethodSchema,
  UpdateRecoveryFlowWithLinkMethodSchema,
  UpdateRegistrationFlowBodySchema,
  UpdateRegistrationFlowWithCodeMethodSchema,
  UpdateRegistrationFlowWithOidcMethodSchema,
  UpdateRegistrationFlowWithPasskeyMethodSchema,
  UpdateRegistrationFlowWithPasswordMethodSchema,
  UpdateRegistrationFlowWithProfileMethodSchema,
  UpdateRegistrationFlowWithSamlMethodSchema,
  UpdateRegistrationFlowWithWebAuthnMethodSchema,
  UpdateSettingsFlowBodySchema,
  UpdateSettingsFlowWithLookupMethodSchema,
  UpdateSettingsFlowWithOidcMethodSchema,
  UpdateSettingsFlowWithPasskeyMethodSchema,
  UpdateSettingsFlowWithPasswordMethodSchema,
  UpdateSettingsFlowWithProfileMethodSchema,
  UpdateSettingsFlowWithSamlMethodSchema,
  UpdateSettingsFlowWithTotpMethodSchema,
  UpdateSettingsFlowWithWebAuthnMethodSchema,
  UpdateVerificationFlowBodySchema,
  UpdateVerificationFlowWithCodeMethodSchema,
  UpdateVerificationFlowWithLinkMethodSchema,
  VerifiableIdentityAddressSchema,
  VerificationFlowSchema,
} from '../../components/schemas'
import { SelfServiceModel } from './model'

export const selfService = new Elysia()
  .model({
    ID: IDSchema,
    JSONRawMessage: JSONRawMessageSchema,
    NullTime2: NullTime2Schema,
    NullUUID: NullUUIDSchema,
    OAuth2Client: OAuth2ClientSchema,
    OAuth2ConsentRequestOpenIDConnectContext: OAuth2ConsentRequestOpenIDConnectContextSchema,
    OAuth2LoginRequest: OAuth2LoginRequestSchema,
    Provider: ProviderSchema,
    UpdateFedcmFlowBody: UpdateFedcmFlowBodySchema,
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
    CreateFedcmFlowResponse: CreateFedcmFlowResponseSchema,
    ErrorBrowserLocationChangeRequired: ErrorBrowserLocationChangeRequiredSchema,
    ErrorGeneric: ErrorGenericSchema,
    FlowError: FlowErrorSchema,
    GenericError: GenericErrorSchema,
    Identity: IdentitySchema,
    IdentityCredentials: IdentityCredentialsSchema,
    IdentityTraits: IdentityTraitsSchema,
    IdentityVerifiableAddressStatus: IdentityVerifiableAddressStatusSchema,
    LoginFlow: LoginFlowSchema,
    LoginFlowTestContext: LoginFlowTestContextSchema,
    LoginFlowTestDebugPayload: LoginFlowTestDebugPayloadSchema,
    LoginFlowTestSchemaValidationError: LoginFlowTestSchemaValidationErrorSchema,
    LoginFlowTestStepError: LoginFlowTestStepErrorSchema,
    LogoutFlow: LogoutFlowSchema,
    NullJsonRawMessage: NullJsonRawMessageSchema,
    PerformNativeLogoutBody: PerformNativeLogoutBodySchema,
    RecoveryFlow: RecoveryFlowSchema,
    RecoveryIdentityAddress: RecoveryIdentityAddressSchema,
    RegistrationFlow: RegistrationFlowSchema,
    SelfServiceFlowType: SelfServiceFlowTypeSchema,
    Session: SessionSchema,
    SessionAuthenticationMethod: SessionAuthenticationMethodSchema,
    SessionAuthenticationMethods: SessionAuthenticationMethodsSchema,
    SessionDevice: SessionDeviceSchema,
    SettingsFlow: SettingsFlowSchema,
    SuccessfulNativeLogin: SuccessfulNativeLoginSchema,
    SuccessfulNativeRegistration: SuccessfulNativeRegistrationSchema,
    UiContainer: UiContainerSchema,
    UiNode: UiNodeSchema,
    UiNodeAnchorAttributes: UiNodeAnchorAttributesSchema,
    UiNodeAttributes: UiNodeAttributesSchema,
    UiNodeDivisionAttributes: UiNodeDivisionAttributesSchema,
    UiNodeImageAttributes: UiNodeImageAttributesSchema,
    UiNodeInputAttributes: UiNodeInputAttributesSchema,
    UiNodeInputAttributesOption: UiNodeInputAttributesOptionSchema,
    UiNodeMeta: UiNodeMetaSchema,
    UiNodeScriptAttributes: UiNodeScriptAttributesSchema,
    UiNodeTextAttributes: UiNodeTextAttributesSchema,
    UiNodes: UiNodesSchema,
    UiText: UiTextSchema,
    UiTexts: UiTextsSchema,
    UpdateLoginFlowBody: UpdateLoginFlowBodySchema,
    UpdateLoginFlowWithCodeMethod: UpdateLoginFlowWithCodeMethodSchema,
    UpdateLoginFlowWithIdentifierFirstMethod: UpdateLoginFlowWithIdentifierFirstMethodSchema,
    UpdateLoginFlowWithLookupSecretMethod: UpdateLoginFlowWithLookupSecretMethodSchema,
    UpdateLoginFlowWithOidcMethod: UpdateLoginFlowWithOidcMethodSchema,
    UpdateLoginFlowWithPasskeyMethod: UpdateLoginFlowWithPasskeyMethodSchema,
    UpdateLoginFlowWithPasswordMethod: UpdateLoginFlowWithPasswordMethodSchema,
    UpdateLoginFlowWithSamlMethod: UpdateLoginFlowWithSamlMethodSchema,
    UpdateLoginFlowWithTotpMethod: UpdateLoginFlowWithTotpMethodSchema,
    UpdateLoginFlowWithWebAuthnMethod: UpdateLoginFlowWithWebAuthnMethodSchema,
    UpdateRecoveryFlowBody: UpdateRecoveryFlowBodySchema,
    UpdateRecoveryFlowWithCodeMethod: UpdateRecoveryFlowWithCodeMethodSchema,
    UpdateRecoveryFlowWithLinkMethod: UpdateRecoveryFlowWithLinkMethodSchema,
    UpdateRegistrationFlowBody: UpdateRegistrationFlowBodySchema,
    UpdateRegistrationFlowWithCodeMethod: UpdateRegistrationFlowWithCodeMethodSchema,
    UpdateRegistrationFlowWithOidcMethod: UpdateRegistrationFlowWithOidcMethodSchema,
    UpdateRegistrationFlowWithPasskeyMethod: UpdateRegistrationFlowWithPasskeyMethodSchema,
    UpdateRegistrationFlowWithPasswordMethod: UpdateRegistrationFlowWithPasswordMethodSchema,
    UpdateRegistrationFlowWithProfileMethod: UpdateRegistrationFlowWithProfileMethodSchema,
    UpdateRegistrationFlowWithSamlMethod: UpdateRegistrationFlowWithSamlMethodSchema,
    UpdateRegistrationFlowWithWebAuthnMethod: UpdateRegistrationFlowWithWebAuthnMethodSchema,
    UpdateSettingsFlowBody: UpdateSettingsFlowBodySchema,
    UpdateSettingsFlowWithLookupMethod: UpdateSettingsFlowWithLookupMethodSchema,
    UpdateSettingsFlowWithOidcMethod: UpdateSettingsFlowWithOidcMethodSchema,
    UpdateSettingsFlowWithPasskeyMethod: UpdateSettingsFlowWithPasskeyMethodSchema,
    UpdateSettingsFlowWithPasswordMethod: UpdateSettingsFlowWithPasswordMethodSchema,
    UpdateSettingsFlowWithProfileMethod: UpdateSettingsFlowWithProfileMethodSchema,
    UpdateSettingsFlowWithSamlMethod: UpdateSettingsFlowWithSamlMethodSchema,
    UpdateSettingsFlowWithTotpMethod: UpdateSettingsFlowWithTotpMethodSchema,
    UpdateSettingsFlowWithWebAuthnMethod: UpdateSettingsFlowWithWebAuthnMethodSchema,
    UpdateVerificationFlowBody: UpdateVerificationFlowBodySchema,
    UpdateVerificationFlowWithCodeMethod: UpdateVerificationFlowWithCodeMethodSchema,
    UpdateVerificationFlowWithLinkMethod: UpdateVerificationFlowWithLinkMethodSchema,
    VerifiableIdentityAddress: VerifiableIdentityAddressSchema,
    VerificationFlow: VerificationFlowSchema,
  })
  .get('/self-service/errors', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getFlowErrorQuery,
    response: { 200: 'FlowError', 403: 'ErrorGeneric', 404: 'ErrorGeneric', 500: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Get User-Flow Errors',
      description:
        'This endpoint returns the error associated with a user-facing self service errors.\n\nThis endpoint supports stub values to help you implement the error UI:\n\n`?id=stub:500` - returns a stub 500 (Internal Server Error) error.\n\nMore information can be found at [Ory Kratos User User Facing Error Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-facing-errors).',
      operationId: 'getFlowError',
    },
  })
  .get('/self-service/fed-cm/parameters', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CreateFedcmFlowResponse', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Get FedCM Parameters',
      description:
        'This endpoint returns a list of all available FedCM providers. It is only supported on the Ory Network.',
      operationId: 'createFedcmFlow',
    },
  })
  .post('/self-service/fed-cm/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateFedcmFlowBody',
    response: {
      200: 'SuccessfulNativeLogin',
      303: t.Void(),
      400: 'LoginFlow',
      410: 'ErrorGeneric',
      422: 'ErrorBrowserLocationChangeRequired',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Submit a FedCM token',
      description:
        'Use this endpoint to submit a token from a FedCM provider through\n`navigator.credentials.get` and log the user in. The parameters from\n`navigator.credentials.get` must have come from `GET\nself-service/fed-cm/parameters`.',
      operationId: 'updateFedcmFlow',
    },
  })
  .post('/self-service/login', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateLoginFlowQuery,
    headers: SelfServiceModel.updateLoginFlowHeaders,
    body: 'UpdateLoginFlowBody',
    response: {
      200: 'SuccessfulNativeLogin',
      303: t.Void(),
      400: 'LoginFlow',
      410: 'ErrorGeneric',
      422: 'ErrorBrowserLocationChangeRequired',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Submit a Login Flow',
      description:
        'Use this endpoint to complete a login flow. This endpoint\nbehaves differently for API and browser flows.\n\nAPI flows expect `application/json` to be sent in the body and responds with\nHTTP 200 and a application/json body with the session token on success;\nHTTP 410 if the original flow expired with the appropriate error messages set and optionally a `use_flow_id` parameter in the body;\nHTTP 400 on form validation errors.\n\nBrowser flows expect a Content-Type of `application/x-www-form-urlencoded` or `application/json` to be sent in the body and respond with\na HTTP 303 redirect to the post/after login URL or the `return_to` value if it was set and if the login succeeded;\na HTTP 303 redirect to the login UI URL with the flow ID containing the validation errors otherwise.\n\nBrowser flows with an accept header of `application/json` will not redirect but instead respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\n\nIf this endpoint is called with `Accept: application/json` in the header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'updateLoginFlow',
    },
  })
  .get('/self-service/login/api', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createNativeLoginFlowQuery,
    headers: SelfServiceModel.createNativeLoginFlowHeaders,
    response: { 200: 'LoginFlow', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Login Flow for Native Apps',
      description:
        'This endpoint initiates a login flow for native apps that do not use a browser, such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error\nwill be returned unless the URL query parameter `?refresh=true` is set.\n\nTo fetch an existing login flow call `/self-service/login/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks, including CSRF login attacks.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`session_aal1_required`: Multi-factor auth (e.g. 2fa) was requested but the user has no session yet.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'createNativeLoginFlow',
    },
  })
  .get('/self-service/login/browser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserLoginFlowQuery,
    headers: SelfServiceModel.createBrowserLoginFlowHeaders,
    response: { 200: 'LoginFlow', 303: t.Void(), 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Login Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user login flow. This endpoint will set the appropriate\ncookies and anti-CSRF measures required for browser-based flows.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.login.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists already, the browser will be redirected to `urls.default_redirect_url` unless the query parameter\n`?refresh=true` was set.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`session_aal1_required`: Multi-factor auth (e.g. 2fa) was requested but the user has no session yet.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nThe optional query parameter login_challenge is set when using Kratos with\nHydra in an OAuth2 flow. See the oauth2_provider.url configuration\noption.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'createBrowserLoginFlow',
    },
  })
  .get('/self-service/login/flows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getLoginFlowQuery,
    headers: SelfServiceModel.getLoginFlowHeaders,
    response: {
      200: 'LoginFlow',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      410: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get Login Flow',
      description:
        "This endpoint returns a login flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/login', async function (req, res) {\nconst flow = await client.getLoginFlow(req.header('cookie'), req.query['flow'])\n\nres.render('login', flow)\n})\n```\n\nThis request may fail due to several reasons. The `error.id` can be one of:\n\n`session_already_available`: The user is already signed in.\n`self_service_flow_expired`: The flow is expired and you should request a new one.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      operationId: 'getLoginFlow',
    },
  })
  .delete('/self-service/login/test', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.deleteTestLoginFlowQuery,
    headers: SelfServiceModel.deleteTestLoginFlowHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorGeneric',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Delete a test OIDC login flow',
      description:
        'Deletes a dry-run OIDC test login flow. A flow whose debug payload has\nbeen captured requires the HMAC cookie set by the OIDC callback; a flow\nstill in the initial choose-method state is deletable with just the flow\nID (it carries no PII, and the admin may want to abandon it).',
      operationId: 'deleteTestLoginFlow',
    },
  })
  .get('/self-service/logout', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateLogoutFlowQuery,
    headers: SelfServiceModel.updateLogoutFlowHeaders,
    response: { 204: t.Void(), 303: t.Void(), default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Update Logout Flow',
      description:
        'This endpoint logs out an identity in a self-service manner.\n\nIf the `Accept` HTTP header is not set to `application/json`, the browser will be redirected (HTTP 303 See Other)\nto the `return_to` parameter of the initial request or fall back to `urls.default_return_to`.\n\nIf the `Accept` HTTP header is set to `application/json`, a 204 No Content response\nwill be sent on successful logout instead.\n\nThis endpoint is NOT INTENDED for API clients and only works\nwith browsers (Chrome, Firefox, ...). For API clients you can\ncall the `/self-service/logout/api` URL directly with the Ory Session Token.\n\nMore information can be found at [Ory Kratos User Logout Documentation](https://www.ory.com/docs/next/kratos/self-service/flows/user-logout).',
      operationId: 'updateLogoutFlow',
    },
  })
  .delete('/self-service/logout/api', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PerformNativeLogoutBody',
    response: { 204: t.Void(), 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Perform Logout for Native Apps',
      description:
        'Use this endpoint to log out an identity using an Ory Session Token. If the Ory Session Token was successfully\nrevoked, the server returns a 204 No Content response. A 204 No Content response is also sent when\nthe Ory Session Token has been revoked already before.\n\nIf the Ory Session Token is malformed or does not exist a 403 Forbidden response will be returned.\n\nThis endpoint does not remove any HTTP\nCookies - use the Browser-Based Self-Service Logout Flow instead.',
      operationId: 'performNativeLogout',
    },
  })
  .get('/self-service/logout/browser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserLogoutFlowQuery,
    headers: SelfServiceModel.createBrowserLogoutFlowHeaders,
    response: { 200: 'LogoutFlow', 400: 'ErrorGeneric', 401: 'ErrorGeneric', 500: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create a Logout URL for Browsers',
      description:
        'This endpoint initializes a browser-based user logout flow and a URL which can be used to log out the user.\n\nThis endpoint is NOT INTENDED for API clients and only works\nwith browsers (Chrome, Firefox, ...). For API clients you can\ncall the `/self-service/logout/api` URL directly with the Ory Session Token.\n\nThe URL is only valid for the currently signed in user. If no user is signed in, this endpoint returns\na 401 error.\n\nWhen calling this endpoint from a backend, please ensure to properly forward the HTTP cookies.',
      operationId: 'createBrowserLogoutFlow',
    },
  })
  .post('/self-service/recovery', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateRecoveryFlowQuery,
    headers: SelfServiceModel.updateRecoveryFlowHeaders,
    body: 'UpdateRecoveryFlowBody',
    response: {
      200: 'RecoveryFlow',
      303: t.Void(),
      400: 'RecoveryFlow',
      410: 'ErrorGeneric',
      422: 'ErrorBrowserLocationChangeRequired',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Update Recovery Flow',
      description:
        'Use this endpoint to update a recovery flow. This endpoint\nbehaves differently for API and browser flows and has several states:\n\n`choose_method` expects `flow` (in the URL query) and `email` (in the body) to be sent\nand works with API- and Browser-initiated flows.\nFor API clients and Browser clients with HTTP Header `Accept: application/json` it either returns a HTTP 200 OK when the form is valid and HTTP 400 OK when the form is invalid.\nand a HTTP 303 See Other redirect with a fresh recovery flow if the flow was otherwise invalid (e.g. expired).\nFor Browser clients without HTTP Header `Accept` or with `Accept: text/*` it returns a HTTP 303 See Other redirect to the Recovery UI URL with the Recovery Flow ID appended.\n`sent_email` is the success state after `choose_method` for the `link` method and allows the user to request another recovery email. It\nworks for both API and Browser-initiated flows and returns the same responses as the flow in `choose_method` state.\n`passed_challenge` expects a `token` to be sent in the URL query and given the nature of the flow ("sending a recovery link")\ndoes not have any API capabilities. The server responds with a HTTP 303 See Other redirect either to the Settings UI URL\n(if the link was valid) and instructs the user to update their password, or a redirect to the Recover UI URL with\na new Recovery Flow ID which contains an error message that the recovery link was invalid.\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      operationId: 'updateRecoveryFlow',
    },
  })
  .get('/self-service/recovery/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RecoveryFlow', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Recovery Flow for Native Apps',
      description:
        'This endpoint initiates a recovery flow for API clients such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error.\n\nOn an existing recovery flow, use the `getRecoveryFlow` API endpoint.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      operationId: 'createNativeRecoveryFlow',
    },
  })
  .get('/self-service/recovery/browser', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserRecoveryFlowQuery,
    response: { 200: 'RecoveryFlow', 303: t.Void(), 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Recovery Flow for Browsers',
      description:
        'This endpoint initializes a browser-based account recovery flow. Once initialized, the browser will be redirected to\n`selfservice.flows.recovery.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists, the browser is returned to the configured return URL.\n\nIf this endpoint is called via an AJAX request, the response contains the recovery flow without any redirects\nor a 400 bad request error if the user is already authenticated.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      operationId: 'createBrowserRecoveryFlow',
    },
  })
  .get('/self-service/recovery/flows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getRecoveryFlowQuery,
    headers: SelfServiceModel.getRecoveryFlowHeaders,
    response: {
      200: 'RecoveryFlow',
      404: 'ErrorGeneric',
      410: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get Recovery Flow',
      description:
        "This endpoint returns a recovery flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/recovery', async function (req, res) {\nconst flow = await client.getRecoveryFlow(req.header('Cookie'), req.query['flow'])\n\nres.render('recovery', flow)\n})\n```\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).",
      operationId: 'getRecoveryFlow',
    },
  })
  .post('/self-service/registration', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateRegistrationFlowQuery,
    headers: SelfServiceModel.updateRegistrationFlowHeaders,
    body: 'UpdateRegistrationFlowBody',
    response: {
      200: 'SuccessfulNativeRegistration',
      303: t.Void(),
      400: 'RegistrationFlow',
      410: 'ErrorGeneric',
      422: 'ErrorBrowserLocationChangeRequired',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Update Registration Flow',
      description:
        "Use this endpoint to complete a registration flow by sending an identity's traits and password. This endpoint\nbehaves differently for API and browser flows.\n\nAPI flows expect `application/json` to be sent in the body and respond with\nHTTP 200 and a application/json body with the created identity success - if the session hook is configured the\n`session` and `session_token` will also be included;\nHTTP 410 if the original flow expired with the appropriate error messages set and optionally a `use_flow_id` parameter in the body;\nHTTP 400 on form validation errors.\n\nBrowser flows expect a Content-Type of `application/x-www-form-urlencoded` or `application/json` to be sent in the body and respond with\na HTTP 303 redirect to the post/after registration URL or the `return_to` value if it was set and if the registration succeeded;\na HTTP 303 redirect to the registration UI URL with the flow ID containing the validation errors otherwise.\n\nBrowser flows with an accept header of `application/json` will not redirect but instead respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\n\nIf this endpoint is called with `Accept: application/json` in the header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      operationId: 'updateRegistrationFlow',
    },
  })
  .get('/self-service/registration/api', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createNativeRegistrationFlowQuery,
    response: { 200: 'RegistrationFlow', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Registration Flow for Native Apps',
      description:
        'This endpoint initiates a registration flow for API clients such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error\nwill be returned unless the URL query parameter `?refresh=true` is set.\n\nTo fetch an existing registration flow call `/self-service/registration/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'createNativeRegistrationFlow',
    },
  })
  .get('/self-service/registration/browser', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserRegistrationFlowQuery,
    response: { 200: 'RegistrationFlow', 303: t.Void(), default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Registration Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user registration flow. This endpoint will set the appropriate\ncookies and anti-CSRF measures required for browser-based flows.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.registration.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists already, the browser will be redirected to `urls.default_redirect_url`.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nIf this endpoint is called via an AJAX request, the response contains the registration flow without a redirect.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      operationId: 'createBrowserRegistrationFlow',
    },
  })
  .get('/self-service/registration/flows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getRegistrationFlowQuery,
    headers: SelfServiceModel.getRegistrationFlowHeaders,
    response: {
      200: 'RegistrationFlow',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      410: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get Registration Flow',
      description:
        "This endpoint returns a registration flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/registration', async function (req, res) {\nconst flow = await client.getRegistrationFlow(req.header('cookie'), req.query['flow'])\n\nres.render('registration', flow)\n})\n```\n\nThis request may fail due to several reasons. The `error.id` can be one of:\n\n`session_already_available`: The user is already signed in.\n`self_service_flow_expired`: The flow is expired and you should request a new one.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      operationId: 'getRegistrationFlow',
    },
  })
  .post('/self-service/settings', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateSettingsFlowQuery,
    headers: SelfServiceModel.updateSettingsFlowHeaders,
    body: 'UpdateSettingsFlowBody',
    response: {
      200: 'SettingsFlow',
      303: t.Void(),
      400: 'SettingsFlow',
      401: 'ErrorGeneric',
      403: 'ErrorGeneric',
      410: 'ErrorGeneric',
      422: 'ErrorBrowserLocationChangeRequired',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Complete Settings Flow',
      description:
        "Use this endpoint to complete a settings flow by sending an identity's updated password. This endpoint\nbehaves differently for API and browser flows.\n\nAPI-initiated flows expect `application/json` to be sent in the body and respond with\nHTTP 200 and an application/json body with the session token on success;\nHTTP 303 redirect to a fresh settings flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\nHTTP 401 when the endpoint is called without a valid session token.\nHTTP 403 when `selfservice.flows.settings.privileged_session_max_age` was reached or the session's AAL is too low.\nImplies that the user needs to re-authenticate.\n\nBrowser flows without HTTP Header `Accept` or with `Accept: text/*` respond with\na HTTP 303 redirect to the post/after settings URL or the `return_to` value if it was set and if the flow succeeded;\na HTTP 303 redirect to the Settings UI URL with the flow ID containing the validation errors otherwise.\na HTTP 303 redirect to the login endpoint when `selfservice.flows.settings.privileged_session_max_age` was reached or the session's AAL is too low.\n\nBrowser flows with HTTP Header `Accept: application/json` respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 401 when the endpoint is called without a valid session cookie.\nHTTP 403 when the page is accessed without a session cookie or the session's AAL is too low.\nHTTP 400 on form validation errors.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor (happens automatically for server-side browser flows) or change the configuration.\n\nIf this endpoint is called with a `Accept: application/json` HTTP header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_refresh_required`: The identity requested to change something that needs a privileged session. Redirect\nthe identity to the login init endpoint with query parameters `?refresh=true&return_to=<the-current-browser-url>`,\nor initiate a refresh login flow otherwise.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The flow was interrupted with `session_refresh_required` but apparently some other\nidentity logged in instead.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).",
      operationId: 'updateSettingsFlow',
      security: [{ sessionToken: [] }],
    },
  })
  .get('/self-service/settings/api', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createNativeSettingsFlowQuery,
    headers: SelfServiceModel.createNativeSettingsFlowHeaders,
    response: { 200: 'SettingsFlow', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Settings Flow for Native Apps',
      description:
        'This endpoint initiates a settings flow for API clients such as mobile devices, smart TVs, and so on.\nYou must provide a valid Ory Kratos Session Token for this endpoint to respond with HTTP 200 OK.\n\nTo fetch an existing settings flow call `/self-service/settings/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).',
      operationId: 'createNativeSettingsFlow',
    },
  })
  .get('/self-service/settings/browser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserSettingsFlowQuery,
    headers: SelfServiceModel.createBrowserSettingsFlowHeaders,
    response: {
      200: 'SettingsFlow',
      303: t.Void(),
      400: 'ErrorGeneric',
      401: 'ErrorGeneric',
      403: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Create Settings Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user settings flow. Once initialized, the browser will be redirected to\n`selfservice.flows.settings.ui_url` with the flow ID set as the query parameter `?flow=`. If no valid\nOry Kratos Session Cookie is included in the request, a login flow will be initialized.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.settings.ui_url` with the flow ID set as the query parameter `?flow=`. If no valid user session\nwas set, the browser will be redirected to the login endpoint.\n\nIf this endpoint is called via an AJAX request, the response contains the settings flow without any redirects\nor a 401 forbidden error if no valid session was set.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor (happens automatically for server-side browser flows) or change the configuration.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).',
      operationId: 'createBrowserSettingsFlow',
    },
  })
  .get('/self-service/settings/flows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getSettingsFlowQuery,
    headers: SelfServiceModel.getSettingsFlowHeaders,
    response: {
      200: 'SettingsFlow',
      401: 'ErrorGeneric',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      410: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get Settings Flow',
      description:
        "When accessing this endpoint through Ory Kratos' Public API you must ensure that either the Ory Kratos Session Cookie\nor the Ory Kratos Session Token are set.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nYou can access this endpoint without credentials when using Ory Kratos' Admin API.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The flow was interrupted with `session_refresh_required` but apparently some other\nidentity logged in instead.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).",
      operationId: 'getSettingsFlow',
    },
  })
  .post('/self-service/verification', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.updateVerificationFlowQuery,
    headers: SelfServiceModel.updateVerificationFlowHeaders,
    body: 'UpdateVerificationFlowBody',
    response: {
      200: 'VerificationFlow',
      303: t.Void(),
      400: 'VerificationFlow',
      410: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Complete Verification Flow',
      description:
        'Use this endpoint to complete a verification flow. This endpoint\nbehaves differently for API and browser flows and has several states:\n\n`choose_method` expects `flow` (in the URL query) and `email` (in the body) to be sent\nand works with API- and Browser-initiated flows.\nFor API clients and Browser clients with HTTP Header `Accept: application/json` it either returns a HTTP 200 OK when the form is valid and HTTP 400 OK when the form is invalid\nand a HTTP 303 See Other redirect with a fresh verification flow if the flow was otherwise invalid (e.g. expired).\nFor Browser clients without HTTP Header `Accept` or with `Accept: text/*` it returns a HTTP 303 See Other redirect to the Verification UI URL with the Verification Flow ID appended.\n`sent_email` is the success state after `choose_method` when using the `link` method and allows the user to request another verification email. It\nworks for both API and Browser-initiated flows and returns the same responses as the flow in `choose_method` state.\n`passed_challenge` expects a `token` to be sent in the URL query and given the nature of the flow ("sending a verification link")\ndoes not have any API capabilities. The server responds with a HTTP 303 See Other redirect either to the Settings UI URL\n(if the link was valid) and instructs the user to update their password, or a redirect to the Verification UI URL with\na new Verification Flow ID which contains an error message that the verification link was invalid.\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      operationId: 'updateVerificationFlow',
    },
  })
  .get('/self-service/verification/api', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createNativeVerificationFlowQuery,
    response: { 200: 'VerificationFlow', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Verification Flow for Native Apps',
      description:
        'This endpoint initiates a verification flow for API clients such as mobile devices, smart TVs, and so on.\n\nTo fetch an existing verification flow call `/self-service/verification/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      operationId: 'createNativeVerificationFlow',
    },
  })
  .get('/self-service/verification/browser', ({ query }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.createBrowserVerificationFlowQuery,
    response: { 200: 'VerificationFlow', 303: t.Void(), default: 'ErrorGeneric' },
    detail: {
      tags: ['frontend'],
      summary: 'Create Verification Flow for Browser Clients',
      description:
        'This endpoint initializes a browser-based account verification flow. Once initialized, the browser will be redirected to\n`selfservice.flows.verification.ui_url` with the flow ID set as the query parameter `?flow=`.\n\nIf this endpoint is called via an AJAX request, the response contains the recovery flow without any redirects.\n\nThis endpoint is NOT INTENDED for API clients and only works with browsers (Chrome, Firefox, ...).\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      operationId: 'createBrowserVerificationFlow',
    },
  })
  .get('/self-service/verification/flows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SelfServiceModel.getVerificationFlowQuery,
    headers: SelfServiceModel.getVerificationFlowHeaders,
    response: {
      200: 'VerificationFlow',
      403: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['frontend'],
      summary: 'Get Verification Flow',
      description:
        "This endpoint returns a verification flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/recovery', async function (req, res) {\nconst flow = await client.getVerificationFlow(req.header('cookie'), req.query['flow'])\n\nres.render('verification', flow)\n})\n```\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).",
      operationId: 'getVerificationFlow',
    },
  })

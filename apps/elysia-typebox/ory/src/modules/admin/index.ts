import { Elysia, t } from 'elysia'
import {
  AdminIdentityImportCredentialsLookupSecretSchema,
  AdminIdentityImportCredentialsLookupSecretConfigSchema,
  AuthenticatorTransportSchema,
  DefaultErrorSchema,
  IDSchema,
  JSONRawMessageSchema,
  NullTime2Schema,
  NullUUIDSchema,
  OAuth2ClientSchema,
  OAuth2ConsentRequestOpenIDConnectContextSchema,
  OAuth2LoginRequestSchema,
  AuthenticatorAssuranceLevelSchema,
  BatchPatchIdentitiesResponseSchema,
  CourierMessageStatusSchema,
  CourierMessageTypeSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateRecoveryLinkForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  ErrorGenericSchema,
  GenericErrorSchema,
  IdentitySchema,
  IdentityCredentialsSchema,
  IdentityCredentialsLookupSecretCodeSchema,
  IdentityCredentialsWebAuthnSchema,
  IdentityCredentialsWebAuthnAttestationSchema,
  IdentityCredentialsWebAuthnAuthenticatorSchema,
  IdentityCredentialsWebAuthnFlagsSchema,
  IdentityCredentialsWebAuthnListSchema,
  IdentityPatchSchema,
  IdentityPatchResponseSchema,
  IdentityTraitsSchema,
  IdentityVerifiableAddressStatusSchema,
  IdentityWithCredentialsSchema,
  IdentityWithCredentialsOidcSchema,
  IdentityWithCredentialsOidcConfigSchema,
  IdentityWithCredentialsOidcConfigProviderSchema,
  IdentityWithCredentialsPasskeySchema,
  IdentityWithCredentialsPasskeyConfigSchema,
  IdentityWithCredentialsPasswordSchema,
  IdentityWithCredentialsPasswordConfigSchema,
  IdentityWithCredentialsSamlSchema,
  IdentityWithCredentialsSamlConfigSchema,
  IdentityWithCredentialsSamlConfigProviderSchema,
  IdentityWithCredentialsTotpSchema,
  IdentityWithCredentialsTotpConfigSchema,
  IdentityWithCredentialsWebAuthnSchema,
  IdentityWithCredentialsWebAuthnConfigSchema,
  JsonPatchSchema,
  JsonPatchDocumentSchema,
  LoginFlowSchema,
  LoginFlowTestContextSchema,
  LoginFlowTestDebugPayloadSchema,
  LoginFlowTestSchemaValidationErrorSchema,
  LoginFlowTestStepErrorSchema,
  ManageSessionsBodySchema,
  ManageSessionsResponseSchema,
  MessageSchema,
  MessageDispatchSchema,
  NullJsonRawMessageSchema,
  PatchIdentitiesBodySchema,
  RecoveryCodeForIdentitySchema,
  RecoveryIdentityAddressSchema,
  RecoveryLinkForIdentitySchema,
  SelfServiceFlowTypeSchema,
  SessionSchema,
  SessionAuthenticationMethodSchema,
  SessionAuthenticationMethodsSchema,
  SessionDeviceSchema,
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
  UpdateIdentityBodySchema,
  VerifiableIdentityAddressSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminIdentityImportCredentialsLookupSecret: AdminIdentityImportCredentialsLookupSecretSchema,
    AdminIdentityImportCredentialsLookupSecretConfig:
      AdminIdentityImportCredentialsLookupSecretConfigSchema,
    AuthenticatorTransport: AuthenticatorTransportSchema,
    DefaultError: DefaultErrorSchema,
    ID: IDSchema,
    JSONRawMessage: JSONRawMessageSchema,
    NullTime2: NullTime2Schema,
    NullUUID: NullUUIDSchema,
    OAuth2Client: OAuth2ClientSchema,
    OAuth2ConsentRequestOpenIDConnectContext: OAuth2ConsentRequestOpenIDConnectContextSchema,
    OAuth2LoginRequest: OAuth2LoginRequestSchema,
    AuthenticatorAssuranceLevel: AuthenticatorAssuranceLevelSchema,
    BatchPatchIdentitiesResponse: BatchPatchIdentitiesResponseSchema,
    CourierMessageStatus: CourierMessageStatusSchema,
    CourierMessageType: CourierMessageTypeSchema,
    CreateIdentityBody: CreateIdentityBodySchema,
    CreateRecoveryCodeForIdentityBody: CreateRecoveryCodeForIdentityBodySchema,
    CreateRecoveryLinkForIdentityBody: CreateRecoveryLinkForIdentityBodySchema,
    CreateTestLoginFlowBody: CreateTestLoginFlowBodySchema,
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    Identity: IdentitySchema,
    IdentityCredentials: IdentityCredentialsSchema,
    IdentityCredentialsLookupSecretCode: IdentityCredentialsLookupSecretCodeSchema,
    IdentityCredentialsWebAuthn: IdentityCredentialsWebAuthnSchema,
    IdentityCredentialsWebAuthnAttestation: IdentityCredentialsWebAuthnAttestationSchema,
    IdentityCredentialsWebAuthnAuthenticator: IdentityCredentialsWebAuthnAuthenticatorSchema,
    IdentityCredentialsWebAuthnFlags: IdentityCredentialsWebAuthnFlagsSchema,
    IdentityCredentialsWebAuthnList: IdentityCredentialsWebAuthnListSchema,
    IdentityPatch: IdentityPatchSchema,
    IdentityPatchResponse: IdentityPatchResponseSchema,
    IdentityTraits: IdentityTraitsSchema,
    IdentityVerifiableAddressStatus: IdentityVerifiableAddressStatusSchema,
    IdentityWithCredentials: IdentityWithCredentialsSchema,
    IdentityWithCredentialsOidc: IdentityWithCredentialsOidcSchema,
    IdentityWithCredentialsOidcConfig: IdentityWithCredentialsOidcConfigSchema,
    IdentityWithCredentialsOidcConfigProvider: IdentityWithCredentialsOidcConfigProviderSchema,
    IdentityWithCredentialsPasskey: IdentityWithCredentialsPasskeySchema,
    IdentityWithCredentialsPasskeyConfig: IdentityWithCredentialsPasskeyConfigSchema,
    IdentityWithCredentialsPassword: IdentityWithCredentialsPasswordSchema,
    IdentityWithCredentialsPasswordConfig: IdentityWithCredentialsPasswordConfigSchema,
    IdentityWithCredentialsSaml: IdentityWithCredentialsSamlSchema,
    IdentityWithCredentialsSamlConfig: IdentityWithCredentialsSamlConfigSchema,
    IdentityWithCredentialsSamlConfigProvider: IdentityWithCredentialsSamlConfigProviderSchema,
    IdentityWithCredentialsTotp: IdentityWithCredentialsTotpSchema,
    IdentityWithCredentialsTotpConfig: IdentityWithCredentialsTotpConfigSchema,
    IdentityWithCredentialsWebAuthn: IdentityWithCredentialsWebAuthnSchema,
    IdentityWithCredentialsWebAuthnConfig: IdentityWithCredentialsWebAuthnConfigSchema,
    JsonPatch: JsonPatchSchema,
    JsonPatchDocument: JsonPatchDocumentSchema,
    LoginFlow: LoginFlowSchema,
    LoginFlowTestContext: LoginFlowTestContextSchema,
    LoginFlowTestDebugPayload: LoginFlowTestDebugPayloadSchema,
    LoginFlowTestSchemaValidationError: LoginFlowTestSchemaValidationErrorSchema,
    LoginFlowTestStepError: LoginFlowTestStepErrorSchema,
    ManageSessionsBody: ManageSessionsBodySchema,
    ManageSessionsResponse: ManageSessionsResponseSchema,
    Message: MessageSchema,
    MessageDispatch: MessageDispatchSchema,
    NullJsonRawMessage: NullJsonRawMessageSchema,
    PatchIdentitiesBody: PatchIdentitiesBodySchema,
    RecoveryCodeForIdentity: RecoveryCodeForIdentitySchema,
    RecoveryIdentityAddress: RecoveryIdentityAddressSchema,
    RecoveryLinkForIdentity: RecoveryLinkForIdentitySchema,
    SelfServiceFlowType: SelfServiceFlowTypeSchema,
    Session: SessionSchema,
    SessionAuthenticationMethod: SessionAuthenticationMethodSchema,
    SessionAuthenticationMethods: SessionAuthenticationMethodsSchema,
    SessionDevice: SessionDeviceSchema,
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
    UpdateIdentityBody: UpdateIdentityBodySchema,
    VerifiableIdentityAddress: VerifiableIdentityAddressSchema,
  })
  .get('/admin/courier/messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listCourierMessagesQuery,
    response: {
      200: AdminModel.listCourierMessagesResponse200,
      400: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['courier'],
      summary: 'List Messages',
      description: 'Lists all messages by given status and recipient.',
      operationId: 'listCourierMessages',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/courier/messages/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getCourierMessageParams,
    response: { 200: 'Message', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['courier'],
      summary: 'Get a Message',
      description: 'Gets a specific messages by the given ID.',
      operationId: 'getCourierMessage',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/identities', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listIdentitiesQuery,
    response: { 200: AdminModel.listIdentitiesResponse200, default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'List Identities',
      description:
        'Lists all [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model) in the system. Note: filters cannot be combined.',
      operationId: 'listIdentities',
      security: [{ oryAccessToken: [] }],
    },
  })
  .post('/admin/identities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateIdentityBody',
    response: {
      201: 'Identity',
      400: 'ErrorGeneric',
      409: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Create an Identity',
      description:
        'Create an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model).  This endpoint can also be used to\n[import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities)\nfor instance passwords, social sign in configurations, or multifactor methods.',
      operationId: 'createIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .patch('/admin/identities', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PatchIdentitiesBody',
    response: {
      200: 'BatchPatchIdentitiesResponse',
      400: 'ErrorGeneric',
      409: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Create multiple identities',
      description:
        'Creates multiple [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model).\n\nYou can also use this endpoint to [import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities),\nincluding passwords, social sign-in settings, and multi-factor authentication methods.\n\nIf the patch includes hashed passwords you can import up to 1,000 identities per request.\n\nIf the patch includes at least one plaintext password you can import up to 200 identities per request.\n\nAvoid importing large batches with plaintext passwords. They can cause timeouts as the passwords need to be hashed before they are stored.\n\nIf at least one identity is imported successfully, the response status is 200 OK.\nIf all imports fail, the response is one of the following 4xx errors:\n400 Bad Request: The request payload is invalid or improperly formatted.\n409 Conflict: Duplicate identities or conflicting data were detected.\n\nIf you get a 504 Gateway Timeout:\nReduce the batch size\nAvoid duplicate identities\nPre-hash passwords with BCrypt\n\nIf the issue persists, contact support.',
      operationId: 'batchPatchIdentities',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/identities/by/external/:externalID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getIdentityByExternalIDParams,
    query: AdminModel.getIdentityByExternalIDQuery,
    response: { 200: 'Identity', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Get an Identity by its External ID',
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its external ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      operationId: 'getIdentityByExternalID',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/identities/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getIdentityParams,
    query: AdminModel.getIdentityQuery,
    response: { 200: 'Identity', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Get an Identity',
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      operationId: 'getIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .put('/admin/identities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateIdentityParams,
    body: 'UpdateIdentityBody',
    response: {
      200: 'Identity',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      409: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Update an Identity',
      description:
        'This endpoint updates an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model). The full identity\npayload (except credentials) is expected.\n\nIt is possible to update the identity\'s credentials as well. Using this operation, credentials will not be overwritten\nbut instead added to the list. For example, if a user has a social sign in connection set up, updating the credentials\nwill keep the social sign in connection and add the new credentials to the list. This prevents accidentally overwriting\ncredentials and locking out users. A complete view of all credential types is here:\n\n`password`: The existing password credential will be completely replaced with the new configuration. You can provide either a hashed password, a plaintext password (which will be hashed), or enable the password migration hook.\n`oidc`, `saml`: The existing OIDC and SAML credentials will be kept and the new credentials will be added to the list.\n`totp`: The existing TOTP credentials will be replaced with the new configuration.\n`lookup_secret`: The existing Lookup Secret codes will be kept and the new codes will be added to the list.\n`webauthn`, `passkey`: The existing credentials are preserved, new credentials are added, and credentials with matching IDs are updated with new values. If a new `user_handle` is provided, it\'s added to the identity\'s identifiers list while preserving previous user handles.\n`code`: To import code credentials, configure your identity schema to use one of the identity traits as an identifier source (`{"ory.sh/kratos":{"code":{"identifier":true", "via":"email"}}}`).',
      operationId: 'updateIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .delete('/admin/identities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteIdentityParams,
    response: { 204: t.Void(), 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Delete an Identity',
      description:
        'Calling this endpoint irrecoverably and permanently deletes the [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) given its ID. This action can not be undone.\nThis endpoint returns 204 when the identity was deleted or 404 if the identity was not found.',
      operationId: 'deleteIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .patch('/admin/identities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.patchIdentityParams,
    body: 'JsonPatchDocument',
    response: {
      200: 'Identity',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      409: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Patch an Identity',
      description:
        "Partially updates an [identity's](https://www.ory.com/docs/kratos/concepts/identity-user-model) field using [JSON Patch](https://jsonpatch.com/).\nThe fields `id`, `stateChangedAt` and `credentials` can not be updated using this method.",
      operationId: 'patchIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .delete('/admin/identities/:id/credentials/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteIdentityCredentialsParams,
    query: AdminModel.deleteIdentityCredentialsQuery,
    response: { 204: t.Void(), 400: 'ErrorGeneric', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Delete a credential for a specific identity',
      description:
        'Delete an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) credential by its type.\nYou cannot delete passkeys or code auth credentials through this API.',
      operationId: 'deleteIdentityCredentials',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/identities/:id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.listIdentitySessionsParams,
    query: AdminModel.listIdentitySessionsQuery,
    response: {
      200: AdminModel.listIdentitySessionsResponse200,
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: "List an Identity's Sessions",
      description: 'This endpoint returns all sessions that belong to the given Identity.',
      operationId: 'listIdentitySessions',
      security: [{ oryAccessToken: [] }],
    },
  })
  .delete('/admin/identities/:id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteIdentitySessionsParams,
    response: {
      204: t.Void(),
      400: 'ErrorGeneric',
      401: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: "Delete & Invalidate an Identity's Sessions",
      description:
        'Calling this endpoint irrecoverably and permanently deletes and invalidates all sessions that belong to the given Identity.',
      operationId: 'deleteIdentitySessions',
      security: [{ oryAccessToken: [] }],
    },
  })
  .post('/admin/recovery/code', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRecoveryCodeForIdentityBody',
    response: {
      201: 'RecoveryCodeForIdentity',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Create a Recovery Code',
      description:
        'This endpoint creates a recovery code which should be given to the user in order for them to recover\n(or activate) their account.',
      operationId: 'createRecoveryCodeForIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .post('/admin/recovery/link', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdminModel.createRecoveryLinkForIdentityQuery,
    body: 'CreateRecoveryLinkForIdentityBody',
    response: {
      200: 'RecoveryLinkForIdentity',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Create a Recovery Link',
      description:
        'This endpoint creates a recovery link which should be given to the user in order for them to recover\n(or activate) their account.',
      operationId: 'createRecoveryLinkForIdentity',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listSessionsQuery,
    response: {
      200: AdminModel.listSessionsResponse200,
      400: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'List All Sessions',
      description: 'Listing all sessions that exist.',
      operationId: 'listSessions',
      security: [{ oryAccessToken: [] }],
    },
  })
  .post('/admin/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ManageSessionsBody',
    response: {
      200: 'ManageSessionsResponse',
      400: 'ErrorGeneric',
      401: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Manage sessions in bulk',
      description:
        'Disable or delete sessions for a list of identities or a list of sessions in\na single call. The `action` field selects the operation:\n\n`disable` — deactivate matching sessions (sets `active = false`, preserves\naudit data).\n`delete` — permanently delete matching sessions.\n\nExactly one of `identities` or `sessions` must be provided. To scope the\noperation to every session in the network, pass `identities: ["*"]`; the\nwildcard is not accepted in the `sessions` field. Up to 500 explicit IDs\nare accepted per call.\n\nAll requests return `200 OK` with `{processed, more}`. `processed` reports\nhow many rows the call affected; for `disable` it counts only sessions\nthat were active before the call. `more` is `true` only when a wildcard\nrequest reached the per-call batch limit and additional rows may remain;\ncallers drain the network by re-issuing the same request while `more` is\n`true`. Explicit-IDs requests always return `more: false`.',
      operationId: 'manageSessions',
      security: [{ oryAccessToken: [] }],
    },
  })
  .get('/admin/sessions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getSessionParams,
    query: AdminModel.getSessionQuery,
    response: { 200: 'Session', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Get Session',
      description:
        'This endpoint is useful for:\n\nGetting a session object with all specified expandables that exist in an administrative context.',
      operationId: 'getSession',
      security: [{ oryAccessToken: [] }],
    },
  })
  .delete('/admin/sessions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.disableSessionParams,
    response: { 204: t.Void(), 400: 'ErrorGeneric', 401: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['identity'],
      summary: 'Deactivate a Session',
      description:
        'Calling this endpoint deactivates the specified session. Session data is not deleted.',
      operationId: 'disableSession',
      security: [{ oryAccessToken: [] }],
    },
  })
  .patch('/admin/sessions/:id/extend', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.extendSessionParams,
    response: {
      200: 'Session',
      204: t.Void(),
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Extend a Session',
      description:
        'Calling this endpoint extends the given session ID. If `session.earliest_possible_extend` is set it\nwill only extend the session after the specified time has passed.\n\nThis endpoint returns per default a 204 No Content response on success. Older Ory Network projects may\nreturn a 200 OK response with the session in the body. Returning the session as part of the response\nwill be deprecated in the future and should not be relied upon.\n\nThis endpoint ignores consecutive requests to extend the same session and returns a 404 error in those\nscenarios. This endpoint also returns 404 errors if the session does not exist.\n\nRetrieve the session ID from the `/sessions/whoami` endpoint / `toSession` SDK method.',
      operationId: 'extendSession',
      security: [{ oryAccessToken: [] }],
    },
  })
  .post('/admin/test-login-flows', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTestLoginFlowBody',
    response: {
      201: 'LoginFlow',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['identity'],
      summary: 'Create a test OIDC login flow',
      description:
        "Creates a dry-run OIDC test login flow pre-scoped to one provider. The\nreturned flow carries a single-submit UI and a CSRF bearer token. No\nidentity is persisted and no session is issued when the flow completes;\nthe captured debug data is returned in the flow's test_context.",
      operationId: 'createTestLoginFlow',
    },
  })

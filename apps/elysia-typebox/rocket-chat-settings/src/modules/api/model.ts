import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1SettingsPublicQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    _id: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getApiV1SettingsPublicResponse200: t.Object({
    settings: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          value: t.Optional(t.Union([t.Boolean(), t.String()])),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SettingsOauthResponse200: t.Object(
    {
      services: t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          name: t.Optional(t.String()),
          clientId: t.Optional(t.String()),
          buttonLabelText: t.Optional(t.String()),
          buttonColor: t.Optional(t.String()),
          buttonLabelColor: t.Optional(t.String()),
          custom: t.Optional(t.Boolean()),
          service: t.Optional(t.String()),
          serverURL: t.Optional(t.String()),
          tokenPath: t.Optional(t.String()),
          identityPath: t.Optional(t.String()),
          authorizePath: t.Optional(t.String()),
          scope: t.Optional(t.String()),
          loginStyle: t.Optional(t.String()),
          tokenSentVia: t.Optional(t.String()),
          identityTokenSentVia: t.Optional(t.String()),
          usernameField: t.Optional(t.String()),
          mergeUsers: t.Optional(t.Boolean()),
          hideButtonOnMobile: t.Optional(
            t.Boolean({
              description:
                "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
            }),
          ),
          clientConfig: t.Optional(
            t.Object(
              {
                provider: t.Optional(
                  t.String({ description: 'The configured SAML provider name.' }),
                ),
              },
              { description: 'Client configuration for the login service.' },
            ),
          ),
          entryPoint: t.Optional(
            t.String({
              description: 'The URL where Rocket.Chat sends SAML authentication requests.',
            }),
          ),
          idpSLORedirectURL: t.Optional(
            t.String({
              description:
                'The identity provider URL where Rocket.Chat sends SAML logout requests.',
            }),
          ),
          usernameNormalize: t.Optional(t.UnionEnum(['None', 'Lowercase'], { default: undefined })),
          immutableProperty: t.Optional(t.UnionEnum(['Username', 'EMail'], { default: undefined })),
          generateUsername: t.Optional(t.Boolean()),
          debug: t.Optional(t.Boolean()),
          nameOverwrite: t.Optional(t.Boolean()),
          mailOverwrite: t.Optional(t.Boolean()),
          issuer: t.Optional(t.String({ description: 'The SAML service provider issuer.' })),
          logoutBehaviour: t.Optional(t.UnionEnum(['SAML', 'Local'], { default: undefined })),
          defaultUserRole: t.Optional(t.String()),
          signatureValidationType: t.Optional(
            t.UnionEnum(['All', 'Response', 'Assertion', 'Either', 'None'], { default: undefined }),
          ),
          validateLogoutRequestSignature: t.Optional(t.Boolean()),
          validateLogoutResponseSignature: t.Optional(t.Boolean()),
          userDataFieldMap: t.Optional(
            t.String({
              description: 'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
            }),
          ),
          allowedClockDrift: t.Optional(t.Number()),
          channelsAttributeUpdate: t.Optional(t.Boolean()),
          includePrivateChannelsInUpdate: t.Optional(t.Boolean()),
          customAuthnContext: t.Optional(t.String()),
          authnContextComparison: t.Optional(
            t.UnionEnum(['better', 'exact', 'maximum', 'minimum'], { default: undefined }),
          ),
          identifierFormat: t.Optional(t.String()),
          nameIDPolicyTemplate: t.Optional(t.String()),
          authnContextTemplate: t.Optional(t.String()),
          authRequestTemplate: t.Optional(t.String()),
          logoutResponseTemplate: t.Optional(t.String()),
          logoutRequestTemplate: t.Optional(t.String()),
          metadataCertificateTemplate: t.Optional(t.String()),
          metadataTemplate: t.Optional(t.String()),
        }),
      ),
      success: t.Literal(true),
    },
    { additionalProperties: false },
  ),
  getApiV1SettingsQuery: t.Object({
    includeDefaults: t.Optional(t.Boolean()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1SettingsHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1SettingsResponse200: t.Object({
    settings: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          value: t.Optional(t.Union([t.Boolean(), t.String()])),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SettingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SettingsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SettingsBody: t.Object({
    settings: t.Array(
      t.Object({
        _id: t.String({ description: 'The unique ID of the setting.' }),
        value: t.Unknown(),
      }),
      { minItems: 1, description: 'The list of settings to update.' },
    ),
  }),
  postApiV1SettingsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SettingsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SettingsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({ method: t.Optional(t.String()), settingIds: t.Optional(t.Array(t.String())) }),
    ),
  }),
  postApiV1SettingsAddCustomOAuthHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SettingsAddCustomOAuthBody: t.Object({
    name: t.String({
      example: 'MyCustomOAuth',
      description: 'The name of the custom OAuth method that you want to add.',
    }),
  }),
  postApiV1SettingsAddCustomOAuthResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SettingsAddCustomOAuthResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsAddCustomOAuthResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SettingsAddCustomOAuthResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsRemoveCustomOAuthHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SettingsRemoveCustomOAuthBody: t.Object(
    {
      name: t.String({
        example: 'myProvider',
        description: 'The name of the custom OAuth service that you want to remove.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1SettingsRemoveCustomOAuthResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SettingsRemoveCustomOAuthResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsRemoveCustomOAuthResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SettingsRemoveCustomOAuthResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SettingsRefreshOAuthServicesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SettingsRefreshOAuthServicesResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SettingsRefreshOAuthServicesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SettingsRefreshOAuthServicesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1SettingsIdParams: t.Object({ _id: t.String() }),
  getApiV1SettingsIdHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1SettingsIdResponse200: t.Object({
    _id: t.Optional(t.String()),
    value: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SettingsIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SettingsIdParams: t.Object({ _id: t.String() }),
  postApiV1SettingsIdHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SettingsIdBody: t.Object({
    value: t.String({ example: 'My Workspace', description: 'The value to update the setting.' }),
    color: t.Optional(
      t.String({ example: '#04436A', description: 'The color code to update the setting.' }),
    ),
    editor: t.Optional(
      t.String({
        example: 'color',
        description: 'The editor key, with color value. Required, if color was set.',
      }),
    ),
    execute: t.Optional(t.Boolean({ example: true, description: 'To trigger a action-button.' })),
  }),
  postApiV1SettingsIdResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1SettingsIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SetupWizardParametersResponse200: t.Object({
    settings: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          type: t.Optional(t.String()),
          value: t.Optional(t.Unknown()),
          values: t.Optional(
            t.Array(t.Object({ key: t.Optional(t.String()), i18nLabel: t.Optional(t.String()) })),
          ),
          wizard: t.Optional(
            t.Object({
              step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        }),
        { description: 'The settings shown in the setup wizard.' },
      ),
    ),
    serverAlreadyRegistered: t.Optional(
      t.Boolean({
        description: 'Whether the workspace is already registered with Rocket.Chat Cloud.',
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SetupWizardParametersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ServiceConfigurationsResponse200: t.Object({
    configurations: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          service: t.Optional(t.String()),
          clientId: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1CloudConnectWorkspaceHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1CloudConnectWorkspaceBody: t.Object({
    token: t.String({
      example: '5f03461b-9073-41e5-986d-e70f4d6ecbd1',
      description: 'The registration token from your Rocket.Chat Cloud account.',
    }),
  }),
  postApiV1CloudConnectWorkspaceResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CloudConnectWorkspaceResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CloudConnectWorkspaceResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CloudConnectWorkspaceResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1CloudManualRegisterHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1CloudManualRegisterBody: t.Object({
    cloudBlob: t.String({ description: 'Enter the workspace deployment ID.' }),
  }),
  postApiV1CloudManualRegisterResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1CloudManualRegisterResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1CloudManualRegisterResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CloudRegistrationStatusHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1CloudRegistrationStatusResponse200: t.Object({
    registrationStatus: t.Optional(
      t.Object({
        workspaceRegistered: t.Optional(
          t.Boolean({
            description:
              'Whether the workspace has an active Cloud Client ID and Secret configured.',
          }),
        ),
        workspaceId: t.Optional(t.String({ description: "The workspace's Rocket.Chat Cloud ID." })),
        uniqueId: t.Optional(t.String({ description: "The workspace's unique installation ID." })),
        token: t.Optional(t.String()),
        email: t.Optional(
          t.String({ description: 'The registered organization email on Rocket.Chat Cloud.' }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CloudRegistrationStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CloudRegistrationStatusResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1CloudWorkspaceRegisterDataHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1CloudWorkspaceRegisterDataResponse200: t.Object({
    registerData: t.Optional(
      t.String({ description: 'The base64-encoded workspace registration payload.' }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1CloudWorkspaceRegisterDataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1CloudWorkspaceRegisterDataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1DnsResolveTxtQuery: t.Object({ url: t.String() }),
  postApiV1DnsResolveTxtHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1DnsResolveTxtResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1DnsResolveTxtResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DnsResolveTxtResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DnsResolveSrvQuery: t.Object({ url: t.String() }),
  postApiV1DnsResolveSrvHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1DnsResolveSrvResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1DnsResolveSrvResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DnsResolveSrvResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1E2eFetchMyKeysHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1E2eFetchMyKeysResponse200: t.Object({
    public_key: t.Optional(t.String()),
    private_key: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1E2eFetchMyKeysResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1E2eGetUsersOfRoomWithoutKeyQuery: t.Object({ rid: t.String() }),
  getApiV1E2eGetUsersOfRoomWithoutKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1E2eGetUsersOfRoomWithoutKeyResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          e2e: t.Optional(t.Object({ public_key: t.Optional(t.String()) })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1E2eGetUsersOfRoomWithoutKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1E2eGetUsersOfRoomWithoutKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eSetRoomKeyIDHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eSetRoomKeyIDBody: t.Object({
    rid: t.String({ description: 'The room ID.' }),
    keyID: t.String({
      description: 'The key that you want to set for the room. Enter a unique string.',
    }),
  }),
  postApiV1E2eSetRoomKeyIDResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eSetRoomKeyIDResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1E2eSetRoomKeyIDResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eSetUserPublicAndPrivateKeysHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eSetUserPublicAndPrivateKeysBody: t.Object({
    public_key: t.String({ description: 'Enter a unique string as your public key.' }),
    private_key: t.String({ description: 'Enter a unique string as your private key.' }),
  }),
  postApiV1E2eSetUserPublicAndPrivateKeysResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1E2eSetUserPublicAndPrivateKeysResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1E2eSetUserPublicAndPrivateKeysResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eUpdateGroupKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eUpdateGroupKeyBody: t.Object({
    uid: t.String({ description: 'The user ID whose key you want to update.' }),
    rid: t.String({ description: 'The room ID.' }),
    key: t.String({ description: 'The updated key.' }),
  }),
  postApiV1E2eUpdateGroupKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eUpdateGroupKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1E2eUpdateGroupKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eRequestSubscriptionKeysHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eRequestSubscriptionKeysResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eRequestSubscriptionKeysResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eAcceptSuggestedGroupKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eAcceptSuggestedGroupKeyBody: t.Object({
    rid: t.String({ example: 'wCiXndNp5NqNY3uCc', description: 'The room ID.' }),
  }),
  postApiV1E2eAcceptSuggestedGroupKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eAcceptSuggestedGroupKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1E2eAcceptSuggestedGroupKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eRejectSuggestedGroupKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eRejectSuggestedGroupKeyBody: t.Object({
    rid: t.String({ example: 'wCiXndNp5NqNY3uCc', description: 'The room ID.' }),
  }),
  postApiV1E2eRejectSuggestedGroupKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eRejectSuggestedGroupKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.Object({ method: t.Optional(t.String()) })),
  }),
  postApiV1E2eRejectSuggestedGroupKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1E2eFetchUsersWaitingForGroupKeyQuery: t.Object({ roomIds: t.Array(t.String()) }),
  getApiV1E2eFetchUsersWaitingForGroupKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1E2eFetchUsersWaitingForGroupKeyResponse200: t.Object({
    usersWaitingForE2EKeys: t.Optional(
      t.Record(
        t.String(),
        t.Array(t.Object({ _id: t.Optional(t.String()), public_key: t.Optional(t.String()) })),
        {
          description:
            "An object keyed by room ID. Each value lists the users waiting for that room's key.",
        },
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1E2eFetchUsersWaitingForGroupKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1E2eFetchUsersWaitingForGroupKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eProvideUsersSuggestedGroupKeysHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eProvideUsersSuggestedGroupKeysBody: t.Object({
    usersSuggestedGroupKeys: t.Record(
      t.String(),
      t.Array(
        t.Object({
          _id: t.String({
            example: 'XycfA5CetCPuEjqxw',
            description: 'The ID of the user to suggest the key to.',
          }),
          key: t.String({
            example: '8ee4c64e1012bm9lbmNyeXB0ZWQta2V5',
            description: "The room key, encrypted with the user's E2E public key.",
          }),
          oldKeys: t.Optional(
            t.Array(
              t.Object({
                e2eKeyId: t.Optional(
                  t.String({
                    example: '3f2a9c1b7d4e',
                    description: 'The ID of the previous room key.',
                  }),
                ),
                ts: t.Optional(
                  t.String({
                    example: '2026-01-15T10:30:00.000Z',
                    description: 'The date and time the key was replaced, as an ISO 8601 string.',
                  }),
                ),
                E2EKey: t.Optional(
                  t.String({
                    example: '3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk',
                    description: "The previous room key, encrypted with the user's E2E public key.",
                  }),
                ),
              }),
              {
                description:
                  "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
              },
            ),
          ),
        }),
      ),
      {
        description:
          'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
      },
    ),
  }),
  postApiV1E2eProvideUsersSuggestedGroupKeysResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1E2eProvideUsersSuggestedGroupKeysResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1E2eProvideUsersSuggestedGroupKeysResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eResetRoomKeyHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1E2eResetRoomKeyBody: t.Object({
    rid: t.String({ example: 'wCiXndNp5NqNY3uCc', description: 'The room ID.' }),
    e2eKey: t.String({
      example: '9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk',
      description: "The new room key, encrypted with the authenticated user's E2E public key.",
    }),
    e2eKeyId: t.String({ example: '9b7c2e4f1a6d', description: 'The ID of the new room key.' }),
  }),
  postApiV1E2eResetRoomKeyResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1E2eResetRoomKeyResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1E2eResetRoomKeyResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1E2eResetRoomKeyResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1UploadImportFileHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1UploadImportFileBody: t.Object({
    binaryContent: t.String({ description: 'The uploaded file.' }),
    importerKey: t.String({
      description:
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
    }),
    fileName: t.String({ description: 'The name of the file to be imported.' }),
    contentType: t.String({
      description:
        'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
    }),
  }),
  postApiV1UploadImportFileResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1UploadImportFileResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.String()),
  }),
  postApiV1UploadImportFileResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DownloadPublicImportFileHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1DownloadPublicImportFileBody: t.Object({
    fileUrl: t.String({
      description: 'The url of the file. It must start with `http` or `https`.',
    }),
    importerKey: t.String({
      description:
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
    }),
  }),
  postApiV1DownloadPublicImportFileResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1DownloadPublicImportFileResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(t.String()),
  }),
  postApiV1DownloadPublicImportFileResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DownloadPublicImportFileResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1StartImportHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1StartImportBody: t.Object({
    input: t.Object(
      {
        users: t.Object(
          {
            all: t.Optional(t.Boolean({ description: 'Set to `true` to import all users.' })),
            list: t.Optional(
              t.Array(t.String(), {
                description: 'When `all` is false, list the record IDs of users to be imported.',
              }),
            ),
          },
          {
            description:
              'An object of the users to be imported. If `all` is true, `list` is ignored.',
          },
        ),
        channels: t.Object(
          {
            all: t.Optional(t.Boolean({ description: 'Set to `true` to import all channels.' })),
            list: t.Optional(
              t.Array(t.String(), {
                description: 'When `all` is false, list the record IDs of channels to be imported.',
              }),
            ),
          },
          {
            description:
              'An object of the channels to import. If `all` is true, `list` is ignored.',
          },
        ),
      },
      { description: 'The input object contains two arrays: `users` and `channels`.' },
    ),
  }),
  postApiV1StartImportResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1StartImportResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1StartImportResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GetImportFileDataHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1GetImportFileDataResponse200: t.Object({
    users: t.Optional(t.Array(t.Object({}))),
    channels: t.Optional(t.Array(t.Object({}))),
    message_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GetImportFileDataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GetImportFileDataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GetImportProgressHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1GetImportProgressResponse200: t.Object({
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
    step: t.Optional(t.String()),
    count: t.Optional(
      t.Object({
        completed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1GetImportProgressResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GetImportProgressResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GetLatestImportOperationsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1GetLatestImportOperationsResponse200: t.Array(
    t.Object({
      _id: t.Optional(t.String()),
      type: t.Optional(t.String()),
      importerKey: t.Optional(t.String()),
      ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      status: t.Optional(t.String()),
      valid: t.Optional(t.Boolean()),
      user: t.Optional(t.String()),
      _updatedAt: t.Optional(t.String()),
    }),
  ),
  getApiV1GetLatestImportOperationsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GetLatestImportOperationsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1DownloadPendingFilesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1DownloadPendingFilesResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postApiV1DownloadPendingFilesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DownloadPendingFilesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1DownloadPendingAvatarsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1DownloadPendingAvatarsResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postApiV1DownloadPendingAvatarsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1DownloadPendingAvatarsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1GetCurrentImportOperationHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1GetCurrentImportOperationResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    operation: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        type: t.Optional(t.String()),
        importerKey: t.Optional(t.String()),
        ts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        status: t.Optional(t.String()),
        valid: t.Optional(t.Boolean()),
        user: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
  }),
  getApiV1GetCurrentImportOperationResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1GetCurrentImportOperationResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImportersListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1ImportersListResponse200: t.Array(
    t.Object({ key: t.Optional(t.String()), name: t.Optional(t.String()) }),
  ),
  getApiV1ImportersListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImportNewHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1ImportNewResponse200: t.Object({
    operation: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        type: t.Optional(t.String()),
        importerKey: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        status: t.Optional(t.String()),
        valid: t.Optional(t.Boolean()),
        user: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ImportNewResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImportNewResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImportAddUsersHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1ImportAddUsersBody: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          username: t.Optional(t.String({ description: 'The user name.' })),
          emails: t.Array(t.String(), { description: 'The user email addresses.' }),
          importIds: t.Array(t.String(), {
            description: 'A list of IDs that can identify the user.',
          }),
          name: t.Optional(t.String({ description: "The user's display name." })),
          password: t.Optional(t.String({ description: 'A password to assign to this user.' })),
          utcOffset: t.Optional(
            t.Number({ description: "The user's timezone, in number of hours relative to UTC." }),
          ),
          roles: t.Optional(
            t.Array(t.String(), { description: 'A list of roles to assign to the user' }),
          ),
          type: t.Optional(
            t.String({ description: 'The user type, must be either "user" or "bot".' }),
          ),
          bio: t.Optional(t.String({ description: "The user's profile bio." })),
          deleted: t.Optional(
            t.Boolean({ description: 'Was the user deleted from the previous system?' }),
          ),
          avatarUrl: t.Optional(
            t.String({ description: "A URL pointing to the user's avatar picture." }),
          ),
        }),
      ),
    ),
  }),
  postApiV1ImportAddUsersResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImportAddUsersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImportAddUsersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImportRunHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1ImportRunResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImportRunResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImportRunResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ImportStatusHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1ImportStatusResponse200: t.Object({
    state: t.Optional(t.String()),
    operation: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        type: t.Optional(t.String()),
        importerKey: t.Optional(t.String()),
        ts: t.Optional(t.String()),
        status: t.Optional(t.String()),
        valid: t.Optional(t.Boolean()),
        user: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        count: t.Optional(
          t.Object({
            total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ImportStatusResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ImportStatusResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ImportClearHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1ImportClearResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ImportClearResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ImportClearResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1InstancesGetHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1InstancesGetResponse200: t.Object({
    instances: t.Optional(
      t.Array(
        t.Object({
          address: t.Optional(t.String()),
          currentStatus: t.Optional(
            t.Object({
              connected: t.Optional(t.Boolean()),
              lastHeartbeatTime: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              local: t.Optional(t.Boolean()),
            }),
          ),
          instanceRecord: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              _createdAt: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              extraInformation: t.Optional(
                t.Object({
                  host: t.Optional(t.String()),
                  port: t.Optional(t.String()),
                  tcpPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  os: t.Optional(
                    t.Object({
                      type: t.Optional(t.String()),
                      platform: t.Optional(t.String()),
                      arch: t.Optional(t.String()),
                      release: t.Optional(t.String()),
                      uptime: t.Optional(t.Number()),
                      loadavg: t.Optional(t.Array(t.Number())),
                      totalmem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      freemem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      cpus: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  nodeVersion: t.Optional(t.String()),
                  conns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              name: t.Optional(t.String()),
              pid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          broadcastAuth: t.Optional(t.Boolean()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1InstancesGetResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1InstancesGetResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ModerationReportsByUsersQuery: t.Object({
    oldest: t.Optional(t.String()),
    latest: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1ModerationReportsByUsersHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationReportsByUsersResponse200: t.Object({
    reports: t.Optional(
      t.Array(
        t.Object({
          rooms: t.Optional(
            t.Array(
              t.Object({
                _id: t.Optional(t.String()),
                t: t.Optional(t.String()),
                federated: t.Optional(t.Boolean()),
              }),
            ),
          ),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          message: t.Optional(t.String()),
          msgId: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          isUserDeleted: t.Optional(t.Boolean()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ModerationReportsByUsersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationReportsByUsersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ModerationUserReportedMessagesQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    userId: t.String(),
  }),
  getApiV1ModerationUserReportedMessagesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationUserReportedMessagesResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        username: t.Optional(t.String()),
        name: t.Optional(t.String()),
      }),
    ),
    messages: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          message: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              rid: t.Optional(t.String()),
              msg: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              u: t.Optional(
                t.Object({
                  _id: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                  name: t.Optional(t.String()),
                }),
              ),
              _updatedAt: t.Optional(t.String()),
              urls: t.Optional(t.Array(t.Object({}))),
              mentions: t.Optional(t.Array(t.Object({}))),
              channels: t.Optional(t.Array(t.Object({}))),
              md: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String()),
                    value: t.Optional(
                      t.Array(
                        t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          room: t.Optional(t.Object({ _id: t.Optional(t.String()), t: t.Optional(t.String()) })),
          ts: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ModerationUserReportedMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationUserReportedMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ModerationReportsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
    msgId: t.String(),
  }),
  getApiV1ModerationReportsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationReportsResponse200: t.Object({
    reports: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          description: t.Optional(t.String()),
          reportedBy: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
              createdAt: t.Optional(t.String()),
            }),
          ),
          room: t.Optional(t.Object({ _id: t.Optional(t.String()), t: t.Optional(t.String()) })),
          ts: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ModerationReportsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationReportsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ModerationReportInfoQuery: t.Object({ reportId: t.String() }),
  getApiV1ModerationReportInfoHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationReportInfoResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  getApiV1ModerationReportInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationReportInfoResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ModerationDismissReportsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ModerationDismissReportsBody: t.Object({
    userId: t.Optional(
      t.String({
        example: 'BsNr28znDkG8aeo7W',
        description:
          'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
      }),
    ),
    msgId: t.Optional(
      t.String({
        example: '7aDSXtjMA3KPWxdt2',
        description:
          'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
      }),
    ),
  }),
  postApiV1ModerationDismissReportsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ModerationDismissReportsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ModerationDismissReportsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ModerationUserDeleteReportedMessagesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ModerationUserDeleteReportedMessagesBody: t.Object({
    userId: t.String({
      example: 'BsNr28znDkG8aeo7W',
      description: 'The ID of the user whose reports to dismiss.',
    }),
  }),
  postApiV1ModerationUserDeleteReportedMessagesResponse200: t.Object({
    success: t.Optional(t.Boolean()),
  }),
  postApiV1ModerationUserDeleteReportedMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1ModerationUserDeleteReportedMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ModerationDismissUserReportsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1ModerationDismissUserReportsBody: t.Object({
    userId: t.String({
      example: 'qHWhoJwwgk4bwcoNq',
      description:
        'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
    }),
    reason: t.Optional(
      t.String({ description: 'Enter a reason for dismissing the reported user.' }),
    ),
  }),
  postApiV1ModerationDismissUserReportsResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1ModerationDismissUserReportsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1ModerationDismissUserReportsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationUserReportsByUserIdQuery: t.Object({
    userId: t.String({ example: 'Ahgf5k9Ca4YEdMjwX' }),
  }),
  getApiV1ModerationUserReportsByUserIdHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationUserReportsByUserIdResponse200: t.Object({
    user: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        createdAt: t.Optional(t.String()),
        username: t.Optional(t.String()),
        emails: t.Optional(
          t.Array(t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) })),
        ),
        roles: t.Optional(t.Array(t.String())),
        active: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        avatarETag: t.Optional(t.String()),
      }),
    ),
    reports: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          description: t.Optional(t.String()),
          reportedBy: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              username: t.Optional(t.String()),
              createdAt: t.Optional(t.String()),
            }),
          ),
          reportedUser: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              createdAt: t.Optional(t.String()),
              username: t.Optional(t.String()),
              emails: t.Optional(
                t.Array(
                  t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
                ),
              ),
              name: t.Optional(t.String()),
            }),
          ),
          ts: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ModerationUserReportsByUserIdResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1ModerationUserReportsByUserIdResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1ModerationUserReportsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1ModerationUserReportsResponse200: t.Object({
    reports: t.Optional(
      t.Array(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reportedUser: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              createdAt: t.Optional(t.String()),
              username: t.Optional(t.String()),
              emails: t.Optional(
                t.Array(
                  t.Object({ address: t.Optional(t.String()), verified: t.Optional(t.Boolean()) }),
                ),
              ),
              name: t.Optional(t.String()),
            }),
          ),
          ts: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1ModerationUserReportsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SessionsListQuery: t.Object({
    filter: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1SessionsListHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1SessionsListResponse200: t.Object({
    sessions: t.Optional(
      t.Array(
        t.Object({
          sessionId: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          device: t.Optional(
            t.Object({
              type: t.Optional(t.String()),
              name: t.Optional(t.String()),
              longVersion: t.Optional(t.String()),
              os: t.Optional(
                t.Object({ name: t.Optional(t.String()), version: t.Optional(t.String()) }),
              ),
              version: t.Optional(t.String()),
            }),
          ),
          host: t.Optional(t.String()),
          ip: t.Optional(t.String()),
          loginAt: t.Optional(t.String()),
          _id: t.Optional(t.String()),
          current: t.Optional(
            t.Boolean({
              description: 'Whether the session belongs to the device making the request.',
            }),
          ),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SessionsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SessionsListAllQuery: t.Object({
    filter: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1SessionsListAllHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  getApiV1SessionsListAllResponse200: t.Object({
    sessions: t.Optional(
      t.Array(
        t.Object({
          sessionId: t.Optional(t.String()),
          userId: t.Optional(t.String()),
          device: t.Optional(
            t.Object({
              type: t.Optional(t.String()),
              name: t.Optional(t.String()),
              longVersion: t.Optional(t.String()),
              os: t.Optional(
                t.Object({ name: t.Optional(t.String()), version: t.Optional(t.String()) }),
              ),
              version: t.Optional(t.String()),
            }),
          ),
          host: t.Optional(t.String()),
          ip: t.Optional(t.String()),
          loginAt: t.Optional(t.String()),
          _user: t.Optional(
            t.Object({ username: t.Optional(t.String()), name: t.Optional(t.String()) }),
          ),
          _id: t.Optional(t.String()),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SessionsListAllResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  getApiV1SessionsListAllResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SessionsListAllResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1SessionsInfoQuery: t.Object({ sessionId: t.String() }),
  getApiV1SessionsInfoHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1SessionsInfoResponse200: t.Object({
    _id: t.Optional(t.String()),
    type: t.Optional(t.String()),
    sessionId: t.Optional(t.String()),
    instanceId: t.Optional(t.String()),
    loginToken: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    host: t.Optional(t.String()),
    device: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        name: t.Optional(t.String()),
        longVersion: t.Optional(t.String()),
        os: t.Optional(t.Object({ name: t.Optional(t.String()), version: t.Optional(t.String()) })),
        version: t.Optional(t.String()),
      }),
    ),
    userId: t.Optional(t.String()),
    roles: t.Optional(t.Array(t.String())),
    mostImportantRole: t.Optional(t.String()),
    loginAt: t.Optional(t.String()),
    day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    searchTerm: t.Optional(t.String()),
    createdAt: t.Optional(t.String()),
    _updatedAt: t.Optional(t.String()),
    closedAt: t.Optional(t.String()),
    lastActivityAt: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SessionsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1SessionsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SessionsInfoAdminQuery: t.Object({ sessionId: t.String() }),
  getApiV1SessionsInfoAdminHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  getApiV1SessionsInfoAdminResponse200: t.Object({
    sessionId: t.Optional(t.String()),
    userId: t.Optional(t.String()),
    device: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        name: t.Optional(t.String()),
        longVersion: t.Optional(t.String()),
        os: t.Optional(t.Object({ name: t.Optional(t.String()), version: t.Optional(t.String()) })),
        version: t.Optional(t.String()),
      }),
    ),
    host: t.Optional(t.String()),
    ip: t.Optional(t.String()),
    loginAt: t.Optional(t.String()),
    _user: t.Optional(t.Object({ name: t.Optional(t.String()), username: t.Optional(t.String()) })),
    _id: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1SessionsInfoAdminResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1SessionsInfoAdminResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1SessionsInfoAdminResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1SessionsLogoutMeHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1SessionsLogoutMeBody: t.Object({
    sessionId: t.String({ description: 'The session ID.' }),
  }),
  postApiV1SessionsLogoutMeResponse200: t.Object({
    sessionId: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1SessionsLogoutMeResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SessionsLogoutMeResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SessionsLogoutHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
    'x-2fa-code': t.Optional(t.String()),
    'x-2fa-method': t.Optional(t.String()),
  }),
  postApiV1SessionsLogoutBody: t.Object({
    sessionId: t.String({ example: 'tTouumJMrHMjnedWf', description: 'The session ID.' }),
  }),
  postApiV1SessionsLogoutResponse200: t.Object({
    sessionId: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1SessionsLogoutResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
    details: t.Optional(
      t.Object({
        method: t.Optional(t.String()),
        codeGenerated: t.Optional(t.Boolean()),
        availableMethods: t.Optional(t.Array(t.Object({}))),
      }),
    ),
  }),
  postApiV1SessionsLogoutResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1SessionsLogoutResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getPwGetPolicyHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getPwGetPolicyResponse200: t.Object({}),
  getApiV1VideoConferenceCapabilitiesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1VideoConferenceCapabilitiesResponse200: t.Object({
    providerName: t.Optional(t.String()),
    capabilities: t.Optional(
      t.Object({
        mic: t.Optional(t.Boolean()),
        cam: t.Optional(t.Boolean()),
        title: t.Optional(t.Boolean()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1VideoConferenceCapabilitiesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceCapabilitiesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceListQuery: t.Object({
    roomId: t.String({ example: '674eca3e43725ce31dd9a2e8' }),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1VideoConferenceListHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1VideoConferenceListResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          type: t.Optional(t.String()),
          users: t.Optional(
            t.Array(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
                avatarETag: t.Optional(t.String()),
                ts: t.Optional(t.String()),
              }),
            ),
          ),
          messages: t.Optional(t.Object({ started: t.Optional(t.String()) })),
          status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          anonymousUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          createdAt: t.Optional(t.String()),
          providerName: t.Optional(t.String()),
          ringing: t.Optional(t.Boolean()),
          title: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          createdBy: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              username: t.Optional(t.String()),
            }),
          ),
          _updatedAt: t.Optional(t.String()),
          url: t.Optional(t.String()),
          endedAt: t.Optional(t.String()),
        }),
      ),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1VideoConferenceListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceInfoQuery: t.Object({
    callId: t.String({ example: '697866d5c8b053302078137a' }),
  }),
  getApiV1VideoConferenceInfoHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1VideoConferenceInfoResponse200: t.Object({
    _id: t.Optional(t.String()),
    type: t.Optional(t.String()),
    users: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          username: t.Optional(t.String()),
          name: t.Optional(t.String()),
          avatarETag: t.Optional(t.String()),
          ts: t.Optional(
            t.String({ description: 'When the user became a member of the conference.' }),
          ),
          joined: t.Optional(t.Boolean({ description: 'Whether the member joined the call.' })),
          joinedAt: t.Optional(t.String()),
          declined: t.Optional(
            t.Boolean({
              description:
                'Whether the member declined the call. A member can decline and join later.',
            }),
          ),
          declinedAt: t.Optional(t.String()),
          leftAt: t.Optional(
            t.String({
              description: 'When the member last left the call. Cleared if the member rejoins.',
            }),
          ),
          leftReason: t.Optional(
            t.UnionEnum(['reported', 'timeout'], {
              description:
                "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
              default: undefined,
            }),
          ),
          lastSeenAt: t.Optional(t.String()),
          ringingAt: t.Optional(t.String({ description: 'When the member was last rung.' })),
        }),
      ),
    ),
    messages: t.Optional(t.Object({ started: t.Optional(t.String()) })),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    anonymousUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    createdAt: t.Optional(t.String()),
    providerName: t.Optional(t.String()),
    ringing: t.Optional(t.Boolean()),
    title: t.Optional(t.String()),
    rid: t.Optional(t.String()),
    createdBy: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        username: t.Optional(t.String()),
      }),
    ),
    _updatedAt: t.Optional(t.String()),
    url: t.Optional(t.String()),
    capabilities: t.Optional(
      t.Object({
        mic: t.Optional(t.Boolean()),
        cam: t.Optional(t.Boolean()),
        title: t.Optional(t.Boolean()),
        persistentChat: t.Optional(t.Boolean()),
        embedded: t.Optional(
          t.Boolean({
            description:
              'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
          }),
        ),
      }),
    ),
    chatAccess: t.Optional(
      t.Object(
        {
          rid: t.Optional(
            t.String({
              description:
                "The ID of the room that holds the call chat, either the conference's room or its discussion.",
            }),
          ),
          name: t.Optional(t.String({ description: 'The display name of that room.' })),
          type: t.Optional(t.String({ description: 'The room type.' })),
          membersWithoutAccess: t.Optional(
            t.Array(t.String(), {
              description: 'The user IDs of conference members who cannot read the call chat.',
            }),
          ),
          canInvite: t.Optional(
            t.Boolean({
              description:
                'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
            }),
          ),
        },
        { description: 'Where the call chat is and which conference members cannot read it.' },
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1VideoConferenceInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceProvidersHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1VideoConferenceProvidersResponse200: t.Object({
    data: t.Optional(
      t.Array(t.Object({ key: t.Optional(t.String()), label: t.Optional(t.String()) })),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1VideoConferenceProvidersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceStartHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceStartBody: t.Object({
    roomId: t.String({
      example: '674eca3e43725ce31dd9a2e8',
      description: 'Enter the room ID where you want to start the video call.',
    }),
    title: t.Optional(t.String({ description: 'Enter a title for the video call.' })),
    allowRinging: t.Optional(
      t.Boolean({
        description:
          'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
      }),
    ),
  }),
  postApiV1VideoConferenceStartResponse200: t.Object({
    data: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        callId: t.Optional(t.String()),
        rid: t.Optional(t.String()),
        providerName: t.Optional(t.String()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceStartResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceStartResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceJoinHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceJoinBody: t.Object({
    callId: t.String({
      example: '697887e3c8b0533020781a4a',
      description: 'Enter the video conference call ID that you want to join.',
    }),
    state: t.Optional(
      t.Object(
        {
          mic: t.Optional(
            t.Boolean({ description: 'Whether the microphone starts muted or unmuted.' }),
          ),
          cam: t.Optional(
            t.Boolean({ description: 'Whether the camera starts enabled or disabled.' }),
          ),
        },
        { description: 'Object containing initial device states.' },
      ),
    ),
  }),
  postApiV1VideoConferenceJoinResponse200: t.Object({
    url: t.Optional(
      t.String({
        description:
          'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
      }),
    ),
    providerName: t.Optional(t.String()),
    callId: t.Optional(t.String({ description: 'The video conference call ID.' })),
    rid: t.Optional(t.String({ description: 'The ID of the room the call belongs to.' })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceJoinResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceJoinResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceCancelHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceCancelBody: t.Object({
    callId: t.String({
      example: '697887e3c8b0533020781a4a',
      description: 'Enter the call ID that you want to cancel.',
    }),
  }),
  postApiV1VideoConferenceCancelResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1VideoConferenceCancelResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceCancelResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceDeclineHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceDeclineBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceDeclineResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1VideoConferenceDeclineResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceDeclineResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceDeclineResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceLeaveHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceLeaveBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceLeaveResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1VideoConferenceLeaveResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceLeaveResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceLeaveResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceHeartbeatHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceHeartbeatBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceHeartbeatResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1VideoConferenceHeartbeatResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceHeartbeatResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceHeartbeatResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRingHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceRingBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
      userId: t.String({
        example: 'kP3wQz8LmNvT5rXyB',
        description: 'The user ID (not the username) of the conference member to ring.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceRingResponse200: t.Object({
    rang: t.Optional(t.Boolean({ description: 'Whether the member was rung.' })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceRingResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRingResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRingResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRingResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceAddParticipantsHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceAddParticipantsBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
      users: t.Array(t.String(), {
        minItems: 1,
        maxItems: 10,
        example: ['sam.okafor', 'lee.chen'],
        description:
          'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
      }),
      ring: t.Optional(
        t.Boolean({
          description:
            'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceAddParticipantsResponse200: t.Object({
    added: t.Optional(
      t.Array(t.String(), { description: 'The user IDs of the members that were added.' }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceAddParticipantsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceAddParticipantsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceAddParticipantsResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRenameHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceRenameBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
      title: t.String({
        minLength: 1,
        maxLength: 200,
        example: 'Sprint planning',
        description: 'The new conference title. Leading and trailing spaces are removed.',
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceRenameResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1VideoConferenceRenameResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRenameResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceRenameResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceShareChatHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1VideoConferenceShareChatBody: t.Object(
    {
      callId: t.String({
        example: '697887e3c8b0533020781a4a',
        description: 'The video conference call ID.',
      }),
      mode: t.UnionEnum(['invite', 'discussion'], {
        example: 'discussion',
        description:
          'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
        default: undefined,
      }),
    },
    { additionalProperties: false },
  ),
  postApiV1VideoConferenceShareChatResponse200: t.Object({
    rid: t.Optional(t.String({ description: 'The ID of the room that holds the call chat.' })),
    success: t.Optional(t.Boolean()),
  }),
  postApiV1VideoConferenceShareChatResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceShareChatResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1VideoConferenceShareChatResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1VideoConferenceJoinableHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1VideoConferenceJoinableResponse200: t.Object({
    calls: t.Optional(
      t.Array(
        t.Object({
          callId: t.Optional(t.String()),
          name: t.Optional(
            t.String({
              description: 'The conference title, or the room name if the conference has no title.',
            }),
          ),
          createdAt: t.Optional(t.String()),
          usersCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of people in the call now.',
            }),
          ),
          participants: t.Optional(
            t.Array(
              t.Object({
                _id: t.Optional(t.String()),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
              }),
              {
                description:
                  'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
              },
            ),
          ),
          joined: t.Optional(t.Boolean({ description: 'Whether you are in the call.' })),
          declined: t.Optional(t.Boolean({ description: 'Whether you declined the call.' })),
          ringingAt: t.Optional(
            t.String({ description: 'When you were last rung for this call.' }),
          ),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1VideoConferenceJoinableResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1GetMediaCallsStateHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1GetMediaCallsStateResponse200: t.Object({
    calls: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(
            t.String({
              format: 'uuid',
              example: '9f44ec94-2046-4fac-976b-fa8b0e022b08',
              description: 'Unique identifier of the call.',
            }),
          ),
          service: t.Optional(
            t.Literal('webrtc', {
              example: 'webrtc',
              description: 'Underlying media service powering the call.',
            }),
          ),
          kind: t.Optional(
            t.Literal('direct', { example: 'direct', description: 'Call topology.' }),
          ),
          state: t.Optional(
            t.UnionEnum(['ringing', 'active'], {
              example: 'ringing',
              description:
                'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
              default: undefined,
            }),
          ),
          createdBy: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String({ example: 'user' })),
                id: t.Optional(
                  t.String({ example: 'aEGCdnFoBFCFNdiyX', description: 'Rocket.Chat user id.' }),
                ),
                contractId: t.Optional(
                  t.String({
                    format: 'uuid',
                    example: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4',
                    description:
                      'Device/session contract id registered with the media-call service.',
                  }),
                ),
              },
              { description: 'The actor who created the call.' },
            ),
          ),
          createdAt: t.Optional(
            t.Date({
              example: '2026-04-30T13:30:53.165Z',
              description: 'When the call record was created on the server.',
            }),
          ),
          caller: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String({ example: 'user' })),
                id: t.Optional(t.String({ example: 'aEGCdnFoBFCFNdiyX' })),
                contractId: t.Optional(
                  t.String({ example: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4' }),
                ),
                displayName: t.Optional(t.String({ example: 'Funke Olasupo' })),
                username: t.Optional(t.String({ example: 'funke.olasupo' })),
              },
              { description: 'The party initiating the call. Always carries `contractId`.' },
            ),
          ),
          callee: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String({ example: 'user' })),
                id: t.Optional(t.String({ example: 'iaZWAXecuCuBx4FnX' })),
                contractId: t.Optional(
                  t.String({
                    example: '7488b84e-e096-46fb-8d62-1e6e3db479c9',
                    description: 'Set once the call is accepted.',
                  }),
                ),
                displayName: t.Optional(t.String({ example: 'Agent1' })),
                username: t.Optional(t.String({ example: 'agent1' })),
              },
              {
                description:
                  'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
              },
            ),
          ),
          expiresAt: t.Optional(
            t.String({
              example: '2026-04-30T13:33:12.993Z',
              description: 'When the current state will expire if no further activity occurs.',
            }),
          ),
          uids: t.Optional(
            t.Array(t.String(), {
              example: ['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX'],
              description: 'User IDs of every participant in the call.',
            }),
          ),
          ended: t.Optional(
            t.Boolean({
              example: false,
              description: 'Always `false` for entries returned by this endpoint.',
            }),
          ),
          callerRequestedId: t.Optional(
            t.String({
              example: '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
              description: 'Client-supplied correlation id for the call request.',
            }),
          ),
          features: t.Optional(
            t.Array(t.String(), {
              example: ['audio', 'screen-share', 'transfer', 'hold'],
              description: 'Feature flags negotiated for this call.',
            }),
          ),
          _updatedAt: t.Optional(
            t.String({
              example: '2026-04-30T13:31:12.993Z',
              description: 'When the call record was last updated.',
            }),
          ),
          acceptedAt: t.Optional(
            t.String({
              example: '2026-04-30T13:31:10.070Z',
              description: 'Set once the callee accepts. Absent while ringing.',
            }),
          ),
          activatedAt: t.Optional(
            t.String({
              example: '2026-04-30T13:31:12.698Z',
              description: 'Set once media becomes active. Absent while ringing.',
            }),
          ),
        }),
        { description: 'All in-flight calls the authenticated user participates in.' },
      ),
    ),
    success: t.Optional(t.Boolean({ example: true })),
  }),
  postApiV1GetMediaCallsStateResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1MediaCallsInfoQuery: t.Object({ callId: t.String() }),
  getApiV1MediaCallsInfoHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1MediaCallsInfoResponse200: t.Object({
    call: t.Optional(
      t.Object({
        _id: t.Optional(t.String({ description: 'The media call ID.' })),
        service: t.Optional(t.Literal('webrtc')),
        kind: t.Optional(t.Literal('direct')),
        state: t.Optional(
          t.UnionEnum(['none', 'ringing', 'accepted', 'active', 'hangup'], { default: undefined }),
        ),
        createdBy: t.Optional(t.Object({}, { description: 'The actor who created the call.' })),
        createdAt: t.Optional(t.Date()),
        caller: t.Optional(
          t.Object(
            {
              type: t.Optional(t.String()),
              id: t.Optional(t.String()),
              contractId: t.Optional(t.String()),
              displayName: t.Optional(t.String()),
              username: t.Optional(t.String()),
              sipExtension: t.Optional(t.String()),
            },
            { description: 'The party that started the call. `type` is `user` or `sip`.' },
          ),
        ),
        callee: t.Optional(
          t.Object(
            {
              type: t.Optional(t.String()),
              id: t.Optional(t.String()),
              contractId: t.Optional(t.String()),
              displayName: t.Optional(t.String()),
              username: t.Optional(t.String()),
              sipExtension: t.Optional(t.String()),
            },
            { description: 'The party being called. `type` is `user` or `sip`.' },
          ),
        ),
        ended: t.Optional(t.Boolean()),
        endedBy: t.Optional(t.Object({})),
        endedAt: t.Optional(t.Date()),
        hangupReason: t.Optional(t.String()),
        expiresAt: t.Optional(t.Date()),
        acceptedAt: t.Optional(t.Date()),
        activatedAt: t.Optional(t.Date()),
        uids: t.Optional(
          t.Array(t.String(), { description: 'The user IDs of the call participants.' }),
        ),
        features: t.Optional(t.Array(t.String())),
        sipCallId: t.Optional(
          t.String({
            description:
              'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
          }),
        ),
        _updatedAt: t.Optional(t.Date()),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1MediaCallsInfoResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1MediaCallsInfoResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1MediaCallsInfoResponse404: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AuditAuditionsQuery: t.Object({ startDate: t.Date(), endDate: t.Date() }),
  getApiV1AuditAuditionsHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  getApiV1AuditAuditionsResponse200: t.Object(
    {
      auditions: t.Array(
        t.Object(
          {
            _id: t.String(),
            _updatedAt: t.Optional(t.Date()),
            ts: t.Date(),
            results: t.Number(),
            u: t.Object(
              {
                _id: t.String(),
                username: t.Optional(t.String()),
                name: t.Optional(t.String()),
                avatarETag: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
            fields: t.Object(
              {
                type: t.String(),
                msg: t.Optional(t.Union([t.String(), t.Null()])),
                startDate: t.Optional(t.Union([t.Date(), t.Null()])),
                endDate: t.Optional(t.Union([t.Date(), t.Null()])),
                rids: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                room: t.Optional(t.Union([t.String(), t.Null()])),
                users: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
                visitor: t.Optional(t.Union([t.String(), t.Null()])),
                agent: t.Optional(t.Union([t.String(), t.Null()])),
                filters: t.Optional(t.Union([t.String(), t.Null()])),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'The audit log entries recorded in the requested period.' },
      ),
      success: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  getApiV1AuditAuditionsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1AuditAuditionsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AuditMessagesHeaders: t.Object({ 'x-user-id': t.String(), 'x-auth-token': t.String() }),
  postApiV1AuditMessagesBody: t.Object(
    {
      rid: t.Optional(
        t.String({ example: 'GENERAL', description: 'The ID of the room to search in. Optional.' }),
      ),
      startDate: t.Date({
        example: '2026-08-01T00:00:00.000Z',
        description: 'The beginning of the period to search, as an ISO date string.',
      }),
      endDate: t.Date({
        example: '2026-08-20T23:59:59.999Z',
        description: 'The end of the period to search, as an ISO date string.',
      }),
      users: t.Array(t.String(), {
        example: ['dana.reyes'],
        description: 'The usernames whose messages are audited.',
      }),
      msg: t.Union([
        t.String({
          example: 'incident report',
          description: 'The text to search for in the messages.',
        }),
        t.Null(),
      ]),
      type: t.String({
        example: 'u',
        description:
          'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
      }),
      visitor: t.Optional(
        t.Union([
          t.String({
            example: '8f4c2d1e9a7b6c5d3e2f1a0b',
            description: 'The ID of the Omnichannel visitor to audit.',
          }),
          t.Null(),
        ]),
      ),
      agent: t.Optional(
        t.Union([
          t.String({
            example: 'rbAXPnMktTFbNpwtJ',
            description: 'The ID of the Omnichannel agent to audit.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1AuditMessagesResponse200: t.Object(
    {
      messages: t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
        }),
        { description: 'The messages matching the audit search.' },
      ),
      success: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  postApiV1AuditMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AuditMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AuditMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AuditOmnichannelMessagesHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  postApiV1AuditOmnichannelMessagesBody: t.Object(
    {
      startDate: t.Date({
        example: '2026-08-01T00:00:00.000Z',
        description: 'The beginning of the period to search, as an ISO date string.',
      }),
      endDate: t.Date({
        example: '2026-08-20T23:59:59.999Z',
        description: 'The end of the period to search, as an ISO date string.',
      }),
      users: t.Array(t.String(), {
        example: ['dana.reyes'],
        description: 'The usernames associated with the audit search.',
      }),
      msg: t.Union([
        t.String({ example: 'refund', description: 'The text to search for in the messages.' }),
        t.Null(),
      ]),
      type: t.String({ example: 'u', description: 'The audit type recorded in the audit log.' }),
      visitor: t.Optional(
        t.Union([
          t.String({
            example: '8f4c2d1e9a7b6c5d3e2f1a0b',
            description: 'The ID of the Omnichannel visitor to audit.',
          }),
          t.Null(),
        ]),
      ),
      agent: t.Optional(
        t.Union([
          t.String({
            example: 'rbAXPnMktTFbNpwtJ',
            description: 'The ID of the Omnichannel agent to audit.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  postApiV1AuditOmnichannelMessagesResponse200: t.Object(
    {
      messages: t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          rid: t.Optional(t.String()),
          msg: t.Optional(t.String()),
          ts: t.Optional(t.String()),
          u: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              username: t.Optional(t.String()),
              name: t.Optional(t.String()),
            }),
          ),
        }),
        { description: 'The Omnichannel messages matching the audit search.' },
      ),
      success: t.Boolean(),
    },
    { additionalProperties: false },
  ),
  postApiV1AuditOmnichannelMessagesResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1AuditOmnichannelMessagesResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  postApiV1AuditOmnichannelMessagesResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }

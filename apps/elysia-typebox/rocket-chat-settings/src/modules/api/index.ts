import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/settings.public', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SettingsPublicQuery,
    response: { 200: ApiModel.getApiV1SettingsPublicResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Get Public Settings',
      description:
        'List all public settings. Learn how this can be used in configuring your workspace in this <a href="https://docs.rocket.chat/docs/manage-settings-using-environmental-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added the `_id` query parameter for filtering.|',
      operationId: 'get-api-v1-settings.public',
    },
  })
  .get('/api/v1/settings.oauth', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1SettingsOauthResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Get OAuth Settings',
      description:
        'Lists the <a href="https://docs.rocket.chat/docs/oauth" target="_blank">login service</a> configurations available to login clients. This public endpoint does not require authentication.\n\nFor SAML, the response contains the stored service configuration but excludes the `secret` object. `hideButtonOnMobile` is `true` for SAML: mobile and desktop apps can open SAML authentication in the system browser and receive the credential through the `rocketchat://auth` link.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Updated `hideButtonOnMobile` for the SAML system-browser login flow. |\n|0.64.0            | Renamed field `appId` to `clientId` and added flag `custom` to indicate whether the OAuth service is customized and fix `id` inconsistence (set all cases to `_id`)       |\n|0.63.0            | Added       |',
      operationId: 'get-api-v1-settings.oauth',
    },
  })
  .get('/api/v1/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SettingsQuery,
    headers: ApiModel.getApiV1SettingsHeaders,
    response: {
      200: ApiModel.getApiV1SettingsResponse200,
      401: ApiModel.getApiV1SettingsResponse401,
      403: ApiModel.getApiV1SettingsResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get Private Settings',
      description:
        'List all private settings. Learn how this can be used in configuring your server in this <a href="https://docs.rocket.chat/docs/deployment-environment-variables" target="_blank">guide</a>.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |',
      operationId: 'get-api-v1-settings',
    },
  })
  .post('/api/v1/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SettingsHeaders,
    body: ApiModel.postApiV1SettingsBody,
    response: {
      200: ApiModel.postApiV1SettingsResponse200,
      400: ApiModel.postApiV1SettingsResponse400,
      401: ApiModel.postApiV1SettingsResponse401,
      403: ApiModel.postApiV1SettingsResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update Settings in Bulk',
      description:
        'Updates multiple private workspace settings in a single request. \n\nPermission required: `edit-privileged-setting`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.6.0            | Added       |',
      operationId: 'post-api-v1-settings',
    },
  })
  .post('/api/v1/settings.addCustomOAuth', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SettingsAddCustomOAuthHeaders,
    body: ApiModel.postApiV1SettingsAddCustomOAuthBody,
    response: {
      200: ApiModel.postApiV1SettingsAddCustomOAuthResponse200,
      400: ApiModel.postApiV1SettingsAddCustomOAuthResponse400,
      401: ApiModel.postApiV1SettingsAddCustomOAuthResponse401,
      403: ApiModel.postApiV1SettingsAddCustomOAuthResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Add Custom OAuth',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAdd a <a href="https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> to your workspace. Two-factor authentication is required.\n\nFrom Rocket.Chat 9.0.0, Custom OAuth is available on Starter workspaces and on all premium plans (Commercial, Government, and Defense). It is not available on Community workspaces, where this endpoint returns `error-action-not-allowed`. See <a href="https://docs.rocket.chat/docs/our-plans" target="_blank">Our Plans</a> for details.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0            | Added premium plan availability details.       |',
      operationId: 'post-api-v1-settings.addCustomOAuth',
    },
  })
  .post('/api/v1/settings.removeCustomOAuth', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SettingsRemoveCustomOAuthHeaders,
    body: ApiModel.postApiV1SettingsRemoveCustomOAuthBody,
    response: {
      200: ApiModel.postApiV1SettingsRemoveCustomOAuthResponse200,
      400: ApiModel.postApiV1SettingsRemoveCustomOAuthResponse400,
      401: ApiModel.postApiV1SettingsRemoveCustomOAuthResponse401,
      403: ApiModel.postApiV1SettingsRemoveCustomOAuthResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Remove Custom OAuth',
      description:
        'Remove a <a href=" https://docs.rocket.chat/docs/oauth#add-custom-oauth" target="_blank">custom OAuth integration</a> from your workspace. All the `Accounts_OAuth_Custom-<Name>-*` settings of the named service are deleted. This endpoint requires 2FA.\n\nIt replaces the `removeOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-settings.removeCustomOAuth',
    },
  })
  .post('/api/v1/settings.refreshOAuthServices', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SettingsRefreshOAuthServicesHeaders,
    response: {
      200: ApiModel.postApiV1SettingsRefreshOAuthServicesResponse200,
      401: ApiModel.postApiV1SettingsRefreshOAuthServicesResponse401,
      403: ApiModel.postApiV1SettingsRefreshOAuthServicesResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Refresh OAuth Services',
      description:
        'Reload the workspace <a href=" https://docs.rocket.chat/docs/oauth" target="_blank">OAuth service</a> configurations from the current settings. Use it after adding or removing a custom OAuth service so that the login services are rebuilt. This endpoint takes no body and requires 2FA.\n\nIt replaces the `refreshOAuthService` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `add-oauth-service`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-settings.refreshOAuthServices',
    },
  })
  .get('/api/v1/settings/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1SettingsIdParams,
    headers: ApiModel.getApiV1SettingsIdHeaders,
    response: {
      200: ApiModel.getApiV1SettingsIdResponse200,
      401: ApiModel.getApiV1SettingsIdResponse401,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get Setting',
      description:
        'Get details of a setting by ID.\nPermission required: `view-privileged-setting`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.42.0            | Added       |',
      operationId: 'get-api-v1-settings-_id',
    },
  })
  .post('/api/v1/settings/:_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1SettingsIdParams,
    headers: ApiModel.postApiV1SettingsIdHeaders,
    body: ApiModel.postApiV1SettingsIdBody,
    response: {
      200: ApiModel.postApiV1SettingsIdResponse200,
      401: ApiModel.postApiV1SettingsIdResponse401,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update Setting',
      description:
        "Permission required: `edit-privileged-setting`\n\nThe `_id` of a setting is the first argument of the `RocketChat.settings.add` method used in `Rocket.Chat/packages/rocketchat-lib/server/startup/settings.js` (among other files).\n\nFor example, the following code in `settings.js` file:\n  ```json\n  this.add('Accounts_AllowAnonymousRead', false, {\n    type: 'boolean',\n    public: true  });\n  ```\n  This means that the setting labeled `Allow anonymous read` in the section `Accounts` has `_id` equal to `Accounts_AllowAnonymousRead`. The second argument is the default value (false). The third argument specifies the variable's type and whether it is public, hidden, and so on.\n\n  To set a color, you can send:\n  ```json\n  { value: '<color-code>',\n    editor: 'color' }\n  ```\n\n  And also to trigger a action-button, use:\n  ```json\n  { execute: true }\n  ```\n  ### Changelog\n  | Version      | Description |\n  | ---------------- | ------------|\n  |0.65.0            | Added option to set a color and trigger an action       |\n  |0.42.0            | Added       |",
      operationId: 'post-api-v1-settings-_id',
    },
  })
  .get('/api/v1/setupWizard.parameters', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1SetupWizardParametersResponse200,
      403: ApiModel.getApiV1SetupWizardParametersResponse403,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get Setup Wizard Parameters',
      description:
        'Returns the settings used by the setup wizard and whether the workspace is already registered with Rocket.Chat Cloud.\n\nThis endpoint does not require authentication, because the setup wizard runs before the first administrator account exists. \nIf the setup wizard is completed, the endpoint returns a `403` response. \n\nThis endpoint replaces the `getSetupWizardParameters` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-setupWizard.parameters',
    },
  })
  .get('/api/v1/service.configurations', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1ServiceConfigurationsResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Get OAuth Service Configuration',
      description: 'List out all the active OAuth services configured with details.',
      operationId: 'get-api-v1-service.configurations',
    },
  })
  .post('/api/v1/cloud.connectWorkspace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CloudConnectWorkspaceHeaders,
    body: ApiModel.postApiV1CloudConnectWorkspaceBody,
    response: {
      200: ApiModel.postApiV1CloudConnectWorkspaceResponse200,
      400: ApiModel.postApiV1CloudConnectWorkspaceResponse400,
      401: ApiModel.postApiV1CloudConnectWorkspaceResponse401,
      403: ApiModel.postApiV1CloudConnectWorkspaceResponse403,
    },
    detail: {
      tags: ['Cloud'],
      summary: 'Connect Workspace to Cloud',
      description:
        'Connect the workspace to <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a> using a registration token. To get a registration token, refer to [Registration via Token](https://docs.rocket.chat/docs/register-your-workspace#how-to-get-a-token).\n\nPermission required: `manage-cloud`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |',
      operationId: 'post-api-v1-cloud.connectWorkspace',
    },
  })
  .post('/api/v1/cloud.manualRegister', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1CloudManualRegisterHeaders,
    body: ApiModel.postApiV1CloudManualRegisterBody,
    response: {
      200: ApiModel.postApiV1CloudManualRegisterResponse200,
      400: ApiModel.postApiV1CloudManualRegisterResponse400,
      401: ApiModel.postApiV1CloudManualRegisterResponse401,
    },
    detail: {
      tags: ['Cloud'],
      summary: 'Manual Cloud Register',
      description:
        'Manually register a workspace on <a href="https://docs.rocket.chat/docs/rocketchat-cloud" target="_blank">Rocket.Chat Cloud</a>.\nPermission required: `register-on-cloud`.',
      operationId: 'post-api-v1-cloud.manualRegister',
    },
  })
  .get('/api/v1/cloud.registrationStatus', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1CloudRegistrationStatusHeaders,
    response: {
      200: ApiModel.getApiV1CloudRegistrationStatusResponse200,
      401: ApiModel.getApiV1CloudRegistrationStatusResponse401,
      403: ApiModel.getApiV1CloudRegistrationStatusResponse403,
    },
    detail: {
      tags: ['Cloud'],
      summary: 'Get Workspace Registration Status',
      description:
        "Returns the workspace's current Rocket.Chat Cloud registration status. \n\nPermission required: `manage-cloud`.",
      operationId: 'get-api-v1-cloud.registrationStatus',
    },
  })
  .get('/api/v1/cloud.workspaceRegisterData', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1CloudWorkspaceRegisterDataHeaders,
    response: {
      200: ApiModel.getApiV1CloudWorkspaceRegisterDataResponse200,
      401: ApiModel.getApiV1CloudWorkspaceRegisterDataResponse401,
      403: ApiModel.getApiV1CloudWorkspaceRegisterDataResponse403,
    },
    detail: {
      tags: ['Cloud'],
      summary: 'Get Workspace Registration Data',
      description:
        'Returns the workspace registration payload used to register the workspace with Rocket.Chat Cloud offline. The `registerData` value is a base64-encoded JSON string.\n\nPermission required: `manage-cloud`.\n\nThis endpoint replaces the `cloud:getWorkspaceRegisterData` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-cloud.workspaceRegisterData',
    },
  })
  .post('/api/v1/dns.resolve.txt', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1DnsResolveTxtQuery,
    headers: ApiModel.postApiV1DnsResolveTxtHeaders,
    response: {
      200: ApiModel.postApiV1DnsResolveTxtResponse200,
      400: ApiModel.postApiV1DnsResolveTxtResponse400,
      401: ApiModel.postApiV1DnsResolveTxtResponse401,
    },
    detail: {
      tags: ['DNS'],
      summary: 'Resolve DNS Text Records',
      description: 'Resolves DNS text records (TXT records) for a hostname.',
      operationId: 'post-api-v1-dns.resolve.txt',
    },
  })
  .post('/api/v1/dns.resolve.srv', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV1DnsResolveSrvQuery,
    headers: ApiModel.postApiV1DnsResolveSrvHeaders,
    response: {
      200: ApiModel.postApiV1DnsResolveSrvResponse200,
      400: ApiModel.postApiV1DnsResolveSrvResponse400,
      401: ApiModel.postApiV1DnsResolveSrvResponse401,
    },
    detail: {
      tags: ['DNS'],
      summary: 'Resolve DNS URL Records',
      description: 'Resolves DNS URL records for a hostname.',
      operationId: 'post-api-v1-dns.resolve.srv',
    },
  })
  .get('/api/v1/e2e.fetchMyKeys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1E2eFetchMyKeysHeaders,
    response: {
      200: ApiModel.getApiV1E2eFetchMyKeysResponse200,
      401: ApiModel.getApiV1E2eFetchMyKeysResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Get E2E Keys',
      description: 'Retrieves E2E keys of logged in user.',
      operationId: 'get-api-v1-e2e.fetchMyKeys',
    },
  })
  .get('/api/v1/e2e.getUsersOfRoomWithoutKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1E2eGetUsersOfRoomWithoutKeyQuery,
    headers: ApiModel.getApiV1E2eGetUsersOfRoomWithoutKeyHeaders,
    response: {
      200: ApiModel.getApiV1E2eGetUsersOfRoomWithoutKeyResponse200,
      400: ApiModel.getApiV1E2eGetUsersOfRoomWithoutKeyResponse400,
      401: ApiModel.getApiV1E2eGetUsersOfRoomWithoutKeyResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Get Users of Room Without E2E key',
      description: 'Retrieves user IDs Of room without E2E key.',
      operationId: 'get-api-v1-e2e.getUsersOfRoomWithoutKey',
    },
  })
  .post('/api/v1/e2e.setRoomKeyID', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eSetRoomKeyIDHeaders,
    body: ApiModel.postApiV1E2eSetRoomKeyIDBody,
    response: {
      200: ApiModel.postApiV1E2eSetRoomKeyIDResponse200,
      400: ApiModel.postApiV1E2eSetRoomKeyIDResponse400,
      401: ApiModel.postApiV1E2eSetRoomKeyIDResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Set Room E2E Key',
      operationId: 'post-api-v1-e2e.setRoomKeyID',
    },
  })
  .post('/api/v1/e2e.setUserPublicAndPrivateKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eSetUserPublicAndPrivateKeysHeaders,
    body: ApiModel.postApiV1E2eSetUserPublicAndPrivateKeysBody,
    response: {
      200: ApiModel.postApiV1E2eSetUserPublicAndPrivateKeysResponse200,
      400: ApiModel.postApiV1E2eSetUserPublicAndPrivateKeysResponse400,
      401: ApiModel.postApiV1E2eSetUserPublicAndPrivateKeysResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Set User Key',
      operationId: 'post-api-v1-e2e.setUserPublicAndPrivateKeys',
    },
  })
  .post('/api/v1/e2e.updateGroupKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eUpdateGroupKeyHeaders,
    body: ApiModel.postApiV1E2eUpdateGroupKeyBody,
    response: {
      200: ApiModel.postApiV1E2eUpdateGroupKeyResponse200,
      400: ApiModel.postApiV1E2eUpdateGroupKeyResponse400,
      401: ApiModel.postApiV1E2eUpdateGroupKeyResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Update User E2E Key in Room',
      operationId: 'post-api-v1-e2e.updateGroupKey',
    },
  })
  .post('/api/v1/e2e.requestSubscriptionKeys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eRequestSubscriptionKeysHeaders,
    response: {
      200: ApiModel.postApiV1E2eRequestSubscriptionKeysResponse200,
      401: ApiModel.postApiV1E2eRequestSubscriptionKeysResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Request Subscription Keys',
      description:
        'Requests the E2E encryption keys for the rooms the authenticated user is subscribed to. Other room members are notified to share their keys with the requesting user. This endpoint replaces the `e2e.requestSubscriptionKeys` DDP method, which was removed in 9.0.0. \n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.6.0   | Added       |',
      operationId: 'post-api-v1-e2e.requestSubscriptionKeys',
    },
  })
  .post('/api/v1/e2e.acceptSuggestedGroupKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eAcceptSuggestedGroupKeyHeaders,
    body: ApiModel.postApiV1E2eAcceptSuggestedGroupKeyBody,
    response: {
      200: ApiModel.postApiV1E2eAcceptSuggestedGroupKeyResponse200,
      400: ApiModel.postApiV1E2eAcceptSuggestedGroupKeyResponse400,
      401: ApiModel.postApiV1E2eAcceptSuggestedGroupKeyResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Accept Suggested Group Key',
      description:
        "Accepts the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key becomes the user's room key, and the user is removed from the room's queue of users waiting for a key. If the user has no previous room keys, the suggested previous room keys are also saved.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
      operationId: 'post-api-v1-e2e.acceptSuggestedGroupKey',
    },
  })
  .post('/api/v1/e2e.rejectSuggestedGroupKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eRejectSuggestedGroupKeyHeaders,
    body: ApiModel.postApiV1E2eRejectSuggestedGroupKeyBody,
    response: {
      200: ApiModel.postApiV1E2eRejectSuggestedGroupKeyResponse200,
      400: ApiModel.postApiV1E2eRejectSuggestedGroupKeyResponse400,
      401: ApiModel.postApiV1E2eRejectSuggestedGroupKeyResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Reject Suggested Group Key',
      description:
        "Rejects the E2E group key that another room member suggested for the authenticated user in an encrypted room. The suggested key and suggested previous room keys are discarded, and the user is added back to the room's queue of users waiting for a key.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.0.0   | Added       |",
      operationId: 'post-api-v1-e2e.rejectSuggestedGroupKey',
    },
  })
  .get('/api/v1/e2e.fetchUsersWaitingForGroupKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1E2eFetchUsersWaitingForGroupKeyQuery,
    headers: ApiModel.getApiV1E2eFetchUsersWaitingForGroupKeyHeaders,
    response: {
      200: ApiModel.getApiV1E2eFetchUsersWaitingForGroupKeyResponse200,
      400: ApiModel.getApiV1E2eFetchUsersWaitingForGroupKeyResponse400,
      401: ApiModel.getApiV1E2eFetchUsersWaitingForGroupKeyResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Get Users Waiting for Group Key',
      description:
        "Retrieves, for each of the specified encrypted rooms, the members who are waiting for the room's E2E key and have an E2E public key. Members who already have a room key or a suggested key are not returned, and the authenticated user is excluded. Up to 50 users are returned per room, and rooms with no waiting users are left out of the response.\n\nIf E2E encryption is disabled in the workspace, `usersWaitingForE2EKeys` is an empty object.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
      operationId: 'get-api-v1-e2e.fetchUsersWaitingForGroupKey',
    },
  })
  .post('/api/v1/e2e.provideUsersSuggestedGroupKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eProvideUsersSuggestedGroupKeysHeaders,
    body: ApiModel.postApiV1E2eProvideUsersSuggestedGroupKeysBody,
    response: {
      200: ApiModel.postApiV1E2eProvideUsersSuggestedGroupKeysResponse200,
      400: ApiModel.postApiV1E2eProvideUsersSuggestedGroupKeysResponse400,
      401: ApiModel.postApiV1E2eProvideUsersSuggestedGroupKeysResponse401,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Provide Suggested Group Keys to Users',
      description:
        "Suggests E2E group keys to members of encrypted rooms who are waiting for a key. For each room, list the users and the room key encrypted with each user's public key. Each user then accepts or rejects the suggested key. The users are removed from the room's queue of users waiting for a key.\n\nRooms that the authenticated user can't access are skipped, and users who aren't members of a room are ignored. If E2E encryption is disabled in the workspace, the request succeeds without making any changes.\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 6.10.0  | Added       |",
      operationId: 'post-api-v1-e2e.provideUsersSuggestedGroupKeys',
    },
  })
  .post('/api/v1/e2e.resetRoomKey', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1E2eResetRoomKeyHeaders,
    body: ApiModel.postApiV1E2eResetRoomKeyBody,
    response: {
      200: ApiModel.postApiV1E2eResetRoomKeyResponse200,
      400: ApiModel.postApiV1E2eResetRoomKeyResponse400,
      401: ApiModel.postApiV1E2eResetRoomKeyResponse401,
      403: ApiModel.postApiV1E2eResetRoomKeyResponse403,
    },
    detail: {
      tags: ['E2E'],
      summary: 'Reset Room E2E Key',
      description:
        "Resets the E2E key of an encrypted room. For every member who has a key for the room, the current key is moved to their previous room keys, and the latest 10 previous keys are kept. Members other than the authenticated user are added to the room's queue of users waiting for the new key, up to 50 members. The new key is set for the authenticated user.\n\nThe authenticated user must have E2E keys, and the room must already be encrypted. Only one reset can run for a room at a time.\n\nPermission required: `toggle-room-e2e-encryption`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n|9.0.0            | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 8.3.0   | The `403` response returns `error-not-allowed` instead of `unauthorized` |\n| 7.0.0   | Added       |",
      operationId: 'post-api-v1-e2e.resetRoomKey',
    },
  })
  .post('/api/v1/uploadImportFile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UploadImportFileHeaders,
    body: ApiModel.postApiV1UploadImportFileBody,
    response: {
      200: ApiModel.postApiV1UploadImportFileResponse200,
      400: ApiModel.postApiV1UploadImportFileResponse400,
      401: ApiModel.postApiV1UploadImportFileResponse401,
    },
    detail: {
      tags: ['Import'],
      summary: 'Upload Import File',
      description:
        'This endpoint takes in the binary content of the imported file, along with additional information about its content, and stores it in a buffer. Permission required: `run-import`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'post-api-v1-uploadImportFile',
    },
  })
  .post('/api/v1/downloadPublicImportFile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1DownloadPublicImportFileHeaders,
    body: ApiModel.postApiV1DownloadPublicImportFileBody,
    response: {
      200: ApiModel.postApiV1DownloadPublicImportFileResponse200,
      400: ApiModel.postApiV1DownloadPublicImportFileResponse400,
      401: ApiModel.postApiV1DownloadPublicImportFileResponse401,
      403: ApiModel.postApiV1DownloadPublicImportFileResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Download Public Import File',
      description:
        'Download the public import file.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'post-api-v1-downloadPublicImportFile',
    },
  })
  .post('/api/v1/startImport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1StartImportHeaders,
    body: ApiModel.postApiV1StartImportBody,
    response: {
      200: ApiModel.postApiV1StartImportResponse200,
      401: ApiModel.postApiV1StartImportResponse401,
      403: ApiModel.postApiV1StartImportResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Start Import',
      description:
        'Triggers the process of importing users, rooms and messages to the workspace.\nPermission required: `run-import`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.0.0            | Remove required extra data from `users` and `channels` parameters. Use only record ID of the users or channels.   |\n|3.0.0            | Added       |',
      operationId: 'post-api-v1-startImport',
    },
  })
  .get('/api/v1/getImportFileData', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1GetImportFileDataHeaders,
    response: {
      200: ApiModel.getApiV1GetImportFileDataResponse200,
      401: ApiModel.getApiV1GetImportFileDataResponse401,
      403: ApiModel.getApiV1GetImportFileDataResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Get Import File Data',
      description:
        'Get the import file data.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'get-api-v1-getImportFileData',
    },
  })
  .get('/api/v1/getImportProgress', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1GetImportProgressHeaders,
    response: {
      200: ApiModel.getApiV1GetImportProgressResponse200,
      401: ApiModel.getApiV1GetImportProgressResponse401,
      403: ApiModel.getApiV1GetImportProgressResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Get Import Progress',
      description:
        'Get the progress of the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'get-api-v1-getImportProgress',
    },
  })
  .get('/api/v1/getLatestImportOperations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1GetLatestImportOperationsHeaders,
    response: {
      200: ApiModel.getApiV1GetLatestImportOperationsResponse200,
      401: ApiModel.getApiV1GetLatestImportOperationsResponse401,
      403: ApiModel.getApiV1GetLatestImportOperationsResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Get Latest Import Operations',
      description:
        'Get latests import operations.\nPermission required: `view-import-operations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'get-api-v1-getLatestImportOperations',
    },
  })
  .post('/api/v1/downloadPendingFiles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1DownloadPendingFilesHeaders,
    response: {
      200: ApiModel.postApiV1DownloadPendingFilesResponse200,
      401: ApiModel.postApiV1DownloadPendingFilesResponse401,
      403: ApiModel.postApiV1DownloadPendingFilesResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Download Pending Files',
      description:
        'Dowbload pending files.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'post-api-v1-downloadPendingFiles',
    },
  })
  .post('/api/v1/downloadPendingAvatars', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1DownloadPendingAvatarsHeaders,
    response: {
      200: ApiModel.postApiV1DownloadPendingAvatarsResponse200,
      401: ApiModel.postApiV1DownloadPendingAvatarsResponse401,
      403: ApiModel.postApiV1DownloadPendingAvatarsResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Download Pending Avatars',
      description:
        'Download pending avatars from the import.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'post-api-v1-downloadPendingAvatars',
    },
  })
  .get('/api/v1/getCurrentImportOperation', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1GetCurrentImportOperationHeaders,
    response: {
      200: ApiModel.getApiV1GetCurrentImportOperationResponse200,
      401: ApiModel.getApiV1GetCurrentImportOperationResponse401,
      403: ApiModel.getApiV1GetCurrentImportOperationResponse403,
    },
    detail: {
      tags: ['Import'],
      summary: 'Get Current Import Operations',
      description:
        'Get the current import operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.0.0            | Added       |',
      operationId: 'get-api-v1-getCurrentImportOperation',
    },
  })
  .get('/api/v1/importers.list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1ImportersListHeaders,
    response: {
      200: ApiModel.getApiV1ImportersListResponse200,
      401: ApiModel.getApiV1ImportersListResponse401,
    },
    detail: {
      tags: ['Import'],
      summary: 'Get List of Imports',
      description:
        'Use this endpoint to view the list of imports in the workspace. Permission required: `run-import`',
      operationId: 'get-api-v1-importers.list',
    },
  })
  .post('/api/v1/import.new', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImportNewHeaders,
    response: {
      200: ApiModel.postApiV1ImportNewResponse200,
      401: ApiModel.postApiV1ImportNewResponse401,
      403: ApiModel.postApiV1ImportNewResponse403,
    },
    detail: {
      tags: ['Bulk User Import'],
      summary: 'Create New Import Operation',
      description:
        'Creates a new import operation; if an operation was already running, it will be aborted. Any data from previous imports will be cleared automatically.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      operationId: 'post-api-v1-import.new',
    },
  })
  .post('/api/v1/import.addUsers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImportAddUsersHeaders,
    body: ApiModel.postApiV1ImportAddUsersBody,
    response: {
      200: ApiModel.postApiV1ImportAddUsersResponse200,
      401: ApiModel.postApiV1ImportAddUsersResponse401,
      403: ApiModel.postApiV1ImportAddUsersResponse403,
    },
    detail: {
      tags: ['Bulk User Import'],
      summary: 'Add Users',
      description:
        'Adds user data to the import staging area. It requires the current import operation status to be either `new` or `ready`. If successful, it changes the operation state to `ready`.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      operationId: 'post-api-v1-import.addUsers',
    },
  })
  .post('/api/v1/import.run', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImportRunHeaders,
    response: {
      200: ApiModel.postApiV1ImportRunResponse200,
      401: ApiModel.postApiV1ImportRunResponse401,
      403: ApiModel.postApiV1ImportRunResponse403,
    },
    detail: {
      tags: ['Bulk User Import'],
      summary: 'Run Import Operation',
      description:
        "Process the data from the current import operation, creating the users on Rocket.Chat. It requires the current import operation state to be `ready` and it changes the operation state to `importing`. It will return success if the conditions to start the process are met, without waiting for the import to finish.\nPermission required: `run-import`\n\n1. If a user can not be imported successfully it'll be flagged but the operation will not stop.\n2. If a user's email or username is already in use, it will not be created.\n3. Only the users that were imported successfully will be removed from the staging area.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |",
      operationId: 'post-api-v1-import.run',
    },
  })
  .get('/api/v1/import.status', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1ImportStatusHeaders,
    response: {
      200: ApiModel.getApiV1ImportStatusResponse200,
      401: ApiModel.getApiV1ImportStatusResponse401,
      403: ApiModel.getApiV1ImportStatusResponse403,
    },
    detail: {
      tags: ['Bulk User Import'],
      summary: 'Get Import Operation Status',
      description:
        'Get the status of the current import operation.Permission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      operationId: 'get-api-v1-import.status',
    },
  })
  .post('/api/v1/import.clear', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ImportClearHeaders,
    response: {
      200: ApiModel.postApiV1ImportClearResponse200,
      401: ApiModel.postApiV1ImportClearResponse401,
      403: ApiModel.postApiV1ImportClearResponse403,
    },
    detail: {
      tags: ['Bulk User Import'],
      summary: 'Abort Import Operation',
      description:
        'Abort any import operation currently in progress. Clear any remaining data that may have been left by any previous operation.\nPermission required: `run-import`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.3.0            | Added       |',
      operationId: 'post-api-v1-import.clear',
    },
  })
  .get('/api/v1/instances.get', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1InstancesGetHeaders,
    response: {
      200: ApiModel.getApiV1InstancesGetResponse200,
      401: ApiModel.getApiV1InstancesGetResponse401,
      403: ApiModel.getApiV1InstancesGetResponse403,
    },
    detail: {
      tags: ['Instances'],
      summary: 'Get Instances',
      description:
        'Get the instances running for the workspace. Permission required: `view-statistics`',
      operationId: 'get-api-v1-instances.get',
    },
  })
  .get('/api/v1/moderation.reportsByUsers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ModerationReportsByUsersQuery,
    headers: ApiModel.getApiV1ModerationReportsByUsersHeaders,
    response: {
      200: ApiModel.getApiV1ModerationReportsByUsersResponse200,
      401: ApiModel.getApiV1ModerationReportsByUsersResponse401,
      403: ApiModel.getApiV1ModerationReportsByUsersResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Get Reported Messages',
      description:
        'Retrieves all the reported messages grouped by users.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'get-api-v1-moderation.reportsByUsers',
    },
  })
  .get('/api/v1/moderation.user.reportedMessages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ModerationUserReportedMessagesQuery,
    headers: ApiModel.getApiV1ModerationUserReportedMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ModerationUserReportedMessagesResponse200,
      401: ApiModel.getApiV1ModerationUserReportedMessagesResponse401,
      403: ApiModel.getApiV1ModerationUserReportedMessagesResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: "Get User's Reported Messages",
      description:
        'Retrieve all reported messages of a user.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'get-api-v1-moderation.user.reportedMessages',
    },
  })
  .get('/api/v1/moderation.reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ModerationReportsQuery,
    headers: ApiModel.getApiV1ModerationReportsHeaders,
    response: {
      200: ApiModel.getApiV1ModerationReportsResponse200,
      401: ApiModel.getApiV1ModerationReportsResponse401,
      403: ApiModel.getApiV1ModerationReportsResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Get Reports of a Message',
      description:
        'Retrieve all the reports of a single message. A message can have many reports.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'get-api-v1-moderation.reports',
    },
  })
  .get('/api/v1/moderation.reportInfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ModerationReportInfoQuery,
    headers: ApiModel.getApiV1ModerationReportInfoHeaders,
    response: {
      200: ApiModel.getApiV1ModerationReportInfoResponse200,
      401: ApiModel.getApiV1ModerationReportInfoResponse401,
      403: ApiModel.getApiV1ModerationReportInfoResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Get Report Information',
      description:
        'Get more details of a single report.\nPermission required: `view-moderation-console`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'get-api-v1-moderation.reportInfo',
    },
  })
  .post('/api/v1/moderation.dismissReports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ModerationDismissReportsHeaders,
    body: ApiModel.postApiV1ModerationDismissReportsBody,
    response: {
      200: ApiModel.postApiV1ModerationDismissReportsResponse200,
      401: ApiModel.postApiV1ModerationDismissReportsResponse401,
      403: ApiModel.postApiV1ModerationDismissReportsResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Dismiss Reports',
      description:
        'You can dismiss all the reports of a particular user by the `userId`. You can also dismiss the report of a message by the `msgId`.\nPermission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'post-api-v1-moderation.dismissReports',
    },
  })
  .post('/api/v1/moderation.user.deleteReportedMessages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ModerationUserDeleteReportedMessagesHeaders,
    body: ApiModel.postApiV1ModerationUserDeleteReportedMessagesBody,
    response: {
      200: ApiModel.postApiV1ModerationUserDeleteReportedMessagesResponse200,
      401: ApiModel.postApiV1ModerationUserDeleteReportedMessagesResponse401,
      403: ApiModel.postApiV1ModerationUserDeleteReportedMessagesResponse403,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Delete Reported Messages of a User',
      description:
        'Delete all the reports of messages that belongs to user. Permission required: `manage-moderation-actions`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|6.2.0            | Added       |',
      operationId: 'post-api-v1-moderation.user.deleteReportedMessages',
    },
  })
  .post('/api/v1/moderation.dismissUserReports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ModerationDismissUserReportsHeaders,
    body: ApiModel.postApiV1ModerationDismissUserReportsBody,
    response: {
      200: ApiModel.postApiV1ModerationDismissUserReportsResponse200,
      400: ApiModel.postApiV1ModerationDismissUserReportsResponse400,
      401: ApiModel.postApiV1ModerationDismissUserReportsResponse401,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Dismiss User Reports',
      description:
        'Dismiss a specific reported user from the list of reported users. Permission required: `manage-moderation-actions`',
      operationId: 'post-api-v1-moderation.dismissUserReports',
    },
  })
  .get('/api/v1/moderation.user.reportsByUserId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ModerationUserReportsByUserIdQuery,
    headers: ApiModel.getApiV1ModerationUserReportsByUserIdHeaders,
    response: {
      200: ApiModel.getApiV1ModerationUserReportsByUserIdResponse200,
      400: ApiModel.getApiV1ModerationUserReportsByUserIdResponse400,
      401: ApiModel.getApiV1ModerationUserReportsByUserIdResponse401,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Get User Reports by User ID',
      description:
        "Get the details of a specific user's reports. Permission required: `view-moderation-console`",
      operationId: 'get-api-v1-moderation.user.reportsByUserId',
    },
  })
  .get('/api/v1/moderation.userReports', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1ModerationUserReportsHeaders,
    response: {
      200: ApiModel.getApiV1ModerationUserReportsResponse200,
      401: ApiModel.getApiV1ModerationUserReportsResponse401,
    },
    detail: {
      tags: ['Moderation'],
      summary: 'Get Reported Users',
      description: 'Get the list of reported users. Permission required: `view-moderation-console`',
      operationId: 'get-api-v1-moderation.userReports',
    },
  })
  .get('/api/v1/sessions/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SessionsListQuery,
    headers: ApiModel.getApiV1SessionsListHeaders,
    response: {
      200: ApiModel.getApiV1SessionsListResponse200,
      401: ApiModel.getApiV1SessionsListResponse401,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Get Current User Sessions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves all sessions of the authenticated user making the request.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      operationId: 'get-api-v1-sessions-list',
    },
  })
  .get('/api/v1/sessions/list.all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SessionsListAllQuery,
    headers: ApiModel.getApiV1SessionsListAllHeaders,
    response: {
      200: ApiModel.getApiV1SessionsListAllResponse200,
      400: ApiModel.getApiV1SessionsListAllResponse400,
      401: ApiModel.getApiV1SessionsListAllResponse401,
      403: ApiModel.getApiV1SessionsListAllResponse403,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Get All User Sessions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the sessions of all users on the workspace. This endpoint requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      operationId: 'get-api-v1-sessions-list.all',
    },
  })
  .get('/api/v1/sessions/info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SessionsInfoQuery,
    headers: ApiModel.getApiV1SessionsInfoHeaders,
    response: {
      200: ApiModel.getApiV1SessionsInfoResponse200,
      400: ApiModel.getApiV1SessionsInfoResponse400,
      401: ApiModel.getApiV1SessionsInfoResponse401,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Get Current User Session Information',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for sessions owned by the authenticated user. This endpoint provides detailed information about the user\'s sessions on the workspace. It does not grant access to the session information of other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      operationId: 'get-api-v1-sessions-info',
    },
  })
  .get('/api/v1/sessions/info.admin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SessionsInfoAdminQuery,
    headers: ApiModel.getApiV1SessionsInfoAdminHeaders,
    response: {
      200: ApiModel.getApiV1SessionsInfoAdminResponse200,
      400: ApiModel.getApiV1SessionsInfoAdminResponse400,
      401: ApiModel.getApiV1SessionsInfoAdminResponse401,
      403: ApiModel.getApiV1SessionsInfoAdminResponse403,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Get Session Information',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve session information for any session on the workspace, regardless of the session owner. This endpoint allows authorized users to access session details across the workspace and requires 2FA.\nPermission required: `view-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      operationId: 'get-api-v1-sessions-info.admin',
    },
  })
  .post('/api/v1/sessions/logout.me', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SessionsLogoutMeHeaders,
    body: ApiModel.postApiV1SessionsLogoutMeBody,
    response: {
      200: ApiModel.postApiV1SessionsLogoutMeResponse200,
      400: ApiModel.postApiV1SessionsLogoutMeResponse400,
      401: ApiModel.postApiV1SessionsLogoutMeResponse401,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Logout Current User Session',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authenticated user to log out of any of their sessions on the workspace. It is designed specifically for the user to terminate their sessions and cannot be used to log out sessions belonging to other users on the workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0            | Added       |',
      operationId: 'post-api-v1-sessions-logout.me',
    },
  })
  .post('/api/v1/sessions/logout', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SessionsLogoutHeaders,
    body: ApiModel.postApiV1SessionsLogoutBody,
    response: {
      200: ApiModel.postApiV1SessionsLogoutResponse200,
      400: ApiModel.postApiV1SessionsLogoutResponse400,
      401: ApiModel.postApiV1SessionsLogoutResponse401,
      403: ApiModel.postApiV1SessionsLogoutResponse403,
    },
    detail: {
      tags: ['Device Management'],
      summary: 'Logout Session',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nThis endpoint allows an authorized user to log out other user\'s session on the workspace and requires 2FA. It provides the capability to terminate sessions of other users, ensuring workspace security and management.\n\nPermission required: `logout-device-management`\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n|5.0.0         | Added       |',
      operationId: 'post-api-v1-sessions-logout',
    },
  })
  .get('/api/v1/pw.getPolicy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getPwGetPolicyHeaders,
    response: { 200: ApiModel.getPwGetPolicyResponse200 },
    detail: {
      tags: ['Password policy'],
      summary: 'Get Password Policy',
      description:
        'Get the current [password policy](https://docs.rocket.chat/v1/docs/accounts#password-policy) for users in your workspace.\nThe `pw.getPolicyReset` endpoint has been removed from 7.0. Use this endpoint instead.',
      operationId: 'get-pw.getPolicy',
    },
  })
  .get('/api/v1/video-conference.capabilities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1VideoConferenceCapabilitiesHeaders,
    response: {
      200: ApiModel.getApiV1VideoConferenceCapabilitiesResponse200,
      400: ApiModel.getApiV1VideoConferenceCapabilitiesResponse400,
      401: ApiModel.getApiV1VideoConferenceCapabilitiesResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Get Video Conference Capabilities',
      description:
        'Get details on the video call capabilities, such as the name of the provider, and whether Rocket.Chat can control the microphone and camera state. This endpoint is used for the video conference system to dynamically adapt the UI based on provider capabilities, ensuring users only see controls that are actually supported by the configured video conference provider.\n\nRate limiting: 3 requests per 1000ms',
      operationId: 'get-api-v1-video-conference.capabilities',
    },
  })
  .get('/api/v1/video-conference.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1VideoConferenceListQuery,
    headers: ApiModel.getApiV1VideoConferenceListHeaders,
    response: {
      200: ApiModel.getApiV1VideoConferenceListResponse200,
      400: ApiModel.getApiV1VideoConferenceListResponse400,
      401: ApiModel.getApiV1VideoConferenceListResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Get List of Video Conferences',
      description:
        'Use this endpoint to get the list of video calls for a specific room. Rate limiting: 3 requests per 1000ms.',
      operationId: 'get-api-v1-video-conference.list',
    },
  })
  .get('/api/v1/video-conference.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1VideoConferenceInfoQuery,
    headers: ApiModel.getApiV1VideoConferenceInfoHeaders,
    response: {
      200: ApiModel.getApiV1VideoConferenceInfoResponse200,
      400: ApiModel.getApiV1VideoConferenceInfoResponse400,
      401: ApiModel.getApiV1VideoConferenceInfoResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Get Video Conference Details',
      description:
        "Get details about a specific video conference. Rate limiting: 15 requests per 3000ms.\n\nYou must be a member of the conference or have access to the conference's room or discussion. The `chatAccess` object lists the members who cannot read the call chat; use `video-conference.share-chat` to give them access.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `chatAccess` and member status fields in `users`. |",
      operationId: 'get-api-v1-video-conference.info',
    },
  })
  .get('/api/v1/video-conference.providers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1VideoConferenceProvidersHeaders,
    response: {
      200: ApiModel.getApiV1VideoConferenceProvidersResponse200,
      401: ApiModel.getApiV1VideoConferenceProvidersResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Get Video Conference Providers',
      description:
        'Get the list of available video conference providers in your workspace, regardless of their active status. Rate limiting: 3 requests per 1000ms.',
      operationId: 'get-api-v1-video-conference.providers',
    },
  })
  .post('/api/v1/video-conference.start', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceStartHeaders,
    body: ApiModel.postApiV1VideoConferenceStartBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceStartResponse200,
      400: ApiModel.postApiV1VideoConferenceStartResponse400,
      401: ApiModel.postApiV1VideoConferenceStartResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Start Video Conference',
      description:
        'Use this endpoint to begin a video call in a specific room. Rate limiting: 3 requests per 60000ms. Permission required: `call-management`.',
      operationId: 'post-api-v1-video-conference.start',
    },
  })
  .post('/api/v1/video-conference.join', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceJoinHeaders,
    body: ApiModel.postApiV1VideoConferenceJoinBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceJoinResponse200,
      400: ApiModel.postApiV1VideoConferenceJoinResponse400,
      401: ApiModel.postApiV1VideoConferenceJoinResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Join a Video Conference',
      description:
        "Join a specific video conference. Rate limiting: 2 requests per 5000ms. This endpoint also allows anonymous access for guest users.\n\nMembers of the conference can join it even without access to the conference's room. For providers that render the call embedded in Rocket.Chat, `url` is returned empty.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added `callId` and `rid`, and an empty `url` for embedded providers. |",
      operationId: 'post-api-v1-video-conference.join',
    },
  })
  .post('/api/v1/video-conference.cancel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceCancelHeaders,
    body: ApiModel.postApiV1VideoConferenceCancelBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceCancelResponse200,
      400: ApiModel.postApiV1VideoConferenceCancelResponse400,
      401: ApiModel.postApiV1VideoConferenceCancelResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Cancel Video Conference',
      description:
        'Cancel a specific video conference call. You can only cancel a call that is in the calling state. Rate limiting: 3 requests per 60 seconds.',
      operationId: 'post-api-v1-video-conference.cancel',
    },
  })
  .post('/api/v1/video-conference.decline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceDeclineHeaders,
    body: ApiModel.postApiV1VideoConferenceDeclineBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceDeclineResponse200,
      400: ApiModel.postApiV1VideoConferenceDeclineResponse400,
      401: ApiModel.postApiV1VideoConferenceDeclineResponse401,
      404: ApiModel.postApiV1VideoConferenceDeclineResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Decline a Video Conference',
      description:
        "Records that you declined the call. Only your own membership is updated; the call keeps running for everyone else, and you can still join it later.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.decline',
    },
  })
  .post('/api/v1/video-conference.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceLeaveHeaders,
    body: ApiModel.postApiV1VideoConferenceLeaveBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceLeaveResponse200,
      400: ApiModel.postApiV1VideoConferenceLeaveResponse400,
      401: ApiModel.postApiV1VideoConferenceLeaveResponse401,
      404: ApiModel.postApiV1VideoConferenceLeaveResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Leave a Video Conference',
      description:
        "Records that you left the call. The conference ends when no participant is left in it.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.leave',
    },
  })
  .post('/api/v1/video-conference.heartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceHeartbeatHeaders,
    body: ApiModel.postApiV1VideoConferenceHeartbeatBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceHeartbeatResponse200,
      400: ApiModel.postApiV1VideoConferenceHeartbeatResponse400,
      401: ApiModel.postApiV1VideoConferenceHeartbeatResponse401,
      404: ApiModel.postApiV1VideoConferenceHeartbeatResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Renew Video Conference Presence',
      description:
        "Confirms that you are still in the call. The call window sends this request periodically. When these requests stop, for example because the client closed unexpectedly, the server records you as having left the call.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 20 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.heartbeat',
    },
  })
  .post('/api/v1/video-conference.ring', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceRingHeaders,
    body: ApiModel.postApiV1VideoConferenceRingBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceRingResponse200,
      400: ApiModel.postApiV1VideoConferenceRingResponse400,
      401: ApiModel.postApiV1VideoConferenceRingResponse401,
      403: ApiModel.postApiV1VideoConferenceRingResponse403,
      404: ApiModel.postApiV1VideoConferenceRingResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Ring a Video Conference Member',
      description:
        "Rings a conference member who is not in the call. The response field `rang` is `false` when no ring was sent, for example because the member is already in the call, is already being rung, or the call has ended.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\nPermission required: `videoconf-ring-users`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.ring',
    },
  })
  .post('/api/v1/video-conference.add-participants', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceAddParticipantsHeaders,
    body: ApiModel.postApiV1VideoConferenceAddParticipantsBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceAddParticipantsResponse200,
      400: ApiModel.postApiV1VideoConferenceAddParticipantsResponse400,
      401: ApiModel.postApiV1VideoConferenceAddParticipantsResponse401,
      404: ApiModel.postApiV1VideoConferenceAddParticipantsResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Add Video Conference Participants',
      description:
        "Adds users as members of the conference. Membership allows a user to join the call, but does not add them to the conference's room, so they might not be able to read the call chat. Use `video-conference.info` to check `chatAccess`, and `video-conference.share-chat` to give members access to the chat.\n\nThe response lists the user IDs of the members that were added. Users who are already members, usernames that do not exist, and calls that have ended result in no additions.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.add-participants',
    },
  })
  .post('/api/v1/video-conference.rename', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceRenameHeaders,
    body: ApiModel.postApiV1VideoConferenceRenameBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceRenameResponse200,
      400: ApiModel.postApiV1VideoConferenceRenameResponse400,
      401: ApiModel.postApiV1VideoConferenceRenameResponse401,
      404: ApiModel.postApiV1VideoConferenceRenameResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Rename a Video Conference',
      description:
        "Changes the title of an ongoing group video conference. Only the user who started the call can rename it. Otherwise, the request fails with `error-not-allowed`. Calls that have ended and direct calls cannot be renamed and return `error-invalid-video-conf`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 10 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.rename',
    },
  })
  .post('/api/v1/video-conference.share-chat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceShareChatHeaders,
    body: ApiModel.postApiV1VideoConferenceShareChatBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceShareChatResponse200,
      400: ApiModel.postApiV1VideoConferenceShareChatResponse400,
      401: ApiModel.postApiV1VideoConferenceShareChatResponse401,
      404: ApiModel.postApiV1VideoConferenceShareChatResponse404,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Share Video Conference Chat',
      description:
        "Gives the conference members who cannot read the call chat access to it, and returns the ID of the room that holds the chat afterwards. If every member already has access, the current chat room ID is returned and nothing changes. When the selected `mode` is not allowed, the request fails with `error-not-allowed`.\n\nYou must be a member of the conference or have access to the conference's room or discussion. Requests are limited to 5 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |",
      operationId: 'post-api-v1-video-conference.share-chat',
    },
  })
  .get('/api/v1/video-conference.joinable', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1VideoConferenceJoinableHeaders,
    response: {
      200: ApiModel.getApiV1VideoConferenceJoinableResponse200,
      401: ApiModel.getApiV1VideoConferenceJoinableResponse401,
    },
    detail: {
      tags: ['Video Conference'],
      summary: 'Get Joinable Video Conferences',
      description:
        'Lists the video conferences running now that you can join, including calls you are already in and calls that are ringing for you. Empty calls are not listed. Requests are limited to 30 per minute per client IP address.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-video-conference.joinable',
    },
  })
  .get('/api/v1/media-calls.state', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GetMediaCallsStateHeaders,
    response: {
      200: ApiModel.postApiV1GetMediaCallsStateResponse200,
      401: ApiModel.postApiV1GetMediaCallsStateResponse401,
    },
    detail: {
      tags: ['Media Calls'],
      summary: 'Get Current Media Call State',
      description:
        "Returns ongoing media calls the authenticated user is part of. It shows call's latest server-side state — `ringing`, `active`, etc.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.4.0   | Added       |\n",
      operationId: 'post-api-v1-get-media-calls.state',
    },
  })
  .get('/api/v1/media-calls.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1MediaCallsInfoQuery,
    headers: ApiModel.getApiV1MediaCallsInfoHeaders,
    response: {
      200: ApiModel.getApiV1MediaCallsInfoResponse200,
      400: ApiModel.getApiV1MediaCallsInfoResponse400,
      401: ApiModel.getApiV1MediaCallsInfoResponse401,
      404: ApiModel.getApiV1MediaCallsInfoResponse404,
    },
    detail: {
      tags: ['Media Calls'],
      summary: 'Get Media Call Details',
      description:
        'Returns the stored record for a media call, including ended calls. The record includes the sipCallId for external (SIP) calls. Only participants of the call can access the record.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-media-calls.info',
    },
  })
  .get('/api/v1/audit.auditions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AuditAuditionsQuery,
    headers: ApiModel.getApiV1AuditAuditionsHeaders,
    response: {
      200: ApiModel.getApiV1AuditAuditionsResponse200,
      401: ApiModel.getApiV1AuditAuditionsResponse401,
      403: ApiModel.getApiV1AuditAuditionsResponse403,
    },
    detail: {
      tags: ['Audit'],
      summary: 'List Auditions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nLists the audit searches performed during a specified period. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetAuditions` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit-log`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'get-api-v1-audit.auditions',
    },
  })
  .post('/api/v1/audit.messages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AuditMessagesHeaders,
    body: ApiModel.postApiV1AuditMessagesBody,
    response: {
      200: ApiModel.postApiV1AuditMessagesResponse200,
      400: ApiModel.postApiV1AuditMessagesResponse400,
      401: ApiModel.postApiV1AuditMessagesResponse401,
      403: ApiModel.postApiV1AuditMessagesResponse403,
    },
    detail: {
      tags: ['Audit'],
      summary: 'Audit Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-audit.messages',
    },
  })
  .post('/api/v1/audit.omnichannelMessages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AuditOmnichannelMessagesHeaders,
    body: ApiModel.postApiV1AuditOmnichannelMessagesBody,
    response: {
      200: ApiModel.postApiV1AuditOmnichannelMessagesResponse200,
      400: ApiModel.postApiV1AuditOmnichannelMessagesResponse400,
      401: ApiModel.postApiV1AuditOmnichannelMessagesResponse401,
      403: ApiModel.postApiV1AuditOmnichannelMessagesResponse403,
    },
    detail: {
      tags: ['Audit'],
      summary: 'Audit Omnichannel Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nSearches <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">Omnichannel</a> messages for an audit and records the search in the audit log. This endpoint requires a license that includes the `auditing` module. Dates use ISO 8601 format. Requests are limited to ten per minute.\n\nThis endpoint replaces the `auditGetOmnichannelMessages` real-time method, which was removed in 9.0.0.\n\n**Permission required**:\n- `can-audit`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added       |',
      operationId: 'post-api-v1-audit.omnichannelMessages',
    },
  })

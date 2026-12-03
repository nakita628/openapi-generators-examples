import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post('/api/v1/integrations.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1IntegrationsCreateHeaders,
    body: ApiModel.postApiV1IntegrationsCreateBody,
    response: {
      200: ApiModel.postApiV1IntegrationsCreateResponse200,
      400: ApiModel.postApiV1IntegrationsCreateResponse400,
      401: ApiModel.postApiV1IntegrationsCreateResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Create Integration',
      description:
        "Use this endpoint to create an incoming or outgoing integration. For details, see <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>Integrations</a>.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required to create incoming integrations:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n\nPermissions required to create outgoing integrations:\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0            | Added `skipTranspile` field to opt-out of Babel transpilation |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |",
      operationId: 'post-api-v1-integrations-create',
    },
  })
  .get('/api/v1/integrations.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1IntegrationsGetQuery,
    headers: ApiModel.getApiV1IntegrationsGetHeaders,
    response: {
      200: ApiModel.getApiV1IntegrationsGetResponse200,
      400: ApiModel.getApiV1IntegrationsGetResponse400,
      401: ApiModel.getApiV1IntegrationsGetResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Get Integration',
      description:
        'Get the information of a specific incoming or outgoing integration.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-integrations-get',
    },
  })
  .get('/api/v1/integrations.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1IntegrationsHistoryQuery,
    headers: ApiModel.getApiV1IntegrationsHistoryHeaders,
    response: {
      200: ApiModel.getApiV1IntegrationsHistoryResponse200,
      400: ApiModel.getApiV1IntegrationsHistoryResponse400,
      401: ApiModel.getApiV1IntegrationsHistoryResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Get Integration History',
      description:
        'Any of the following permissions is required:\n * `manage-incoming-integrations`\n * `manage-own-incoming-integrations`\n * `manage-outgoing-integrations`\n * `manage-own-outgoing-integrations`\n \n The endpoint returns the integration history based on the user permissions.\n ### Changelog\n |Version      | Description | \n | ---------------- | ------------|\n |9.0.0            | Removed the `fields` and `query` parameters.       |\n |1.1.0            | Separate permissions in incoming and outgoing.       |\n |0.53.0            | Added       |',
      operationId: 'get-api-v1-integrations-history',
    },
  })
  .post('/api/v1/integrations.clearHistory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1IntegrationsClearHistoryHeaders,
    body: ApiModel.postApiV1IntegrationsClearHistoryBody,
    response: {
      200: ApiModel.postApiV1IntegrationsClearHistoryResponse200,
      400: ApiModel.postApiV1IntegrationsClearHistoryResponse400,
      401: ApiModel.postApiV1IntegrationsClearHistoryResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Clear Integration History',
      description:
        "Clear the history of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (clears history only for integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-integrations.clearHistory',
    },
  })
  .post('/api/v1/integrations.replayOutgoing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1IntegrationsReplayOutgoingHeaders,
    body: ApiModel.postApiV1IntegrationsReplayOutgoingBody,
    response: {
      200: ApiModel.postApiV1IntegrationsReplayOutgoingResponse200,
      400: ApiModel.postApiV1IntegrationsReplayOutgoingResponse400,
      401: ApiModel.postApiV1IntegrationsReplayOutgoingResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Replay Outgoing Integration',
      description:
        "Replay a history entry of an outgoing <a href='https://docs.rocket.chat/docs/integrations' target='_blank'>integration</a>, triggering the integration again with the recorded data. \n\nAny of the following permissions is required:\n  * `manage-outgoing-integrations`\n  * `manage-own-outgoing-integrations` (replays only integrations created by the calling user)\n\n### Changelog\n|Version      | Description |\n| ---------------- | ------------|\n|8.7.0            | Added       |",
      operationId: 'post-api-v1-integrations.replayOutgoing',
    },
  })
  .get('/api/v1/integrations.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1IntegrationsListQuery,
    headers: ApiModel.getApiV1IntegrationsListHeaders,
    response: {
      200: ApiModel.getApiV1IntegrationsListResponse200,
      401: ApiModel.getApiV1IntegrationsListResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Get List of Integrations',
      description:
        'Any of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nThe endpoint returns the integrations based on the user permissions.\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed the `fields` and `query` parameters.       |\n|7.0.0            | Added `name` and `type` query parameters for filtering.       |\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
      operationId: 'get-api-v1-integrations-list',
    },
  })
  .put('/api/v1/integrations.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.putApiV1IntegrationsUpdateHeaders,
    body: ApiModel.putApiV1IntegrationsUpdateBody,
    response: {
      200: ApiModel.putApiV1IntegrationsUpdateResponse200,
      400: ApiModel.putApiV1IntegrationsUpdateResponse400,
      401: ApiModel.putApiV1IntegrationsUpdateResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Update Integration',
      description:
        "Update an existing integration.\n\nFrom Rocket.Chat 9.0.0, scripts are stored and run as written, without Babel. Existing scripts keep their transpiled version until they're edited and saved on Rocket.Chat 9.0.0 or later. See <a href='https://docs.rocket.chat/docs/integrations#script-compatibility' target='_blank'>Script compatibility</a> for the script patterns that must be updated.\n\nPermissions required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0            | Removed `skipTranspile`.       |\n|8.4.0   | Added `skipTranspile` field to opt-out of Babel transpilation |\n|3.4.0            | Added       |",
      operationId: 'put-api-v1-integrations.update',
    },
  })
  .post('/api/v1/integrations.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1IntegrationsRemoveHeaders,
    body: ApiModel.postApiV1IntegrationsRemoveBody,
    response: {
      200: ApiModel.postApiV1IntegrationsRemoveResponse200,
      400: ApiModel.postApiV1IntegrationsRemoveResponse400,
      401: ApiModel.postApiV1IntegrationsRemoveResponse401,
    },
    detail: {
      tags: ['Integration'],
      summary: 'Remove Integration',
      description:
        'Remove an integration from the workspace.\n\nAny of the following permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.1.0            | Separate permissions in incoming and outgoing.       |\n|0.49.0            | Added       |',
      operationId: 'post-api-v1-integrations.remove',
    },
  })
  .post('/api/v1/oauth-apps.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OauthAppsCreateHeaders,
    body: ApiModel.postApiV1OauthAppsCreateBody,
    response: {
      200: ApiModel.postApiV1OauthAppsCreateResponse200,
      400: ApiModel.postApiV1OauthAppsCreateResponse400,
      401: ApiModel.postApiV1OauthAppsCreateResponse401,
    },
    detail: {
      tags: ['OAuth Apps'],
      summary: 'Create OAuth App',
      description:
        "Create an app to log in to third-party applications. For details, you can refer to the <a href='https://docs.rocket.chat/docs/third-party-login' target='_blank'> Third-party login user guide</a>. Permission required: `manage-oauth-apps`'",
      operationId: 'post-api-v1-oauth-apps.create',
    },
  })
  .post('/api/v1/oauth-apps.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OauthAppsUpdateHeaders,
    body: ApiModel.postApiV1OauthAppsUpdateBody,
    response: {
      200: ApiModel.postApiV1OauthAppsUpdateResponse200,
      400: ApiModel.postApiV1OauthAppsUpdateResponse400,
      401: ApiModel.postApiV1OauthAppsUpdateResponse401,
    },
    detail: {
      tags: ['OAuth Apps'],
      summary: 'Update OAuth App',
      description: 'Update an existing app. Permission required: `manage-oauth-apps`',
      operationId: 'post-api-v1-oauth-apps.update',
    },
  })
  .get('/api/v1/oauth-apps.list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1OauthAppsListHeaders,
    response: {
      200: ApiModel.getApiV1OauthAppsListResponse200,
      401: ApiModel.getApiV1OauthAppsListResponse401,
    },
    detail: {
      tags: ['OAuth Apps'],
      summary: 'Get List of OAuth Apps',
      description:
        'Use this endpoint to get the list of apps. Permission required: `manage-oauth-apps`\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-oauth-apps.list',
    },
  })
  .get('/api/v1/oauth-apps.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1OauthAppsGetQuery,
    headers: ApiModel.getApiV1OauthAppsGetHeaders,
    response: {
      200: ApiModel.getApiV1OauthAppsGetResponse200,
      400: ApiModel.getApiV1OauthAppsGetResponse400,
      401: ApiModel.getApiV1OauthAppsGetResponse401,
    },
    detail: {
      tags: ['OAuth Apps'],
      summary: 'Get OAuth App',
      description:
        'Retrieves an OAuth app by ID or client ID.\n\nPermission required: `manage-oauth-apps`. The endpoint can be accessed even without this permission, but sensitive information (such as client secrets) will be filtered out.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|2.4.0            | Added       |',
      operationId: 'get-api-v1-oauth-apps.get',
    },
  })
  .post('/api/v1/oauth-apps.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1OauthAppsDeleteHeaders,
    body: ApiModel.postApiV1OauthAppsDeleteBody,
    response: {
      200: ApiModel.postApiV1OauthAppsDeleteResponse200,
      400: ApiModel.postApiV1OauthAppsDeleteResponse400,
      401: ApiModel.postApiV1OauthAppsDeleteResponse401,
    },
    detail: {
      tags: ['OAuth Apps'],
      summary: 'Delete OAuth App',
      description: 'Permission required: `manage-oauth-apps`',
      operationId: 'post-api-v1-oauth-apps.delete',
    },
  })

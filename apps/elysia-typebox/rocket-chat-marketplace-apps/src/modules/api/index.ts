import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .post('/api/apps/public/:app-id/incoming', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAppsPublicAppIdIncomingParams,
    headers: ApiModel.postApiAppsPublicAppIdIncomingHeaders,
    body: ApiModel.postApiAppsPublicAppIdIncomingBody,
    response: {
      200: ApiModel.postApiAppsPublicAppIdIncomingResponse200,
      401: ApiModel.postApiAppsPublicAppIdIncomingResponse401,
    },
    detail: {
      tags: ['Rasa App'],
      summary: 'Close Chat or Perform Handover',
      description:
        'Close a chat session or perform handover. The appropriate endpoint URL including the `appId` for  closing chat or perfoming handover in your workspace is displayed under **App Info > Details > APIs > POST incoming** section of the Rasa app.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|5.0.0     | Added       |',
      operationId: 'post-api-apps-public-app-id-incoming',
    },
  })
  .post('/api/apps/public/:appId/templateMessage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiAppsPublicAppIdTemplateMessageParams,
    body: ApiModel.postApiAppsPublicAppIdTemplateMessageBody,
    response: {
      200: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse200,
      400: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse400,
      401: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse401,
      403: ApiModel.postApiAppsPublicAppIdTemplateMessageResponse403,
    },
    detail: {
      tags: ['WhatsApp'],
      summary: 'Send a WhatsApp Template Message',
      description:
        'Use this endpoint to send WhatsApp template messages directly to specified contacts from your workspace.\n\n1. Click the **Marketplace** icon from the main menu. Select **Explore** from the drop-down menu.\n2. Locate your preferred <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>.\n3. Go to *App Info > Details > APIs* and find the `POST templateMessage` section.\n4. Copy the `POST templateMessage` endpoint URL for your WhatsApp app from the provided curl example. This URL includes the required `appId`. Send a template message request using this URL as the endpoint.\n\nBefore sending template messages from Rocket.Chat through any <a href="https://docs.rocket.chat/docs/whatsapp-apps" target="_blank">WhatsApp App</a>, ensure that you have set up the templates in respective WhatsApp provider account. Refer to the official guide for details on <a href="https://developer.rocket.chat/docs/whatsapp-business-template-messages#set-up-template-messages-on-whatsapp" target="_blank">configuring template messages for each WhatsApp app</a>.',
      operationId: 'post-api-apps-public-app_id-templateMessage',
    },
  })
  .post('/api/apps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiAppsHeaders,
    body: ApiModel.postApiAppsBody,
    response: { 200: ApiModel.postApiAppsResponse200, 401: ApiModel.postApiAppsResponse401 },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Install Private Apps',
      description:
        'Install a <a href="https://docs.rocket.chat/docs/rocketchat-marketplace#private-apps" target="_blank">private app</a> via URL. <a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `Manage Apps`.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.1.0     | Added       |',
      operationId: 'post-api-apps',
    },
  })
  .get('/api/apps/logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiAppsLogsQuery,
    headers: ApiModel.getApiAppsLogsHeaders,
    response: {
      200: ApiModel.getApiAppsLogsResponse200,
      400: ApiModel.getApiAppsLogsResponse400,
      401: ApiModel.getApiAppsLogsResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Get All Apps Logs',
      description:
        "Use this endpoint to get the list of apps' logs for your workspace.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|7.7.0             | Added       |",
      operationId: 'get-api-apps-logs',
    },
  })
  .post('/api/v1/video-conference/jitsi.update-timeout', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutHeaders,
    body: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutBody,
    response: {
      200: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutResponse200,
      401: ApiModel.postApiV1VideoConferenceJitsiUpdateTimeoutResponse401,
    },
    detail: {
      tags: ['Jitsi App'],
      summary: 'Update Jitsi Timeout',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.74.0        | Added       |',
      operationId: 'post-api-v1-video-conference-jitsi.update-timeout',
    },
  })
  .get('/api/apps/marketplace', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiAppsMarketplaceHeaders,
    response: {
      200: ApiModel.getApiAppsMarketplaceResponse200,
      401: ApiModel.getApiAppsMarketplaceResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'List Marketplace Apps',
      description:
        'Get a list of all the apps on [Rocket.Chat marketplace](https://www.rocket.chat/marketplace).',
      operationId: 'get-api-apps-marketplace',
    },
  })
  .get('/api/apps/categories', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiAppsCategoriesHeaders,
    response: {
      200: ApiModel.getApiAppsCategoriesResponse200,
      401: ApiModel.getApiAppsCategoriesResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'List App Categories',
      description:
        'Get a list of the various categories of apps on [Rocket.Chat marketplace](https://www.rocket.chat/marketplace).',
      operationId: 'get-api-apps-categories',
    },
  })
  .get('/api/apps/installed', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiAppsInstalledHeaders,
    response: {
      200: ApiModel.getApiAppsInstalledResponse200,
      401: ApiModel.getApiAppsInstalledResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'List Installed Apps',
      description: 'Get a list of the installed apps on your workspace.',
      operationId: 'get-api-apps-installed',
    },
  })
  .get('/api/apps/:appId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAppsParams,
    headers: ApiModel.getApiAppsHeaders,
    response: { 200: ApiModel.getApiAppsResponse200, 400: ApiModel.getApiAppsResponse400 },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Fetch details of an app',
      description:
        'Get all the details of an app in your workspace. The app must already be installed in your workspace. Permission required: `Manage Apps`.\n',
      operationId: 'get-api-apps',
    },
  })
  .delete('/api/apps/:appId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiAppsAppIdParams,
    headers: ApiModel.deleteApiAppsAppIdHeaders,
    response: {
      200: ApiModel.deleteApiAppsAppIdResponse200,
      401: ApiModel.deleteApiAppsAppIdResponse401,
    },
    detail: {
      tags: ['Manage Apps'],
      summary: 'Uninstall an App',
      description: 'Uninstall an app from your workspace. Permission required: `Manage Apps`.',
      operationId: 'delete-api-apps-appId',
    },
  })

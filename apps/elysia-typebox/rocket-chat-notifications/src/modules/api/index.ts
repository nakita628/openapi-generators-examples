import { Elysia } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/banners/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1BannersIdParams,
    query: ApiModel.getApiV1BannersIdQuery,
    headers: ApiModel.getApiV1BannersIdHeaders,
    response: {
      200: ApiModel.getApiV1BannersIdResponse200,
      400: ApiModel.getApiV1BannersIdResponse400,
      401: ApiModel.getApiV1BannersIdResponse401,
    },
    detail: {
      tags: ['Banners'],
      summary: 'Get Banner by ID',
      description: 'Gets the banner to be shown to the authenticated user.',
      operationId: 'get-api-v1-banners-id',
    },
  })
  .get('/api/v1/banners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BannersQuery,
    headers: ApiModel.getApiV1BannersHeaders,
    response: {
      200: ApiModel.getApiV1BannersResponse200,
      400: ApiModel.getApiV1BannersResponse400,
      401: ApiModel.getApiV1BannersResponse401,
    },
    detail: {
      tags: ['Banners'],
      summary: 'Get Banners',
      description: 'Gets the banners to be shown to the authenticated user.',
      operationId: 'get-api-v1-banners',
    },
  })
  .post('/api/v1/banners.dismiss', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1BannersDismissHeaders,
    body: ApiModel.postApiV1BannersDismissBody,
    response: {
      200: ApiModel.postApiV1BannersDismissResponse200,
      400: ApiModel.postApiV1BannersDismissResponse400,
      401: ApiModel.postApiV1BannersDismissResponse401,
    },
    detail: {
      tags: ['Banners'],
      summary: 'Dismiss a Banner',
      operationId: 'post-api-v1-banners.dismiss',
    },
  })
  .get('/api/v1/push.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1PushGetQuery,
    headers: ApiModel.getApiV1PushGetHeaders,
    response: {
      200: ApiModel.getApiV1PushGetResponse200,
      400: ApiModel.getApiV1PushGetResponse400,
      401: ApiModel.getApiV1PushGetResponse401,
    },
    detail: {
      tags: ['Push Notifications'],
      summary: 'Get Push Notification',
      description:
        'Get push notification for a message.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.5.0            | Added       |',
      operationId: 'get-api-v1-push.get',
    },
  })
  .post('/api/v1/push.token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1PushTokenHeaders,
    body: ApiModel.postApiV1PushTokenBody,
    response: {
      200: ApiModel.postApiV1PushTokenResponse200,
      400: ApiModel.postApiV1PushTokenResponse400,
      401: ApiModel.postApiV1PushTokenResponse401,
    },
    detail: {
      tags: ['Push Notifications'],
      summary: 'Create Push Token',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Changed response to flat `tokenType` and `tokenValue`.       |\n|0.60.0            | Added       |',
      operationId: 'post-api-v1-push.token',
    },
  })
  .delete('/api/v1/push.token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteApiV1PushTokenHeaders,
    body: ApiModel.deleteApiV1PushTokenBody,
    response: {
      200: ApiModel.deleteApiV1PushTokenResponse200,
      400: ApiModel.deleteApiV1PushTokenResponse400,
      401: ApiModel.deleteApiV1PushTokenResponse401,
    },
    detail: {
      tags: ['Push Notifications'],
      summary: 'Delete Push Token',
      description:
        'Removes push token from the workspace.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.0            | Added       |',
      operationId: 'delete-api-v1-push.token',
    },
  })
  .get('/api/v1/push.info', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1PushInfoHeaders,
    response: {
      200: ApiModel.getApiV1PushInfoResponse200,
      401: ApiModel.getApiV1PushInfoResponse401,
    },
    detail: {
      tags: ['Push Notifications'],
      summary: 'Get Push Info',
      description: 'This endpoint returns the status of push gateway in your workspace.',
      operationId: 'get-api-v1-push.info',
    },
  })
  .post('/api/v1/push.test', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1PushTestHeaders,
    response: {
      200: ApiModel.postApiV1PushTestResponse200,
      401: ApiModel.postApiV1PushTestResponse401,
    },
    detail: {
      tags: ['Push Notifications'],
      summary: 'Test Push Notifications',
      description:
        'Use this endpoint to test the push notifications configuration. The response indicates how many registered devices received the test notification.\n\nTo test successfully, make sure that you have logged into the workspace on the Rocket.Chat mobile app. By default, one request is allowed every 1000 milliseconds.\n\n**Permission required**:\n- `test-push-notifications`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added the `message` and `params` response fields. |',
      operationId: 'post-api-v1-push.test',
    },
  })

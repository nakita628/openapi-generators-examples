import { Elysia, t } from 'elysia'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .get('/notifications/v3/health', () => { throw new Error('Not implemented') }, {
    response: { 200: NotificationsModel.getNotificationsV3HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets service health',
      operationId: 'getNotificationsV3Health',
    },
  })
  .get('/notifications/v3/registration/:channelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.getNotificationsV3RegistrationByChannelIdParams,
    headers: NotificationsModel.getNotificationsV3RegistrationByChannelIdHeaders,
    response: {
      200: NotificationsModel.getNotificationsV3RegistrationByChannelIdResponse200,
      400: NotificationsModel.getNotificationsV3RegistrationByChannelIdResponse400,
      401: NotificationsModel.getNotificationsV3RegistrationByChannelIdResponse401,
      403: NotificationsModel.getNotificationsV3RegistrationByChannelIdResponse403,
      404: NotificationsModel.getNotificationsV3RegistrationByChannelIdResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets a single notification channel information',
      description: 'Gets details of the notification channel `channelId`.\n',
      operationId: 'getNotificationsV3RegistrationByChannelId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/notifications/v3/registration/:channelId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.putNotificationsV3RegistrationByChannelIdParams,
    headers: NotificationsModel.putNotificationsV3RegistrationByChannelIdHeaders,
    body: NotificationsModel.putNotificationsV3RegistrationByChannelIdBody,
    response: {
      200: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse200,
      400: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse400,
      401: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse401,
      403: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse403,
      404: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse404,
      409: NotificationsModel.putNotificationsV3RegistrationByChannelIdResponse409,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Updates a notification channel',
      description:
        'Updates the `url`, `ruleId`, `eventSource`, `eventType` and `initialState` parameters of\nthe notification channel `channelId`. If a property is not provided in the request body,\nits value will be updated to null. When updating a webhook channel, the `url` parameter must be provided.\n\nAfter a successful update, the response provides the updated notification channel details.\n',
      operationId: 'putNotificationsV3RegistrationByChannelId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/notifications/v3/registration/:channelId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdParams,
    headers: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdHeaders,
    response: {
      204: t.Void(),
      400: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdResponse400,
      401: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdResponse401,
      403: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdResponse403,
      404: NotificationsModel.deleteNotificationsV3RegistrationByChannelIdResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Unregisters from notifications',
      description:
        'Unregisters from notifications and deletes the notification channel `channelId`.\n',
      operationId: 'deleteNotificationsV3RegistrationByChannelId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/notifications/v3/registrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.getNotificationsV3RegistrationsQuery,
    headers: NotificationsModel.getNotificationsV3RegistrationsHeaders,
    response: {
      200: NotificationsModel.getNotificationsV3RegistrationsResponse200,
      400: NotificationsModel.getNotificationsV3RegistrationsResponse400,
      401: NotificationsModel.getNotificationsV3RegistrationsResponse401,
      403: NotificationsModel.getNotificationsV3RegistrationsResponse403,
      404: NotificationsModel.getNotificationsV3RegistrationsResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets all registered notification channels',
      description: 'Gets a list of all registered notification channels.\n',
      operationId: 'getNotificationsV3Registrations',
      security: [{ Bearer: [] }],
    },
  })
  .post('/notifications/v3/registrations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.postNotificationsV3RegistrationsQuery,
    headers: NotificationsModel.postNotificationsV3RegistrationsHeaders,
    body: NotificationsModel.postNotificationsV3RegistrationsBody,
    response: {
      201: NotificationsModel.postNotificationsV3RegistrationsResponse201,
      400: NotificationsModel.postNotificationsV3RegistrationsResponse400,
      401: NotificationsModel.postNotificationsV3RegistrationsResponse401,
      403: NotificationsModel.postNotificationsV3RegistrationsResponse403,
      404: NotificationsModel.postNotificationsV3RegistrationsResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Registers for notifications',
      description:
        'User can subscribe to notifications of all events triggered by device telemetry and rules and geofences.\n\nTo get notified about some specific events only, one can set up `ruleId`, `eventSource`, `eventType` \nand `initialState` filters for a notification channel.\n',
      operationId: 'postNotificationsV3Registrations',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/notifications/v3/registrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: NotificationsModel.deleteNotificationsV3RegistrationsQuery,
    headers: NotificationsModel.deleteNotificationsV3RegistrationsHeaders,
    response: {
      204: t.Void(),
      400: NotificationsModel.deleteNotificationsV3RegistrationsResponse400,
      401: NotificationsModel.deleteNotificationsV3RegistrationsResponse401,
      403: NotificationsModel.deleteNotificationsV3RegistrationsResponse403,
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Unregisters from all notifications',
      description:
        'Deletes all the notification channels. \nThis would result in unregistering from all the notifications.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteNotificationsV3Registrations',
      security: [{ Bearer: [] }],
    },
  })
  .get('/notifications/v3/version', () => { throw new Error('Not implemented') }, {
    response: { 200: NotificationsModel.getNotificationsV3VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Gets service version',
      operationId: 'getNotificationsV3Version',
    },
  })

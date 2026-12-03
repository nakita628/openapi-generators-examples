import { Elysia, t } from 'elysia'
import {
  DeviceDetailsSchema,
  ErrorSchema,
  NotificationSchema,
  PushSchema,
  RecipientSchema,
} from '../../components/schemas'
import { PushModel } from './model'

export const push = new Elysia()
  .model({
    DeviceDetails: DeviceDetailsSchema,
    Error: ErrorSchema,
    Notification: NotificationSchema,
    Push: PushSchema,
    Recipient: RecipientSchema,
  })
  .get('/push/channelSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PushModel.getPushSubscriptionsOnChannelsQuery,
    headers: PushModel.getPushSubscriptionsOnChannelsHeaders,
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'List channel subscriptions',
      description: 'Get a list of push notification subscriptions to channels.',
      operationId: 'getPushSubscriptionsOnChannels',
    },
  })
  .post('/push/channelSubscriptions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PushModel.subscribePushDeviceToChannelQuery,
    headers: PushModel.subscribePushDeviceToChannelHeaders,
    body: PushModel.subscribePushDeviceToChannelBody,
    response: { '2XX': t.Void(), default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Subscribe a device to a channel',
      description:
        'Subscribe either a single device or all devices associated with a client ID to receive push notifications from messages sent to a channel.',
      operationId: 'subscribePushDeviceToChannel',
    },
  })
  .delete('/push/channelSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PushModel.deletePushDeviceDetailsQuery,
    headers: PushModel.deletePushDeviceDetailsHeaders,
    response: { '2XX': t.Void(), default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: "Delete a registered device's update token",
      description: 'Delete a device details object.',
      operationId: 'deletePushDeviceDetails',
    },
  })
  .get('/push/channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PushModel.getChannelsWithPushSubscribersQuery,
    headers: PushModel.getChannelsWithPushSubscribersHeaders,
    response: { '2XX': PushModel.getChannelsWithPushSubscribersResponse2XX, default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'List all channels with at least one subscribed device',
      description: 'Returns a paginated response of channel names.',
      operationId: 'getChannelsWithPushSubscribers',
    },
  })
  .get('/push/deviceRegistrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PushModel.getRegisteredPushDevicesQuery,
    headers: PushModel.getRegisteredPushDevicesHeaders,
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'List devices registered for receiving push notifications',
      description: 'List of device details of devices registed for push notifications.',
      operationId: 'getRegisteredPushDevices',
    },
  })
  .post('/push/deviceRegistrations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PushModel.registerPushDeviceQuery,
    headers: PushModel.registerPushDeviceHeaders,
    body: 'DeviceDetails',
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Register a device for receiving push notifications',
      description:
        'Register a device’s details, including the information necessary to deliver push notifications to it. Requires "push-admin" capability.',
      operationId: 'registerPushDevice',
    },
  })
  .delete('/push/deviceRegistrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PushModel.unregisterAllPushDevicesQuery,
    headers: PushModel.unregisterAllPushDevicesHeaders,
    response: { '2XX': t.Void(), default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Unregister matching devices for push notifications',
      description:
        'Unregisters devices. All their subscriptions for receiving push notifications through channels will also be deleted.',
      operationId: 'unregisterAllPushDevices',
    },
  })
  .get('/push/deviceRegistrations/:device_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PushModel.getPushDeviceDetailsParams,
    query: PushModel.getPushDeviceDetailsQuery,
    headers: PushModel.getPushDeviceDetailsHeaders,
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Get a device registration',
      description: 'Get the full details of a device.',
      operationId: 'getPushDeviceDetails',
    },
  })
  .put('/push/deviceRegistrations/:device_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PushModel.putPushDeviceDetailsParams,
    query: PushModel.putPushDeviceDetailsQuery,
    headers: PushModel.putPushDeviceDetailsHeaders,
    body: 'DeviceDetails',
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Update a device registration',
      description:
        'Device registrations can be upserted (the existing registration is replaced entirely) with a PUT operation. Only clientId, metadata and push.recipient are mutable.',
      operationId: 'putPushDeviceDetails',
    },
  })
  .delete('/push/deviceRegistrations/:device_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PushModel.unregisterPushDeviceParams,
    query: PushModel.unregisterPushDeviceQuery,
    headers: PushModel.unregisterPushDeviceHeaders,
    response: { '2XX': t.Void(), default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Unregister a single device for push notifications',
      description:
        'Unregisters a single device by its device ID. All its subscriptions for receiving push notifications through channels will also be deleted.',
      operationId: 'unregisterPushDevice',
    },
  })
  .patch('/push/deviceRegistrations/:device_id', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PushModel.patchPushDeviceDetailsParams,
    query: PushModel.patchPushDeviceDetailsQuery,
    headers: PushModel.patchPushDeviceDetailsHeaders,
    body: 'DeviceDetails',
    response: { '2XX': 'DeviceDetails', default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Update a device registration',
      description:
        'Specific attributes of an existing registration can be updated. Only clientId, metadata and push.recipient are mutable.',
      operationId: 'patchPushDeviceDetails',
    },
  })
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: PushModel.updatePushDeviceDetailsParams,
      query: PushModel.updatePushDeviceDetailsQuery,
      headers: PushModel.updatePushDeviceDetailsHeaders,
      response: { '2XX': 'DeviceDetails', default: 'Error' },
      detail: {
        tags: ['Push'],
        summary: "Reset a registered device's update token",
        description: 'Gets an updated device details object.',
        operationId: 'updatePushDeviceDetails',
      },
    },
  )
  .post('/push/publish', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: PushModel.publishPushNotificationToDevicesQuery,
    headers: PushModel.publishPushNotificationToDevicesHeaders,
    body: PushModel.publishPushNotificationToDevicesBody,
    response: { '2XX': t.Void(), default: 'Error' },
    detail: {
      tags: ['Push'],
      summary: 'Publish a push notification to device(s)',
      description:
        'A convenience endpoint to deliver a push notification payload to a single device or set of devices identified by their client identifier.',
      operationId: 'publishPushNotificationToDevices',
    },
  })

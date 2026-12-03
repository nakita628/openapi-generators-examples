import { Hono } from 'hono'
import {
  getPushDeviceRegistrationsHandler,
  postPushDeviceRegistrationsHandler,
  deletePushDeviceRegistrationsHandler,
  getPushDeviceRegistrationsDeviceIdHandler,
  putPushDeviceRegistrationsDeviceIdHandler,
  deletePushDeviceRegistrationsDeviceIdHandler,
  patchPushDeviceRegistrationsDeviceIdHandler,
  getPushDeviceRegistrationsDeviceIdResetUpdateTokenHandler,
  getPushChannelSubscriptionsHandler,
  postPushChannelSubscriptionsHandler,
  deletePushChannelSubscriptionsHandler,
  getPushChannelsHandler,
  postPushPublishHandler,
} from '../routes'

export const pushHandler = new Hono()
  .get(
    '/push/deviceRegistrations',
    getPushDeviceRegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push/deviceRegistrations',
    postPushDeviceRegistrationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/push/deviceRegistrations',
    deletePushDeviceRegistrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/push/deviceRegistrations/:device_id',
    getPushDeviceRegistrationsDeviceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/push/deviceRegistrations/:device_id',
    putPushDeviceRegistrationsDeviceIdHandler(
      async (c, { param, query, header, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/push/deviceRegistrations/:device_id',
    deletePushDeviceRegistrationsDeviceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/push/deviceRegistrations/:device_id',
    patchPushDeviceRegistrationsDeviceIdHandler(
      async (c, { param, query, header, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/push/deviceRegistrations/:device_id/resetUpdateToken',
    getPushDeviceRegistrationsDeviceIdResetUpdateTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/push/channelSubscriptions',
    getPushChannelSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push/channelSubscriptions',
    postPushChannelSubscriptionsHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/push/channelSubscriptions',
    deletePushChannelSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/push/channels',
    getPushChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/push/publish',
    postPushPublishHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )

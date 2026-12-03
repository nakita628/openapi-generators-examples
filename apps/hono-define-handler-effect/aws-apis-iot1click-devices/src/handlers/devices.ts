import { Hono } from 'hono'
import {
  getDevicesDeviceIdHandler,
  putDevicesDeviceIdFinalizeClaimHandler,
  getDevicesDeviceIdMethodsHandler,
  postDevicesDeviceIdMethodsHandler,
  putDevicesDeviceIdInitiateClaimHandler,
  getDevicesDeviceIdEventsFromTimeStampToTimeStampHandler,
  getDevicesHandler,
  putDevicesDeviceIdUnclaimHandler,
  putDevicesDeviceIdStateHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices/:deviceId',
    getDevicesDeviceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:deviceId/finalize-claim',
    putDevicesDeviceIdFinalizeClaimHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:deviceId/methods',
    getDevicesDeviceIdMethodsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:deviceId/methods',
    postDevicesDeviceIdMethodsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:deviceId/initiate-claim',
    putDevicesDeviceIdInitiateClaimHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:deviceId/events#fromTimeStamp&toTimeStamp',
    getDevicesDeviceIdEventsFromTimeStampToTimeStampHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/devices',
    getDevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:deviceId/unclaim',
    putDevicesDeviceIdUnclaimHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:deviceId/state',
    putDevicesDeviceIdStateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

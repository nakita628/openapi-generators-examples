import { Hono } from 'hono'
import {
  postScaDevicesHandler,
  deleteScaDevicesDeviceIdHandler,
  patchScaDevicesDeviceIdHandler,
  postScaDevicesDeviceIdScaAssociationsHandler,
} from '../routes'

export const scaDevicesHandler = new Hono()
  .post(
    '/scaDevices',
    postScaDevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scaDevices/:deviceId',
    deleteScaDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/scaDevices/:deviceId',
    patchScaDevicesDeviceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    postScaDevicesDeviceIdScaAssociationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

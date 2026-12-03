import { Hono } from 'hono'
import {
  getRegisteredDevicesHandler,
  postRegisteredDevicesHandler,
  postRegisteredDevicesDeviceIdAssociationsHandler,
  patchRegisteredDevicesDeviceIdAssociationsHandler,
  deleteRegisteredDevicesIdHandler,
  patchRegisteredDevicesIdHandler,
} from '../routes'

export const registeredDevicesHandler = new Hono()
  .get(
    '/registeredDevices',
    getRegisteredDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registeredDevices',
    postRegisteredDevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/registeredDevices/:deviceId/associations',
    postRegisteredDevicesDeviceIdAssociationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    patchRegisteredDevicesDeviceIdAssociationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registeredDevices/:id',
    deleteRegisteredDevicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/registeredDevices/:id',
    patchRegisteredDevicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

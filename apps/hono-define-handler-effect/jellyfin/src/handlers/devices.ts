import { Hono } from 'hono'
import {
  getDevicesHandler,
  deleteDevicesHandler,
  getDevicesInfoHandler,
  getDevicesOptionsHandler,
  postDevicesOptionsHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/Devices',
    getDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Devices',
    deleteDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Devices/Info',
    getDevicesInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Devices/Options',
    getDevicesOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Devices/Options',
    postDevicesOptionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )

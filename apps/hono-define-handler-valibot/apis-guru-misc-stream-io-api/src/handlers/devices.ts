import { Hono } from 'hono'
import { getDevicesHandler, postDevicesHandler, deleteDevicesHandler } from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices',
    getDevicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices',
    postDevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/devices',
    deleteDevicesHandler(async (c) => { throw new Error('Not implemented') }),
  )

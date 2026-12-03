import { Hono } from 'hono'
import {
  getH323DevicesHandler,
  postH323DevicesHandler,
  deleteH323DevicesDeviceIdHandler,
  patchH323DevicesDeviceIdHandler,
} from '../routes'

export const h323Handler = new Hono()
  .get(
    '/h323/devices',
    getH323DevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/h323/devices',
    postH323DevicesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/h323/devices/:deviceId',
    deleteH323DevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/h323/devices/:deviceId',
    patchH323DevicesDeviceIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )

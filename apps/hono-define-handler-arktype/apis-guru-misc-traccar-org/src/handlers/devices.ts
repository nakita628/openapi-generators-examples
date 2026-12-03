import { Hono } from 'hono'
import {
  getDevicesHandler,
  postDevicesHandler,
  putDevicesIdHandler,
  deleteDevicesIdHandler,
  putDevicesIdAccumulatorsHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices',
    getDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices',
    postDevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:id',
    putDevicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/devices/:id',
    deleteDevicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:id/accumulators',
    putDevicesIdAccumulatorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

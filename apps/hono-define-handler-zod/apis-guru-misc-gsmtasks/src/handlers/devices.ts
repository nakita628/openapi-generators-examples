import { Hono } from 'hono'
import {
  getDevicesIndexHandler,
  postDevicesIndexHandler,
  getDevicesIdIndexHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices/',
    getDevicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/',
    postDevicesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:id/',
    getDevicesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

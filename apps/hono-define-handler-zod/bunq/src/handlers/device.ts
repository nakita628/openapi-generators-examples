import { Hono } from 'hono'
import { getDeviceItemIdHandler, getDeviceHandler } from '../routes'

export const deviceHandler = new Hono()
  .get(
    '/device/:itemId',
    getDeviceItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device',
    getDeviceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )

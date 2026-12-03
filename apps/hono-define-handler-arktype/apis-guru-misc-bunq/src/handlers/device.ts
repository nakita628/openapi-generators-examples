import { Hono } from 'hono'
import { getDeviceHandler, getDeviceItemIdHandler } from '../routes'

export const deviceHandler = new Hono()
  .get(
    '/device',
    getDeviceHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device/:itemId',
    getDeviceItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

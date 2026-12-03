import { Hono } from 'hono'
import { postDevicesHandler } from '../routes'

export const devicesHandler = new Hono().post(
  '/devices',
  postDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

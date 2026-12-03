import { Hono } from 'hono'
import { postListDevicesHandler } from '../routes'

export const listDevicesHandler = new Hono().post(
  '/listDevices',
  postListDevicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)

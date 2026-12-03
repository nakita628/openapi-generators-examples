import { Hono } from 'hono'
import {
  getDeviceServerHandler,
  postDeviceServerHandler,
  getDeviceServerItemIdHandler,
} from '../routes'

export const deviceServerHandler = new Hono()
  .get(
    '/device-server',
    getDeviceServerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/device-server',
    postDeviceServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/device-server/:itemId',
    getDeviceServerItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

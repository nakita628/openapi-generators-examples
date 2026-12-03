import { Hono } from 'hono'
import { postPushV1PusherServicePushHandler } from '../routes'

export const pushV1PusherServiceHandler = new Hono().post(
  '/push.v1.PusherService/Push',
  postPushV1PusherServicePushHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

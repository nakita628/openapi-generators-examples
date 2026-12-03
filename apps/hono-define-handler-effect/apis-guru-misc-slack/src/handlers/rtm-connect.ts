import { Hono } from 'hono'
import { getRtmConnectHandler } from '../routes'

export const rtmConnectHandler = new Hono().get(
  '/rtm.connect',
  getRtmConnectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

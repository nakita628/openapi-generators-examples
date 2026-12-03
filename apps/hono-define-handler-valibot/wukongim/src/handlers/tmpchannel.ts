import { Hono } from 'hono'
import { postTmpchannelSubscriberSetHandler } from '../routes'

export const tmpchannelHandler = new Hono().post(
  '/tmpchannel/subscriber_set',
  postTmpchannelSubscriberSetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

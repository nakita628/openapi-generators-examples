import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TmpChannelSubscriberSetRequestSchema } from '../components'

export const tmpchannelHandler = new Hono().post(
  '/tmpchannel/subscriber_set',
  sValidator('json', TmpChannelSubscriberSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

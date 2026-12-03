import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TmpChannelSubscriberSetRequestSchema } from '../components'

export const tmpchannelHandler = new Hono().post(
  '/tmpchannel/subscriber_set',
  tbValidator('json', TmpChannelSubscriberSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

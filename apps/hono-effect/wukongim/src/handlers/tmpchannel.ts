import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TmpChannelSubscriberSetRequestSchema } from '../components'

export const tmpchannelHandler = new Hono().post(
  '/tmpchannel/subscriber_set',
  sValidator('json', Schema.toStandardSchemaV1(TmpChannelSubscriberSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

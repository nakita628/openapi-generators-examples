import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PublicSingleSendRequestEggSchema } from '../components'

export const marketingHandler = new Hono().post(
  '/marketing/email-campaigns/2026-09/single-send',
  tbValidator('json', PublicSingleSendRequestEggSchema),
  (c) => { throw new Error('Not implemented') },
)

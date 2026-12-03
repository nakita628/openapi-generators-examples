import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PublicSingleSendRequestEggSchema } from '../components'

export const marketingHandler = new Hono().post(
  '/marketing/email-campaigns/2026-09/single-send',
  sValidator('json', Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema)),
  (c) => { throw new Error('Not implemented') },
)

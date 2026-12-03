import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PayoutRequestSchema } from '../components'

export const payoutHandler = new Hono().post(
  '/payout',
  sValidator('json', Schema.toStandardSchemaV1(PayoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

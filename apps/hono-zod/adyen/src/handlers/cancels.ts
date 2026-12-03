import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StandalonePaymentCancelRequestSchema } from '../components'

export const cancelsHandler = new Hono().post(
  '/cancels',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', StandalonePaymentCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

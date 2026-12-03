import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckoutForwardRequestSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', CheckoutForwardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

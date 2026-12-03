import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CardDetailsRequestSchema } from '../components'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', CardDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

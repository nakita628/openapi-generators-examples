import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CardDetailsRequestSchema } from '../components'

export const cardDetailsHandler = new Hono().post(
  '/cardDetails',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', CardDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

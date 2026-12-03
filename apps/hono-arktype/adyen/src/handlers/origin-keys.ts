import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UtilityRequestSchema } from '../components'

export const originKeysHandler = new Hono().post(
  '/originKeys',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', UtilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

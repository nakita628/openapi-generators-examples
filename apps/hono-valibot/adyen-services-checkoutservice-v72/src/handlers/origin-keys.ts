import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UtilityRequestSchema } from '../components'

export const originKeysHandler = new Hono().post(
  '/originKeys',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', UtilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

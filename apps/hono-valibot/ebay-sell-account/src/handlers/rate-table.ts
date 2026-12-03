import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rateTableHandler = new Hono().get(
  '/rate_table',
  sValidator('query', v.partial(v.object({ country_code: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  sValidator('param', v.object({ umprn: v.string() })),
  sValidator(
    'query',
    v.partial(v.object({ api_key: ApiKeyParamSchema, filter: FilterParamSchema })),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  sValidator('query', v.partial(v.object({ macAddress: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)

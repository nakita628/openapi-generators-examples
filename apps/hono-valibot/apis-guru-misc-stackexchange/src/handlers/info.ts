import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const infoHandler = new Hono().get(
  '/info',
  sValidator('query', v.object({ site: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

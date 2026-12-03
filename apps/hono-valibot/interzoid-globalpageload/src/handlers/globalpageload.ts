import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  sValidator('query', v.object({ license: v.string(), origin: v.string(), url: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

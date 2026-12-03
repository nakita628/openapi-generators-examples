import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  sValidator('param', v.object({ file_token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

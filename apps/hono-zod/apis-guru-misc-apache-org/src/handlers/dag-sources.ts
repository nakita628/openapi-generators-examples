import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  sValidator('param', z.object({ file_token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

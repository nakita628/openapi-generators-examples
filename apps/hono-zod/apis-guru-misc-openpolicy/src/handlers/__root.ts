import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryInputSchemaSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  sValidator('query', z.object({ pretty: z.stringbool().exactOptional() })),
  sValidator('json', QueryInputSchemaSchema),
  (c) => { throw new Error('Not implemented') },
)

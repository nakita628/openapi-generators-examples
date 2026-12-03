import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const repositoriesHandler = new Hono().get(
  '/repositories/:id',
  sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)

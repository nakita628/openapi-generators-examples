import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileHandler = new Hono().get(
  '/file/download/:file_id',
  sValidator('param', z.object({ file_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  (c) => { throw new Error('Not implemented') },
)

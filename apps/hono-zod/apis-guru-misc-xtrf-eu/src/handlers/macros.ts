import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const macrosHandler = new Hono().post(
  '/macros/:macroId/run',
  sValidator('param', z.object({ macroId: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)

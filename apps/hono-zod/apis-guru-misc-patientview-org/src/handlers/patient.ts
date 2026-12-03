import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const patientHandler = new Hono().get(
  '/patient/:userId/basic',
  sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)

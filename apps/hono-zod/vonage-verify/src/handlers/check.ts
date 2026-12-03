import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckRequestSchema } from '../components'

export const checkHandler = new Hono().post(
  '/check/:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator('form', CheckRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

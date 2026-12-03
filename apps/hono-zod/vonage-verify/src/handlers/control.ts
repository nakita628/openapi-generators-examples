import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ControlRequestSchema } from '../components'

export const controlHandler = new Hono().post(
  '/control/:format',
  sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
  sValidator('form', ControlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

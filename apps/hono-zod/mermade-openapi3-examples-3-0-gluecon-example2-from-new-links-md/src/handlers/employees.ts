import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  sValidator('param', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

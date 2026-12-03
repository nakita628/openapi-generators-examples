import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  sValidator('param', v.object({ id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

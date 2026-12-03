import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  sValidator('param', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

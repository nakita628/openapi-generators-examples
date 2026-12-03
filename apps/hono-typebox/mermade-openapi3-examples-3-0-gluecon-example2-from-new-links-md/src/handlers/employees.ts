import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const employeesHandler = new Hono().get(
  '/employees/:id',
  tbValidator('param', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

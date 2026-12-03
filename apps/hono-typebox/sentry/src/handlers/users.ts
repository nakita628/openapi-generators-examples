import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersHandler = new Hono().get(
  '/users/:user_id/',
  tbValidator('param', Type.Object({ user_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)

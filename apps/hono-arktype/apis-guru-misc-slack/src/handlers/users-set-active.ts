import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersSetActiveHandler = new Hono().post(
  '/users.setActive',
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

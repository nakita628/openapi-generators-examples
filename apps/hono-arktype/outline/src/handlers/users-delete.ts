import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersDeleteHandler = new Hono().post(
  '/users.delete',
  sValidator('json', type({ id: type('string.uuid').describe('Unique identifier for the user.') })),
  (c) => { throw new Error('Not implemented') },
)

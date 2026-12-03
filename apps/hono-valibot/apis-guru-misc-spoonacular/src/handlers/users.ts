import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono().post(
  '/users/connect',
  sValidator(
    'json',
    v.pipe(
      v.object({
        email: v.pipe(v.string(), v.minCodePoints(1)),
        firstName: v.pipe(v.string(), v.minCodePoints(1)),
        lastName: v.pipe(v.string(), v.minCodePoints(1)),
        username: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      v.description(''),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

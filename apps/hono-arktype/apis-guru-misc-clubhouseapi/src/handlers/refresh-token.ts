import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)

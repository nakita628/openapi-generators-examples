import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const refreshTokenHandler = new Hono().post(
  '/refresh_token',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)

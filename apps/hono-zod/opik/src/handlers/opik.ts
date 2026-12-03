import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  sValidator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator('header', z.object({ 'x-amz-security-token': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pathHandler = new Hono().put(
  '/path',
  sValidator('header', z.object({ 'content-md5': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configHandler = new Hono().get(
  '/config',
  sValidator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

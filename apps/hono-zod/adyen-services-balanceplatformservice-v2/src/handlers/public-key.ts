import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  sValidator(
    'query',
    z.object({ purpose: z.string().exactOptional(), format: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

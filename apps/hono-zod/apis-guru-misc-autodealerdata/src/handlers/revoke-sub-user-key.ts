import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  sValidator(
    'query',
    z.object({ apiID: z.string(), apiKey: z.string(), subUserKeyUUID: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  sValidator(
    'query',
    v.object({ apiID: v.string(), apiKey: v.string(), subUserKeyUUID: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  sValidator('query', type({ apiID: 'string', apiKey: 'string', subUserKeyUUID: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

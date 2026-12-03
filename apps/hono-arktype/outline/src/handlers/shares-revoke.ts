import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharesRevokeHandler = new Hono().post(
  '/shares.revoke',
  sValidator('json', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)

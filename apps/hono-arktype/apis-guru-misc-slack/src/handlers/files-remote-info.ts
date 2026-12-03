import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRemoteInfoHandler = new Hono().get(
  '/files.remote.info',
  sValidator('query', type({ 'token?': 'string', 'file?': 'string', 'external_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

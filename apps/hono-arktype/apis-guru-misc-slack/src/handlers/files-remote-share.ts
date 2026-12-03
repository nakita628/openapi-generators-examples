import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRemoteShareHandler = new Hono().get(
  '/files.remote.share',
  sValidator(
    'query',
    type({
      'token?': 'string',
      'file?': 'string',
      'external_id?': 'string',
      'channels?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

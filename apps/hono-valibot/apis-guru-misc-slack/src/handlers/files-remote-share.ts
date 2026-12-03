import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesRemoteShareHandler = new Hono().get(
  '/files.remote.share',
  sValidator(
    'query',
    v.partial(
      v.object({
        token: v.string(),
        file: v.string(),
        external_id: v.string(),
        channels: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

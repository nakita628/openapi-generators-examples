import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesRemoteInfoHandler = new Hono().get(
  '/files.remote.info',
  sValidator(
    'query',
    v.partial(v.object({ token: v.string(), file: v.string(), external_id: v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)

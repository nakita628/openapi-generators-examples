import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const streamsHandler = new Hono().post(
  '/streams',
  sValidator(
    'query',
    v.object({
      callbackUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({ examples: ['https://tonys-server.com'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listFailedIpNsHandler = new Hono().post(
  '/listFailedIPNs',
  sValidator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

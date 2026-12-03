import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dataHandler = new Hono()
  .get(
    '/data/ip-geolocation-full',
    sValidator(
      'query',
      v.partial(
        v.object({
          ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
          localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/ip-geolocation-with-confidence',
    sValidator(
      'query',
      v.partial(
        v.object({
          ip: v.pipe(v.string(), v.metadata({ examples: ['193.114.112.122'] })),
          localityLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          key: v.pipe(v.string(), v.metadata({ examples: ['{{API KEY}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

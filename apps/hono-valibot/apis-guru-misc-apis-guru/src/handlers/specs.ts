import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    sValidator(
      'param',
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    sValidator(
      'param',
      v.object({
        provider: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['apis.guru'] }),
        ),
        service: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['graph'] }),
        ),
        api: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.metadata({ examples: ['2.1.0'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  sValidator(
    'param',
    v.object({
      provider: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.metadata({ examples: ['apis.guru'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

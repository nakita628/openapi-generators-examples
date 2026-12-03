import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifier/consumer/batch/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

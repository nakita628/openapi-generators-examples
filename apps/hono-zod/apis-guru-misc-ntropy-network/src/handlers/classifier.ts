import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifier/consumer/batch/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const classifierHandler = new Hono()
  .get(
    '/classifier/business/batch/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classifier/consumer/batch/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['247ee045-3d04-4b3c-872b-a9160b810f33'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

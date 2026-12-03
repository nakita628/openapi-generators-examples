import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TrackerSchema, TrackerCollectionSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shipping/trackers-batch', tbValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers',
    tbValidator(
      'query',
      Type.Object({
        transaction_id: Type.String(),
        tracking_number: Type.Optional(Type.String()),
        account_id: Type.Optional(
          Type.String({ pattern: '^[2-9A-HJ-NP-Z]{13}$', minLength: 13, maxLength: 13 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipping/trackers', tbValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[a-zA-Z0-9-_]*$', minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        account_id: Type.Optional(
          Type.String({ pattern: '^[2-9A-HJ-NP-Z]{13}$', minLength: 13, maxLength: 13 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[a-zA-Z0-9-_]*$', minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator('json', TrackerSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TrackerSchema, TrackerCollectionSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shipping/trackers-batch', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers',
    sValidator(
      'query',
      v.object({
        transaction_id: v.string(),
        tracking_number: v.optional(v.string()),
        account_id: v.optional(
          v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipping/trackers', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          account_id: v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator('json', TrackerSchema),
    (c) => { throw new Error('Not implemented') },
  )

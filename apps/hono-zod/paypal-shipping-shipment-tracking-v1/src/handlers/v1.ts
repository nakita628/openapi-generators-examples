import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrackerSchema, TrackerCollectionSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shipping/trackers-batch', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers',
    sValidator(
      'query',
      z.object({
        transaction_id: z.string(),
        tracking_number: z.string().exactOptional(),
        account_id: z
          .string()
          .regex(/^[2-9A-HJ-NP-Z]{13}$/)
          .length(13)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipping/trackers', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({
        account_id: z
          .string()
          .regex(/^[2-9A-HJ-NP-Z]{13}$/)
          .length(13)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[a-zA-Z0-9-_]*$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator('json', TrackerSchema),
    (c) => { throw new Error('Not implemented') },
  )

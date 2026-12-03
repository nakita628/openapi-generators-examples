import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrackerSchema, TrackerCollectionSchema } from '../components'

export const v1Handler = new Hono()
  .post('/v1/shipping/trackers-batch', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers',
    sValidator(
      'query',
      type({
        transaction_id: 'string',
        'tracking_number?': 'string',
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/shipping/trackers', sValidator('json', TrackerCollectionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'account_id?': type('string')
          .and(/^[2-9A-HJ-NP-Z]{13}$/)
          .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/shipping/trackers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[a-zA-Z0-9-_]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator('json', TrackerSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SaveReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'locale?': type('string | null').describe("Review's locale."),
        productId: type('string').describe('Product ID.'),
        rating: type('number').describe('Customer rating.'),
        reviewerName: type('string').describe('Reviewer name.'),
        'shopperId?': type('string').describe('Shopper email.'),
        text: type('string').describe("Review's text."),
        title: type('string').describe("Review's title."),
        'verifiedPurchaser?': type('boolean').describe(
          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )

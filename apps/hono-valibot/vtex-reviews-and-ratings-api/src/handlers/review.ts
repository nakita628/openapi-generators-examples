import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', SaveReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    sValidator(
      'param',
      v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    sValidator(
      'param',
      v.object({ reviewId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    sValidator(
      'param',
      v.object({
        reviewId: v.pipe(
          v.string(),
          v.metadata({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          locale: v.optional(v.pipe(v.nullable(v.string()), v.description("Review's locale."))),
          productId: v.pipe(v.string(), v.description('Product ID.')),
          rating: v.pipe(v.number(), v.description('Customer rating.')),
          reviewerName: v.pipe(v.string(), v.description('Reviewer name.')),
          shopperId: v.optional(v.pipe(v.string(), v.description('Shopper email.'))),
          text: v.pipe(v.string(), v.description("Review's text.")),
          title: v.pipe(v.string(), v.description("Review's title.")),
          verifiedPurchaser: v.optional(
            v.pipe(
              v.boolean(),
              v.description('If the reviewer is a verified purchaser (`true`) or not (`false`).'),
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
            {
              locale: 'en-US',
              productId: '1',
              rating: 5,
              reviewerName: 'Arturo',
              shopperId: 'user@email.com',
              text: 'Great product.',
              title: 'Great product',
              verifiedPurchaser: false,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

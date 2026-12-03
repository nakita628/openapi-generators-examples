import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', SaveReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    sValidator('param', z.object({ reviewId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    sValidator('param', z.object({ reviewId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    sValidator(
      'param',
      z.object({
        reviewId: z.string().meta({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
          productId: z.string().meta({ description: 'Product ID.' }),
          rating: z.number().meta({ description: 'Customer rating.' }),
          reviewerName: z.string().meta({ description: 'Reviewer name.' }),
          shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
          text: z.string().meta({ description: "Review's text." }),
          title: z.string().meta({ description: "Review's title." }),
          verifiedPurchaser: z
            .boolean()
            .meta({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            })
            .exactOptional(),
        })
        .meta({
          description: '',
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
    (c) => { throw new Error('Not implemented') },
  )

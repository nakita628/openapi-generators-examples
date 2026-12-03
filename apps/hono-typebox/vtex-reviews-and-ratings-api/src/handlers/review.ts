import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', SaveReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    tbValidator('param', Type.Object({ reviewId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    tbValidator('param', Type.Object({ reviewId: Type.String({ examples: ['1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    tbValidator(
      'param',
      Type.Object({
        reviewId: Type.String({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          locale: Type.Optional(
            Type.Union([Type.String({ description: "Review's locale." }), Type.Null()]),
          ),
          productId: Type.String({ description: 'Product ID.' }),
          rating: Type.Number({ description: 'Customer rating.' }),
          reviewerName: Type.String({ description: 'Reviewer name.' }),
          shopperId: Type.Optional(Type.String({ description: 'Shopper email.' })),
          text: Type.String({ description: "Review's text." }),
          title: Type.String({ description: "Review's title." }),
          verifiedPurchaser: Type.Optional(
            Type.Boolean({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

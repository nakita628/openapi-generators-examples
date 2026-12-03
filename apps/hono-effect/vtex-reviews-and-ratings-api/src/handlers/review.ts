import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SaveReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/review/:reviewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/review/:reviewId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String.annotate({
            jsonSchemaExamples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
          ),
          productId: Schema.String.annotate({ description: 'Product ID.' }),
          rating: Schema.Number.annotate({ description: 'Customer rating.' }),
          reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
          shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
          text: Schema.String.annotate({ description: "Review's text." }),
          title: Schema.String.annotate({ description: "Review's title." }),
          verifiedPurchaser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
            }),
          ),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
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

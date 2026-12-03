import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { SaveReviewRequestSchema } from '../components'

export const reviewHandler = new Hono()
  .post(
    '/review',
    describeRoute({
      deprecated: false,
      description: 'Creates a single review',
      operationId: 'SaveReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approved: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the review was approved (`true`) or not (`false`).',
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
                    locale: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
                    ),
                    location: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: "Review's origin location.",
                      }),
                    ),
                    pastReviews: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Past reviews of the same product.',
                      }),
                    ),
                    productId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product ID.' }),
                    ),
                    rating: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Customer rating.' }),
                    ),
                    reviewDateTime: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's date and time." }),
                    ),
                    reviewerName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Reviewer name.' }),
                    ),
                    searchDate: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's search date." }),
                    ),
                    shopperId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Shopper email.' }),
                    ),
                    sku: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
                    ),
                    text: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's text." }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's title." }),
                    ),
                    verifiedPurchaser: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                      }),
                    ),
                  }).annotate({
                    description: '',
                    jsonSchemaExamples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '65444',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'It is the best product that I have seen',
                        title: 'Good Product',
                        verifiedPurchaser: false,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a Review',
      tags: ['Review'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(SaveReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/review/:reviewId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves information of a product review by its ID.',
      operationId: 'GetReviewbyReviewId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approved: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the review was approved (`true`) or not (`false`).',
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
                    locale: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
                    ),
                    location: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: "Review's origin location.",
                      }),
                    ),
                    pastReviews: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Past reviews of the same product.',
                      }),
                    ),
                    productId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product ID.' }),
                    ),
                    rating: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Customer rating.' }),
                    ),
                    reviewDateTime: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's date and time." }),
                    ),
                    reviewerName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Reviewer name.' }),
                    ),
                    searchDate: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's search date." }),
                    ),
                    shopperId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Shopper email.' }),
                    ),
                    sku: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
                    ),
                    text: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's text." }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's title." }),
                    ),
                    verifiedPurchaser: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                      }),
                    ),
                  }).annotate({
                    description: '',
                    jsonSchemaExamples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '1',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'Great product.',
                        title: 'Great product',
                        verifiedPurchaser: false,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Review by Review ID',
      tags: ['Review'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: false,
      description: 'Deletes an existing review.',
      operationId: 'DeleteReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Boolean.annotate({
                    description: 'If the review was deleted (`true`) or not (`false`).',
                    jsonSchemaExamples: [true],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete Review',
      tags: ['Review'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      deprecated: false,
      description: 'Updates the information of a review.',
      operationId: 'EditReview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approved: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the review was approved (`true`) or not (`false`).',
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
                    locale: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: "Review's locale." }),
                    ),
                    location: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: "Review's origin location.",
                      }),
                    ),
                    pastReviews: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Past reviews of the same product.',
                      }),
                    ),
                    productId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product ID.' }),
                    ),
                    rating: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Customer rating.' }),
                    ),
                    reviewDateTime: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's date and time." }),
                    ),
                    reviewerName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Reviewer name.' }),
                    ),
                    searchDate: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's search date." }),
                    ),
                    shopperId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Shopper email.' }),
                    ),
                    sku: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' }),
                    ),
                    text: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's text." }),
                    ),
                    title: Schema.optionalKey(
                      Schema.String.annotate({ description: "Review's title." }),
                    ),
                    verifiedPurchaser: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                      }),
                    ),
                  }).annotate({
                    description: '',
                    jsonSchemaExamples: [
                      {
                        approved: false,
                        id: '5323fdaa-c012-11ec-835d-0ebee58edbb3',
                        locale: 'en-US',
                        location: null,
                        pastReviews: null,
                        productId: '1',
                        rating: 5,
                        reviewDateTime: '04/19/2022 18:55:58',
                        reviewerName: 'Arturo',
                        searchDate: '2022-04-19T18:55:58Z',
                        shopperId: 'user@email.com',
                        sku: '2',
                        text: 'Great product.',
                        title: 'Great product',
                        verifiedPurchaser: false,
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a Review',
      tags: ['Review'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reviewId: Schema.String.annotate({
            jsonSchemaExamples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'],
          }),
        }),
      ),
    ),
    validator(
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
    validator(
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

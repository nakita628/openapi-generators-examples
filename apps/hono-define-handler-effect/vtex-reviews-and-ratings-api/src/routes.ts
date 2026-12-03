import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SaveMultipleReviewsRequestSchema = Schema.Struct({
  approved: Schema.Boolean.annotate({
    description: 'If the review was approved (`true`) or not (`false`).',
  }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Review ID.' })),
  productId: Schema.String.annotate({ description: 'Product ID.' }),
  rating: Schema.Number.annotate({ description: 'Customer rating.' }),
  reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
  text: Schema.String.annotate({ description: "Review's text." }),
  title: Schema.String.annotate({ description: "Review's title." }),
  verifiedPurchaser: Schema.Boolean.annotate({
    description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      approved: false,
      productId: '1',
      rating: 4,
      reviewerName: 'Arturo',
      text: 'Great product!',
      title: 'Great product',
      verifiedPurchaser: false,
    },
  ],
})

export type SaveMultipleReviewsRequest = Schema.Schema.Type<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = Schema.Struct({
  productId: Schema.String.annotate({ description: 'Product ID.' }),
  rating: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Customer rating.' }),
  reviewerName: Schema.String.annotate({ description: 'Reviewer name.' }),
  text: Schema.String.annotate({ description: "Review's text." }),
  title: Schema.String.annotate({ description: "Review's title." }),
}).annotate({
  jsonSchemaExamples: [
    {
      productId: '65444',
      rating: 5,
      reviewerName: 'Arturo',
      text: 'It is the best product that I have seen',
      title: 'Good Product',
    },
  ],
})

export type SaveReviewRequest = Schema.Schema.Type<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getRatingProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      average: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Avarage rating of the product.',
          jsonSchemaExamples: [3.86],
        }),
      ),
      totalCount: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Total amount of ranting of the product.',
          jsonSchemaExamples: [7],
        }),
      ),
    }).annotate({ description: '', jsonSchemaExamples: [{ average: 3.86, totalCount: 7 }] }),
  ),
})

export const postReviewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveReviewRequestSchema),
  response: Schema.toStandardSchemaV1(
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
        Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
      ),
      pastReviews: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Past reviews of the same product.' }),
      ),
      productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
      rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
      reviewDateTime: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's date and time." }),
      ),
      reviewerName: Schema.optionalKey(Schema.String.annotate({ description: 'Reviewer name.' })),
      searchDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's search date." }),
      ),
      shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
      sku: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' })),
      text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
      title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
      verifiedPurchaser: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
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
})

export const getReviewReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
        Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
      ),
      pastReviews: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Past reviews of the same product.' }),
      ),
      productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
      rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
      reviewDateTime: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's date and time." }),
      ),
      reviewerName: Schema.optionalKey(Schema.String.annotate({ description: 'Reviewer name.' })),
      searchDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's search date." }),
      ),
      shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
      sku: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' })),
      text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
      title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
      verifiedPurchaser: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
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
})

export const deleteReviewReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ reviewId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Boolean.annotate({
      description: 'If the review was deleted (`true`) or not (`false`).',
      jsonSchemaExamples: [true],
    }),
  ),
})

export const patchReviewReviewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      reviewId: Schema.String.annotate({
        jsonSchemaExamples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
        Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
      ),
      pastReviews: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Past reviews of the same product.' }),
      ),
      productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
      rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
      reviewDateTime: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's date and time." }),
      ),
      reviewerName: Schema.optionalKey(Schema.String.annotate({ description: 'Reviewer name.' })),
      searchDate: Schema.optionalKey(
        Schema.String.annotate({ description: "Review's search date." }),
      ),
      shopperId: Schema.optionalKey(Schema.String.annotate({ description: 'Shopper email.' })),
      sku: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'SKU ID.' })),
      text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
      title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
      verifiedPurchaser: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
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
})

export const getReviewsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search_term: Schema.String.annotate({ jsonSchemaExamples: ['search_term'] }),
      from: Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
      to: Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
      order_by: Schema.String.annotate({ jsonSchemaExamples: [':asc'] }),
      status: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [true] }),
      product_id: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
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
              Schema.NullOr(Schema.String).annotate({ description: "Review's origin location." }),
            ),
            pastReviews: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Past reviews of the same product.',
              }),
            ),
            productId: Schema.optionalKey(Schema.String.annotate({ description: 'Product ID.' })),
            rating: Schema.optionalKey(Schema.Number.annotate({ description: 'Customer rating.' })),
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
            text: Schema.optionalKey(Schema.String.annotate({ description: "Review's text." })),
            title: Schema.optionalKey(Schema.String.annotate({ description: "Review's title." })),
            verifiedPurchaser: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
              }),
            ),
          }).annotate({ description: "Review's information." }),
        ).annotate({ description: 'Array of reviews.' }),
      ),
      range: Schema.optionalKey(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Zero base starting record number.' }),
          ),
          to: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Zero base ending record number.' }),
          ),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Total number of reviews on the list.' }),
          ),
        }).annotate({ description: "Range of the review's list." }),
      ),
    }).annotate({
      description: '',
      jsonSchemaExamples: [
        {
          data: [
            {
              approved: true,
              id: '1',
              locale: null,
              location: '',
              pastReviews: null,
              productId: '880035',
              rating: 3,
              reviewDateTime: '06/02/2021 20:58:43',
              reviewerName: 'anon',
              searchDate: '2021-06-02T20:58:43Z',
              shopperId: 'anon@email.com',
              sku: null,
              text: 'anon',
              title: 'anon',
              verifiedPurchaser: false,
            },
            {
              approved: true,
              id: '2',
              locale: null,
              location: '',
              pastReviews: null,
              productId: '880035',
              rating: 5,
              reviewDateTime: '06/02/2021 21:00:00',
              reviewerName: 'Brian',
              searchDate: '2021-06-02T21:00:00Z',
              shopperId: 'brian@email.com.br',
              sku: null,
              text: "it's cool",
              title: 'logged in',
              verifiedPurchaser: false,
            },
            {
              approved: true,
              id: 'c66d8bc0-787c-11ec-82ac-028dd4526e77',
              locale: 'ko-KR',
              location: null,
              pastReviews: null,
              productId: '880035',
              rating: 3,
              reviewDateTime: '01/18/2022 16:36:33',
              reviewerName: 'ko-KR',
              searchDate: '2022-01-18T16:36:33Z',
              shopperId: 'user@email.com',
              sku: null,
              text: 'ko-KR',
              title: 'Korean',
              verifiedPurchaser: false,
            },
          ],
          range: { from: 0, to: 3, total: 26 },
        },
      ],
    }),
  ),
})

export const postReviewsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(SaveMultipleReviewsRequestSchema).annotate({ description: '' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Review ID.' })).annotate({
      description: 'List of review IDs.',
    }),
  ),
})

export const deleteReviewsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Review ID.' }))
      .pipe(
        Schema.withDecodingDefault(
          Effect.succeed(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77']),
        ),
      )
      .annotate({ description: 'Array of reviews IDs.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Boolean.annotate({
      description: 'If the review was deleted (`true`) or not (`false`).',
      jsonSchemaExamples: [true],
    }),
  ),
})

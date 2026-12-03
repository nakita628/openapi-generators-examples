import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SaveMultipleReviewsRequestSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of reviews.',
      operationId: 'GetalistofReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          approved: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'If the review was approved (`true`) or not (`false`).',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Review ID.' }),
                          ),
                          locale: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: "Review's locale.",
                            }),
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
                        }).annotate({ description: "Review's information." }),
                      ).annotate({ description: 'Array of reviews.' }),
                    ),
                    range: Schema.optionalKey(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Zero base starting record number.',
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Zero base ending record number.',
                          }),
                        ),
                        total: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Total number of reviews on the list.',
                          }),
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
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of Reviews',
      tags: ['Review'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
  .post(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Creates multiple reviews.',
      operationId: 'SaveMultipleReviews',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                '8e1a5e11-c0c9-11ec-835d-0a591b8a3ec1',
                '9257c203-c0c9-11ec-835d-0e02dd207951',
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.String.annotate({ description: 'Review ID.' })).annotate({
                    description: 'List of review IDs.',
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Multiple Reviews',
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(SaveMultipleReviewsRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews',
    describeRoute({
      deprecated: false,
      description: 'Deletes multiple reviews at once.',
      operationId: 'DeleteMultipleReviews',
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
      summary: 'Delete Multiple Reviews',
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ description: 'Review ID.' }))
          .pipe(
            Schema.withDecodingDefault(
              Effect.succeed(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77']),
            ),
          )
          .annotate({ description: 'Array of reviews IDs.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SaveReviewRequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      approved: Type.Optional(
                        Type.Boolean({
                          description: 'If the review was approved (`true`) or not (`false`).',
                        }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Review ID.' })),
                      locale: Type.Optional(
                        Type.Union([Type.String({ description: "Review's locale." }), Type.Null()]),
                      ),
                      location: Type.Optional(
                        Type.Union([
                          Type.String({ description: "Review's origin location." }),
                          Type.Null(),
                        ]),
                      ),
                      pastReviews: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Past reviews of the same product.' }),
                          Type.Null(),
                        ]),
                      ),
                      productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                      rating: Type.Optional(Type.Number({ description: 'Customer rating.' })),
                      reviewDateTime: Type.Optional(
                        Type.String({ description: "Review's date and time." }),
                      ),
                      reviewerName: Type.Optional(Type.String({ description: 'Reviewer name.' })),
                      searchDate: Type.Optional(
                        Type.String({ description: "Review's search date." }),
                      ),
                      shopperId: Type.Optional(Type.String({ description: 'Shopper email.' })),
                      sku: Type.Optional(
                        Type.Union([Type.String({ description: 'SKU ID.' }), Type.Null()]),
                      ),
                      text: Type.Optional(Type.String({ description: "Review's text." })),
                      title: Type.Optional(Type.String({ description: "Review's title." })),
                      verifiedPurchaser: Type.Optional(
                        Type.Boolean({
                          description:
                            'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                        }),
                      ),
                    },
                    {
                      description: '',
                      examples: [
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
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SaveReviewRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      approved: Type.Optional(
                        Type.Boolean({
                          description: 'If the review was approved (`true`) or not (`false`).',
                        }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Review ID.' })),
                      locale: Type.Optional(
                        Type.Union([Type.String({ description: "Review's locale." }), Type.Null()]),
                      ),
                      location: Type.Optional(
                        Type.Union([
                          Type.String({ description: "Review's origin location." }),
                          Type.Null(),
                        ]),
                      ),
                      pastReviews: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Past reviews of the same product.' }),
                          Type.Null(),
                        ]),
                      ),
                      productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                      rating: Type.Optional(Type.Number({ description: 'Customer rating.' })),
                      reviewDateTime: Type.Optional(
                        Type.String({ description: "Review's date and time." }),
                      ),
                      reviewerName: Type.Optional(Type.String({ description: 'Reviewer name.' })),
                      searchDate: Type.Optional(
                        Type.String({ description: "Review's search date." }),
                      ),
                      shopperId: Type.Optional(Type.String({ description: 'Shopper email.' })),
                      sku: Type.Optional(
                        Type.Union([Type.String({ description: 'SKU ID.' }), Type.Null()]),
                      ),
                      text: Type.Optional(Type.String({ description: "Review's text." })),
                      title: Type.Optional(Type.String({ description: "Review's title." })),
                      verifiedPurchaser: Type.Optional(
                        Type.Boolean({
                          description:
                            'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                        }),
                      ),
                    },
                    {
                      description: '',
                      examples: [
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
                    },
                  ),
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
      toStandardSchemaV1(Type.Object({ reviewId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
                toStandardSchemaV1(
                  Type.Boolean({
                    description: 'If the review was deleted (`true`) or not (`false`).',
                    examples: [true],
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
      toStandardSchemaV1(Type.Object({ reviewId: Type.String({ examples: ['1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      approved: Type.Optional(
                        Type.Boolean({
                          description: 'If the review was approved (`true`) or not (`false`).',
                        }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Review ID.' })),
                      locale: Type.Optional(
                        Type.Union([Type.String({ description: "Review's locale." }), Type.Null()]),
                      ),
                      location: Type.Optional(
                        Type.Union([
                          Type.String({ description: "Review's origin location." }),
                          Type.Null(),
                        ]),
                      ),
                      pastReviews: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'Past reviews of the same product.' }),
                          Type.Null(),
                        ]),
                      ),
                      productId: Type.Optional(Type.String({ description: 'Product ID.' })),
                      rating: Type.Optional(Type.Number({ description: 'Customer rating.' })),
                      reviewDateTime: Type.Optional(
                        Type.String({ description: "Review's date and time." }),
                      ),
                      reviewerName: Type.Optional(Type.String({ description: 'Reviewer name.' })),
                      searchDate: Type.Optional(
                        Type.String({ description: "Review's search date." }),
                      ),
                      shopperId: Type.Optional(Type.String({ description: 'Shopper email.' })),
                      sku: Type.Optional(
                        Type.Union([Type.String({ description: 'SKU ID.' }), Type.Null()]),
                      ),
                      text: Type.Optional(Type.String({ description: "Review's text." })),
                      title: Type.Optional(Type.String({ description: "Review's title." })),
                      verifiedPurchaser: Type.Optional(
                        Type.Boolean({
                          description:
                            'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                        }),
                      ),
                    },
                    {
                      description: '',
                      examples: [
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
                    },
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          reviewId: Type.String({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )

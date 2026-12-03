import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    data: z
                      .array(
                        z
                          .object({
                            approved: z
                              .boolean()
                              .meta({
                                description:
                                  'If the review was approved (`true`) or not (`false`).',
                              })
                              .exactOptional(),
                            id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
                            locale: z
                              .string()
                              .nullable()
                              .meta({ description: "Review's locale." })
                              .exactOptional(),
                            location: z
                              .string()
                              .nullable()
                              .meta({ description: "Review's origin location." })
                              .exactOptional(),
                            pastReviews: z
                              .string()
                              .nullable()
                              .meta({ description: 'Past reviews of the same product.' })
                              .exactOptional(),
                            productId: z
                              .string()
                              .meta({ description: 'Product ID.' })
                              .exactOptional(),
                            rating: z
                              .number()
                              .meta({ description: 'Customer rating.' })
                              .exactOptional(),
                            reviewDateTime: z
                              .string()
                              .meta({ description: "Review's date and time." })
                              .exactOptional(),
                            reviewerName: z
                              .string()
                              .meta({ description: 'Reviewer name.' })
                              .exactOptional(),
                            searchDate: z
                              .string()
                              .meta({ description: "Review's search date." })
                              .exactOptional(),
                            shopperId: z
                              .string()
                              .meta({ description: 'Shopper email.' })
                              .exactOptional(),
                            sku: z
                              .string()
                              .nullable()
                              .meta({ description: 'SKU ID.' })
                              .exactOptional(),
                            text: z
                              .string()
                              .meta({ description: "Review's text." })
                              .exactOptional(),
                            title: z
                              .string()
                              .meta({ description: "Review's title." })
                              .exactOptional(),
                            verifiedPurchaser: z
                              .boolean()
                              .meta({
                                description:
                                  'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: "Review's information." }),
                      )
                      .meta({ description: 'Array of reviews.' })
                      .exactOptional(),
                    range: z
                      .object({
                        from: z
                          .number()
                          .meta({ description: 'Zero base starting record number.' })
                          .exactOptional(),
                        to: z
                          .number()
                          .meta({ description: 'Zero base ending record number.' })
                          .exactOptional(),
                        total: z
                          .number()
                          .meta({ description: 'Total number of reviews on the list.' })
                          .exactOptional(),
                      })
                      .meta({ description: "Range of the review's list." })
                      .exactOptional(),
                  })
                  .meta({
                    description: '',
                    examples: [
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
      z.object({
        search_term: z.string().meta({ examples: ['search_term'] }),
        from: z.string().meta({ examples: ['0'] }),
        to: z.string().meta({ examples: ['3'] }),
        order_by: z.string().meta({ examples: [':asc'] }),
        status: z.stringbool().meta({ examples: [true] }),
        product_id: z.string().meta({ examples: ['1'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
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
                z
                  .array(z.string().meta({ description: 'Review ID.' }))
                  .meta({ description: 'List of review IDs.' }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', z.array(SaveMultipleReviewsRequestSchema).meta({ description: '' })),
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
                z
                  .boolean()
                  .meta({
                    description: 'If the review was deleted (`true`) or not (`false`).',
                    examples: [true],
                  }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z
        .array(z.string().meta({ description: 'Review ID.' }))
        .default(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'])
        .meta({ description: 'Array of reviews IDs.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

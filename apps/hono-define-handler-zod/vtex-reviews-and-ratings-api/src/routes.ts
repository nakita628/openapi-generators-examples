import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SaveMultipleReviewsRequestSchema = z
  .object({
    approved: z
      .boolean()
      .meta({ description: 'If the review was approved (`true`) or not (`false`).' }),
    id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
    productId: z.string().meta({ description: 'Product ID.' }),
    rating: z.number().meta({ description: 'Customer rating.' }),
    reviewerName: z.string().meta({ description: 'Reviewer name.' }),
    text: z.string().meta({ description: "Review's text." }),
    title: z.string().meta({ description: "Review's title." }),
    verifiedPurchaser: z
      .boolean()
      .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' }),
  })
  .meta({
    examples: [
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

export type SaveMultipleReviewsRequest = z.infer<typeof SaveMultipleReviewsRequestSchema>

export const SaveReviewRequestSchema = z
  .object({
    productId: z.string().meta({ description: 'Product ID.' }),
    rating: z.int32().meta({ description: 'Customer rating.' }),
    reviewerName: z.string().meta({ description: 'Reviewer name.' }),
    text: z.string().meta({ description: "Review's text." }),
    title: z.string().meta({ description: "Review's title." }),
  })
  .meta({
    examples: [
      {
        productId: '65444',
        rating: 5,
        reviewerName: 'Arturo',
        text: 'It is the best product that I have seen',
        title: 'Good Product',
      },
    ],
  })

export type SaveReviewRequest = z.infer<typeof SaveReviewRequestSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getRatingProductIdHandler = defineHandler({
  param: z.object({ productId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      average: z
        .number()
        .meta({ description: 'Avarage rating of the product.', examples: [3.86] })
        .exactOptional(),
      totalCount: z
        .number()
        .meta({ description: 'Total amount of ranting of the product.', examples: [7] })
        .exactOptional(),
    })
    .meta({ description: '', examples: [{ average: 3.86, totalCount: 7 }] }),
})

export const postReviewHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: SaveReviewRequestSchema,
  response: z
    .object({
      approved: z
        .boolean()
        .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
        .exactOptional(),
      id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
      locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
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
      productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
      rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
      reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
      reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
      searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
      shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
      sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
      text: z.string().meta({ description: "Review's text." }).exactOptional(),
      title: z.string().meta({ description: "Review's title." }).exactOptional(),
      verifiedPurchaser: z
        .boolean()
        .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' })
        .exactOptional(),
    })
    .meta({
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
    }),
})

export const getReviewReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      approved: z
        .boolean()
        .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
        .exactOptional(),
      id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
      locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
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
      productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
      rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
      reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
      reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
      searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
      shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
      sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
      text: z.string().meta({ description: "Review's text." }).exactOptional(),
      title: z.string().meta({ description: "Review's title." }).exactOptional(),
      verifiedPurchaser: z
        .boolean()
        .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' })
        .exactOptional(),
    })
    .meta({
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
    }),
})

export const deleteReviewReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string().meta({ examples: ['1'] }) }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .boolean()
    .meta({
      description: 'If the review was deleted (`true`) or not (`false`).',
      examples: [true],
    }),
})

export const patchReviewReviewIdHandler = defineHandler({
  param: z.object({
    reviewId: z.string().meta({ examples: ['5323fdaa-c012-11ec-835d-0ebee58edbb3'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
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
        .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' })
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
  response: z
    .object({
      approved: z
        .boolean()
        .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
        .exactOptional(),
      id: z.string().meta({ description: 'Review ID.' }).exactOptional(),
      locale: z.string().nullable().meta({ description: "Review's locale." }).exactOptional(),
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
      productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
      rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
      reviewDateTime: z.string().meta({ description: "Review's date and time." }).exactOptional(),
      reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
      searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
      shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
      sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
      text: z.string().meta({ description: "Review's text." }).exactOptional(),
      title: z.string().meta({ description: "Review's title." }).exactOptional(),
      verifiedPurchaser: z
        .boolean()
        .meta({ description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).' })
        .exactOptional(),
    })
    .meta({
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
    }),
})

export const getReviewsHandler = defineHandler({
  query: z.object({
    search_term: z.string().meta({ examples: ['search_term'] }),
    from: z.string().meta({ examples: ['0'] }),
    to: z.string().meta({ examples: ['3'] }),
    order_by: z.string().meta({ examples: [':asc'] }),
    status: z.stringbool().meta({ examples: [true] }),
    product_id: z.string().meta({ examples: ['1'] }),
  }),
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  response: z
    .object({
      data: z
        .array(
          z
            .object({
              approved: z
                .boolean()
                .meta({ description: 'If the review was approved (`true`) or not (`false`).' })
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
              productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
              rating: z.number().meta({ description: 'Customer rating.' }).exactOptional(),
              reviewDateTime: z
                .string()
                .meta({ description: "Review's date and time." })
                .exactOptional(),
              reviewerName: z.string().meta({ description: 'Reviewer name.' }).exactOptional(),
              searchDate: z.string().meta({ description: "Review's search date." }).exactOptional(),
              shopperId: z.string().meta({ description: 'Shopper email.' }).exactOptional(),
              sku: z.string().nullable().meta({ description: 'SKU ID.' }).exactOptional(),
              text: z.string().meta({ description: "Review's text." }).exactOptional(),
              title: z.string().meta({ description: "Review's title." }).exactOptional(),
              verifiedPurchaser: z
                .boolean()
                .meta({
                  description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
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
          to: z.number().meta({ description: 'Zero base ending record number.' }).exactOptional(),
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
})

export const postReviewsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z.array(SaveMultipleReviewsRequestSchema).meta({ description: '' }),
  response: z
    .array(z.string().meta({ description: 'Review ID.' }))
    .meta({ description: 'List of review IDs.' }),
})

export const deleteReviewsHandler = defineHandler({
  header: z.object({
    'content-type': z.string().default('application/json'),
    accept: z.string().default('application/json'),
  }),
  json: z
    .array(z.string().meta({ description: 'Review ID.' }))
    .default(['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'])
    .meta({ description: 'Array of reviews IDs.' }),
  response: z
    .boolean()
    .meta({
      description: 'If the review was deleted (`true`) or not (`false`).',
      examples: [true],
    }),
})

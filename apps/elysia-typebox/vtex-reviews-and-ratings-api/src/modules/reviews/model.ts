import { t, type UnwrapSchema } from 'elysia'
import { SaveMultipleReviewsRequestSchema } from '../../components/schemas'

export const ReviewsModel = {
  GetalistofReviewsQuery: t.Object({
    search_term: t.String({ example: 'search_term' }),
    from: t.String({ example: '0' }),
    to: t.String({ example: '3' }),
    order_by: t.String({ example: ':asc' }),
    status: t.Boolean({ example: true }),
    product_id: t.String({ example: '1' }),
  }),
  GetalistofReviewsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetalistofReviewsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object(
            {
              approved: t.Optional(
                t.Boolean({ description: 'If the review was approved (`true`) or not (`false`).' }),
              ),
              id: t.Optional(t.String({ description: 'Review ID.' })),
              locale: t.Optional(
                t.Union([t.String({ description: "Review's locale." }), t.Null()]),
              ),
              location: t.Optional(
                t.Union([t.String({ description: "Review's origin location." }), t.Null()]),
              ),
              pastReviews: t.Optional(
                t.Union([t.String({ description: 'Past reviews of the same product.' }), t.Null()]),
              ),
              productId: t.Optional(t.String({ description: 'Product ID.' })),
              rating: t.Optional(t.Number({ description: 'Customer rating.' })),
              reviewDateTime: t.Optional(t.String({ description: "Review's date and time." })),
              reviewerName: t.Optional(t.String({ description: 'Reviewer name.' })),
              searchDate: t.Optional(t.String({ description: "Review's search date." })),
              shopperId: t.Optional(t.String({ description: 'Shopper email.' })),
              sku: t.Optional(t.Union([t.String({ description: 'SKU ID.' }), t.Null()])),
              text: t.Optional(t.String({ description: "Review's text." })),
              title: t.Optional(t.String({ description: "Review's title." })),
              verifiedPurchaser: t.Optional(
                t.Boolean({
                  description: 'If the reviewer is a verified purchaser (`true`) or not (`false`).',
                }),
              ),
            },
            { description: "Review's information." },
          ),
          { description: 'Array of reviews.' },
        ),
      ),
      range: t.Optional(
        t.Object(
          {
            from: t.Optional(t.Number({ description: 'Zero base starting record number.' })),
            to: t.Optional(t.Number({ description: 'Zero base ending record number.' })),
            total: t.Optional(t.Number({ description: 'Total number of reviews on the list.' })),
          },
          { description: "Range of the review's list." },
        ),
      ),
    },
    {
      example: {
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
      description: '',
    },
  ),
  SaveMultipleReviewsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SaveMultipleReviewsBody: t.Array(SaveMultipleReviewsRequestSchema, { description: '' }),
  SaveMultipleReviewsResponse200: t.Array(t.String({ description: 'Review ID.' }), {
    description: 'List of review IDs.',
  }),
  DeleteMultipleReviewsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteMultipleReviewsBody: t.Array(t.String({ description: 'Review ID.' }), {
    description: 'Array of reviews IDs.',
    default: ['1', '2', 'c66d8bc0-787c-11ec-82ac-028dd4526e77'],
  }),
  DeleteMultipleReviewsResponse200: t.Boolean({
    example: true,
    description: 'If the review was deleted (`true`) or not (`false`).',
  }),
} as const

export type ReviewsModel = {
  [k in keyof typeof ReviewsModel]: UnwrapSchema<(typeof ReviewsModel)[k]>
}

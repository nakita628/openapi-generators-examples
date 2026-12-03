import { t, type UnwrapSchema } from 'elysia'

export const ReviewsFormatModel = {
  GETReviewsFormatParams: t.Object({
    format: t.UnionEnum(['json', 'jsonp'], { default: undefined }),
  }),
  GETReviewsFormatQuery: t.Object({
    isbn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    author: t.Optional(t.String()),
    'api-key': t.Optional(t.String()),
  }),
  GETReviewsFormatResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          book_author: t.Optional(t.String()),
          book_title: t.Optional(t.String()),
          byline: t.Optional(t.String()),
          isbn13: t.Optional(t.Array(t.String())),
          publication_dt: t.Optional(t.String()),
          summary: t.Optional(t.String()),
          url: t.Optional(t.String()),
        }),
      ),
    ),
    status: t.Optional(t.String()),
  }),
} as const

export type ReviewsFormatModel = {
  [k in keyof typeof ReviewsFormatModel]: UnwrapSchema<(typeof ReviewsFormatModel)[k]>
}

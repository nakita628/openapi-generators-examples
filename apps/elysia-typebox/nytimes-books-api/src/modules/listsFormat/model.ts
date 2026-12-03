import { t, type UnwrapSchema } from 'elysia'

export const ListsFormatModel = {
  GETListsFormatParams: t.Object({
    format: t.UnionEnum(['json', 'jsonp'], { default: undefined }),
  }),
  GETListsFormatQuery: t.Object({
    list: t.Optional(t.String()),
    'weeks-on-list': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'bestsellers-date': t.Optional(t.Date()),
    date: t.Optional(t.String()),
    isbn: t.Optional(t.String()),
    'published-date': t.Optional(t.String()),
    rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'rank-last-week': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, multipleOf: 20 })),
    'sort-order': t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
  }),
  GETListsFormatResponse200: t.Object({
    copyright: t.Optional(t.String()),
    last_modified: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          amazon_product_url: t.Optional(t.String()),
          asterisk: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          bestsellers_date: t.Optional(t.String()),
          book_details: t.Optional(
            t.Array(
              t.Object({
                age_group: t.Optional(t.String()),
                author: t.Optional(t.String()),
                contributor: t.Optional(t.String()),
                contributor_note: t.Optional(t.String()),
                description: t.Optional(t.String()),
                price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                primary_isbn10: t.Optional(t.String()),
                primary_isbn13: t.Optional(t.String()),
                publisher: t.Optional(t.String()),
                title: t.Optional(t.String()),
              }),
            ),
          ),
          dagger: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          display_name: t.Optional(t.String()),
          isbns: t.Optional(
            t.Array(t.Object({ isbn10: t.Optional(t.String()), isbn13: t.Optional(t.String()) })),
          ),
          list_name: t.Optional(t.String()),
          published_date: t.Optional(t.String()),
          rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          rank_last_week: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          reviews: t.Optional(
            t.Array(
              t.Object({
                article_chapter_link: t.Optional(t.String()),
                book_review_link: t.Optional(t.String()),
                first_chapter_link: t.Optional(t.String()),
                sunday_review_link: t.Optional(t.String()),
              }),
            ),
          ),
          weeks_on_list: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    status: t.Optional(t.String()),
  }),
} as const

export type ListsFormatModel = {
  [k in keyof typeof ListsFormatModel]: UnwrapSchema<(typeof ListsFormatModel)[k]>
}

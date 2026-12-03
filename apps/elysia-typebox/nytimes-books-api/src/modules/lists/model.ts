import { t, type UnwrapSchema } from 'elysia'

export const ListsModel = {
  GETListsBestSellersHistoryJsonQuery: t.Object({
    'age-group': t.Optional(t.String()),
    author: t.Optional(t.String()),
    contributor: t.Optional(t.String()),
    isbn: t.Optional(t.String()),
    price: t.Optional(t.String()),
    publisher: t.Optional(t.String()),
    title: t.Optional(t.String()),
  }),
  GETListsBestSellersHistoryJsonResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          age_group: t.Optional(t.String()),
          author: t.Optional(t.String()),
          contributor: t.Optional(t.String()),
          contributor_note: t.Optional(t.String()),
          description: t.Optional(t.String()),
          isbns: t.Optional(
            t.Array(t.Object({ isbn10: t.Optional(t.String()), isbn13: t.Optional(t.String()) })),
          ),
          price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          publisher: t.Optional(t.String()),
          ranks_history: t.Optional(
            t.Array(
              t.Object({
                asterisk: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                bestsellers_date: t.Optional(t.String()),
                dagger: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                display_name: t.Optional(t.String()),
                list_name: t.Optional(t.String()),
                primary_isbn10: t.Optional(t.String()),
                primary_isbn13: t.Optional(t.String()),
                published_date: t.Optional(t.String()),
                rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                ranks_last_week: t.Optional(t.Unknown()),
                weeks_on_list: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
          ),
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
          title: t.Optional(t.String()),
        }),
      ),
    ),
    status: t.Optional(t.String()),
  }),
  GETListsNamesFormatParams: t.Object({
    format: t.UnionEnum(['json', 'jsonp'], { default: undefined }),
  }),
  GETListsNamesFormatQuery: t.Object({ 'api-key': t.Optional(t.String()) }),
  GETListsNamesFormatResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Array(
        t.Object({
          display_name: t.Optional(t.String()),
          list_name: t.Optional(t.String()),
          list_name_encoded: t.Optional(t.String()),
          newest_published_date: t.Optional(t.String()),
          oldest_published_date: t.Optional(t.String()),
          updated: t.Optional(t.String()),
        }),
      ),
    ),
    status: t.Optional(t.String()),
  }),
  GETListsOverviewFormatParams: t.Object({
    format: t.UnionEnum(['json', 'jsonp'], { default: undefined }),
  }),
  GETListsOverviewFormatQuery: t.Object({
    published_date: t.Optional(t.String()),
    'api-key': t.Optional(t.String()),
  }),
  GETListsOverviewFormatResponse200: t.Object({
    copyright: t.Optional(t.String()),
    num_results: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    results: t.Optional(
      t.Object({
        bestsellers_date: t.Optional(t.String()),
        lists: t.Optional(
          t.Array(
            t.Object({
              books: t.Optional(
                t.Array(
                  t.Object({
                    age_group: t.Optional(t.String()),
                    author: t.Optional(t.String()),
                    contributor: t.Optional(t.String()),
                    contributor_note: t.Optional(t.String()),
                    created_date: t.Optional(t.String()),
                    description: t.Optional(t.String()),
                    price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    primary_isbn10: t.Optional(t.String()),
                    primary_isbn13: t.Optional(t.String()),
                    publisher: t.Optional(t.String()),
                    rank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    title: t.Optional(t.String()),
                    updated_date: t.Optional(t.String()),
                  }),
                ),
              ),
              display_name: t.Optional(t.String()),
              list_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              list_image: t.Optional(t.String()),
              list_name: t.Optional(t.String()),
              updated: t.Optional(t.String()),
            }),
          ),
        ),
        published_date: t.Optional(t.String()),
      }),
    ),
    status: t.Optional(t.String()),
  }),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }

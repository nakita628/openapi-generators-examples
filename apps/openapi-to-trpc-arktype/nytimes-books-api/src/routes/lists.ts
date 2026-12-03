import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsBestSellersHistoryJson: t.procedure
    .input(
      type({
        'age-group?': 'string',
        'author?': 'string',
        'contributor?': 'string',
        'isbn?': 'string',
        'price?': 'string',
        'publisher?': 'string',
        'title?': 'string',
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(
          type({
            'age_group?': 'string',
            'author?': 'string',
            'contributor?': 'string',
            'contributor_note?': 'string',
            'description?': 'string',
            'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
            'price?': 'number.integer',
            'publisher?': 'string',
            'ranks_history?': type(
              type({
                'asterisk?': 'number.integer',
                'bestsellers_date?': 'string',
                'dagger?': 'number.integer',
                'display_name?': 'string',
                'list_name?': 'string',
                'primary_isbn10?': 'string',
                'primary_isbn13?': 'string',
                'published_date?': 'string',
                'rank?': 'number.integer',
                'ranks_last_week?': 'unknown | null',
                'weeks_on_list?': 'number.integer',
              }),
            ).array(),
            'reviews?': type(
              type({
                'article_chapter_link?': 'string',
                'book_review_link?': 'string',
                'first_chapter_link?': 'string',
                'sunday_review_link?': 'string',
              }),
            ).array(),
            'title?': 'string',
          }),
        ).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsNamesFormat: t.procedure
    .input(type({ format: "'json' | 'jsonp'", 'api-key?': 'string' }))
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type(
          type({
            'display_name?': 'string',
            'list_name?': 'string',
            'list_name_encoded?': 'string',
            'newest_published_date?': 'string',
            'oldest_published_date?': 'string',
            'updated?': 'string',
          }),
        ).array(),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsOverviewFormat: t.procedure
    .input(type({ format: "'json' | 'jsonp'", 'published_date?': 'string', 'api-key?': 'string' }))
    .output(
      type({
        'copyright?': 'string',
        'num_results?': 'number.integer',
        'results?': type({
          'bestsellers_date?': 'string',
          'lists?': type(
            type({
              'books?': type(
                type({
                  'age_group?': 'string',
                  'author?': 'string',
                  'contributor?': 'string',
                  'contributor_note?': 'string',
                  'created_date?': 'string',
                  'description?': 'string',
                  'price?': 'number.integer',
                  'primary_isbn10?': 'string',
                  'primary_isbn13?': 'string',
                  'publisher?': 'string',
                  'rank?': 'number.integer',
                  'title?': 'string',
                  'updated_date?': 'string',
                }),
              ).array(),
              'display_name?': 'string',
              'list_id?': 'number.integer',
              'list_image?': 'string',
              'list_name?': 'string',
              'updated?': 'string',
            }),
          ).array(),
          'published_date?': 'string',
        }),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsDateListJson: t.procedure
    .input(
      type({
        date: 'string',
        list: 'string',
        'isbn?': 'number.integer',
        'list-name?': 'string',
        'published-date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bestsellers-date?': 'string',
        'weeks-on-list?': 'number.integer',
        'rank?': 'string',
        'rank-last-week?': 'number.integer',
        'offset?': 'number.integer % 20',
        'sort-order?': "'ASC' | 'DESC'",
      }),
    )
    .output(
      type({
        'copyright?': 'string',
        'last_modified?': 'string',
        'num_results?': 'number.integer',
        'results?': type({
          'bestsellers_date?': 'string',
          'books?': type(
            type({
              'age_group?': 'string',
              'amazon_product_url?': 'string',
              'article_chapter_link?': 'string',
              'asterisk?': 'number.integer',
              'author?': 'string',
              'book_image?': 'string',
              'book_review_link?': 'string',
              'contributor?': 'string',
              'contributor_note?': 'string',
              'dagger?': 'number.integer',
              'description?': 'string',
              'first_chapter_link?': 'string',
              'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
              'price?': 'number.integer',
              'primary_isbn10?': 'string',
              'primary_isbn13?': 'string',
              'publisher?': 'string',
              'rank?': 'number.integer',
              'rank_last_week?': 'number.integer',
              'sunday_review_link?': 'string',
              'title?': 'string',
              'weeks_on_list?': 'number.integer',
            }),
          ).array(),
          'corrections?': type(type({})).array(),
          'display_name?': 'string',
          'list_name?': 'string',
          'normal_list_ends_at?': 'number.integer',
          'published_date?': 'string',
          'updated?': 'string',
        }),
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

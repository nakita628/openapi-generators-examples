import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getListsFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'jsonp'" })['~standard'] },
  query: {
    '~standard': type({
      'list?': 'string',
      'weeks-on-list?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bestsellers-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date?': 'string',
      'isbn?': 'string',
      'published-date?': 'string',
      'rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rank-last-week?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer % 20'),
      'sort-order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'last_modified?': 'string',
      'num_results?': 'number.integer',
      'results?': type(
        type({
          'amazon_product_url?': 'string',
          'asterisk?': 'number.integer',
          'bestsellers_date?': 'string',
          'book_details?': type(
            type({
              'age_group?': 'string',
              'author?': 'string',
              'contributor?': 'string',
              'contributor_note?': 'string',
              'description?': 'string',
              'price?': 'number.integer',
              'primary_isbn10?': 'string',
              'primary_isbn13?': 'string',
              'publisher?': 'string',
              'title?': 'string',
            }),
          ).array(),
          'dagger?': 'number.integer',
          'display_name?': 'string',
          'isbns?': type(type({ 'isbn10?': 'string', 'isbn13?': 'string' })).array(),
          'list_name?': 'string',
          'published_date?': 'string',
          'rank?': 'number.integer',
          'rank_last_week?': 'number.integer',
          'reviews?': type(
            type({
              'article_chapter_link?': 'string',
              'book_review_link?': 'string',
              'first_chapter_link?': 'string',
              'sunday_review_link?': 'string',
            }),
          ).array(),
          'weeks_on_list?': 'number.integer',
        }),
      ).array(),
      'status?': 'string',
    })['~standard'],
  },
})

export const getListsBestSellersHistoryJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'age-group?': 'string',
      'author?': 'string',
      'contributor?': 'string',
      'isbn?': 'string',
      'price?': 'string',
      'publisher?': 'string',
      'title?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getListsNamesFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'jsonp'" })['~standard'] },
  query: { '~standard': type({ 'api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getListsOverviewFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'jsonp'" })['~standard'] },
  query: { '~standard': type({ 'published_date?': 'string', 'api-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getListsDateListJsonHandler = defineHandler({
  param: { '~standard': type({ date: 'string', list: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isbn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'list-name?': 'string',
      'published-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'bestsellers-date?': 'string',
      'weeks-on-list?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rank?': 'string',
      'rank-last-week?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer % 20'),
      'sort-order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getReviewsFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'jsonp'" })['~standard'] },
  query: {
    '~standard': type({
      'isbn?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'title?': 'string',
      'author?': 'string',
      'api-key?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(
        type({
          'book_author?': 'string',
          'book_title?': 'string',
          'byline?': 'string',
          'isbn13?': 'string[]',
          'publication_dt?': 'string',
          'summary?': 'string',
          'url?': 'string',
        }),
      ).array(),
      'status?': 'string',
    })['~standard'],
  },
})

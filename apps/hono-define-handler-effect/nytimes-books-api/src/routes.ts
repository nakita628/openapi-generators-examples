import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getListsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      list: Schema.optionalKey(Schema.String),
      'weeks-on-list': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'bestsellers-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date: Schema.optionalKey(Schema.String),
      isbn: Schema.optionalKey(Schema.String),
      'published-date': Schema.optionalKey(Schema.String),
      rank: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'rank-last-week': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isMultipleOf(20)),
      ),
      'sort-order': Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            amazon_product_url: Schema.optionalKey(Schema.String),
            asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            bestsellers_date: Schema.optionalKey(Schema.String),
            book_details: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  age_group: Schema.optionalKey(Schema.String),
                  author: Schema.optionalKey(Schema.String),
                  contributor: Schema.optionalKey(Schema.String),
                  contributor_note: Schema.optionalKey(Schema.String),
                  description: Schema.optionalKey(Schema.String),
                  price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  primary_isbn10: Schema.optionalKey(Schema.String),
                  primary_isbn13: Schema.optionalKey(Schema.String),
                  publisher: Schema.optionalKey(Schema.String),
                  title: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            display_name: Schema.optionalKey(Schema.String),
            isbns: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  isbn10: Schema.optionalKey(Schema.String),
                  isbn13: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            list_name: Schema.optionalKey(Schema.String),
            published_date: Schema.optionalKey(Schema.String),
            rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            rank_last_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reviews: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  article_chapter_link: Schema.optionalKey(Schema.String),
                  book_review_link: Schema.optionalKey(Schema.String),
                  first_chapter_link: Schema.optionalKey(Schema.String),
                  sunday_review_link: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            weeks_on_list: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsBestSellersHistoryJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'age-group': Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      contributor: Schema.optionalKey(Schema.String),
      isbn: Schema.optionalKey(Schema.String),
      price: Schema.optionalKey(Schema.String),
      publisher: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            age_group: Schema.optionalKey(Schema.String),
            author: Schema.optionalKey(Schema.String),
            contributor: Schema.optionalKey(Schema.String),
            contributor_note: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
            isbns: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  isbn10: Schema.optionalKey(Schema.String),
                  isbn13: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            publisher: Schema.optionalKey(Schema.String),
            ranks_history: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  bestsellers_date: Schema.optionalKey(Schema.String),
                  dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  display_name: Schema.optionalKey(Schema.String),
                  list_name: Schema.optionalKey(Schema.String),
                  primary_isbn10: Schema.optionalKey(Schema.String),
                  primary_isbn13: Schema.optionalKey(Schema.String),
                  published_date: Schema.optionalKey(Schema.String),
                  rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  ranks_last_week: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
                  weeks_on_list: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            ),
            reviews: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  article_chapter_link: Schema.optionalKey(Schema.String),
                  book_review_link: Schema.optionalKey(Schema.String),
                  first_chapter_link: Schema.optionalKey(Schema.String),
                  sunday_review_link: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            title: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsNamesFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ 'api-key': Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            display_name: Schema.optionalKey(Schema.String),
            list_name: Schema.optionalKey(Schema.String),
            list_name_encoded: Schema.optionalKey(Schema.String),
            newest_published_date: Schema.optionalKey(Schema.String),
            oldest_published_date: Schema.optionalKey(Schema.String),
            updated: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsOverviewFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      published_date: Schema.optionalKey(Schema.String),
      'api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Struct({
          bestsellers_date: Schema.optionalKey(Schema.String),
          lists: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                books: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      age_group: Schema.optionalKey(Schema.String),
                      author: Schema.optionalKey(Schema.String),
                      contributor: Schema.optionalKey(Schema.String),
                      contributor_note: Schema.optionalKey(Schema.String),
                      created_date: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_isbn10: Schema.optionalKey(Schema.String),
                      primary_isbn13: Schema.optionalKey(Schema.String),
                      publisher: Schema.optionalKey(Schema.String),
                      rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      title: Schema.optionalKey(Schema.String),
                      updated_date: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                display_name: Schema.optionalKey(Schema.String),
                list_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                list_image: Schema.optionalKey(Schema.String),
                list_name: Schema.optionalKey(Schema.String),
                updated: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          published_date: Schema.optionalKey(Schema.String),
        }),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getListsDateListJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ date: Schema.String, list: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isbn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'list-name': Schema.optionalKey(Schema.String),
      'published-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'bestsellers-date': Schema.optionalKey(Schema.String),
      'weeks-on-list': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      rank: Schema.optionalKey(Schema.String),
      'rank-last-week': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isMultipleOf(20)),
      ),
      'sort-order': Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Struct({
          bestsellers_date: Schema.optionalKey(Schema.String),
          books: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                age_group: Schema.optionalKey(Schema.String),
                amazon_product_url: Schema.optionalKey(Schema.String),
                article_chapter_link: Schema.optionalKey(Schema.String),
                asterisk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                author: Schema.optionalKey(Schema.String),
                book_image: Schema.optionalKey(Schema.String),
                book_review_link: Schema.optionalKey(Schema.String),
                contributor: Schema.optionalKey(Schema.String),
                contributor_note: Schema.optionalKey(Schema.String),
                dagger: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                description: Schema.optionalKey(Schema.String),
                first_chapter_link: Schema.optionalKey(Schema.String),
                isbns: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      isbn10: Schema.optionalKey(Schema.String),
                      isbn13: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                primary_isbn10: Schema.optionalKey(Schema.String),
                primary_isbn13: Schema.optionalKey(Schema.String),
                publisher: Schema.optionalKey(Schema.String),
                rank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                rank_last_week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                sunday_review_link: Schema.optionalKey(Schema.String),
                title: Schema.optionalKey(Schema.String),
                weeks_on_list: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          corrections: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          display_name: Schema.optionalKey(Schema.String),
          list_name: Schema.optionalKey(Schema.String),
          normal_list_ends_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          published_date: Schema.optionalKey(Schema.String),
          updated: Schema.optionalKey(Schema.String),
        }),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getReviewsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isbn: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      title: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      'api-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            book_author: Schema.optionalKey(Schema.String),
            book_title: Schema.optionalKey(Schema.String),
            byline: Schema.optionalKey(Schema.String),
            isbn13: Schema.optionalKey(Schema.Array(Schema.String)),
            publication_dt: Schema.optionalKey(Schema.String),
            summary: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

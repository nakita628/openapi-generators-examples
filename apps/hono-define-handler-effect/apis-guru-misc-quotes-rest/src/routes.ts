import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NewQuoteSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String.annotate({ description: 'Author name of quote.' })),
  quote: Schema.String.annotate({ description: 'The Quote.' }),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of tags/categories.' }),
  ),
})

export type NewQuote = Schema.Schema.Type<typeof NewQuoteSchema>

export const QuoteSchema = (() => {
  const M0 = NewQuoteSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description: 'Unique identifier representing a specific quote in theysaidso.com.',
    }),
    image: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Image URL that can be used for background to display this quote.',
      }),
    ),
    length: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Length of the quote string.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QODSchema = (() => {
  const M0 = QuoteSchema
  const M1 = Schema.Struct({
    date: Schema.String.annotate({ description: 'Date this quote of the day belongs to' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type QOD = Schema.Schema.Type<typeof QODSchema>

export const QuoteResponseSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Struct({
      quotes: Schema.optionalKey(
        Schema.Array(QuoteSchema).annotate({ description: 'List of quotes' }),
      ),
    }),
  ),
  success: Schema.optionalKey(
    Schema.String.annotate({ description: 'Metadata about this successful call' }),
  ),
})

export type QuoteResponse = Schema.Schema.Type<typeof QuoteResponseSchema>

export const XTheySaidSoApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-TheySaidSo-Api-Secret',
  type: 'apiKey',
}

export const getQodHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteResponseSchema),
})

export const getQodCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      detailed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getQodLanguagesHandler = defineHandler({})

export const getQshowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putQshowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.String,
      description: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const deleteQshowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchQshowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      title: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getQshowListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      public: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getQshowQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postQshowQuotesAddHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, quoteid: Schema.String })),
})

export const postQshowQuotesRemoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, quoteid: Schema.String })),
})

export const getQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(QuoteResponseSchema),
})

export const putQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quote: Schema.String,
      author: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
})

export const postQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quote: Schema.String,
      author: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
    }),
  ),
})

export const deleteQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      quote: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      tags: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getQuoteAuthorsPopularHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      detailed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
    }),
  ),
})

export const getQuoteAuthorsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      detailed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
})

export const getQuoteCategoriesPopularHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
    }),
  ),
})

export const getQuoteCategoriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
    }),
  ),
})

export const putQuoteDislikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const postQuoteDislikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const deleteQuoteDislikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const getQuoteImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      binary: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const putQuoteImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quote_id: Schema.String,
      bgimage_id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('theysaidso_default_background_image')),
      ),
      bg_color: Schema.optionalKey(Schema.String),
      font_id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('theysaidso_default_font')),
      ),
      text_color: Schema.optionalKey(Schema.String),
      text_size: Schema.optionalKey(Schema.String),
      halign: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('center'))),
      valign: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('center'))),
      width: Schema.optionalKey(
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
      height: Schema.optionalKey(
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
      branding: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      include_transparent_layer: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const deleteQuoteImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postQuoteImageBackgroundHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.instanceOf(File).annotate({
        description: 'Image file to add to your collection (png/jpg/gif are supported)',
      }),
      tags: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional comma separated tags' }),
      ),
    }),
  ),
})

export const deleteQuoteImageBackgroundHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getQuoteImageBackgroundListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
    }),
  ),
})

export const getQuoteImageBackgroundSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
})

export const postQuoteImageBackgroundTagsAddHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

export const postQuoteImageBackgroundTagsRemoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

export const postQuoteImageFontHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      font: Schema.instanceOf(File).annotate({
        description: 'Font file to add to your collection (ttf/otf are supported)',
      }),
      tags: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional comma separated tags' }),
      ),
    }),
  ),
})

export const deleteQuoteImageFontHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getQuoteImageFontListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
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
    }),
  ),
})

export const getQuoteImageFontSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
})

export const postQuoteImageFontTagsAddHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

export const postQuoteImageFontTagsRemoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

export const getQuoteImageSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      private: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const putQuoteLikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const postQuoteLikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const deleteQuoteLikeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })),
})

export const getQuoteListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
})

export const getQuoteRandomHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteResponseSchema),
})

export const getQuoteSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      author: Schema.optionalKey(Schema.String),
      minlength: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      maxlength: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300))),
      query: Schema.optionalKey(Schema.String),
      private: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      sfw: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteResponseSchema),
})

export const postQuoteTagsAddHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

export const postQuoteTagsRemoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })),
})

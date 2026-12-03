import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DocSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  abstract: Schema.optionalKey(Schema.String),
  blog: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  byline: Schema.optionalKey(
    Schema.Struct({
      organization: Schema.optionalKey(Schema.String),
      original: Schema.optionalKey(Schema.String),
      person: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    }),
  ),
  document_type: Schema.optionalKey(Schema.String),
  headline: Schema.optionalKey(
    Schema.Struct({
      kicker: Schema.optionalKey(Schema.String),
      main: Schema.optionalKey(Schema.String),
    }),
  ),
  keywords: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      rank: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  lead_paragraph: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        caption: Schema.optionalKey(Schema.String),
        copyright: Schema.optionalKey(Schema.String),
        format: Schema.optionalKey(Schema.String),
        height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        subtype: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
        width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  news_desk: Schema.optionalKey(Schema.String),
  print_page: Schema.optionalKey(Schema.String),
  pub_date: Schema.optionalKey(Schema.String),
  section_name: Schema.optionalKey(Schema.String),
  slideshow_credits: Schema.optionalKey(Schema.String),
  snippet: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  subsection_name: Schema.optionalKey(Schema.String),
  type_of_material: Schema.optionalKey(Schema.String),
  web_url: Schema.optionalKey(Schema.String),
  word_count: Schema.optionalKey(Schema.String),
})

export type Doc = Schema.Schema.Type<typeof DocSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getArticlesearchJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      fq: Schema.optionalKey(Schema.String),
      begin_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.Literals(['newest', 'oldest'])),
      fl: Schema.optionalKey(Schema.String),
      hl: Schema.String.check(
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
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      facet_field: Schema.optionalKey(Schema.String),
      facet_filter: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      response: Schema.optionalKey(
        Schema.Struct({
          docs: Schema.optionalKey(Schema.Array(DocSchema)),
          meta: Schema.optionalKey(
            Schema.Struct({
              hits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    }),
  ),
})

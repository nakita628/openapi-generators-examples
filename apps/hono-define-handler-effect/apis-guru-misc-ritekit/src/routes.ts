import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EmojisSchema = Schema.Unknown

export type Emojis = Schema.Schema.Type<typeof EmojisSchema>

export const HashtagsSchema = Schema.Unknown

export type Hashtags = Schema.Schema.Type<typeof HashtagsSchema>

export const ImagesSchema = Schema.Unknown

export type Images = Schema.Schema.Type<typeof ImagesSchema>

export const InstagramSchema = Schema.Unknown

export type Instagram = Schema.Schema.Type<typeof InstagramSchema>

export const LinkShorteningSchema = Schema.Unknown

export type LinkShortening = Schema.Schema.Type<typeof LinkShorteningSchema>

export const getV1EmojiAutoEmojifyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
})

export const getV1EmojiSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
})

export const getV1ImagesAnimateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String, type: Schema.String })),
})

export const getV1ImagesLogoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
})

export const getV1ImagesQuoteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      quote: Schema.String,
      author: Schema.String,
      fontSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      quoteFont: Schema.String,
      quoteFontColor: Schema.String,
      authorFont: Schema.String,
      authorFontColor: Schema.String,
      enableHighlight: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      highlightColor: Schema.String,
      bgType: Schema.String,
      backgroundColor: Schema.String,
      gradientType: Schema.String,
      gradientColor1: Schema.String,
      gradientColor2: Schema.String,
      brandLogo: Schema.String,
      animation: Schema.String,
      showQuoteMark: Schema.optionalKey(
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

export const getV1LinkCtaHandler = defineHandler({})

export const getV1LinkShortLinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String,
      cta: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getV1SearchTrendingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      green: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      latin: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getV1StatsAutoHashtagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      post: Schema.String,
      maxHashtags: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      hashtagPosition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('auto'))),
    }),
  ),
})

export const getV1StatsHashtagSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
})

export const getV1StatsHistoryHashtagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hashtag: Schema.String })),
})

export const getV1StatsMultipleHashtagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Unknown)),
      ),
    }),
  ),
})

export const getV2InstagramHashtagsCleanerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ post: Schema.String })),
})

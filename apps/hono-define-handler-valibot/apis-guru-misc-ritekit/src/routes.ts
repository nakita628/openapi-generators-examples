import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmojisSchema = v.any()

export type Emojis = v.InferOutput<typeof EmojisSchema>

export const HashtagsSchema = v.any()

export type Hashtags = v.InferOutput<typeof HashtagsSchema>

export const ImagesSchema = v.any()

export type Images = v.InferOutput<typeof ImagesSchema>

export const InstagramSchema = v.any()

export type Instagram = v.InferOutput<typeof InstagramSchema>

export const LinkShorteningSchema = v.any()

export type LinkShortening = v.InferOutput<typeof LinkShorteningSchema>

export const getV1EmojiAutoEmojifyHandler = defineHandler({ query: v.object({ text: v.string() }) })

export const getV1EmojiSuggestionsHandler = defineHandler({ query: v.object({ text: v.string() }) })

export const getV1ImagesAnimateHandler = defineHandler({
  query: v.object({ url: v.string(), type: v.string() }),
})

export const getV1ImagesLogoHandler = defineHandler({ query: v.object({ domain: v.string() }) })

export const getV1ImagesQuoteHandler = defineHandler({
  query: v.object({
    quote: v.string(),
    author: v.string(),
    fontSize: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    quoteFont: v.string(),
    quoteFontColor: v.string(),
    authorFont: v.string(),
    authorFontColor: v.string(),
    enableHighlight: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    highlightColor: v.string(),
    bgType: v.string(),
    backgroundColor: v.string(),
    gradientType: v.string(),
    gradientColor1: v.string(),
    gradientColor2: v.string(),
    brandLogo: v.string(),
    animation: v.string(),
    showQuoteMark: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getV1LinkCtaHandler = defineHandler({})

export const getV1LinkShortLinkHandler = defineHandler({
  query: v.object({
    url: v.string(),
    cta: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getV1SearchTrendingHandler = defineHandler({
  query: v.partial(
    v.object({
      green: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      latin: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getV1StatsAutoHashtagHandler = defineHandler({
  query: v.object({
    post: v.string(),
    maxHashtags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    hashtagPosition: v.optional(v.string(), 'auto'),
  }),
})

export const getV1StatsHashtagSuggestionsHandler = defineHandler({
  query: v.object({ text: v.string() }),
})

export const getV1StatsHistoryHashtagHandler = defineHandler({
  param: v.object({ hashtag: v.string() }),
})

export const getV1StatsMultipleHashtagsHandler = defineHandler({
  query: v.object({
    tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.any()),
    ),
  }),
})

export const getV2InstagramHashtagsCleanerHandler = defineHandler({
  query: v.object({ post: v.string() }),
})

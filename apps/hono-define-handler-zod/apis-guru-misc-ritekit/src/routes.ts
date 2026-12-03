import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EmojisSchema = z.any()

export type Emojis = z.infer<typeof EmojisSchema>

export const HashtagsSchema = z.any()

export type Hashtags = z.infer<typeof HashtagsSchema>

export const ImagesSchema = z.any()

export type Images = z.infer<typeof ImagesSchema>

export const InstagramSchema = z.any()

export type Instagram = z.infer<typeof InstagramSchema>

export const LinkShorteningSchema = z.any()

export type LinkShortening = z.infer<typeof LinkShorteningSchema>

export const getV1EmojiAutoEmojifyHandler = defineHandler({ query: z.object({ text: z.string() }) })

export const getV1EmojiSuggestionsHandler = defineHandler({ query: z.object({ text: z.string() }) })

export const getV1ImagesAnimateHandler = defineHandler({
  query: z.object({ url: z.string(), type: z.string() }),
})

export const getV1ImagesLogoHandler = defineHandler({ query: z.object({ domain: z.string() }) })

export const getV1ImagesQuoteHandler = defineHandler({
  query: z.object({
    quote: z.string(),
    author: z.string(),
    fontSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    quoteFont: z.string(),
    quoteFontColor: z.string(),
    authorFont: z.string(),
    authorFontColor: z.string(),
    enableHighlight: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    highlightColor: z.string(),
    bgType: z.string(),
    backgroundColor: z.string(),
    gradientType: z.string(),
    gradientColor1: z.string(),
    gradientColor2: z.string(),
    brandLogo: z.string(),
    animation: z.string(),
    showQuoteMark: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getV1LinkCtaHandler = defineHandler({})

export const getV1LinkShortLinkHandler = defineHandler({
  query: z.object({
    url: z.string(),
    cta: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getV1SearchTrendingHandler = defineHandler({
  query: z.object({ green: z.stringbool().exactOptional(), latin: z.stringbool().exactOptional() }),
})

export const getV1StatsAutoHashtagHandler = defineHandler({
  query: z.object({
    post: z.string(),
    maxHashtags: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .exactOptional(),
    hashtagPosition: z.string().default('auto').exactOptional(),
  }),
})

export const getV1StatsHashtagSuggestionsHandler = defineHandler({
  query: z.object({ text: z.string() }),
})

export const getV1StatsHistoryHashtagHandler = defineHandler({
  param: z.object({ hashtag: z.string() }),
})

export const getV1StatsMultipleHashtagsHandler = defineHandler({
  query: z.object({
    tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.any()),
    ),
  }),
})

export const getV2InstagramHashtagsCleanerHandler = defineHandler({
  query: z.object({ post: z.string() }),
})

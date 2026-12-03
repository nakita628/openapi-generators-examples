import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EmojisSchema = type('unknown')

export type Emojis = typeof EmojisSchema.infer

export const HashtagsSchema = type('unknown')

export type Hashtags = typeof HashtagsSchema.infer

export const ImagesSchema = type('unknown')

export type Images = typeof ImagesSchema.infer

export const InstagramSchema = type('unknown')

export type Instagram = typeof InstagramSchema.infer

export const LinkShorteningSchema = type('unknown')

export type LinkShortening = typeof LinkShorteningSchema.infer

export const getV1EmojiAutoEmojifyHandler = defineHandler({
  query: { '~standard': type({ text: 'string' })['~standard'] },
})

export const getV1EmojiSuggestionsHandler = defineHandler({
  query: { '~standard': type({ text: 'string' })['~standard'] },
})

export const getV1ImagesAnimateHandler = defineHandler({
  query: { '~standard': type({ url: 'string', type: 'string' })['~standard'] },
})

export const getV1ImagesLogoHandler = defineHandler({
  query: { '~standard': type({ domain: 'string' })['~standard'] },
})

export const getV1ImagesQuoteHandler = defineHandler({
  query: {
    '~standard': type({
      quote: 'string',
      author: 'string',
      fontSize: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      quoteFont: 'string',
      quoteFontColor: 'string',
      authorFont: 'string',
      authorFontColor: 'string',
      enableHighlight: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      highlightColor: 'string',
      bgType: 'string',
      backgroundColor: 'string',
      gradientType: 'string',
      gradientColor1: 'string',
      gradientColor2: 'string',
      brandLogo: 'string',
      animation: 'string',
      'showQuoteMark?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getV1LinkCtaHandler = defineHandler({})

export const getV1LinkShortLinkHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      cta: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getV1SearchTrendingHandler = defineHandler({
  query: {
    '~standard': type({
      'green?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'latin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getV1StatsAutoHashtagHandler = defineHandler({
  query: {
    '~standard': type({
      post: 'string',
      'maxHashtags?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hashtagPosition?': 'string',
    })['~standard'],
  },
})

export const getV1StatsHashtagSuggestionsHandler = defineHandler({
  query: { '~standard': type({ text: 'string' })['~standard'] },
})

export const getV1StatsHistoryHashtagHandler = defineHandler({
  param: { '~standard': type({ hashtag: 'string' })['~standard'] },
})

export const getV1StatsMultipleHashtagsHandler = defineHandler({
  query: {
    '~standard': type({
      tags: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
    })['~standard'],
  },
})

export const getV2InstagramHashtagsCleanerHandler = defineHandler({
  query: { '~standard': type({ post: 'string' })['~standard'] },
})

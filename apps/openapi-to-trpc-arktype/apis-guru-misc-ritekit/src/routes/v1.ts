import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EmojiAutoEmojify: t.procedure.input(type({ text: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EmojiSuggestions: t.procedure.input(type({ text: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesAnimate: t.procedure.input(type({ url: 'string', type: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesLogo: t.procedure.input(type({ domain: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesQuote: t.procedure
    .input(
      type({
        quote: 'string',
        author: 'string',
        fontSize: 'number.integer',
        quoteFont: 'string',
        quoteFontColor: 'string',
        authorFont: 'string',
        authorFontColor: 'string',
        enableHighlight: 'number.integer',
        highlightColor: 'string',
        bgType: 'string',
        backgroundColor: 'string',
        gradientType: 'string',
        gradientColor1: 'string',
        gradientColor2: 'string',
        brandLogo: 'string',
        animation: 'string',
        'showQuoteMark?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkCta: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkShortLink: t.procedure
    .input(type({ url: 'string', cta: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchTrending: t.procedure
    .input(type({ 'green?': 'boolean', 'latin?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsAutoHashtag: t.procedure
    .input(type({ post: 'string', 'maxHashtags?': 'number.integer', 'hashtagPosition?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsHashtagSuggestions: t.procedure.input(type({ text: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsHistoryHashtag: t.procedure.input(type({ hashtag: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsMultipleHashtags: t.procedure.input(type({ tags: 'unknown[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

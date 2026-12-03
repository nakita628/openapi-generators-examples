import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  AutoEmojifyQuery: t.Object({ text: t.String() }),
  EmojiSuggestionsQuery: t.Object({ text: t.String() }),
  AnimateImageQuery: t.Object({ url: t.String(), type: t.String() }),
  CompanyLogoQuery: t.Object({ domain: t.String() }),
  TextToImageQuery: t.Object({
    quote: t.String(),
    author: t.String(),
    fontSize: t.Integer({ maximum: 9007199254740991 }),
    quoteFont: t.String(),
    quoteFontColor: t.String(),
    authorFont: t.String(),
    authorFontColor: t.String(),
    enableHighlight: t.Integer({ maximum: 9007199254740991 }),
    highlightColor: t.String(),
    bgType: t.String(),
    backgroundColor: t.String(),
    gradientType: t.String(),
    gradientColor1: t.String(),
    gradientColor2: t.String(),
    brandLogo: t.String(),
    animation: t.String(),
    showQuoteMark: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ShortenLinkQuery: t.Object({ url: t.String(), cta: t.Integer({ maximum: 9007199254740991 }) }),
  TrendingHashtagsQuery: t.Object({
    green: t.Optional(t.Boolean({ default: '1' })),
    latin: t.Optional(t.Boolean({ default: '1' })),
  }),
  AutoHashtagQuery: t.Object({
    post: t.String(),
    maxHashtags: t.Optional(t.Integer({ maximum: 9007199254740991, default: 2 })),
    hashtagPosition: t.Optional(t.String({ default: 'auto' })),
  }),
  HashtagSuggestionsQuery: t.Object({ text: t.String() }),
  HashtagHistoryParams: t.Object({ hashtag: t.String() }),
  HashtagStatsQuery: t.Object({ tags: t.Array(t.Unknown()) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

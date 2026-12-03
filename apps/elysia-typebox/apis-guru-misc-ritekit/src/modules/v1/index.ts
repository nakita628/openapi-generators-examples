import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/emoji/auto-emojify', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.AutoEmojifyQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Auto-Emojify',
      description: 'Returns text of the post with emoji added',
      operationId: 'Auto-Emojify',
    },
  })
  .get('/v1/emoji/suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.EmojiSuggestionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Emoji Suggestions',
      description: 'Returns list of emoji suggestions for a given text of the post',
      operationId: 'Emoji Suggestions',
    },
  })
  .get('/v1/images/animate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.AnimateImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Animate Image',
      description: 'Returns URL of an animated GIF.',
      operationId: 'Animate Image',
    },
  })
  .get('/v1/images/logo', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.CompanyLogoQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Company Logo',
      description:
        'Returns a company logo based on website domain. If the logo is not in our database yet, it will be extracted from the site on the fly. White logo background is automatically removed to make the logo look better on color backgrounds.\n\nNote: It is not possible to access our company logo API publicly without authentication. If you wish to do so, you have to create proxy on your own server that calls our API from the server side.',
      operationId: 'Company Logo',
    },
  })
  .get('/v1/images/quote', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.TextToImageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Text to Image',
      description: 'Returns URL of an image created from text according to given style parameters',
      operationId: 'Text to Image',
    },
  })
  .get('/v1/link/cta', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'List of CTAs',
      description:
        'Returns list of available CTA for current user. Requires each user to authenticate with RiteKit',
      operationId: 'List of CTAs',
    },
  })
  .get('/v1/link/short-link', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.ShortenLinkQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Shorten Link',
      description: 'Returns a shorten link with a given CTA.',
      operationId: 'Shorten Link',
    },
  })
  .get('/v1/search/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.TrendingHashtagsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Trending Hashtags',
      description: 'Returns list of hashtags currently trending on Twitter',
      operationId: 'Trending Hashtags',
    },
  })
  .get('/v1/stats/auto-hashtag', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.AutoHashtagQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Auto-Hashtag',
      description: 'Returns auto-hashtagged text of the post.',
      operationId: 'Auto-Hashtag',
    },
  })
  .get('/v1/stats/hashtag-suggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.HashtagSuggestionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Hashtag Suggestions',
      description:
        'Returns list of hashtag suggestions for a single-word topic or a shorter text up to 1000 characters. Takes into account both semantic relevancy and real-time hashtag popularity.',
      operationId: 'Hashtag Suggestions',
    },
  })
  .get('/v1/stats/history/:hashtag', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.HashtagHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Hashtag History',
      description: 'Returns historical stats for a given hashtag from the last 30 days',
      operationId: 'Hashtag History',
    },
  })
  .get('/v1/stats/multiple-hashtags', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.HashtagStatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Hashtag Stats',
      description: 'Returns real-time stats for up to 100 hashtags (updated hourly).',
      operationId: 'Hashtag Stats',
    },
  })

import { Hono } from 'hono'
import {
  getV1EmojiAutoEmojifyHandler,
  getV1EmojiSuggestionsHandler,
  getV1ImagesAnimateHandler,
  getV1ImagesLogoHandler,
  getV1ImagesQuoteHandler,
  getV1LinkCtaHandler,
  getV1LinkShortLinkHandler,
  getV1SearchTrendingHandler,
  getV1StatsAutoHashtagHandler,
  getV1StatsHashtagSuggestionsHandler,
  getV1StatsHistoryHashtagHandler,
  getV1StatsMultipleHashtagsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/emoji/auto-emojify',
    getV1EmojiAutoEmojifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/emoji/suggestions',
    getV1EmojiSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/animate',
    getV1ImagesAnimateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/logo',
    getV1ImagesLogoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/quote',
    getV1ImagesQuoteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/link/cta',
    getV1LinkCtaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/link/short-link',
    getV1LinkShortLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/search/trending',
    getV1SearchTrendingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/auto-hashtag',
    getV1StatsAutoHashtagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/hashtag-suggestions',
    getV1StatsHashtagSuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/history/:hashtag',
    getV1StatsHistoryHashtagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stats/multiple-hashtags',
    getV1StatsMultipleHashtagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

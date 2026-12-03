import { Hono } from 'hono'
import {
  getFeedsVideoCommentsFormatHandler,
  getFeedsVideosFormatHandler,
  getFeedsSubscriptionsFormatHandler,
  getFeedsPodcastVideosXmlHandler,
  getFeedsPodcastVideoChaptersJsonHandler,
} from '../routes'

export const feedsHandler = new Hono()
  .get(
    '/feeds/video-comments.:format',
    getFeedsVideoCommentsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/videos.:format',
    getFeedsVideosFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/subscriptions.:format',
    getFeedsSubscriptionsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/podcast/videos.xml',
    getFeedsPodcastVideosXmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feeds/podcast/video-chapters.json',
    getFeedsPodcastVideoChaptersJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

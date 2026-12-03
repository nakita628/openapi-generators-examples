import { Hono } from 'hono'
import {
  getEpisodesPidHandler,
  getEpisodesPidNextHandler,
  getEpisodesPidPostrollsHandler,
  getEpisodesPidPrerollsHandler,
  getEpisodesPidRecommendationsHandler,
} from '../routes'

export const episodesHandler = new Hono()
  .get(
    '/episodes/:pid',
    getEpisodesPidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:pid/next',
    getEpisodesPidNextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:pid/postrolls',
    getEpisodesPidPostrollsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:pid/prerolls',
    getEpisodesPidPrerollsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/episodes/:pid/recommendations',
    getEpisodesPidRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

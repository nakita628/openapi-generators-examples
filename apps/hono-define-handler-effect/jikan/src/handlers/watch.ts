import { Hono } from 'hono'
import {
  getWatchEpisodesHandler,
  getWatchEpisodesPopularHandler,
  getWatchPromosHandler,
  getWatchPromosPopularHandler,
} from '../routes'

export const watchHandler = new Hono()
  .get(
    '/watch/episodes',
    getWatchEpisodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/watch/episodes/popular',
    getWatchEpisodesPopularHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/watch/promos',
    getWatchPromosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/watch/promos/popular',
    getWatchPromosPopularHandler(async (c) => { throw new Error('Not implemented') }),
  )

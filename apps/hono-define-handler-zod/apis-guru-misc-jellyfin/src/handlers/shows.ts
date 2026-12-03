import { Hono } from 'hono'
import {
  getShowsNextUpHandler,
  getShowsUpcomingHandler,
  getShowsItemIdSimilarHandler,
  getShowsSeriesIdEpisodesHandler,
  getShowsSeriesIdSeasonsHandler,
} from '../routes'

export const showsHandler = new Hono()
  .get(
    '/Shows/NextUp',
    getShowsNextUpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shows/Upcoming',
    getShowsUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shows/:itemId/Similar',
    getShowsItemIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shows/:seriesId/Episodes',
    getShowsSeriesIdEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shows/:seriesId/Seasons',
    getShowsSeriesIdSeasonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

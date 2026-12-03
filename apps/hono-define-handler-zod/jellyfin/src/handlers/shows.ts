import { Hono } from 'hono'
import {
  getShowsItemIdSimilarHandler,
  getShowsSeriesIdEpisodesHandler,
  getShowsSeriesIdSeasonsHandler,
  getShowsNextUpHandler,
  getShowsUpcomingHandler,
} from '../routes'

export const showsHandler = new Hono()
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
  .get(
    '/Shows/NextUp',
    getShowsNextUpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Shows/Upcoming',
    getShowsUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

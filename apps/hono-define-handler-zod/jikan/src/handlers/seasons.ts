import { Hono } from 'hono'
import {
  getSeasonsNowHandler,
  getSeasonsYearSeasonHandler,
  getSeasonsHandler,
  getSeasonsUpcomingHandler,
} from '../routes'

export const seasonsHandler = new Hono()
  .get(
    '/seasons/now',
    getSeasonsNowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seasons/:year/:season',
    getSeasonsYearSeasonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seasons',
    getSeasonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/seasons/upcoming',
    getSeasonsUpcomingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

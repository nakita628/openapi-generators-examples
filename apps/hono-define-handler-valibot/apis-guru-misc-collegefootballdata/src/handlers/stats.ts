import { Hono } from 'hono'
import {
  getStatsCategoriesHandler,
  getStatsGameAdvancedHandler,
  getStatsPlayerSeasonHandler,
  getStatsSeasonHandler,
  getStatsSeasonAdvancedHandler,
} from '../routes'

export const statsHandler = new Hono()
  .get(
    '/stats/categories',
    getStatsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/game/advanced',
    getStatsGameAdvancedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/player/season',
    getStatsPlayerSeasonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/season',
    getStatsSeasonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/season/advanced',
    getStatsSeasonAdvancedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

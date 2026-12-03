import { Hono } from 'hono'
import {
  getCategoriesHandler,
  getCategoriesStatsHandler,
  getCategoriesStatsSumsHandler,
} from '../routes'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    getCategoriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/stats',
    getCategoriesStatsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/categories/stats/sums',
    getCategoriesStatsSumsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

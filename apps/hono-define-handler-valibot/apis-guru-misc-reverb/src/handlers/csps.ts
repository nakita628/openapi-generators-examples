import { Hono } from 'hono'
import {
  getCspsHandler,
  getCspsCategoriesHandler,
  getCspsFindHandler,
  getCspsIdHandler,
} from '../routes'

export const cspsHandler = new Hono()
  .get(
    '/csps',
    getCspsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/csps/categories',
    getCspsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/csps/find',
    getCspsFindHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/csps/:id',
    getCspsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

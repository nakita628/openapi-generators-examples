import { Hono } from 'hono'
import {
  getFactHandler,
  putFactHandler,
  deleteFactHandler,
  getFactCategoriesHandler,
  getFactFodHandler,
  getFactFodCategoriesHandler,
  getFactNumbersHandler,
  getFactOnthisdayBornHandler,
  getFactOnthisdayDiedHandler,
  getFactOnthisdayEventHandler,
  getFactRandomHandler,
  getFactSearchHandler,
} from '../routes'

export const factHandler = new Hono()
  .get(
    '/fact',
    getFactHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fact',
    putFactHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fact',
    deleteFactHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/categories',
    getFactCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/fod',
    getFactFodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/fod/categories',
    getFactFodCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/numbers',
    getFactNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/onthisday/born',
    getFactOnthisdayBornHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/onthisday/died',
    getFactOnthisdayDiedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/onthisday/event',
    getFactOnthisdayEventHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/random',
    getFactRandomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fact/search',
    getFactSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

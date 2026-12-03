import { Hono } from 'hono'
import {
  getSearchHandler,
  getSearchBusSchedulesHandler,
  getSearchMetaCategoriesHandler,
  getSearchMetaSearchProvidersHandler,
  getSearchMetaSortsHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/Search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Search/BusSchedules',
    getSearchBusSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Search/Meta/Categories',
    getSearchMetaCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Search/Meta/SearchProviders',
    getSearchMetaSearchProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Search/Meta/Sorts',
    getSearchMetaSortsHandler(async (c) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getSearchAutocompleteTenantHandler, getSearchRestaurantsTenantHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/autocomplete/:tenant',
    getSearchAutocompleteTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/restaurants/:tenant',
    getSearchRestaurantsTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import { getFiltersHandler, getFiltersEndpointHandler } from '../routes'

export const filtersHandler = new Hono()
  .get(
    '/filters',
    getFiltersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/filters/:endpoint',
    getFiltersEndpointHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

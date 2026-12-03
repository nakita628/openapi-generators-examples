import { Hono } from 'hono'
import { getSearchHandler, getSearchKeywordHandler, getSearchCompanyHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search',
    getSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/keyword',
    getSearchKeywordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/company',
    getSearchCompanyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

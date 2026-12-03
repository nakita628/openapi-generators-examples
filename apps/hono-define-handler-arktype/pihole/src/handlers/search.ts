import { Hono } from 'hono'
import { getSearchDomainHandler } from '../routes'

export const searchHandler = new Hono().get(
  '/search/:domain',
  getSearchDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)

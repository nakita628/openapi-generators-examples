import { Hono } from 'hono'
import { getCustomsearchV1Handler, getCustomsearchV1SiterestrictHandler } from '../routes'

export const customsearchHandler = new Hono()
  .get(
    '/customsearch/v1',
    getCustomsearchV1Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customsearch/v1/siterestrict',
    getCustomsearchV1SiterestrictHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

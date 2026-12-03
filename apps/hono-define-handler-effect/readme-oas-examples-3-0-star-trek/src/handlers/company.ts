import { Hono } from 'hono'
import { getCompanyHandler, getCompanySearchHandler, postCompanySearchHandler } from '../routes'

export const companyHandler = new Hono()
  .get(
    '/company',
    getCompanyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/company/search',
    getCompanySearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/company/search',
    postCompanySearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )

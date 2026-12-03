import { Hono } from 'hono'
import { getV1AccountReportsSearchHandler, getV1DetailedLeadReportsSearchHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accountReports:search',
    getV1AccountReportsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/detailedLeadReports:search',
    getV1DetailedLeadReportsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

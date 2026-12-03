import { Hono } from 'hono'
import {
  getEfileFilingsIndexHandler,
  getEfileReportsHouseSenateIndexHandler,
  getEfileReportsPacPartyIndexHandler,
  getEfileReportsPresidentialIndexHandler,
} from '../routes'

export const efileHandler = new Hono()
  .get(
    '/efile/filings/',
    getEfileFilingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/efile/reports/house-senate/',
    getEfileReportsHouseSenateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/efile/reports/pac-party/',
    getEfileReportsPacPartyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/efile/reports/presidential/',
    getEfileReportsPresidentialIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

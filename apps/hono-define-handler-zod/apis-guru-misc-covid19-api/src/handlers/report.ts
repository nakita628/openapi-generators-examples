import { Hono } from 'hono'
import {
  getReportCountryAllHandler,
  getReportCountryCodeHandler,
  getReportCountryNameHandler,
  getReportTotalsHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    getReportCountryAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/country/code',
    getReportCountryCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/country/name',
    getReportCountryNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/totals',
    getReportTotalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

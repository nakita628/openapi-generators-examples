import { Hono } from 'hono'
import { getReportingDatesIndexHandler } from '../routes'

export const reportingDatesHandler = new Hono().get(
  '/reporting-dates/',
  getReportingDatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

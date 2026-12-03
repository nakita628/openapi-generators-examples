import { Hono } from 'hono'
import { getConsolidatedReportFormatHandler } from '../routes'

export const consolidatedReportFormatHandler = new Hono().get(
  '/consolidatedReport#Format',
  getConsolidatedReportFormatHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

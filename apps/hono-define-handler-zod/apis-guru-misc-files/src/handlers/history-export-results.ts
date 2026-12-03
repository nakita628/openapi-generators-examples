import { Hono } from 'hono'
import { getHistoryExportResultsHandler } from '../routes'

export const historyExportResultsHandler = new Hono().get(
  '/history_export_results',
  getHistoryExportResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

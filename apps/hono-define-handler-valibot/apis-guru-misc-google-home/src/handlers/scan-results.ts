import { Hono } from 'hono'
import { getScanResultsHandler } from '../routes'

export const scanResultsHandler = new Hono().get(
  '/scan_results',
  getScanResultsHandler(async (c) => { throw new Error('Not implemented') }),
)

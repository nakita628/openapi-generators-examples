import { Hono } from 'hono'
import { getHtDcperiodHandler } from '../routes'

export const htDcperiodHandler = new Hono().get(
  '/ht_dcperiod',
  getHtDcperiodHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

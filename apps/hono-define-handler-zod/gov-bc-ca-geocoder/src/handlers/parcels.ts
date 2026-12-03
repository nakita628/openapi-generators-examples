import { Hono } from 'hono'
import { getParcelsPidsSiteIDOutputFormatHandler } from '../routes'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  getParcelsPidsSiteIDOutputFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)

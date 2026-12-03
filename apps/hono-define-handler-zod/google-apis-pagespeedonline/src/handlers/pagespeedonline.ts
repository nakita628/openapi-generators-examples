import { Hono } from 'hono'
import { getPagespeedonlineV5RunPagespeedHandler } from '../routes'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  getPagespeedonlineV5RunPagespeedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

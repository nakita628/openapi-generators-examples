import { Hono } from 'hono'
import { getTotalsByEntityIndexHandler, getTotalsEntityTypeIndexHandler } from '../routes'

export const totalsHandler = new Hono()
  .get(
    '/totals/by_entity/',
    getTotalsByEntityIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/totals/:entity_type/',
    getTotalsEntityTypeIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

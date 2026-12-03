import { Hono } from 'hono'
import { getCashFlowHandler, getCashFlowConsolidatedHandler } from '../routes'

export const cashFlowHandler = new Hono()
  .get(
    '/cash_flow',
    getCashFlowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cash_flow/consolidated',
    getCashFlowConsolidatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

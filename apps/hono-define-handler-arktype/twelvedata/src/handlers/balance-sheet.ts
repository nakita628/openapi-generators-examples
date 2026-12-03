import { Hono } from 'hono'
import { getBalanceSheetHandler, getBalanceSheetConsolidatedHandler } from '../routes'

export const balanceSheetHandler = new Hono()
  .get(
    '/balance_sheet',
    getBalanceSheetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balance_sheet/consolidated',
    getBalanceSheetConsolidatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

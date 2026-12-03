import { Hono } from 'hono'
import {
  getDerivedHoldingSummaryHandler,
  getDerivedNetworthHandler,
  getDerivedTransactionSummaryHandler,
} from '../routes'

export const derivedHandler = new Hono()
  .get(
    '/derived/holdingSummary',
    getDerivedHoldingSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/derived/networth',
    getDerivedNetworthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/derived/transactionSummary',
    getDerivedTransactionSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )

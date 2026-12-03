import { Hono } from 'hono'
import {
  getOverpaymentsHandler,
  getOverpaymentsOverpaymentIDHandler,
  putOverpaymentsOverpaymentIDAllocationsHandler,
  deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler,
  getOverpaymentsOverpaymentIDHistoryHandler,
  putOverpaymentsOverpaymentIDHistoryHandler,
} from '../routes'

export const overpaymentsHandler = new Hono()
  .get(
    '/Overpayments',
    getOverpaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Overpayments/:OverpaymentID',
    getOverpaymentsOverpaymentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Overpayments/:OverpaymentID/Allocations',
    putOverpaymentsOverpaymentIDAllocationsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Overpayments/:OverpaymentID/Allocations/:AllocationID',
    deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Overpayments/:OverpaymentID/History',
    getOverpaymentsOverpaymentIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Overpayments/:OverpaymentID/History',
    putOverpaymentsOverpaymentIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

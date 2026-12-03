import { Hono } from 'hono'
import {
  getPrepaymentsHandler,
  getPrepaymentsPrepaymentIDHandler,
  putPrepaymentsPrepaymentIDAllocationsHandler,
  deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler,
  getPrepaymentsPrepaymentIDHistoryHandler,
  putPrepaymentsPrepaymentIDHistoryHandler,
} from '../routes'

export const prepaymentsHandler = new Hono()
  .get(
    '/Prepayments',
    getPrepaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Prepayments/:PrepaymentID',
    getPrepaymentsPrepaymentIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Prepayments/:PrepaymentID/Allocations',
    putPrepaymentsPrepaymentIDAllocationsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Prepayments/:PrepaymentID/Allocations/:AllocationID',
    deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Prepayments/:PrepaymentID/History',
    getPrepaymentsPrepaymentIDHistoryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Prepayments/:PrepaymentID/History',
    putPrepaymentsPrepaymentIDHistoryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

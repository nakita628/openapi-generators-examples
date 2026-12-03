import { Hono } from 'hono'
import {
  getBillsHandler,
  getBillsOcdBillOpenstatesBillIdHandler,
  getBillsJurisdictionSessionBillIdHandler,
} from '../routes'

export const billsHandler = new Hono()
  .get(
    '/bills',
    getBillsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bills/ocd-bill/:openstates_bill_id',
    getBillsOcdBillOpenstatesBillIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bills/:jurisdiction/:session/:bill_id',
    getBillsJurisdictionSessionBillIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )

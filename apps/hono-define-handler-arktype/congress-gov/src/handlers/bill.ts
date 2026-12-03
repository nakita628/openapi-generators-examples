import { Hono } from 'hono'
import {
  getBillHandler,
  getBillCongressHandler,
  getBillCongressBillTypeHandler,
  getBillCongressBillTypeBillNumberHandler,
  getBillCongressBillTypeBillNumberActionsHandler,
  getBillCongressBillTypeBillNumberAmendmentsHandler,
  getBillCongressBillTypeBillNumberCommitteesHandler,
  getBillCongressBillTypeBillNumberCosponsorsHandler,
  getBillCongressBillTypeBillNumberRelatedbillsHandler,
  getBillCongressBillTypeBillNumberSubjectsHandler,
  getBillCongressBillTypeBillNumberSummariesHandler,
  getBillCongressBillTypeBillNumberTextHandler,
  getBillCongressBillTypeBillNumberTitlesHandler,
} from '../routes'

export const billHandler = new Hono()
  .get(
    '/bill',
    getBillHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress',
    getBillCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType',
    getBillCongressBillTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber',
    getBillCongressBillTypeBillNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/actions',
    getBillCongressBillTypeBillNumberActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/amendments',
    getBillCongressBillTypeBillNumberAmendmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/committees',
    getBillCongressBillTypeBillNumberCommitteesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/cosponsors',
    getBillCongressBillTypeBillNumberCosponsorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/relatedbills',
    getBillCongressBillTypeBillNumberRelatedbillsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/subjects',
    getBillCongressBillTypeBillNumberSubjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/summaries',
    getBillCongressBillTypeBillNumberSummariesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/text',
    getBillCongressBillTypeBillNumberTextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bill/:congress/:billType/:billNumber/titles',
    getBillCongressBillTypeBillNumberTitlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

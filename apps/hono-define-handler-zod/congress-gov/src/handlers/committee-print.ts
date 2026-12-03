import { Hono } from 'hono'
import {
  getCommitteePrintHandler,
  getCommitteePrintCongressHandler,
  getCommitteePrintCongressChamberHandler,
  getCommitteePrintCongressChamberJacketNumberHandler,
  getCommitteePrintCongressChamberJacketNumberTextHandler,
} from '../routes'

export const committeePrintHandler = new Hono()
  .get(
    '/committee-print',
    getCommitteePrintHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-print/:congress',
    getCommitteePrintCongressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-print/:congress/:chamber',
    getCommitteePrintCongressChamberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-print/:congress/:chamber/:jacketNumber',
    getCommitteePrintCongressChamberJacketNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/committee-print/:congress/:chamber/:jacketNumber/text',
    getCommitteePrintCongressChamberJacketNumberTextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

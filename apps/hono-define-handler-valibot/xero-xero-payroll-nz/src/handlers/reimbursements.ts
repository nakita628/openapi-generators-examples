import { Hono } from 'hono'
import {
  getReimbursementsHandler,
  postReimbursementsHandler,
  getReimbursementsReimbursementIDHandler,
} from '../routes'

export const reimbursementsHandler = new Hono()
  .get(
    '/Reimbursements',
    getReimbursementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Reimbursements',
    postReimbursementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Reimbursements/:ReimbursementID',
    getReimbursementsReimbursementIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

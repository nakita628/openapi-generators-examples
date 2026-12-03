import { Hono } from 'hono'
import {
  getDeductionsHandler,
  postDeductionsHandler,
  getDeductionsDeductionIdHandler,
} from '../routes'

export const deductionsHandler = new Hono()
  .get(
    '/Deductions',
    getDeductionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Deductions',
    postDeductionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Deductions/:deductionId',
    getDeductionsDeductionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

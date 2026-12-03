import { Hono } from 'hono'
import { getPayslipsHandler, getPayslipsPayslipIDHandler } from '../routes'

export const payslipsHandler = new Hono()
  .get(
    '/Payslips',
    getPayslipsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Payslips/:PayslipID',
    getPayslipsPayslipIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )

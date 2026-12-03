import { Hono } from 'hono'
import { getPayslipPayslipIDHandler, postPayslipPayslipIDHandler } from '../routes'

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    getPayslipPayslipIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Payslip/:PayslipID',
    postPayslipPayslipIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )

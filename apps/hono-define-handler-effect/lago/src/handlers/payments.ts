import { Hono } from 'hono'
import { getPaymentsHandler, postPaymentsHandler, getPaymentsLagoIdHandler } from '../routes'

export const paymentsHandler = new Hono()
  .get(
    '/payments',
    getPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payments',
    postPaymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/:lago_id',
    getPaymentsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

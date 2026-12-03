import { Hono } from 'hono'
import { getPaymentsHandler, getPaymentsIdHandler } from '../routes'

export const paymentsHandler = new Hono()
  .get(
    '/payments',
    getPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/:id',
    getPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

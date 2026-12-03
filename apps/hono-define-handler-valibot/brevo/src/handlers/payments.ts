import { Hono } from 'hono'
import {
  postPaymentsRequestsHandler,
  getPaymentsRequestsIdHandler,
  deletePaymentsRequestsIdHandler,
} from '../routes'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    postPaymentsRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payments/requests/:id',
    getPaymentsRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payments/requests/:id',
    deletePaymentsRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

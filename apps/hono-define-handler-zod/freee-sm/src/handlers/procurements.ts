import { Hono } from 'hono'
import {
  getProcurementsHandler,
  postProcurementsHandler,
  getProcurementsIdHandler,
  patchProcurementsIdHandler,
  postProcurementsIdCancellationHandler,
  putProcurementsIdPaymentStatusHandler,
} from '../routes'

export const procurementsHandler = new Hono()
  .get(
    '/procurements',
    getProcurementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/procurements',
    postProcurementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/procurements/:id',
    getProcurementsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/procurements/:id',
    patchProcurementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/procurements/:id/cancellation',
    postProcurementsIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/procurements/:id/payment_status',
    putProcurementsIdPaymentStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

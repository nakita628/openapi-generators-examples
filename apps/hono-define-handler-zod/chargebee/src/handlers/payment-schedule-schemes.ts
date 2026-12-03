import { Hono } from 'hono'
import {
  getPaymentScheduleSchemesPaymentScheduleSchemeIdHandler,
  getPaymentScheduleSchemesHandler,
  postPaymentScheduleSchemesHandler,
  postPaymentScheduleSchemesPaymentScheduleSchemeIdDeleteHandler,
} from '../routes'

export const paymentScheduleSchemesHandler = new Hono()
  .get(
    '/payment_schedule_schemes/:payment-schedule-scheme-id',
    getPaymentScheduleSchemesPaymentScheduleSchemeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_schedule_schemes',
    getPaymentScheduleSchemesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_schedule_schemes',
    postPaymentScheduleSchemesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_schedule_schemes/:payment-schedule-scheme-id/delete',
    postPaymentScheduleSchemesPaymentScheduleSchemeIdDeleteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )

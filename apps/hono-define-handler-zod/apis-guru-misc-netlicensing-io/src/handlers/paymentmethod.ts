import { Hono } from 'hono'
import {
  getPaymentmethodHandler,
  getPaymentmethodPaymentMethodNumberHandler,
  postPaymentmethodPaymentMethodNumberHandler,
} from '../routes'

export const paymentmethodHandler = new Hono()
  .get(
    '/paymentmethod',
    getPaymentmethodHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/paymentmethod/:paymentMethodNumber',
    getPaymentmethodPaymentMethodNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentmethod/:paymentMethodNumber',
    postPaymentmethodPaymentMethodNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )

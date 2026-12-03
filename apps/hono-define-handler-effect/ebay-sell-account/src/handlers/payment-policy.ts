import { Hono } from 'hono'
import {
  getPaymentPolicyHandler,
  postPaymentPolicyHandler,
  getPaymentPolicyGetByPolicyNameHandler,
  getPaymentPolicyPaymentPolicyIdHandler,
  putPaymentPolicyPaymentPolicyIdHandler,
  deletePaymentPolicyPaymentPolicyIdHandler,
} from '../routes'

export const paymentPolicyHandler = new Hono()
  .get(
    '/payment_policy',
    getPaymentPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_policy',
    postPaymentPolicyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_policy/get_by_policy_name',
    getPaymentPolicyGetByPolicyNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_policy/:payment_policy_id',
    getPaymentPolicyPaymentPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/payment_policy/:payment_policy_id',
    putPaymentPolicyPaymentPolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payment_policy/:payment_policy_id',
    deletePaymentPolicyPaymentPolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

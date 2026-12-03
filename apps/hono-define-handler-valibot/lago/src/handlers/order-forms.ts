import { Hono } from 'hono'
import {
  getOrderFormsHandler,
  getOrderFormsLagoIdHandler,
  postOrderFormsLagoIdMarkAsSignedHandler,
  postOrderFormsLagoIdVoidHandler,
} from '../routes'

export const orderFormsHandler = new Hono()
  .get(
    '/order_forms',
    getOrderFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/order_forms/:lago_id',
    getOrderFormsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/order_forms/:lago_id/mark_as_signed',
    postOrderFormsLagoIdMarkAsSignedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/order_forms/:lago_id/void',
    postOrderFormsLagoIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

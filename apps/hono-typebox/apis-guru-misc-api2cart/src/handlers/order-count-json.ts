import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  tbValidator(
    'query',
    Type.Object({
      customer_id: Type.Optional(Type.String()),
      customer_email: Type.Optional(Type.String()),
      order_status: Type.Optional(Type.String()),
      order_status_ids: Type.Optional(Type.Array(Type.String())),
      created_to: Type.Optional(Type.String()),
      created_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      ids: Type.Optional(Type.String()),
      order_ids: Type.Optional(Type.String()),
      ebay_order_status: Type.Optional(Type.String()),
      financial_status: Type.Optional(Type.String()),
      fulfillment_status: Type.Optional(Type.String()),
      shipping_method: Type.Optional(Type.String()),
      delivery_method: Type.Optional(Type.String()),
      ship_node_type: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

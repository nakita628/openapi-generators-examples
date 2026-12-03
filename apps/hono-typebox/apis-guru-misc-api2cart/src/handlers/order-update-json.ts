import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  tbValidator(
    'query',
    Type.Object({
      order_id: Type.String(),
      store_id: Type.Optional(Type.String()),
      order_status: Type.Optional(Type.String()),
      comment: Type.Optional(Type.String()),
      admin_comment: Type.Optional(Type.String()),
      admin_private_comment: Type.Optional(Type.String()),
      date_modified: Type.Optional(Type.String()),
      date_finished: Type.Optional(Type.String()),
      financial_status: Type.Optional(Type.String()),
      fulfillment_status: Type.Optional(Type.String()),
      order_payment_method: Type.Optional(Type.String()),
      send_notifications: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

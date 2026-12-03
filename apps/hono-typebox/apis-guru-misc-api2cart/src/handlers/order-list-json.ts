import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderListJsonHandler = new Hono().get(
  '/order.list.json',
  tbValidator(
    'query',
    Type.Object({
      customer_id: Type.Optional(Type.String()),
      customer_email: Type.Optional(Type.String()),
      phone: Type.Optional(Type.String()),
      order_status: Type.Optional(Type.String()),
      order_status_ids: Type.Optional(Type.Array(Type.String())),
      start: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      page_cursor: Type.Optional(Type.String()),
      sort_by: Type.Optional(Type.String({ default: 'order_id' })),
      sort_direction: Type.Optional(Type.String({ default: 'asc' })),
      params: Type.Optional(
        Type.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
      ),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      created_to: Type.Optional(Type.String()),
      created_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      ids: Type.Optional(Type.String()),
      order_ids: Type.Optional(Type.String()),
      ebay_order_status: Type.Optional(Type.String()),
      basket_id: Type.Optional(Type.String()),
      financial_status: Type.Optional(Type.String()),
      fulfillment_status: Type.Optional(Type.String()),
      shipping_method: Type.Optional(Type.String()),
      skip_order_ids: Type.Optional(Type.String()),
      since_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      is_deleted: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      shipping_country_iso3: Type.Optional(Type.String()),
      enable_cache: Type.Optional(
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
      delivery_method: Type.Optional(Type.String()),
      ship_node_type: Type.Optional(Type.String()),
      currency_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

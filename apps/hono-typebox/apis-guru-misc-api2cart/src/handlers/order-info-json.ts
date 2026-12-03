import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  tbValidator(
    'query',
    Type.Object({
      order_id: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      params: Type.Optional(
        Type.String({ default: 'order_id,customer,totals,address,items,bundles,status' }),
      ),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

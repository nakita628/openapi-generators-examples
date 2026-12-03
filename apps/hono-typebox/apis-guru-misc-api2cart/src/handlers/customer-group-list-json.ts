import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const customerGroupListJsonHandler = new Hono().get(
  '/customer.group.list.json',
  tbValidator(
    'query',
    Type.Object({
      page_cursor: Type.Optional(Type.String()),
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
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      group_ids: Type.Optional(Type.String()),
      params: Type.Optional(Type.String({ default: 'id,name,additional_fields' })),
      exclude: Type.Optional(Type.String()),
      response_fields: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

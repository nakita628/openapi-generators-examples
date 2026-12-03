import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  tbValidator(
    'query',
    Type.Object({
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
      page_cursor: Type.Optional(Type.String()),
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
      product_id: Type.String(),
      ids: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      status: Type.Optional(Type.String()),
      params: Type.Optional(
        Type.String({
          default:
            'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
        }),
      ),
      exclude: Type.Optional(Type.String()),
      response_fields: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

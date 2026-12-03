import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        orderFormId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

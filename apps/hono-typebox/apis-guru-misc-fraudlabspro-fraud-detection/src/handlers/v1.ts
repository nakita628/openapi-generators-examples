import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .post(
    '/v1/order/feedback',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        key: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        action: Type.Union([
          Type.Literal('APPROVE'),
          Type.Literal('REJECT'),
          Type.Literal('REJECT_BLACKLIST'),
        ]),
        notes: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order/screen',
    tbValidator(
      'query',
      Type.Object({
        ip: Type.String(),
        key: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        last_name: Type.Optional(Type.String()),
        first_name: Type.Optional(Type.String()),
        bill_addr: Type.Optional(Type.String()),
        bill_city: Type.Optional(Type.String()),
        bill_state: Type.Optional(Type.String()),
        bill_country: Type.Optional(Type.String()),
        bill_zip_code: Type.Optional(Type.String()),
        ship_addr: Type.Optional(Type.String()),
        ship_city: Type.Optional(Type.String()),
        ship_state: Type.Optional(Type.String()),
        ship_country: Type.Optional(Type.String()),
        ship_zip_code: Type.Optional(Type.String()),
        email_domain: Type.Optional(Type.String()),
        user_phone: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        email_hash: Type.Optional(Type.String()),
        username_hash: Type.Optional(Type.String()),
        password_hash: Type.Optional(Type.String()),
        bin_no: Type.Optional(Type.String()),
        card_hash: Type.Optional(Type.String()),
        avs_result: Type.Optional(Type.String()),
        cvv_result: Type.Optional(Type.String()),
        user_order_id: Type.Optional(Type.String()),
        user_order_memo: Type.Optional(Type.String()),
        amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quantity: Type.Optional(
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
        currency: Type.Optional(Type.String()),
        department: Type.Optional(Type.String()),
        payment_mode: Type.Optional(Type.String()),
        flp_checksum: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

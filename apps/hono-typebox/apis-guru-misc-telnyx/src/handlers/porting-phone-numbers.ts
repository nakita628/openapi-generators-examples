import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ActivationStatusSchema, PortabilityStatusSchema } from '../components'

export const portingPhoneNumbersHandler = new Hono().get(
  '/porting_phone_numbers',
  tbValidator(
    'query',
    Type.Object({
      'page[number]': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'page[size]': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'filter[porting_order_id]': Type.Optional(Type.String({ format: 'uuid' })),
      'filter[phone_number]': Type.Optional(Type.String()),
      'filter[activation_status]': Type.Optional(ActivationStatusSchema),
      'filter[portability_status]': Type.Optional(PortabilityStatusSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

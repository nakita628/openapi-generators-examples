import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AdjustmentActionQuerySchema,
  AdjustmentStatusQuerySchema,
  AdjustmentCreateSchema,
  DispositionSchema,
} from '../components'

export const adjustmentsHandler = new Hono()
  .get(
    '/adjustments',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        after: Type.Optional(Type.String()),
        action: Type.Optional(Type.Array(AdjustmentActionQuerySchema)),
        customer_id: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Array(AdjustmentStatusQuerySchema)),
        subscription_id: Type.Optional(Type.Array(Type.String())),
        transaction_id: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/adjustments', tbValidator('json', AdjustmentCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/adjustments/:adjustment_id/credit-note',
    tbValidator('param', Type.Object({ adjustment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        disposition: Type.Optional(Type.Intersect([DispositionSchema], { default: 'attachment' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

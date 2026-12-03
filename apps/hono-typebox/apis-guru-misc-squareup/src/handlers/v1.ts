import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  V1CreateRefundRequestSchema,
  V1EmployeeSchema,
  V1EmployeeRoleSchema,
  V1UpdateOrderRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/me/employees',
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        begin_updated_at: Type.Optional(Type.String()),
        end_updated_at: Type.Optional(Type.String()),
        begin_created_at: Type.Optional(Type.String()),
        end_created_at: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        batch_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/employees', tbValidator('json', V1EmployeeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/employees/:employee_id',
    tbValidator('param', Type.Object({ employee_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    tbValidator('param', Type.Object({ employee_id: Type.String() })),
    tbValidator('json', V1EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        batch_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/roles', tbValidator('json', V1EmployeeRoleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/roles/:role_id',
    tbValidator('param', Type.Object({ role_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/roles/:role_id',
    tbValidator('param', Type.Object({ role_id: Type.String() })),
    tbValidator('json', V1EmployeeRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        batch_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    tbValidator('param', Type.Object({ location_id: Type.String(), order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    tbValidator('param', Type.Object({ location_id: Type.String(), order_id: Type.String() })),
    tbValidator('json', V1UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        batch_token: Type.Optional(Type.String()),
        include_partial: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    tbValidator('param', Type.Object({ location_id: Type.String(), payment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        batch_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator('json', V1CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    tbValidator('param', Type.Object({ location_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(Type.String()),
        begin_time: Type.Optional(Type.String()),
        end_time: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        status: Type.Optional(Type.String()),
        batch_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    tbValidator('param', Type.Object({ location_id: Type.String(), settlement_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

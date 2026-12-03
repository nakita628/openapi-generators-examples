import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  V1CreateRefundRequestSchema,
  V1EmployeeSchema,
  V1EmployeeRoleSchema,
  V1UpdateOrderRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/me/employees',
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        begin_updated_at: z.string().exactOptional(),
        end_updated_at: z.string().exactOptional(),
        begin_created_at: z.string().exactOptional(),
        end_created_at: z.string().exactOptional(),
        status: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/employees', sValidator('json', V1EmployeeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/employees/:employee_id',
    sValidator('param', z.object({ employee_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    sValidator('param', z.object({ employee_id: z.string() })),
    sValidator('json', V1EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/roles', sValidator('json', V1EmployeeRoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/me/roles/:role_id', sValidator('param', z.object({ role_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/me/roles/:role_id',
    sValidator('param', z.object({ role_id: z.string() })),
    sValidator('json', V1EmployeeRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', z.object({ location_id: z.string(), order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', z.object({ location_id: z.string(), order_id: z.string() })),
    sValidator('json', V1UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batch_token: z.string().exactOptional(),
        include_partial: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    sValidator('param', z.object({ location_id: z.string(), payment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator('json', V1CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    sValidator('param', z.object({ location_id: z.string() })),
    sValidator(
      'query',
      z.object({
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    sValidator('param', z.object({ location_id: z.string(), settlement_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

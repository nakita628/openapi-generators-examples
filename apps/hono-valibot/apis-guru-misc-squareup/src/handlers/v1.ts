import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          order: v.string(),
          begin_updated_at: v.string(),
          end_updated_at: v.string(),
          begin_created_at: v.string(),
          end_created_at: v.string(),
          status: v.string(),
          external_id: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          batch_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/employees', sValidator('json', V1EmployeeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/employees/:employee_id',
    sValidator('param', v.object({ employee_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    sValidator('param', v.object({ employee_id: v.string() })),
    sValidator('json', V1EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          batch_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/roles', sValidator('json', V1EmployeeRoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/me/roles/:role_id', sValidator('param', v.object({ role_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/me/roles/:role_id',
    sValidator('param', v.object({ role_id: v.string() })),
    sValidator('json', V1EmployeeRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          batch_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', v.object({ location_id: v.string(), order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', v.object({ location_id: v.string(), order_id: v.string() })),
    sValidator('json', V1UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.string(),
          begin_time: v.string(),
          end_time: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          batch_token: v.string(),
          include_partial: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    sValidator('param', v.object({ location_id: v.string(), payment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.string(),
          begin_time: v.string(),
          end_time: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          batch_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator('json', V1CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    sValidator('param', v.object({ location_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          order: v.string(),
          begin_time: v.string(),
          end_time: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.string(),
          batch_token: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    sValidator('param', v.object({ location_id: v.string(), settlement_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

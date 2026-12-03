import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'order?': 'string',
        'begin_updated_at?': 'string',
        'end_updated_at?': 'string',
        'begin_created_at?': 'string',
        'end_created_at?': 'string',
        'status?': 'string',
        'external_id?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batch_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/employees', sValidator('json', V1EmployeeSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/employees/:employee_id',
    sValidator('param', type({ employee_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    sValidator('param', type({ employee_id: 'string' })),
    sValidator('json', V1EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    sValidator(
      'query',
      type({
        'order?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batch_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/me/roles', sValidator('json', V1EmployeeRoleSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/me/roles/:role_id', sValidator('param', type({ role_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/me/roles/:role_id',
    sValidator('param', type({ role_id: 'string' })),
    sValidator('json', V1EmployeeRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'order?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batch_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', type({ location_id: 'string', order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    sValidator('param', type({ location_id: 'string', order_id: 'string' })),
    sValidator('json', V1UpdateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batch_token?': 'string',
        'include_partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    sValidator('param', type({ location_id: 'string', payment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'batch_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    sValidator('param', type({ location_id: 'string' })),
    sValidator('json', V1CreateRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    sValidator('param', type({ location_id: 'string' })),
    sValidator(
      'query',
      type({
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
        'batch_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    sValidator('param', type({ location_id: 'string', settlement_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

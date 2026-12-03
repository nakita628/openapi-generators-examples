import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreatePortingOrderSchema,
  CreatePortingOrderCommentSchema,
  PortingOrderTypeSchema,
  PortingOrdersExceptionTypeSchema,
  UpdatePortingOrderSchema,
} from '../components'

export const portingOrdersHandler = new Hono()
  .get(
    '/porting_orders',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'include_phone_numbers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[status]?': type({
          'details?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(PortingOrdersExceptionTypeSchema).array(),
            )
            .describe("A list of 0 or more details about this porting order's status"),
          'value?': type(
            "'draft' | 'in-process' | 'submitted' | 'exception' | 'foc-date-confirmed' | 'ported' | 'canceled' | 'cancel-pending'",
          ).describe('The current status of the porting order'),
        }).describe('Porting order status'),
        'filter[customer_reference]?': 'string',
        'filter[phone_numbers][country_code]?': 'string',
        'filter[phone_numbers][carrier_name]?': 'string',
        'filter[misc][type]?': PortingOrderTypeSchema,
        'filter[end_user][admin][entity_name]?': 'string',
        'filter[end_user][admin][auth_person_name]?': 'string',
        'filter[activation_settings][fast_port_eligible]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[activation_settings][foc_datetime_requested][gt]?': 'string',
        'filter[activation_settings][foc_datetime_requested][lt]?': 'string',
        'sort?':
          "'created_at' | '-created_at' | 'activation_settings.foc_datetime_requested' | '-activation_settings.foc_datetime_requested'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/porting_orders', sValidator('json', CreatePortingOrderSchema), (c) => { throw new Error('Not implemented') })
  .get('/porting_orders/exception_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/porting_orders/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_phone_numbers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/porting_orders/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/porting_orders/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdatePortingOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/activate',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/cancel',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/confirm',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs/:activationJobId',
    sValidator('param', type({ id: 'string.uuid', activationJobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/comments',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CreatePortingOrderCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/loa_template',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        include_phone_numbers: z.stringbool().default(true).exactOptional(),
        'filter[status]': z
          .object({
            details: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PortingOrdersExceptionTypeSchema),
              )
              .meta({
                description: "A list of 0 or more details about this porting order's status",
              })
              .exactOptional(),
            value: z
              .enum([
                'draft',
                'in-process',
                'submitted',
                'exception',
                'foc-date-confirmed',
                'ported',
                'canceled',
                'cancel-pending',
              ])
              .meta({
                description: 'The current status of the porting order',
                examples: ['ported'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Porting order status' })
          .exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[phone_numbers][country_code]': z.string().exactOptional(),
        'filter[phone_numbers][carrier_name]': z.string().exactOptional(),
        'filter[misc][type]': PortingOrderTypeSchema.exactOptional(),
        'filter[end_user][admin][entity_name]': z.string().exactOptional(),
        'filter[end_user][admin][auth_person_name]': z.string().exactOptional(),
        'filter[activation_settings][fast_port_eligible]': z.stringbool().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][gt]': z.string().exactOptional(),
        'filter[activation_settings][foc_datetime_requested][lt]': z.string().exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'activation_settings.foc_datetime_requested',
            '-activation_settings.foc_datetime_requested',
          ])
          .meta({ examples: ['created_at'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/porting_orders', sValidator('json', CreatePortingOrderSchema), (c) => { throw new Error('Not implemented') })
  .get('/porting_orders/exception_types', (c) => { throw new Error('Not implemented') })
  .get(
    '/porting_orders/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({ include_phone_numbers: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/porting_orders/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/porting_orders/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdatePortingOrderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/activate',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/cancel',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/actions/confirm',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/activation_jobs/:activationJobId',
    sValidator('param', z.object({ id: z.uuid(), activationJobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/porting_orders/:id/comments',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CreatePortingOrderCommentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/porting_orders/:id/loa_template',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )

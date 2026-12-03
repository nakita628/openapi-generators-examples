import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DateFilterSchema,
  BgIdSchema,
  BillingGroupBaseSchema,
  BillingGroupEditableSchema,
} from '../components'

export const billingGroupsHandler = new Hono()
  .get('/billing_groups/:bg_id', sValidator('param', type({ bg_id: BgIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/billing_groups/:bg_id',
    sValidator('param', type({ bg_id: BgIdSchema })),
    sValidator('json', BillingGroupBaseSchema),
    sValidator('form', BillingGroupBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billing_groups',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'date_modified?': DateFilterSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'date_modified?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing_groups',
    sValidator('json', BillingGroupEditableSchema),
    sValidator('form', BillingGroupEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )

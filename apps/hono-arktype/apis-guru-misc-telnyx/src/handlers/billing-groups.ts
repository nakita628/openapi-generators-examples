import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NewBillingGroupSchema, UpdateBillingGroupSchema } from '../components'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups',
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
  .post('/billing_groups', sValidator('json', NewBillingGroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/billing_groups/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/billing_groups/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/billing_groups/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateBillingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )

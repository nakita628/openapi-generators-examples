import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const simCardGroupActionsHandler = new Hono()
  .get(
    '/sim_card_group_actions',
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
        'filter[sim_card_group_id]?': 'string.uuid',
        'filter[status]?': "'in-progress' | 'completed' | 'failed'",
        'filter[type]?': "'set_private_wireless_gateway' | 'remove_private_wireless_gateway'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sim_card_group_actions/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })

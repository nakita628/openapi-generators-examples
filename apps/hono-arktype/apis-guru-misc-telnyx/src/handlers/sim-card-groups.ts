import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SIMCardGroupCreateSchema, SIMCardGroupPatchSchema } from '../components'

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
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
        'filter[name]?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim_card_groups', sValidator('json', SIMCardGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/sim_card_groups/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/sim_card_groups/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sim_card_groups/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', SIMCardGroupPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        private_wireless_gateway_id: type('string.uuid').describe(
          'The identification of the related Private Wireless Gateway resource.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

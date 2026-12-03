import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MobileOperatorNetworkPreferencesRequestSchema, SIMCardSchema } from '../components'

export const simCardsHandler = new Hono()
  .get(
    '/sim_cards',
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
        'include_sim_card_group?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'filter[sim_card_group_id]?': 'string.uuid',
        'filter[tags]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter[iccid]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/actions/validate_registration_codes',
    sValidator(
      'json',
      type({ 'registration_codes?': 'string[]' }).describe(
        'The object containing the Array of SIM card registration codes.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_sim_card_group?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sim_cards/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sim_cards/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', SIMCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/disable',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/enable',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/set_standby',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_ota_updates?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'mobile_operator_networks_preferences?': type(MobileOperatorNetworkPreferencesRequestSchema)
          .array()
          .describe(
            'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/network_preferences',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/public_ip',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/wireless_connectivity_logs',
    sValidator('param', type({ sim_card_id: 'string.uuid' })),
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

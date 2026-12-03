import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner_settings/new_relic',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner_settings/new_relic',
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    sValidator(
      'json',
      type({
        'enable_subuser_statistics?': type('boolean').describe(
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
        ),
        'enabled?': type('boolean').describe('Indicates if this partner setting is enabled.'),
        'license_key?': type('string').describe('The license key for your New Relic account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

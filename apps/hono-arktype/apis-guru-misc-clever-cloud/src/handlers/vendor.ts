import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post('/vendor//addons', (c) => { throw new Error('Not implemented') })
  .get(
    '/vendor//apps/:addonId/logscollector',
    sValidator('param', type({ addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vendor/apps/:addonId', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put('/vendor/apps/:addonId', sValidator('param', type({ addonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/vendor/apps/:addonId/consumptions',
    sValidator('param', type({ addonId: 'string' })),
    sValidator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    sValidator('param', type({ addonId: 'string' })),
    sValidator('query', type({ 'plan_id?': 'string', 'region?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post('/vendor//addons', (c) => { throw new Error('Not implemented') })
  .get(
    '/vendor//apps/:addonId/logscollector',
    sValidator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vendor/apps/:addonId', sValidator('param', v.object({ addonId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/vendor/apps/:addonId', sValidator('param', v.object({ addonId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/vendor/apps/:addonId/consumptions',
    sValidator('param', v.object({ addonId: v.string() })),
    sValidator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    sValidator('param', v.object({ addonId: v.string() })),
    sValidator('query', v.partial(v.object({ plan_id: v.string(), region: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )

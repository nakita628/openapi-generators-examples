import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post('/vendor//addons', (c) => { throw new Error('Not implemented') })
  .get(
    '/vendor//apps/:addonId/logscollector',
    sValidator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/vendor/apps/:addonId', sValidator('param', z.object({ addonId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put('/vendor/apps/:addonId', sValidator('param', z.object({ addonId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/vendor/apps/:addonId/consumptions',
    sValidator('param', z.object({ addonId: z.string() })),
    sValidator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    sValidator('param', z.object({ addonId: z.string() })),
    sValidator(
      'query',
      z.object({ plan_id: z.string().exactOptional(), region: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

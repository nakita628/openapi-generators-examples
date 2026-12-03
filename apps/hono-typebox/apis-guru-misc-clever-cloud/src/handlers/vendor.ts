import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post('/vendor//addons', (c) => { throw new Error('Not implemented') })
  .get(
    '/vendor//apps/:addonId/logscollector',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps/:addonId',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    tbValidator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    tbValidator('param', Type.Object({ addonId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ plan_id: Type.Optional(Type.String()), region: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApplicationSchema, WannabeAddonBillingSchema } from '../components'

export const vendorHandler = new Hono()
  .post(
    '/vendor//addons',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'addons', 'vendor'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor//apps/:addonId/logscollector',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    describeRoute({
      operationId: 'getVendorApps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ApplicationSchema)) } },
          description: 'listApps',
        },
      },
      tags: ['all', 'vendor'],
    }),
    validator(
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
  .get(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'getVendorAppsAddonId',
      responses: { '200': { description: 'getApplicationInfo' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'putVendorAppsAddonId',
      responses: { '200': { description: 'editApplicationConfiguration' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', v.object({ addonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    describeRoute({
      operationId: 'postVendorBillingOwnerId',
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', v.object({ addonId: v.string() })),
    validator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', v.object({ addonId: v.string() })),
    validator('query', v.partial(v.object({ plan_id: v.string(), region: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )

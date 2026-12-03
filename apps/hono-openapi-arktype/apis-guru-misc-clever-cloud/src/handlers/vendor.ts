import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    describeRoute({
      operationId: 'getVendorApps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ApplicationSchema).array()) } },
          description: 'listApps',
        },
      },
      tags: ['all', 'vendor'],
    }),
    validator(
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
  .get(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'getVendorAppsAddonId',
      responses: { '200': { description: 'getApplicationInfo' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', type({ addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'putVendorAppsAddonId',
      responses: { '200': { description: 'editApplicationConfiguration' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', type({ addonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    describeRoute({
      operationId: 'postVendorBillingOwnerId',
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', type({ addonId: 'string' })),
    validator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', type({ addonId: 'string' })),
    validator('query', type({ 'plan_id?': 'string', 'region?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

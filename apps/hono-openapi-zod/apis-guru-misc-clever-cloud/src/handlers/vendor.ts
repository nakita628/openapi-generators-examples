import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    describeRoute({
      operationId: 'getVendorApps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApplicationSchema)) } },
          description: 'listApps',
        },
      },
      tags: ['all', 'vendor'],
    }),
    validator(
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
  .get(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'getVendorAppsAddonId',
      responses: { '200': { description: 'getApplicationInfo' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'putVendorAppsAddonId',
      responses: { '200': { description: 'editApplicationConfiguration' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    describeRoute({
      operationId: 'postVendorBillingOwnerId',
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', z.object({ addonId: z.string() })),
    validator('json', WannabeAddonBillingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', z.object({ addonId: z.string() })),
    validator(
      'query',
      z.object({ plan_id: z.string().exactOptional(), region: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

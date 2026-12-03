import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const maintenanceHandler = new Hono()
  .delete(
    '/maintenance/subscribers/:type',
    describeRoute({
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      operationId: 'deleteGCSubscribers',
      tags: ['Maintenance'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/analytics/:type',
    describeRoute({
      description: 'garbage collects (deletes) campaign analytics.',
      operationId: 'deleteCampaignAnalyticsByType',
      tags: ['Maintenance'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ type: z.string() })),
    validator('form', z.object({ before_date: z.iso.date().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance/subscriptions/unconfirmed',
    describeRoute({
      description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
      operationId: 'deleteUnconfirmedSubscriptions',
      tags: ['Maintenance'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }),
              ),
            },
          },
        },
      },
    }),
    validator('form', z.object({ before_date: z.iso.date().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ type: v.string() })),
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
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator('param', v.object({ type: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          before_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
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
                v.partial(
                  v.object({
                    data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          before_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

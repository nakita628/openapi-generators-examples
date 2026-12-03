import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              schema: resolver(type({ 'data?': type({ 'count?': 'number.integer' }) })),
            },
          },
        },
      },
    }),
    validator('param', type({ type: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('param', type({ type: 'string' })),
    validator(
      'form',
      type({
        'before_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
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
              schema: resolver(type({ 'data?': type({ 'count?': 'number.integer' }) })),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        'before_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

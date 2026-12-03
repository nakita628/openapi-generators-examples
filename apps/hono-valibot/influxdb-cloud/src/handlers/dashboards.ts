import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ViewSchema,
  CellUpdateSchema,
  CreateCellSchema,
  CellWithViewPropertiesSchema,
  CellsSchema,
  CreateDashboardRequestSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
} from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards/:dashboardID',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.literal('properties') }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('optional, when provided will replace the name')),
          description: v.pipe(
            v.string(),
            v.description('optional, when provided will replace the description'),
          ),
          cells: v.pipe(
            CellWithViewPropertiesSchema,
            v.description(
              'optional, when provided will replace all existing cells with the cells provided',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardID/cells',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CellsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/cells',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CreateCellSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/cells/:cellID',
    sValidator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID',
    sValidator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CellUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/cells/:cellID/view',
    sValidator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID/view',
    sValidator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/labels',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/labels',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/labels/:labelID',
    sValidator('param', v.object({ dashboardID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/members',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/members',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/members/:userID',
    sValidator('param', v.object({ userID: v.string(), dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/owners',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/owners',
    sValidator('param', v.object({ dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/owners/:userID',
    sValidator('param', v.object({ userID: v.string(), dashboardID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        descending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        owner: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

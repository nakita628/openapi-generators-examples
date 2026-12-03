import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AlertRuleSchema, TimeSchema, ForwarderSchema } from '../components'

export const analyticsHandler = new Hono()
  .get('/analytics/alerts/rules', (c) => { throw new Error('Not implemented') })
  .post('/analytics/alerts/rules', sValidator('json', AlertRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', type({ alertRuleName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', type({ alertRuleName: 'string' })),
    sValidator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', type({ alertRuleName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    sValidator('param', type({ alertRuleName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    sValidator('param', type({ alertRuleName: 'string', alertId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/metrics/:metricName',
    sValidator('param', type({ metricName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/dimensions', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    sValidator('param', type({ dimensionName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    sValidator(
      'query',
      type({
        'startTime?': TimeSchema,
        'endTime?': TimeSchema,
        'filter?': 'string',
        'orderBy?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeTotal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/events/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/analytics/forwarders', (c) => { throw new Error('Not implemented') })
  .post('/analytics/forwarders', sValidator('json', ForwarderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', type({ forwarderName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', type({ forwarderName: 'string' })),
    sValidator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', type({ forwarderName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    sValidator(
      'query',
      type({
        names: 'string',
        'startTime?': TimeSchema,
        'endTime?': TimeSchema,
        'resolution?': 'string',
        'filter?': 'string',
        'groupBy?': 'string',
        'seriesLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orderSeriesBy?': 'string',
        'dimensions?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

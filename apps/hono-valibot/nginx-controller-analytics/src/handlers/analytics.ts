import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AlertRuleSchema, TimeSchema, ForwarderSchema } from '../components'

export const analyticsHandler = new Hono()
  .get('/analytics/alerts/rules', (c) => { throw new Error('Not implemented') })
  .post('/analytics/alerts/rules', sValidator('json', AlertRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', v.object({ alertRuleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', v.object({ alertRuleName: v.string() })),
    sValidator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', v.object({ alertRuleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    sValidator('param', v.object({ alertRuleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    sValidator(
      'param',
      v.object({
        alertRuleName: v.string(),
        alertId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/metrics/:metricName',
    sValidator('param', v.object({ metricName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/dimensions', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    sValidator('param', v.object({ dimensionName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    sValidator(
      'query',
      v.object({
        startTime: v.optional(TimeSchema),
        endTime: v.optional(TimeSchema),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
            }),
          ),
        ),
        orderBy: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['name ASC,timestamp DESC'] })),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        pageToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1573653786'] }))),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ examples: [10], default: 100 }),
        ),
        includeTotal: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/forwarders', (c) => { throw new Error('Not implemented') })
  .post('/analytics/forwarders', sValidator('json', ForwarderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', v.object({ forwarderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', v.object({ forwarderName: v.string() })),
    sValidator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', v.object({ forwarderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    sValidator(
      'query',
      v.object({
        names: v.pipe(
          v.string(),
          v.metadata({
            examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
        ),
        startTime: v.optional(TimeSchema),
        endTime: v.optional(TimeSchema),
        resolution: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30s'] }))),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
        ),
        groupBy: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
        seriesLimit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [25] }),
          ),
        ),
        orderSeriesBy: v.pipe(
          v.optional(v.string(), 'SUM DESC'),
          v.metadata({ examples: ['MAX DESC'] }),
        ),
        dimensions: v.optional(v.pipe(v.string(), v.metadata({ examples: ['app,environment'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

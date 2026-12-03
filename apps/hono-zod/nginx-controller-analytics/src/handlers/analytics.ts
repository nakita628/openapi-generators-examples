import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AlertRuleSchema, TimeSchema, ForwarderSchema } from '../components'

export const analyticsHandler = new Hono()
  .get('/analytics/alerts/rules', (c) => { throw new Error('Not implemented') })
  .post('/analytics/alerts/rules', sValidator('json', AlertRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', z.object({ alertRuleName: z.string() })),
    sValidator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    sValidator('param', z.object({ alertRuleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    sValidator('param', z.object({ alertRuleName: z.string(), alertId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/metrics/:metricName',
    sValidator('param', z.object({ metricName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/dimensions', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    sValidator('param', z.object({ dimensionName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    sValidator(
      'query',
      z.object({
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        filter: z
          .string()
          .meta({
            examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
          })
          .exactOptional(),
        orderBy: z
          .string()
          .meta({ examples: ['name ASC,timestamp DESC'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ examples: ['1573653786'] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        includeTotal: z
          .stringbool()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/forwarders', (c) => { throw new Error('Not implemented') })
  .post('/analytics/forwarders', sValidator('json', ForwarderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', z.object({ forwarderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', z.object({ forwarderName: z.string() })),
    sValidator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', z.object({ forwarderName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    sValidator(
      'query',
      z.object({
        names: z
          .string()
          .meta({ examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'] }),
        startTime: TimeSchema.exactOptional(),
        endTime: TimeSchema.exactOptional(),
        resolution: z
          .string()
          .meta({ examples: ['30s'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          })
          .exactOptional(),
        groupBy: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
        seriesLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [25] })
          .exactOptional(),
        orderSeriesBy: z
          .string()
          .default('SUM DESC')
          .meta({ examples: ['MAX DESC'] })
          .exactOptional(),
        dimensions: z
          .string()
          .meta({ examples: ['app,environment'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

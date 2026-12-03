import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AlertRuleSchema, TimeSchema, ForwarderSchema } from '../components'

export const analyticsHandler = new Hono()
  .get('/analytics/alerts/rules', (c) => { throw new Error('Not implemented') })
  .post('/analytics/alerts/rules', tbValidator('json', AlertRuleSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    tbValidator('param', Type.Object({ alertRuleName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    tbValidator('param', Type.Object({ alertRuleName: Type.String() })),
    tbValidator('json', AlertRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    tbValidator('param', Type.Object({ alertRuleName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    tbValidator('param', Type.Object({ alertRuleName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    tbValidator(
      'param',
      Type.Object({ alertRuleName: Type.String(), alertId: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/metrics/:metricName',
    tbValidator('param', Type.Object({ metricName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/dimensions', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    tbValidator('param', Type.Object({ dimensionName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(TimeSchema),
        endTime: Type.Optional(TimeSchema),
        filter: Type.Optional(
          Type.String({
            examples: ["category IN ('agent','controller') AND level='debug' AND count > 100"],
          }),
        ),
        orderBy: Type.Optional(Type.String({ examples: ['name ASC,timestamp DESC'] })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String({ examples: ['1573653786'] })),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        includeTotal: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ examples: ['00112233-4455-6677-8899-aabbccddeeff'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/forwarders', (c) => { throw new Error('Not implemented') })
  .post('/analytics/forwarders', tbValidator('json', ForwarderSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/forwarders/:forwarderName',
    tbValidator('param', Type.Object({ forwarderName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    tbValidator('param', Type.Object({ forwarderName: Type.String() })),
    tbValidator('json', ForwarderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    tbValidator('param', Type.Object({ forwarderName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    tbValidator(
      'query',
      Type.Object({
        names: Type.String({
          examples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
        }),
        startTime: Type.Optional(TimeSchema),
        endTime: Type.Optional(TimeSchema),
        resolution: Type.Optional(Type.String({ examples: ['30s'] })),
        filter: Type.Optional(
          Type.String({
            examples: [
              "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
            ],
          }),
        ),
        groupBy: Type.Optional(Type.String({ examples: ['app,environment'] })),
        seriesLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderSeriesBy: Type.Optional(Type.String({ examples: ['MAX DESC'], default: 'SUM DESC' })),
        dimensions: Type.Optional(Type.String({ examples: ['app,environment'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AlertRuleSchema, TimeSchema, ForwarderSchema } from '../components'

export const analyticsHandler = new Hono()
  .get('/analytics/alerts/rules', (c) => { throw new Error('Not implemented') })
  .post(
    '/analytics/alerts/rules',
    sValidator('json', Schema.toStandardSchemaV1(AlertRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AlertRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/alerts/rules/:alertRuleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ alertRuleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/alerts/rules/:alertRuleName/alerts/:alertId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertRuleName: Schema.String,
          alertId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/metrics/:metricName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ metricName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/catalogs/dimensions', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/catalogs/dimensions/:dimensionName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dimensionName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "category IN ('agent','controller') AND level='debug' AND count > 100",
              ],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['name ASC,timestamp DESC'] }),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1573653786'] }),
          ),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [10] }),
          includeTotal: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/events/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['00112233-4455-6677-8899-aabbccddeeff'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/forwarders', (c) => { throw new Error('Not implemented') })
  .post(
    '/analytics/forwarders',
    sValidator('json', Schema.toStandardSchemaV1(ForwarderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ForwarderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/forwarders/:forwarderName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ forwarderName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          names: Schema.String.annotate({
            jsonSchemaExamples: ['AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)'],
          }),
          startTime: Schema.optionalKey(TimeSchema),
          endTime: Schema.optionalKey(TimeSchema),
          resolution: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['30s'] })),
          filter: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
              ],
            }),
          ),
          groupBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
          seriesLimit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [25] }),
          ),
          orderSeriesBy: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SUM DESC')),
          ).annotate({ jsonSchemaExamples: ['MAX DESC'] }),
          dimensions: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['app,environment'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

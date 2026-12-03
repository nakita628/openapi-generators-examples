import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AnalyticsEventSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleUpdateSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          name: Schema.String,
          n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/events',
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/analytics/flush', (c) => { throw new Error('Not implemented') })
  .get('/analytics/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ rule_tag: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/rules',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AnalyticsRuleCreateSchema, Schema.Array(AnalyticsRuleCreateSchema)]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules/:ruleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/rules/:ruleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AnalyticsRuleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

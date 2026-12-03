import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PublicTargetingTypeSchema, ReportTypeSchema } from '../components'

export const resourcesHandler = new Hono()
  .get('/resources/ad_account_countries', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/delivery_metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ report_type: Schema.optionalKey(ReportTypeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/resources/lead_form_questions', (c) => { throw new Error('Not implemented') })
  .get(
    '/resources/metrics_ready_state',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/interests/:interest_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interest_id: Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/targeting/:targeting_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ targeting_type: PublicTargetingTypeSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          client_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          oauth_signature: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(Schema.String.check(Schema.isPattern(/\d+/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

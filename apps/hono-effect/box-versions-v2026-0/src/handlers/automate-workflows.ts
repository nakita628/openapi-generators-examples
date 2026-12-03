import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AutomateWorkflowStartRequestSchema } from '../components'

export const automateWorkflowsHandler = new Hono()
  .get(
    '/automate_workflows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automate_workflows/:workflow_id/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutomateWorkflowStartRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

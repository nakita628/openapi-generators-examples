import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const workflowsStepFailedHandler = new Hono().get(
  '/workflows.stepFailed',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ workflow_step_execute_id: Schema.String, error: Schema.String }),
    ),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

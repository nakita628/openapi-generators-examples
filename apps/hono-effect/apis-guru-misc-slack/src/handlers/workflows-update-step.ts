import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const workflowsUpdateStepHandler = new Hono().get(
  '/workflows.updateStep',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        workflow_step_edit_id: Schema.String,
        inputs: Schema.optionalKey(Schema.String),
        outputs: Schema.optionalKey(Schema.String),
        step_name: Schema.optionalKey(Schema.String),
        step_image_url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

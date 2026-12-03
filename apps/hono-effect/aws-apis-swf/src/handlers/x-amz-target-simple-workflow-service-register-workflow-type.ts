import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RegisterWorkflowTypeInputSchema } from '../components'

export const xAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.RegisterWorkflowType',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('SimpleWorkflowService.RegisterWorkflowType'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(RegisterWorkflowTypeInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

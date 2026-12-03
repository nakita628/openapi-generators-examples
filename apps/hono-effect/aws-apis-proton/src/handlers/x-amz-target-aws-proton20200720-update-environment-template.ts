import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateEnvironmentTemplateInputSchema } from '../components'

export const xAmzTargetAwsProton20200720UpdateEnvironmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateEnvironmentTemplate',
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
        'x-amz-target': Schema.Literal('AwsProton20200720.UpdateEnvironmentTemplate'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateEnvironmentTemplateInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

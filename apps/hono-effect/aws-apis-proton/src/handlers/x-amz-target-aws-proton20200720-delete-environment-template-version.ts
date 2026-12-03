import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteEnvironmentTemplateVersionInputSchema } from '../components'

export const xAmzTargetAwsProton20200720DeleteEnvironmentTemplateVersionHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteEnvironmentTemplateVersion',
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
        'x-amz-target': Schema.Literal('AwsProton20200720.DeleteEnvironmentTemplateVersion'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DeleteEnvironmentTemplateVersionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

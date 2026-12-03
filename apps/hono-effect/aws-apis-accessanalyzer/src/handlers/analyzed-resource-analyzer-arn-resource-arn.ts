import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const analyzedResourceAnalyzerArnResourceArnHandler = new Hono().get(
  '/analyzed-resource#analyzerArn&resourceArn',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        analyzerArn: Schema.String.check(
          Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
        ),
        resourceArn: Schema.String.check(Schema.isPattern(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
      }),
    ),
  ),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

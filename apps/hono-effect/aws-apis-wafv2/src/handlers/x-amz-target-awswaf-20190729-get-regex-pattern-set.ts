import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetRegexPatternSetRequestSchema } from '../components'

export const xAmzTargetAwswaf20190729GetRegexPatternSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.GetRegexPatternSet'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetRegexPatternSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

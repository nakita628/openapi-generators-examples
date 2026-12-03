import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ClearQuerySuggestionsRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceClearQuerySuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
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
        'x-amz-target': Schema.Literal('AWSKendraFrontendService.ClearQuerySuggestions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ClearQuerySuggestionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetReservationCoverageRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetReservationCoverageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.GetReservationCoverage'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetReservationCoverageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

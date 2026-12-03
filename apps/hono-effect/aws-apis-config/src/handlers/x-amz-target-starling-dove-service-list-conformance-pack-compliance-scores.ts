import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListConformancePackComplianceScoresRequestSchema } from '../components'

export const xAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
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
          'x-amz-target': Schema.Literal('StarlingDoveService.ListConformancePackComplianceScores'),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListConformancePackComplianceScoresRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

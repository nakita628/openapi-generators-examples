import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListEventPredictionsRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeListEventPredictionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('AWSHawksNestServiceFacade.ListEventPredictions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListEventPredictionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListLabelingJobsForWorkteamRequestSchema } from '../components'

export const xAmzTargetSageMakerListLabelingJobsForWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobsForWorkteam',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('SageMaker.ListLabelingJobsForWorkteam'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ListLabelingJobsForWorkteamRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

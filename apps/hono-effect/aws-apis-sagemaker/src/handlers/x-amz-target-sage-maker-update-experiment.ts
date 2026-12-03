import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateExperimentRequestSchema } from '../components'

export const xAmzTargetSageMakerUpdateExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateExperiment',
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateExperiment'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateExperimentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

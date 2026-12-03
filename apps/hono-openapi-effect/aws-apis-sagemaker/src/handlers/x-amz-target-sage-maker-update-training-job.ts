import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  UpdateTrainingJobResponseSchema,
  UpdateTrainingJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
  describeRoute({
    operationId: 'UpdateTrainingJob',
    description:
      'Update a model training job to request a new Debugger profiling configuration or to change warm pool retention length.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateTrainingJobResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateTrainingJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateTrainingJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

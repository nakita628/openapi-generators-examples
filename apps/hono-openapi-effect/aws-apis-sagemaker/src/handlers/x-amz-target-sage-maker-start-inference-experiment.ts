import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  StartInferenceExperimentResponseSchema,
  StartInferenceExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerStartInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartInferenceExperiment',
  describeRoute({
    operationId: 'StartInferenceExperiment',
    description: 'Starts an inference experiment.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartInferenceExperimentResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('SageMaker.StartInferenceExperiment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartInferenceExperimentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

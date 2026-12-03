import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ConflictExceptionSchema,
  DeleteInferenceExperimentResponseSchema,
  DeleteInferenceExperimentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteInferenceExperimentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteInferenceExperiment',
  describeRoute({
    operationId: 'DeleteInferenceExperiment',
    description:
      '<p>Deletes an inference experiment.</p> <note> <p> This operation does not delete your endpoint, variants, or any underlying resources. This operation only deletes the metadata of your experiment. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteInferenceExperimentResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteInferenceExperiment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteInferenceExperimentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

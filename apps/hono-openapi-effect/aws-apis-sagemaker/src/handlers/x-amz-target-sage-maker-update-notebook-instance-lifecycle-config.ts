import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  UpdateNotebookInstanceLifecycleConfigOutputSchema,
  UpdateNotebookInstanceLifecycleConfigInputSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateNotebookInstanceLifecycleConfig',
  describeRoute({
    operationId: 'UpdateNotebookInstanceLifecycleConfig',
    description:
      'Updates a notebook instance lifecycle configuration created with the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateNotebookInstanceLifecycleConfig.html">CreateNotebookInstanceLifecycleConfig</a> API.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(UpdateNotebookInstanceLifecycleConfigOutputSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateNotebookInstanceLifecycleConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateNotebookInstanceLifecycleConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

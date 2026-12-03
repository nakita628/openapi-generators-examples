import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DeleteNotebookInstanceLifecycleConfigInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteNotebookInstanceLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteNotebookInstanceLifecycleConfig',
  describeRoute({
    operationId: 'DeleteNotebookInstanceLifecycleConfig',
    description: 'Deletes a notebook instance lifecycle configuration.',
    responses: { '200': { description: 'Success' } },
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteNotebookInstanceLifecycleConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteNotebookInstanceLifecycleConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

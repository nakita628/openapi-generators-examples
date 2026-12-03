import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  UpdateNotebookInstanceOutputSchema,
  UpdateNotebookInstanceInputSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateNotebookInstanceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateNotebookInstance',
  describeRoute({
    operationId: 'UpdateNotebookInstance',
    description:
      'Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateNotebookInstanceOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateNotebookInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateNotebookInstanceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)

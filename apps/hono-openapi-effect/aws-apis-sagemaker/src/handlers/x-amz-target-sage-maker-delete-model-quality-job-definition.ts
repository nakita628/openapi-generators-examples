import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceNotFoundSchema, DeleteModelQualityJobDefinitionRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelQualityJobDefinition',
  describeRoute({
    operationId: 'DeleteModelQualityJobDefinition',
    description: 'Deletes the secified model quality monitoring job definition.',
    responses: {
      '200': { description: 'Success' },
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteModelQualityJobDefinition'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteModelQualityJobDefinitionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

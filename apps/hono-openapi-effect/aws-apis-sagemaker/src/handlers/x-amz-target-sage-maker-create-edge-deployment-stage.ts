import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceLimitExceededSchema, CreateEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
  describeRoute({
    operationId: 'CreateEdgeDeploymentStage',
    description: 'Creates a new stage in an existing edge deployment plan.',
    responses: {
      '200': { description: 'Success' },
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
        'x-amz-target': Schema.Literal('SageMaker.CreateEdgeDeploymentStage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateEdgeDeploymentStageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceInUseSchema, DeleteEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
  describeRoute({
    operationId: 'DeleteEdgeDeploymentStage',
    description:
      'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceInUseSchema)) },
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteEdgeDeploymentStage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteEdgeDeploymentStageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStopEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
  describeRoute({
    operationId: 'StopEdgeDeploymentStage',
    description: 'Stops a stage in an edge deployment plan.',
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
        'x-amz-target': Schema.Literal('SageMaker.StopEdgeDeploymentStage'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopEdgeDeploymentStageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

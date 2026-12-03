import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceInUseSchema, DeleteEdgeDeploymentPlanRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
  describeRoute({
    operationId: 'DeleteEdgeDeploymentPlan',
    description:
      'Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan.',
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteEdgeDeploymentPlan'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteEdgeDeploymentPlanRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

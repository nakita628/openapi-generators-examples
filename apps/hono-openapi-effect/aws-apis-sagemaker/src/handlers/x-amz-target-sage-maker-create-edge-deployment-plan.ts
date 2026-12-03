import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceLimitExceededSchema,
  CreateEdgeDeploymentPlanResponseSchema,
  CreateEdgeDeploymentPlanRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
  describeRoute({
    operationId: 'CreateEdgeDeploymentPlan',
    description:
      'Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateEdgeDeploymentPlanResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.CreateEdgeDeploymentPlan'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateEdgeDeploymentPlanRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

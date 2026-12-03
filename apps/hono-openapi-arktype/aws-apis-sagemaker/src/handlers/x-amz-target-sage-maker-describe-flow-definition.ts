import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeFlowDefinitionResponseSchema,
  DescribeFlowDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeFlowDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeFlowDefinition',
  describeRoute({
    operationId: 'DescribeFlowDefinition',
    description: 'Returns information about the specified flow definition.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFlowDefinitionResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeFlowDefinition'",
    }),
  ),
  validator('json', DescribeFlowDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

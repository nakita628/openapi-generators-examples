import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeModelExplainabilityJobDefinitionResponseSchema,
  DescribeModelExplainabilityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelExplainabilityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelExplainabilityJobDefinition',
  describeRoute({
    operationId: 'DescribeModelExplainabilityJobDefinition',
    description: 'Returns a description of a model explainability job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeModelExplainabilityJobDefinitionResponseSchema),
          },
        },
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
      'x-amz-target': "'SageMaker.DescribeModelExplainabilityJobDefinition'",
    }),
  ),
  validator('json', DescribeModelExplainabilityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

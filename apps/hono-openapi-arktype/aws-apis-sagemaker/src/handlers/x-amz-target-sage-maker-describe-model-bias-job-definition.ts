import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeModelBiasJobDefinitionResponseSchema,
  DescribeModelBiasJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelBiasJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelBiasJobDefinition',
  describeRoute({
    operationId: 'DescribeModelBiasJobDefinition',
    description: 'Returns a description of a model bias job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeModelBiasJobDefinitionResponseSchema) },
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
      'x-amz-target': "'SageMaker.DescribeModelBiasJobDefinition'",
    }),
  ),
  validator('json', DescribeModelBiasJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

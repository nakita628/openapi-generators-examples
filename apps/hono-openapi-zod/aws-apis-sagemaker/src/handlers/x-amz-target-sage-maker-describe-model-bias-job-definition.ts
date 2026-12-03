import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeModelBiasJobDefinition'),
    }),
  ),
  validator('json', DescribeModelBiasJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

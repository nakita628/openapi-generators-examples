import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeModelQualityJobDefinitionResponseSchema,
  DescribeModelQualityJobDefinitionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelQualityJobDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelQualityJobDefinition',
  describeRoute({
    operationId: 'DescribeModelQualityJobDefinition',
    description: 'Returns a description of a model quality job definition.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeModelQualityJobDefinitionResponseSchema) },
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
      'x-amz-target': z.literal('SageMaker.DescribeModelQualityJobDefinition'),
    }),
  ),
  validator('json', DescribeModelQualityJobDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

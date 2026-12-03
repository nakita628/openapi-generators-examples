import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeAlgorithmOutputSchema, DescribeAlgorithmInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAlgorithm',
  describeRoute({
    operationId: 'DescribeAlgorithm',
    description: 'Returns a description of the specified algorithm that is in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAlgorithmOutputSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeAlgorithm'),
    }),
  ),
  validator('json', DescribeAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)

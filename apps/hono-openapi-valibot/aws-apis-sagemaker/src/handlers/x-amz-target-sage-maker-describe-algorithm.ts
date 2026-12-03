import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeAlgorithm'),
    }),
  ),
  validator('json', DescribeAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)

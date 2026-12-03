import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeAlgorithm'",
    }),
  ),
  validator('json', DescribeAlgorithmInputSchema),
  (c) => { throw new Error('Not implemented') },
)

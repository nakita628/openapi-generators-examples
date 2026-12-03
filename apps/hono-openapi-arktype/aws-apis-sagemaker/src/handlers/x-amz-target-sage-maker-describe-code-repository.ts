import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DescribeCodeRepositoryOutputSchema,
  DescribeCodeRepositoryInputSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeCodeRepository',
  describeRoute({
    operationId: 'DescribeCodeRepository',
    description: 'Gets details about the specified Git repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeCodeRepositoryOutputSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeCodeRepository'",
    }),
  ),
  validator('json', DescribeCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)

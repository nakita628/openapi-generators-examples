import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeCodeRepository'),
    }),
  ),
  validator('json', DescribeCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeCodeRepository'),
    }),
  ),
  validator('json', DescribeCodeRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)

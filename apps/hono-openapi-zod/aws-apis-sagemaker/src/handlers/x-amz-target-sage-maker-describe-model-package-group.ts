import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DescribeModelPackageGroupOutputSchema,
  DescribeModelPackageGroupInputSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelPackageGroup',
  describeRoute({
    operationId: 'DescribeModelPackageGroup',
    description: 'Gets a description for the specified model group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeModelPackageGroupOutputSchema) },
        },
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
      'x-amz-target': z.literal('SageMaker.DescribeModelPackageGroup'),
    }),
  ),
  validator('json', DescribeModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BatchDescribeModelPackageOutputSchema,
  BatchDescribeModelPackageInputSchema,
} from '../components'

export const xAmzTargetSageMakerBatchDescribeModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.BatchDescribeModelPackage',
  describeRoute({
    operationId: 'BatchDescribeModelPackage',
    description: 'This action batch describes a list of versioned model packages',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchDescribeModelPackageOutputSchema) },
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
      'x-amz-target': z.literal('SageMaker.BatchDescribeModelPackage'),
    }),
  ),
  validator('json', BatchDescribeModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

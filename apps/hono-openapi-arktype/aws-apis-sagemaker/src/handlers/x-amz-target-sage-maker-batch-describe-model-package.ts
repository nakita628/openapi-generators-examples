import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.BatchDescribeModelPackage'",
    }),
  ),
  validator('json', BatchDescribeModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

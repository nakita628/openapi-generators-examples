import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeModelPackageOutputSchema, DescribeModelPackageInputSchema } from '../components'

export const xAmzTargetSageMakerDescribeModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelPackage',
  describeRoute({
    operationId: 'DescribeModelPackage',
    description:
      '<p>Returns a description of the specified model package, which is used to create SageMaker models or list them on Amazon Web Services Marketplace.</p> <p>To create models in SageMaker, buyers can subscribe to model packages listed on Amazon Web Services Marketplace.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeModelPackageOutputSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeModelPackage'),
    }),
  ),
  validator('json', DescribeModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

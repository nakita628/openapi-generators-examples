import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeModelPackage'),
    }),
  ),
  validator('json', DescribeModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

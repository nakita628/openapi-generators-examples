import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeModelPackageGroup'",
    }),
  ),
  validator('json', DescribeModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)

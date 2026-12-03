import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceLimitExceededSchema,
  CreateModelPackageGroupOutputSchema,
  CreateModelPackageGroupInputSchema,
} from '../components'

export const xAmzTargetSageMakerCreateModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateModelPackageGroup',
  describeRoute({
    operationId: 'CreateModelPackageGroup',
    description: 'Creates a model group. A model group contains a group of model versions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateModelPackageGroupOutputSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': z.literal('SageMaker.CreateModelPackageGroup'),
    }),
  ),
  validator('json', CreateModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)

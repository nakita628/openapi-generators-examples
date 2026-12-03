import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UpdateModelPackageOutputSchema, UpdateModelPackageInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateModelPackage',
  describeRoute({
    operationId: 'UpdateModelPackage',
    description: 'Updates a versioned model.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateModelPackageOutputSchema) } },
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
      'x-amz-target': z.literal('SageMaker.UpdateModelPackage'),
    }),
  ),
  validator('json', UpdateModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

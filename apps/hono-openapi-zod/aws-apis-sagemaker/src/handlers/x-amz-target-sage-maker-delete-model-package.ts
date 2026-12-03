import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConflictExceptionSchema, DeleteModelPackageInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelPackageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackage',
  describeRoute({
    operationId: 'DeleteModelPackage',
    description:
      '<p>Deletes a model package.</p> <p>A model package is used to create SageMaker models or list on Amazon Web Services Marketplace. Buyers can subscribe to model packages listed on Amazon Web Services Marketplace to create models in SageMaker.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DeleteModelPackage'),
    }),
  ),
  validator('json', DeleteModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

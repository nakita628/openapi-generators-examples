import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteModelPackage'),
    }),
  ),
  validator('json', DeleteModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

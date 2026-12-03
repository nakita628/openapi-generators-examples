import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.UpdateModelPackage'),
    }),
  ),
  validator('json', UpdateModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

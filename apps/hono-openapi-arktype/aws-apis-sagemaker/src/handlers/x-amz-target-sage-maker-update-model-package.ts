import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdateModelPackage'",
    }),
  ),
  validator('json', UpdateModelPackageInputSchema),
  (c) => { throw new Error('Not implemented') },
)

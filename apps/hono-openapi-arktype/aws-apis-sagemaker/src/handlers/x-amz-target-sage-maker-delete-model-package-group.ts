import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConflictExceptionSchema, DeleteModelPackageGroupInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteModelPackageGroupHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteModelPackageGroup',
  describeRoute({
    operationId: 'DeleteModelPackageGroup',
    description: 'Deletes the specified model group.',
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteModelPackageGroup'",
    }),
  ),
  validator('json', DeleteModelPackageGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)

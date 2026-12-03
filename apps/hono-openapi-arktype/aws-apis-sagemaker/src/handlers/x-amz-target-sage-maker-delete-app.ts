import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, ResourceInUseSchema, DeleteAppRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteApp',
  describeRoute({
    operationId: 'DeleteApp',
    description: 'Used to stop and delete an app.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DeleteApp'",
    }),
  ),
  validator('json', DeleteAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

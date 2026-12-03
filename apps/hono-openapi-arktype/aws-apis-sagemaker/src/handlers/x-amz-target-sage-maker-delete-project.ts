import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConflictExceptionSchema, DeleteProjectInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteProject',
  describeRoute({
    operationId: 'DeleteProject',
    description: 'Delete the specified project.',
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
      'x-amz-target': "'SageMaker.DeleteProject'",
    }),
  ),
  validator('json', DeleteProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)

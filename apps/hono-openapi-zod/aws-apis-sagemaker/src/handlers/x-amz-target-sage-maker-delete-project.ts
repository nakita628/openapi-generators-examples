import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteProject'),
    }),
  ),
  validator('json', DeleteProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)

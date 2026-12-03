import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteProject'),
    }),
  ),
  validator('json', DeleteProjectInputSchema),
  (c) => { throw new Error('Not implemented') },
)

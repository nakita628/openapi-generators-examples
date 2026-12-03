import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, StopAutoMLJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopAutoMLJob',
  describeRoute({
    operationId: 'StopAutoMLJob',
    description: 'A method for forcing a running job to shut down.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.StopAutoMLJob'),
    }),
  ),
  validator('json', StopAutoMLJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

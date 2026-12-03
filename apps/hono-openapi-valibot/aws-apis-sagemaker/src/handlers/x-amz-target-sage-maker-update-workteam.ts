import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  UpdateWorkteamResponseSchema,
  UpdateWorkteamRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateWorkteam',
  describeRoute({
    operationId: 'UpdateWorkteam',
    description: 'Updates an existing work team with new member definitions or description.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateWorkteamResponseSchema) } },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': v.literal('SageMaker.UpdateWorkteam'),
    }),
  ),
  validator('json', UpdateWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

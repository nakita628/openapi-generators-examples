import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  DeleteWorkteamResponseSchema,
  DeleteWorkteamRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteWorkteam',
  describeRoute({
    operationId: 'DeleteWorkteam',
    description: "Deletes an existing work team. This operation can't be undone.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteWorkteamResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DeleteWorkteam'),
    }),
  ),
  validator('json', DeleteWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

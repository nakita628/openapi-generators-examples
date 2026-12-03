import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DeleteWorkteam'),
    }),
  ),
  validator('json', DeleteWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

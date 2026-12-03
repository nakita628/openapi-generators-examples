import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.UpdateWorkteam'",
    }),
  ),
  validator('json', UpdateWorkteamRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

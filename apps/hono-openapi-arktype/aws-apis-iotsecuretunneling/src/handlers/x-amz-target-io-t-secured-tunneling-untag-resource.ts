import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetIoTSecuredTunnelingUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=IoTSecuredTunneling.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description: 'Removes a tag from a resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'IoTSecuredTunneling.UntagResource'",
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

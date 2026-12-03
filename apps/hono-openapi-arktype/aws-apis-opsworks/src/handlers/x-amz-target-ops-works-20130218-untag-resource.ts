import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetOpsWorks20130218UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description: 'Removes tags from a specified stack or layer.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'OpsWorks_20130218.UntagResource'",
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

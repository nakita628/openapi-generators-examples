import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteConnectionResponseSchema,
  DeleteConnectionRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteConnection',
  describeRoute({
    operationId: 'DeleteConnection',
    description:
      'Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the <code>DeleteConnection</code> action fails.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteConnectionResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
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
      'x-amz-target': "'AppRunner.DeleteConnection'",
    }),
  ),
  validator('json', DeleteConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

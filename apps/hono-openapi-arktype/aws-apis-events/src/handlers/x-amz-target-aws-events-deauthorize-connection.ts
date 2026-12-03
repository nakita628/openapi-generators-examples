import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  DeauthorizeConnectionResponseSchema,
  DeauthorizeConnectionRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDeauthorizeConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
  describeRoute({
    operationId: 'DeauthorizeConnection',
    description:
      'Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeauthorizeConnectionResponseSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.DeauthorizeConnection'",
    }),
  ),
  validator('json', DeauthorizeConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateConnectionResponseSchema,
  CreateConnectionRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateConnection',
  describeRoute({
    operationId: 'CreateConnection',
    description:
      'Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateConnectionResponseSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.CreateConnection'",
    }),
  ),
  validator('json', CreateConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

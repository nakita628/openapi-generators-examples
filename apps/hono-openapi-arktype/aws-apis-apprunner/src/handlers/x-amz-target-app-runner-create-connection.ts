import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateConnectionResponseSchema,
  CreateConnectionRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateConnection',
  describeRoute({
    operationId: 'CreateConnection',
    description:
      '<p>Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services.</p> <p>A connection resource is needed to access GitHub repositories. GitHub requires a user interface approval process through the App Runner console before you can use the connection.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateConnectionResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      'x-amz-target': "'AppRunner.CreateConnection'",
    }),
  ),
  validator('json', CreateConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

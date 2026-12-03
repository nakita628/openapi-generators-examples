import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  UpdateApplicationResponseSchema,
  UpdateApplicationRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceUpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Updates the application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateApplicationResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'EC2WindowsBarleyService.UpdateApplication'",
    }),
  ),
  validator('json', UpdateApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

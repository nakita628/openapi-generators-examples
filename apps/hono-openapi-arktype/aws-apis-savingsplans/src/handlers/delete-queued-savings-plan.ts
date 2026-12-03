import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  DeleteQueuedSavingsPlanResponseSchema,
} from '../components'

export const deleteQueuedSavingsPlanHandler = new Hono().post(
  '/DeleteQueuedSavingsPlan',
  describeRoute({
    operationId: 'DeleteQueuedSavingsPlan',
    description: 'Deletes the queued purchase for the specified Savings Plan.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteQueuedSavingsPlanResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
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
    }),
  ),
  validator(
    'json',
    type({ savingsPlanId: type('string').describe('The ID of the Savings Plan.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)

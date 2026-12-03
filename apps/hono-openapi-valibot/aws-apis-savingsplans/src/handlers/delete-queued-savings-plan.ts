import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({ savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Elysia } from 'elysia'
import {
  DeleteQueuedSavingsPlanResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletequeuedsavingsplanModel } from './model'

export const deletequeuedsavingsplan = new Elysia()
  .model({
    DeleteQueuedSavingsPlanResponse: DeleteQueuedSavingsPlanResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteQueuedSavingsPlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletequeuedsavingsplanModel.DeleteQueuedSavingsPlanHeaders,
    body: DeletequeuedsavingsplanModel.DeleteQueuedSavingsPlanBody,
    response: {
      200: 'DeleteQueuedSavingsPlanResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description: 'Deletes the queued purchase for the specified Savings Plan.',
      operationId: 'DeleteQueuedSavingsPlan',
    },
  })

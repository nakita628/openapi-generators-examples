import { Elysia } from 'elysia'
import {
  CreateSavingsPlanResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SavingsPlanIdSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreatesavingsplanModel } from './model'

export const createsavingsplan = new Elysia()
  .model({
    CreateSavingsPlanResponse: CreateSavingsPlanResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SavingsPlanId: SavingsPlanIdSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/CreateSavingsPlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatesavingsplanModel.CreateSavingsPlanHeaders,
    body: CreatesavingsplanModel.CreateSavingsPlanBody,
    response: {
      200: 'CreateSavingsPlanResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
    },
    detail: { tags: [], description: 'Creates a Savings Plan.', operationId: 'CreateSavingsPlan' },
  })

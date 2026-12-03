import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ResultSchema,
  StorageOptimizerConfigSchema,
  StorageOptimizerConfigValueSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../../components/schemas'
import { UpdatetablestorageoptimizerModel } from './model'

export const updatetablestorageoptimizer = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Result: ResultSchema,
    StorageOptimizerConfig: StorageOptimizerConfigSchema,
    StorageOptimizerConfigValue: StorageOptimizerConfigValueSchema,
    UpdateTableStorageOptimizerResponse: UpdateTableStorageOptimizerResponseSchema,
  })
  .post('/UpdateTableStorageOptimizer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatetablestorageoptimizerModel.UpdateTableStorageOptimizerHeaders,
    body: UpdatetablestorageoptimizerModel.UpdateTableStorageOptimizerBody,
    response: {
      200: 'UpdateTableStorageOptimizerResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Updates the configuration of the storage optimizers for a table.',
      operationId: 'UpdateTableStorageOptimizer',
    },
  })

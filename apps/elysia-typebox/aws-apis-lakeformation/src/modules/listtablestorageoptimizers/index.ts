import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListTableStorageOptimizersResponseSchema,
  MessageStringSchema,
  OptimizerTypeSchema,
  StorageOptimizerSchema,
  StorageOptimizerConfigSchema,
  StorageOptimizerConfigValueSchema,
  StorageOptimizerListSchema,
  TokenSchema,
} from '../../components/schemas'
import { ListtablestorageoptimizersModel } from './model'

export const listtablestorageoptimizers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListTableStorageOptimizersResponse: ListTableStorageOptimizersResponseSchema,
    MessageString: MessageStringSchema,
    OptimizerType: OptimizerTypeSchema,
    StorageOptimizer: StorageOptimizerSchema,
    StorageOptimizerConfig: StorageOptimizerConfigSchema,
    StorageOptimizerConfigValue: StorageOptimizerConfigValueSchema,
    StorageOptimizerList: StorageOptimizerListSchema,
    Token: TokenSchema,
  })
  .post('/ListTableStorageOptimizers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListtablestorageoptimizersModel.ListTableStorageOptimizersQuery,
    headers: ListtablestorageoptimizersModel.ListTableStorageOptimizersHeaders,
    body: ListtablestorageoptimizersModel.ListTableStorageOptimizersBody,
    response: {
      200: 'ListTableStorageOptimizersResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Returns the configuration of all storage optimizers associated with a specified table.',
      operationId: 'ListTableStorageOptimizers',
    },
  })

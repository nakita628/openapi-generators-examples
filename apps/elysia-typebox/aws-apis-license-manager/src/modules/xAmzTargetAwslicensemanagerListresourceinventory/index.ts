import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BoxIntegerSchema,
  FailedDependencyExceptionSchema,
  FilterLimitExceededExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InventoryFilterSchema,
  InventoryFilterConditionSchema,
  InventoryFilterListSchema,
  ListResourceInventoryRequestSchema,
  ListResourceInventoryResponseSchema,
  RateLimitExceededExceptionSchema,
  ResourceInventorySchema,
  ResourceInventoryListSchema,
  ResourceTypeSchema,
  ServerInternalExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerListresourceinventoryModel } from './model'

export const xAmzTargetAwslicensemanagerListresourceinventory = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    BoxInteger: BoxIntegerSchema,
    FailedDependencyException: FailedDependencyExceptionSchema,
    FilterLimitExceededException: FilterLimitExceededExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InventoryFilter: InventoryFilterSchema,
    InventoryFilterCondition: InventoryFilterConditionSchema,
    InventoryFilterList: InventoryFilterListSchema,
    ListResourceInventoryRequest: ListResourceInventoryRequestSchema,
    ListResourceInventoryResponse: ListResourceInventoryResponseSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceInventory: ResourceInventorySchema,
    ResourceInventoryList: ResourceInventoryListSchema,
    ResourceType: ResourceTypeSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.ListResourceInventory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerListresourceinventoryModel.ListResourceInventoryHeaders,
    body: 'ListResourceInventoryRequest',
    response: {
      200: 'ListResourceInventoryResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'FilterLimitExceededException',
      483: 'FailedDependencyException',
      484: 'AuthorizationException',
      485: 'AccessDeniedException',
      486: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Lists resources managed using Systems Manager inventory.',
      operationId: 'ListResourceInventory',
    },
  })

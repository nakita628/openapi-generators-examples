import { Elysia, t } from 'elysia'
import {
  FunctionArnSchema,
  GetFunctionConcurrencyResponseSchema,
  GetProvisionedConcurrencyConfigResponseSchema,
  InvalidParameterValueExceptionSchema,
  ListProvisionedConcurrencyConfigsResponseSchema,
  NonNegativeIntegerSchema,
  PositiveIntegerSchema,
  ProvisionedConcurrencyConfigListSchema,
  ProvisionedConcurrencyConfigListItemSchema,
  ProvisionedConcurrencyConfigNotFoundExceptionSchema,
  ProvisionedConcurrencyStatusEnumSchema,
  PutProvisionedConcurrencyConfigResponseSchema,
  ReservedConcurrentExecutionsSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20190930Model } from './model'

export const _20190930 = new Elysia()
  .model({
    FunctionArn: FunctionArnSchema,
    GetFunctionConcurrencyResponse: GetFunctionConcurrencyResponseSchema,
    GetProvisionedConcurrencyConfigResponse: GetProvisionedConcurrencyConfigResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListProvisionedConcurrencyConfigsResponse: ListProvisionedConcurrencyConfigsResponseSchema,
    NonNegativeInteger: NonNegativeIntegerSchema,
    PositiveInteger: PositiveIntegerSchema,
    ProvisionedConcurrencyConfigList: ProvisionedConcurrencyConfigListSchema,
    ProvisionedConcurrencyConfigListItem: ProvisionedConcurrencyConfigListItemSchema,
    ProvisionedConcurrencyConfigNotFoundException:
      ProvisionedConcurrencyConfigNotFoundExceptionSchema,
    ProvisionedConcurrencyStatusEnum: ProvisionedConcurrencyStatusEnumSchema,
    PutProvisionedConcurrencyConfigResponse: PutProvisionedConcurrencyConfigResponseSchema,
    ReservedConcurrentExecutions: ReservedConcurrentExecutionsSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190930Model.GetProvisionedConcurrencyConfigParams,
      query: _20190930Model.GetProvisionedConcurrencyConfigQuery,
      headers: _20190930Model.GetProvisionedConcurrencyConfigHeaders,
      response: {
        200: 'GetProvisionedConcurrencyConfigResponse',
        480: 'InvalidParameterValueException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'ServiceException',
        484: 'ProvisionedConcurrencyConfigNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "Retrieves the provisioned concurrency configuration for a function's alias or version.",
        operationId: 'GetProvisionedConcurrencyConfig',
      },
    },
  )
  .put(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20190930Model.PutProvisionedConcurrencyConfigParams,
      query: _20190930Model.PutProvisionedConcurrencyConfigQuery,
      headers: _20190930Model.PutProvisionedConcurrencyConfigHeaders,
      body: _20190930Model.PutProvisionedConcurrencyConfigBody,
      response: {
        202: 'PutProvisionedConcurrencyConfigResponse',
        480: 'InvalidParameterValueException',
        481: 'ResourceNotFoundException',
        482: 'ResourceConflictException',
        483: 'TooManyRequestsException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description:
          "Adds a provisioned concurrency configuration to a function's alias or version.",
        operationId: 'PutProvisionedConcurrencyConfig',
      },
    },
  )
  .delete(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#Qualifier',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190930Model.DeleteProvisionedConcurrencyConfigParams,
      query: _20190930Model.DeleteProvisionedConcurrencyConfigQuery,
      headers: _20190930Model.DeleteProvisionedConcurrencyConfigHeaders,
      response: {
        204: t.Void(),
        480: 'InvalidParameterValueException',
        481: 'ResourceConflictException',
        482: 'ResourceNotFoundException',
        483: 'TooManyRequestsException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Deletes the provisioned concurrency configuration for a function.',
        operationId: 'DeleteProvisionedConcurrencyConfig',
      },
    },
  )
  .get('/2019-09-30/functions/:FunctionName/concurrency', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20190930Model.GetFunctionConcurrencyParams,
    headers: _20190930Model.GetFunctionConcurrencyHeaders,
    response: {
      200: 'GetFunctionConcurrencyResponse',
      480: 'InvalidParameterValueException',
      481: 'ResourceNotFoundException',
      482: 'TooManyRequestsException',
      483: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Returns details about the reserved concurrency configuration for a function. To set a concurrency limit for a function, use <a>PutFunctionConcurrency</a>.',
      operationId: 'GetFunctionConcurrency',
    },
  })
  .get(
    '/2019-09-30/functions/:FunctionName/provisioned-concurrency#List=ALL',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20190930Model.ListProvisionedConcurrencyConfigsParams,
      query: _20190930Model.ListProvisionedConcurrencyConfigsQuery,
      headers: _20190930Model.ListProvisionedConcurrencyConfigsHeaders,
      response: {
        200: 'ListProvisionedConcurrencyConfigsResponse',
        480: 'InvalidParameterValueException',
        481: 'ResourceNotFoundException',
        482: 'TooManyRequestsException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Retrieves a list of provisioned concurrency configurations for a function.',
        operationId: 'ListProvisionedConcurrencyConfigs',
      },
    },
  )

import { Elysia, t } from 'elysia'
import {
  AllowCredentialsSchema,
  AllowMethodsListSchema,
  AllowOriginsListSchema,
  CorsSchema,
  CreateFunctionUrlConfigResponseSchema,
  FunctionArnSchema,
  FunctionUrlSchema,
  FunctionUrlAuthTypeSchema,
  FunctionUrlConfigSchema,
  FunctionUrlConfigListSchema,
  GetFunctionUrlConfigResponseSchema,
  HeaderSchema,
  HeadersListSchema,
  InvalidParameterValueExceptionSchema,
  InvokeModeSchema,
  ListFunctionUrlConfigsResponseSchema,
  MaxAgeSchema,
  MethodSchema,
  OriginSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UpdateFunctionUrlConfigResponseSchema,
} from '../../components/schemas'
import { _20211031Model } from './model'

export const _20211031 = new Elysia()
  .model({
    AllowCredentials: AllowCredentialsSchema,
    AllowMethodsList: AllowMethodsListSchema,
    AllowOriginsList: AllowOriginsListSchema,
    Cors: CorsSchema,
    CreateFunctionUrlConfigResponse: CreateFunctionUrlConfigResponseSchema,
    FunctionArn: FunctionArnSchema,
    FunctionUrl: FunctionUrlSchema,
    FunctionUrlAuthType: FunctionUrlAuthTypeSchema,
    FunctionUrlConfig: FunctionUrlConfigSchema,
    FunctionUrlConfigList: FunctionUrlConfigListSchema,
    GetFunctionUrlConfigResponse: GetFunctionUrlConfigResponseSchema,
    Header: HeaderSchema,
    HeadersList: HeadersListSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvokeMode: InvokeModeSchema,
    ListFunctionUrlConfigsResponse: ListFunctionUrlConfigsResponseSchema,
    MaxAge: MaxAgeSchema,
    Method: MethodSchema,
    Origin: OriginSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateFunctionUrlConfigResponse: UpdateFunctionUrlConfigResponseSchema,
  })
  .get('/2021-10-31/functions/:FunctionName/url', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20211031Model.GetFunctionUrlConfigParams,
    query: _20211031Model.GetFunctionUrlConfigQuery,
    headers: _20211031Model.GetFunctionUrlConfigHeaders,
    response: {
      200: 'GetFunctionUrlConfigResponse',
      480: 'InvalidParameterValueException',
      481: 'ServiceException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns details about a Lambda function URL.',
      operationId: 'GetFunctionUrlConfig',
    },
  })
  .put('/2021-10-31/functions/:FunctionName/url', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20211031Model.UpdateFunctionUrlConfigParams,
    query: _20211031Model.UpdateFunctionUrlConfigQuery,
    headers: _20211031Model.UpdateFunctionUrlConfigHeaders,
    body: _20211031Model.UpdateFunctionUrlConfigBody,
    response: {
      200: 'UpdateFunctionUrlConfigResponse',
      480: 'ResourceConflictException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValueException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the configuration for a Lambda function URL.',
      operationId: 'UpdateFunctionUrlConfig',
    },
  })
  .post('/2021-10-31/functions/:FunctionName/url', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20211031Model.CreateFunctionUrlConfigParams,
    query: _20211031Model.CreateFunctionUrlConfigQuery,
    headers: _20211031Model.CreateFunctionUrlConfigHeaders,
    body: _20211031Model.CreateFunctionUrlConfigBody,
    response: {
      201: 'CreateFunctionUrlConfigResponse',
      480: 'ResourceConflictException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValueException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates a Lambda function URL with the specified configuration parameters. A function URL is a dedicated HTTP(S) endpoint that you can use to invoke your function.',
      operationId: 'CreateFunctionUrlConfig',
    },
  })
  .delete('/2021-10-31/functions/:FunctionName/url', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20211031Model.DeleteFunctionUrlConfigParams,
    query: _20211031Model.DeleteFunctionUrlConfigQuery,
    headers: _20211031Model.DeleteFunctionUrlConfigHeaders,
    response: {
      204: t.Void(),
      480: 'ResourceConflictException',
      481: 'ResourceNotFoundException',
      482: 'ServiceException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "Deletes a Lambda function URL. When you delete a function URL, you can't recover it. Creating a new function URL results in a different URL address.",
      operationId: 'DeleteFunctionUrlConfig',
    },
  })
  .get('/2021-10-31/functions/:FunctionName/urls', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: _20211031Model.ListFunctionUrlConfigsParams,
    query: _20211031Model.ListFunctionUrlConfigsQuery,
    headers: _20211031Model.ListFunctionUrlConfigsHeaders,
    response: {
      200: 'ListFunctionUrlConfigsResponse',
      480: 'InvalidParameterValueException',
      481: 'ServiceException',
      482: 'ResourceNotFoundException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of Lambda function URLs for the specified function.',
      operationId: 'ListFunctionUrlConfigs',
    },
  })

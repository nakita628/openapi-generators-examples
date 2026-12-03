import { Elysia } from 'elysia'
import {
  FunctionArnSchema,
  GetRuntimeManagementConfigResponseSchema,
  InvalidParameterValueExceptionSchema,
  NameSpacedFunctionArnSchema,
  PutRuntimeManagementConfigResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RuntimeVersionArnSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateRuntimeOnSchema,
} from '../../components/schemas'
import { _20210720Model } from './model'

export const _20210720 = new Elysia()
  .model({
    FunctionArn: FunctionArnSchema,
    GetRuntimeManagementConfigResponse: GetRuntimeManagementConfigResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NameSpacedFunctionArn: NameSpacedFunctionArnSchema,
    PutRuntimeManagementConfigResponse: PutRuntimeManagementConfigResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuntimeVersionArn: RuntimeVersionArnSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateRuntimeOn: UpdateRuntimeOnSchema,
  })
  .get(
    '/2021-07-20/functions/:FunctionName/runtime-management-config',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20210720Model.GetRuntimeManagementConfigParams,
      query: _20210720Model.GetRuntimeManagementConfigQuery,
      headers: _20210720Model.GetRuntimeManagementConfigHeaders,
      response: {
        200: 'GetRuntimeManagementConfigResponse',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParameterValueException',
        483: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the runtime management configuration for a function\'s version. If the runtime update mode is <b>Manual</b>, this includes the ARN of the runtime version and the runtime update mode. If the runtime update mode is <b>Auto</b> or <b>Function update</b>, this includes the runtime update mode and <code>null</code> is returned for the ARN. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html">Runtime updates</a>.',
        operationId: 'GetRuntimeManagementConfig',
      },
    },
  )
  .put(
    '/2021-07-20/functions/:FunctionName/runtime-management-config',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20210720Model.PutRuntimeManagementConfigParams,
      query: _20210720Model.PutRuntimeManagementConfigQuery,
      headers: _20210720Model.PutRuntimeManagementConfigHeaders,
      body: _20210720Model.PutRuntimeManagementConfigBody,
      response: {
        200: 'PutRuntimeManagementConfigResponse',
        480: 'ServiceException',
        481: 'ResourceNotFoundException',
        482: 'ResourceConflictException',
        483: 'InvalidParameterValueException',
        484: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          'Sets the runtime management configuration for a function\'s version. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html">Runtime updates</a>.',
        operationId: 'PutRuntimeManagementConfig',
      },
    },
  )

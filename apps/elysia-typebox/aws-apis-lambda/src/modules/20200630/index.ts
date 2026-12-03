import { Elysia, t } from 'elysia'
import {
  CodeSigningConfigArnSchema,
  CodeSigningConfigNotFoundExceptionSchema,
  FunctionNameSchema,
  GetFunctionCodeSigningConfigResponseSchema,
  InvalidParameterValueExceptionSchema,
  PutFunctionCodeSigningConfigResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { _20200630Model } from './model'

export const _20200630 = new Elysia()
  .model({
    CodeSigningConfigArn: CodeSigningConfigArnSchema,
    CodeSigningConfigNotFoundException: CodeSigningConfigNotFoundExceptionSchema,
    FunctionName: FunctionNameSchema,
    GetFunctionCodeSigningConfigResponse: GetFunctionCodeSigningConfigResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PutFunctionCodeSigningConfigResponse: PutFunctionCodeSigningConfigResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .get('/2020-06-30/functions/:FunctionName/code-signing-config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200630Model.GetFunctionCodeSigningConfigParams,
    headers: _20200630Model.GetFunctionCodeSigningConfigHeaders,
    response: {
      200: 'GetFunctionCodeSigningConfigResponse',
      480: 'InvalidParameterValueException',
      481: 'ResourceNotFoundException',
      482: 'ServiceException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns the code signing configuration for the specified function.',
      operationId: 'GetFunctionCodeSigningConfig',
    },
  })
  .put(
    '/2020-06-30/functions/:FunctionName/code-signing-config',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20200630Model.PutFunctionCodeSigningConfigParams,
      headers: _20200630Model.PutFunctionCodeSigningConfigHeaders,
      body: _20200630Model.PutFunctionCodeSigningConfigBody,
      response: {
        200: 'PutFunctionCodeSigningConfigResponse',
        480: 'ServiceException',
        481: 'InvalidParameterValueException',
        482: 'ResourceNotFoundException',
        483: 'TooManyRequestsException',
        484: 'ResourceConflictException',
        485: 'CodeSigningConfigNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Update the code signing configuration for the function. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. ',
        operationId: 'PutFunctionCodeSigningConfig',
      },
    },
  )
  .delete('/2020-06-30/functions/:FunctionName/code-signing-config', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200630Model.DeleteFunctionCodeSigningConfigParams,
    headers: _20200630Model.DeleteFunctionCodeSigningConfigHeaders,
    response: {
      204: t.Void(),
      480: 'InvalidParameterValueException',
      481: 'CodeSigningConfigNotFoundException',
      482: 'ResourceNotFoundException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
      485: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description: 'Removes the code signing configuration from the function.',
      operationId: 'DeleteFunctionCodeSigningConfig',
    },
  })

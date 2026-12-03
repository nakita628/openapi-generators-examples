import { Elysia } from 'elysia'
import {
  AllowedPublishersSchema,
  ArnSchema,
  CodeSigningConfigSchema,
  CodeSigningConfigArnSchema,
  CodeSigningConfigIdSchema,
  CodeSigningConfigListSchema,
  CodeSigningPoliciesSchema,
  CodeSigningPolicySchema,
  CreateCodeSigningConfigResponseSchema,
  DeleteCodeSigningConfigResponseSchema,
  DescriptionSchema,
  FunctionArnSchema,
  FunctionArnListSchema,
  GetCodeSigningConfigResponseSchema,
  InvalidParameterValueExceptionSchema,
  ListCodeSigningConfigsResponseSchema,
  ListFunctionsByCodeSigningConfigResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
  SigningProfileVersionArnsSchema,
  StringSchema,
  TimestampSchema,
  UpdateCodeSigningConfigResponseSchema,
} from '../../components/schemas'
import { _20200422Model } from './model'

export const _20200422 = new Elysia()
  .model({
    AllowedPublishers: AllowedPublishersSchema,
    Arn: ArnSchema,
    CodeSigningConfig: CodeSigningConfigSchema,
    CodeSigningConfigArn: CodeSigningConfigArnSchema,
    CodeSigningConfigId: CodeSigningConfigIdSchema,
    CodeSigningConfigList: CodeSigningConfigListSchema,
    CodeSigningPolicies: CodeSigningPoliciesSchema,
    CodeSigningPolicy: CodeSigningPolicySchema,
    CreateCodeSigningConfigResponse: CreateCodeSigningConfigResponseSchema,
    DeleteCodeSigningConfigResponse: DeleteCodeSigningConfigResponseSchema,
    Description: DescriptionSchema,
    FunctionArn: FunctionArnSchema,
    FunctionArnList: FunctionArnListSchema,
    GetCodeSigningConfigResponse: GetCodeSigningConfigResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListCodeSigningConfigsResponse: ListCodeSigningConfigsResponseSchema,
    ListFunctionsByCodeSigningConfigResponse: ListFunctionsByCodeSigningConfigResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    SigningProfileVersionArns: SigningProfileVersionArnsSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UpdateCodeSigningConfigResponse: UpdateCodeSigningConfigResponseSchema,
  })
  .get('/2020-04-22/code-signing-configs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20200422Model.ListCodeSigningConfigsQuery,
    headers: _20200422Model.ListCodeSigningConfigsHeaders,
    response: {
      200: 'ListCodeSigningConfigsResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuring-codesigning.html">code signing configurations</a>. A request returns up to 10,000 configurations per call. You can use the <code>MaxItems</code> parameter to return fewer configurations per call. ',
      operationId: 'ListCodeSigningConfigs',
    },
  })
  .post('/2020-04-22/code-signing-configs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: _20200422Model.CreateCodeSigningConfigHeaders,
    body: _20200422Model.CreateCodeSigningConfigBody,
    response: {
      201: 'CreateCodeSigningConfigResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
    },
    detail: {
      tags: [],
      description:
        'Creates a code signing configuration. A <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-codesigning.html">code signing configuration</a> defines a list of allowed signing profiles and defines the code-signing validation policy (action to be taken if deployment validation checks fail). ',
      operationId: 'CreateCodeSigningConfig',
    },
  })
  .get('/2020-04-22/code-signing-configs/:CodeSigningConfigArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200422Model.GetCodeSigningConfigParams,
    headers: _20200422Model.GetCodeSigningConfigHeaders,
    response: {
      200: 'GetCodeSigningConfigResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns information about the specified code signing configuration.',
      operationId: 'GetCodeSigningConfig',
    },
  })
  .put(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: _20200422Model.UpdateCodeSigningConfigParams,
      headers: _20200422Model.UpdateCodeSigningConfigHeaders,
      body: _20200422Model.UpdateCodeSigningConfigBody,
      response: {
        200: 'UpdateCodeSigningConfigResponse',
        480: 'ServiceException',
        481: 'InvalidParameterValueException',
        482: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Update the code signing configuration. Changes to the code signing configuration take effect the next time a user tries to deploy a code package to the function. ',
        operationId: 'UpdateCodeSigningConfig',
      },
    },
  )
  .delete('/2020-04-22/code-signing-configs/:CodeSigningConfigArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _20200422Model.DeleteCodeSigningConfigParams,
    headers: _20200422Model.DeleteCodeSigningConfigHeaders,
    response: {
      204: 'DeleteCodeSigningConfigResponse',
      480: 'ServiceException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the code signing configuration. You can delete the code signing configuration only if no function is using it. ',
      operationId: 'DeleteCodeSigningConfig',
    },
  })
  .get(
    '/2020-04-22/code-signing-configs/:CodeSigningConfigArn/functions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: _20200422Model.ListFunctionsByCodeSigningConfigParams,
      query: _20200422Model.ListFunctionsByCodeSigningConfigQuery,
      headers: _20200422Model.ListFunctionsByCodeSigningConfigHeaders,
      response: {
        200: 'ListFunctionsByCodeSigningConfigResponse',
        480: 'ServiceException',
        481: 'InvalidParameterValueException',
        482: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'List the functions that use the specified code signing configuration. You can use this method prior to deleting a code signing configuration, to verify that no functions are using it.',
        operationId: 'ListFunctionsByCodeSigningConfig',
      },
    },
  )

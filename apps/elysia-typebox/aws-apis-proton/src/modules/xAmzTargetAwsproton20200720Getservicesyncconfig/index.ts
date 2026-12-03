import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetServiceSyncConfigInputSchema,
  GetServiceSyncConfigOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  OpsFilePathSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceSyncConfigSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetservicesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Getservicesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetServiceSyncConfigInput: GetServiceSyncConfigInputSchema,
    GetServiceSyncConfigOutput: GetServiceSyncConfigOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    OpsFilePath: OpsFilePathSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceSyncConfig: ServiceSyncConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetservicesyncconfigModel.GetServiceSyncConfigHeaders,
    body: 'GetServiceSyncConfigInput',
    response: {
      200: 'GetServiceSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detailed information for the service sync configuration.',
      operationId: 'GetServiceSyncConfig',
    },
  })

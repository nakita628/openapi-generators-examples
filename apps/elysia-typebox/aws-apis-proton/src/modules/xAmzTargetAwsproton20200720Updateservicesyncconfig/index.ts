import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  OpsFilePathSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceSyncConfigSchema,
  ThrottlingExceptionSchema,
  UpdateServiceSyncConfigInputSchema,
  UpdateServiceSyncConfigOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateservicesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Updateservicesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    OpsFilePath: OpsFilePathSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceSyncConfig: ServiceSyncConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateServiceSyncConfigInput: UpdateServiceSyncConfigInputSchema,
    UpdateServiceSyncConfigOutput: UpdateServiceSyncConfigOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720UpdateservicesyncconfigModel.UpdateServiceSyncConfigHeaders,
    body: 'UpdateServiceSyncConfigInput',
    response: {
      200: 'UpdateServiceSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Update the Proton Ops config file.',
      operationId: 'UpdateServiceSyncConfig',
    },
  })

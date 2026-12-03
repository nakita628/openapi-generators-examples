import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteServiceSyncConfigInputSchema,
  DeleteServiceSyncConfigOutputSchema,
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
import { XAmzTargetAwsproton20200720DeleteservicesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Deleteservicesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteServiceSyncConfigInput: DeleteServiceSyncConfigInputSchema,
    DeleteServiceSyncConfigOutput: DeleteServiceSyncConfigOutputSchema,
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
  .post('/#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720DeleteservicesyncconfigModel.DeleteServiceSyncConfigHeaders,
    body: 'DeleteServiceSyncConfigInput',
    response: {
      200: 'DeleteServiceSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Delete the Proton Ops file.',
      operationId: 'DeleteServiceSyncConfig',
    },
  })

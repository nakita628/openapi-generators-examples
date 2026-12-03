import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateServiceSyncConfigInputSchema,
  CreateServiceSyncConfigOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  OpsFilePathSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceSyncConfigSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CreateservicesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Createservicesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateServiceSyncConfigInput: CreateServiceSyncConfigInputSchema,
    CreateServiceSyncConfigOutput: CreateServiceSyncConfigOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    OpsFilePath: OpsFilePathSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ServiceSyncConfig: ServiceSyncConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720CreateservicesyncconfigModel.CreateServiceSyncConfigHeaders,
    body: 'CreateServiceSyncConfigInput',
    response: {
      200: 'CreateServiceSyncConfigOutput',
      480: 'ServiceQuotaExceededException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Create the Proton Ops configuration file.',
      operationId: 'CreateServiceSyncConfig',
    },
  })

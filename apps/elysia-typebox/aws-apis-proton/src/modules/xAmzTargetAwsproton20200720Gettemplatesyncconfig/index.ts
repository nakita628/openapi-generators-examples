import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetTemplateSyncConfigInputSchema,
  GetTemplateSyncConfigOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  SubdirectorySchema,
  TemplateSyncConfigSchema,
  TemplateTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GettemplatesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Gettemplatesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetTemplateSyncConfigInput: GetTemplateSyncConfigInputSchema,
    GetTemplateSyncConfigOutput: GetTemplateSyncConfigOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Subdirectory: SubdirectorySchema,
    TemplateSyncConfig: TemplateSyncConfigSchema,
    TemplateType: TemplateTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GettemplatesyncconfigModel.GetTemplateSyncConfigHeaders,
    body: 'GetTemplateSyncConfigInput',
    response: {
      200: 'GetTemplateSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get detail data for a template sync configuration.',
      operationId: 'GetTemplateSyncConfig',
    },
  })

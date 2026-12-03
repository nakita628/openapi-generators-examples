import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteTemplateSyncConfigInputSchema,
  DeleteTemplateSyncConfigOutputSchema,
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
import { XAmzTargetAwsproton20200720DeletetemplatesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Deletetemplatesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteTemplateSyncConfigInput: DeleteTemplateSyncConfigInputSchema,
    DeleteTemplateSyncConfigOutput: DeleteTemplateSyncConfigOutputSchema,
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
  .post('/#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720DeletetemplatesyncconfigModel.DeleteTemplateSyncConfigHeaders,
    body: 'DeleteTemplateSyncConfigInput',
    response: {
      200: 'DeleteTemplateSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Delete a template sync configuration.',
      operationId: 'DeleteTemplateSyncConfig',
    },
  })

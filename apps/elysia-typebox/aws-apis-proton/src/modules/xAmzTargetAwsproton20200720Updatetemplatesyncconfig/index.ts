import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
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
  UpdateTemplateSyncConfigInputSchema,
  UpdateTemplateSyncConfigOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdatetemplatesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Updatetemplatesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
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
    UpdateTemplateSyncConfigInput: UpdateTemplateSyncConfigInputSchema,
    UpdateTemplateSyncConfigOutput: UpdateTemplateSyncConfigOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateTemplateSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720UpdatetemplatesyncconfigModel.UpdateTemplateSyncConfigHeaders,
    body: 'UpdateTemplateSyncConfigInput',
    response: {
      200: 'UpdateTemplateSyncConfigOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Update template sync configuration parameters, except for the <code>templateName</code> and <code>templateType</code>. Repository details (branch, name, and provider) should be of a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.',
      operationId: 'UpdateTemplateSyncConfig',
    },
  })

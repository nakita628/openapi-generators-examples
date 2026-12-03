import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateTemplateSyncConfigInputSchema,
  CreateTemplateSyncConfigOutputSchema,
  GitBranchNameSchema,
  InternalServerExceptionSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ResourceNameSchema,
  ServiceQuotaExceededExceptionSchema,
  SubdirectorySchema,
  TemplateSyncConfigSchema,
  TemplateTypeSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CreatetemplatesyncconfigModel } from './model'

export const xAmzTargetAwsproton20200720Createtemplatesyncconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateTemplateSyncConfigInput: CreateTemplateSyncConfigInputSchema,
    CreateTemplateSyncConfigOutput: CreateTemplateSyncConfigOutputSchema,
    GitBranchName: GitBranchNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ResourceName: ResourceNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Subdirectory: SubdirectorySchema,
    TemplateSyncConfig: TemplateSyncConfigSchema,
    TemplateType: TemplateTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720CreatetemplatesyncconfigModel.CreateTemplateSyncConfigHeaders,
    body: 'CreateTemplateSyncConfigInput',
    response: {
      200: 'CreateTemplateSyncConfigOutput',
      480: 'ServiceQuotaExceededException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Set up a template to create new template versions automatically by tracking a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>When a commit is pushed to your linked repository, Proton checks for changes to your repository template bundles. If it detects a template bundle change, a new major or minor version of its template is created, if the version doesn’t already exist. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'CreateTemplateSyncConfig',
    },
  })

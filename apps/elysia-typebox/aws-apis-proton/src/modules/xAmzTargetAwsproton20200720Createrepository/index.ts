import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateRepositoryInputSchema,
  CreateRepositoryOutputSchema,
  InternalServerExceptionSchema,
  RepositorySchema,
  RepositoryArnSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720CreaterepositoryModel } from './model'

export const xAmzTargetAwsproton20200720Createrepository = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateRepositoryInput: CreateRepositoryInputSchema,
    CreateRepositoryOutput: CreateRepositoryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    Repository: RepositorySchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.CreateRepository', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720CreaterepositoryModel.CreateRepositoryHeaders,
    body: 'CreateRepositoryInput',
    response: {
      200: 'CreateRepositoryOutput',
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
        '<p>Create and register a link to a repository. Proton uses the link to repeatedly access the repository, to either push to it (self-managed provisioning) or pull from it (template sync). You can share a linked repository across multiple resources (like environments using self-managed provisioning, or synced templates). When you create a repository link, Proton creates a <a href="https://docs.aws.amazon.com/proton/latest/userguide/using-service-linked-roles.html">service-linked role</a> for you.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a>, <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles">Template bundles</a>, and <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'CreateRepository',
    },
  })

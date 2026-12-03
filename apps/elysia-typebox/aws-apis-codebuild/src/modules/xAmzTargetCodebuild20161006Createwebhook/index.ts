import { Elysia } from 'elysia'
import {
  CreateWebhookInputSchema,
  CreateWebhookOutputSchema,
  FilterGroupSchema,
  FilterGroupsSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  OAuthProviderExceptionSchema,
  ProjectNameSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  WebhookSchema,
  WebhookBuildTypeSchema,
  WebhookFilterSchema,
  WebhookFilterTypeSchema,
  WrapperBooleanSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006CreatewebhookModel } from './model'

export const xAmzTargetCodebuild20161006Createwebhook = new Elysia()
  .model({
    CreateWebhookInput: CreateWebhookInputSchema,
    CreateWebhookOutput: CreateWebhookOutputSchema,
    FilterGroup: FilterGroupSchema,
    FilterGroups: FilterGroupsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    OAuthProviderException: OAuthProviderExceptionSchema,
    ProjectName: ProjectNameSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    Webhook: WebhookSchema,
    WebhookBuildType: WebhookBuildTypeSchema,
    WebhookFilter: WebhookFilterSchema,
    WebhookFilterType: WebhookFilterTypeSchema,
    WrapperBoolean: WrapperBooleanSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.CreateWebhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006CreatewebhookModel.CreateWebhookHeaders,
    body: 'CreateWebhookInput',
    response: {
      200: 'CreateWebhookOutput',
      480: 'InvalidInputException',
      481: 'OAuthProviderException',
      482: 'ResourceAlreadyExistsException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, enables CodeBuild to start rebuilding the source code every time a code change is pushed to the repository.</p> <important> <p>If you enable webhooks for an CodeBuild project, and the project is used as a build step in CodePipeline, then two identical builds are created for each commit. One build is triggered through webhooks, and one through CodePipeline. Because billing is on a per-build basis, you are billed for both builds. Therefore, if you are using CodePipeline, we recommend that you disable webhooks in CodeBuild. In the CodeBuild console, clear the Webhook box. For more information, see step 5 in <a href="https://docs.aws.amazon.com/codebuild/latest/userguide/change-project.html#change-project-console">Change a Build Project\'s Settings</a>.</p> </important>',
      operationId: 'CreateWebhook',
    },
  })

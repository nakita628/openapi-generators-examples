import { Elysia } from 'elysia'
import {
  BooleanSchema,
  FilterGroupSchema,
  FilterGroupsSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  OAuthProviderExceptionSchema,
  ProjectNameSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UpdateWebhookInputSchema,
  UpdateWebhookOutputSchema,
  WebhookSchema,
  WebhookBuildTypeSchema,
  WebhookFilterSchema,
  WebhookFilterTypeSchema,
  WrapperBooleanSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006UpdatewebhookModel } from './model'

export const xAmzTargetCodebuild20161006Updatewebhook = new Elysia()
  .model({
    Boolean: BooleanSchema,
    FilterGroup: FilterGroupSchema,
    FilterGroups: FilterGroupsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    OAuthProviderException: OAuthProviderExceptionSchema,
    ProjectName: ProjectNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UpdateWebhookInput: UpdateWebhookInputSchema,
    UpdateWebhookOutput: UpdateWebhookOutputSchema,
    Webhook: WebhookSchema,
    WebhookBuildType: WebhookBuildTypeSchema,
    WebhookFilter: WebhookFilterSchema,
    WebhookFilterType: WebhookFilterTypeSchema,
    WrapperBoolean: WrapperBooleanSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.UpdateWebhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006UpdatewebhookModel.UpdateWebhookHeaders,
    body: 'UpdateWebhookInput',
    response: {
      200: 'UpdateWebhookOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'OAuthProviderException',
    },
    detail: {
      tags: [],
      description:
        '<p> Updates the webhook associated with an CodeBuild build project. </p> <note> <p> If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. </p> </note>',
      operationId: 'UpdateWebhook',
    },
  })

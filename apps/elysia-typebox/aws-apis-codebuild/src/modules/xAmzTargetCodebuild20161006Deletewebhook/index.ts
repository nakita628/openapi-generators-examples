import { Elysia } from 'elysia'
import {
  DeleteWebhookInputSchema,
  DeleteWebhookOutputSchema,
  InvalidInputExceptionSchema,
  OAuthProviderExceptionSchema,
  ProjectNameSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeletewebhookModel } from './model'

export const xAmzTargetCodebuild20161006Deletewebhook = new Elysia()
  .model({
    DeleteWebhookInput: DeleteWebhookInputSchema,
    DeleteWebhookOutput: DeleteWebhookOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OAuthProviderException: OAuthProviderExceptionSchema,
    ProjectName: ProjectNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeletewebhookModel.DeleteWebhookHeaders,
    body: 'DeleteWebhookInput',
    response: {
      200: 'DeleteWebhookOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'OAuthProviderException',
    },
    detail: {
      tags: [],
      description:
        'For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository.',
      operationId: 'DeleteWebhook',
    },
  })

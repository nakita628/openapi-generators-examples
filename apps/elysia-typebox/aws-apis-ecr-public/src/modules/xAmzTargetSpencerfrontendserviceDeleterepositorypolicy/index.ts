import { Elysia } from 'elysia'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryPolicyNotFoundExceptionSchema,
  RepositoryPolicyTextSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDeleterepositorypolicyModel } from './model'

export const xAmzTargetSpencerfrontendserviceDeleterepositorypolicy = new Elysia()
  .model({
    DeleteRepositoryPolicyRequest: DeleteRepositoryPolicyRequestSchema,
    DeleteRepositoryPolicyResponse: DeleteRepositoryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    RepositoryPolicyNotFoundException: RepositoryPolicyNotFoundExceptionSchema,
    RepositoryPolicyText: RepositoryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.DeleteRepositoryPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSpencerfrontendserviceDeleterepositorypolicyModel.DeleteRepositoryPolicyHeaders,
    body: 'DeleteRepositoryPolicyRequest',
    response: {
      200: 'DeleteRepositoryPolicyResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'RepositoryPolicyNotFoundException',
      484: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description: "Deletes the repository policy that's associated with the specified repository.",
      operationId: 'DeleteRepositoryPolicy',
    },
  })

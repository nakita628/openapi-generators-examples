import { Elysia } from 'elysia'
import {
  GetRepositoryPolicyRequestSchema,
  GetRepositoryPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryPolicyNotFoundExceptionSchema,
  RepositoryPolicyTextSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceGetrepositorypolicyModel } from './model'

export const xAmzTargetSpencerfrontendserviceGetrepositorypolicy = new Elysia()
  .model({
    GetRepositoryPolicyRequest: GetRepositoryPolicyRequestSchema,
    GetRepositoryPolicyResponse: GetRepositoryPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    RepositoryPolicyNotFoundException: RepositoryPolicyNotFoundExceptionSchema,
    RepositoryPolicyText: RepositoryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.GetRepositoryPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceGetrepositorypolicyModel.GetRepositoryPolicyHeaders,
    body: 'GetRepositoryPolicyRequest',
    response: {
      200: 'GetRepositoryPolicyResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'RepositoryPolicyNotFoundException',
      484: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the repository policy for the specified repository.',
      operationId: 'GetRepositoryPolicy',
    },
  })

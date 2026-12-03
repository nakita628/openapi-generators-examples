import { Elysia } from 'elysia'
import {
  ForceFlagSchema,
  InvalidParameterExceptionSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  RepositoryPolicyTextSchema,
  ServerExceptionSchema,
  SetRepositoryPolicyRequestSchema,
  SetRepositoryPolicyResponseSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceSetrepositorypolicyModel } from './model'

export const xAmzTargetSpencerfrontendserviceSetrepositorypolicy = new Elysia()
  .model({
    ForceFlag: ForceFlagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    RepositoryPolicyText: RepositoryPolicyTextSchema,
    ServerException: ServerExceptionSchema,
    SetRepositoryPolicyRequest: SetRepositoryPolicyRequestSchema,
    SetRepositoryPolicyResponse: SetRepositoryPolicyResponseSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.SetRepositoryPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSpencerfrontendserviceSetrepositorypolicyModel.SetRepositoryPolicyHeaders,
    body: 'SetRepositoryPolicyRequest',
    response: {
      200: 'SetRepositoryPolicyResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        'Applies a repository policy to the specified public repository to control access permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html">Amazon ECR Repository Policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
      operationId: 'SetRepositoryPolicy',
    },
  })

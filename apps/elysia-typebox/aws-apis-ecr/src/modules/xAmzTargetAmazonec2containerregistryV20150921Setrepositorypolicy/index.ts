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
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921SetrepositorypolicyModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Setrepositorypolicy = new Elysia()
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
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921SetrepositorypolicyModel.SetRepositoryPolicyHeaders,
      body: 'SetRepositoryPolicyRequest',
      response: {
        200: 'SetRepositoryPolicyResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Applies a repository policy to the specified repository to control access permissions. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/repository-policies.html">Amazon ECR Repository policies</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        operationId: 'SetRepositoryPolicy',
      },
    },
  )

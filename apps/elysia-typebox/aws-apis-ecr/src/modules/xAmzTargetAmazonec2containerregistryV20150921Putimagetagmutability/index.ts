import { Elysia } from 'elysia'
import {
  ImageTagMutabilitySchema,
  InvalidParameterExceptionSchema,
  PutImageTagMutabilityRequestSchema,
  PutImageTagMutabilityResponseSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921PutimagetagmutabilityModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Putimagetagmutability = new Elysia()
  .model({
    ImageTagMutability: ImageTagMutabilitySchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutImageTagMutabilityRequest: PutImageTagMutabilityRequestSchema,
    PutImageTagMutabilityResponse: PutImageTagMutabilityResponseSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921PutimagetagmutabilityModel.PutImageTagMutabilityHeaders,
      body: 'PutImageTagMutabilityRequest',
      response: {
        200: 'PutImageTagMutabilityResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Updates the image tag mutability settings for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html">Image tag mutability</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
        operationId: 'PutImageTagMutability',
      },
    },
  )

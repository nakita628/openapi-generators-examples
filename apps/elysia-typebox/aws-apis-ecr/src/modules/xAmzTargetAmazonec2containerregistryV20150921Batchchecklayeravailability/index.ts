import { Elysia } from 'elysia'
import {
  BatchCheckLayerAvailabilityRequestSchema,
  BatchCheckLayerAvailabilityResponseSchema,
  BatchedOperationLayerDigestSchema,
  BatchedOperationLayerDigestListSchema,
  InvalidParameterExceptionSchema,
  LayerSchema,
  LayerAvailabilitySchema,
  LayerDigestSchema,
  LayerFailureSchema,
  LayerFailureCodeSchema,
  LayerFailureListSchema,
  LayerFailureReasonSchema,
  LayerListSchema,
  LayerSizeInBytesSchema,
  MediaTypeSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921BatchchecklayeravailabilityModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Batchchecklayeravailability = new Elysia()
  .model({
    BatchCheckLayerAvailabilityRequest: BatchCheckLayerAvailabilityRequestSchema,
    BatchCheckLayerAvailabilityResponse: BatchCheckLayerAvailabilityResponseSchema,
    BatchedOperationLayerDigest: BatchedOperationLayerDigestSchema,
    BatchedOperationLayerDigestList: BatchedOperationLayerDigestListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Layer: LayerSchema,
    LayerAvailability: LayerAvailabilitySchema,
    LayerDigest: LayerDigestSchema,
    LayerFailure: LayerFailureSchema,
    LayerFailureCode: LayerFailureCodeSchema,
    LayerFailureList: LayerFailureListSchema,
    LayerFailureReason: LayerFailureReasonSchema,
    LayerList: LayerListSchema,
    LayerSizeInBytes: LayerSizeInBytesSchema,
    MediaType: MediaTypeSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerregistryV20150921BatchchecklayeravailabilityModel.BatchCheckLayerAvailabilityHeaders,
      body: 'BatchCheckLayerAvailabilityRequest',
      response: {
        200: 'BatchCheckLayerAvailabilityResponse',
        480: 'RepositoryNotFoundException',
        481: 'InvalidParameterException',
        482: 'ServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Checks the availability of one or more image layers in a repository.</p> <p>When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'BatchCheckLayerAvailability',
      },
    },
  )

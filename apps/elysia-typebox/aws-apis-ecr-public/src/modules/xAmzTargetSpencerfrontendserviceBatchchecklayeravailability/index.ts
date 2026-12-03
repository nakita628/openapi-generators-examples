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
  RegistryIdOrAliasSchema,
  RegistryNotFoundExceptionSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceBatchchecklayeravailabilityModel } from './model'

export const xAmzTargetSpencerfrontendserviceBatchchecklayeravailability = new Elysia()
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
    RegistryIdOrAlias: RegistryIdOrAliasSchema,
    RegistryNotFoundException: RegistryNotFoundExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.BatchCheckLayerAvailability',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSpencerfrontendserviceBatchchecklayeravailabilityModel.BatchCheckLayerAvailabilityHeaders,
      body: 'BatchCheckLayerAvailabilityRequest',
      response: {
        200: 'BatchCheckLayerAvailabilityResponse',
        480: 'RepositoryNotFoundException',
        481: 'InvalidParameterException',
        482: 'ServerException',
        483: 'RegistryNotFoundException',
        484: 'UnsupportedCommandException',
      },
      detail: {
        tags: [],
        description:
          '<p>Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
        operationId: 'BatchCheckLayerAvailability',
      },
    },
  )

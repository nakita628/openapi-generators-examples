import { Elysia } from 'elysia'
import {
  DescribeImageReplicationStatusRequestSchema,
  DescribeImageReplicationStatusResponseSchema,
  ImageDigestSchema,
  ImageIdentifierSchema,
  ImageNotFoundExceptionSchema,
  ImageReplicationStatusSchema,
  ImageReplicationStatusListSchema,
  ImageTagSchema,
  InvalidParameterExceptionSchema,
  RegionSchema,
  RegistryIdSchema,
  ReplicationErrorSchema,
  ReplicationStatusSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921DescribeimagereplicationstatusModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Describeimagereplicationstatus =
  new Elysia()
    .model({
      DescribeImageReplicationStatusRequest: DescribeImageReplicationStatusRequestSchema,
      DescribeImageReplicationStatusResponse: DescribeImageReplicationStatusResponseSchema,
      ImageDigest: ImageDigestSchema,
      ImageIdentifier: ImageIdentifierSchema,
      ImageNotFoundException: ImageNotFoundExceptionSchema,
      ImageReplicationStatus: ImageReplicationStatusSchema,
      ImageReplicationStatusList: ImageReplicationStatusListSchema,
      ImageTag: ImageTagSchema,
      InvalidParameterException: InvalidParameterExceptionSchema,
      Region: RegionSchema,
      RegistryId: RegistryIdSchema,
      ReplicationError: ReplicationErrorSchema,
      ReplicationStatus: ReplicationStatusSchema,
      RepositoryName: RepositoryNameSchema,
      RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
      ServerException: ServerExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAmazonec2containerregistryV20150921DescribeimagereplicationstatusModel.DescribeImageReplicationStatusHeaders,
        body: 'DescribeImageReplicationStatusRequest',
        response: {
          200: 'DescribeImageReplicationStatusResponse',
          480: 'ServerException',
          481: 'InvalidParameterException',
          482: 'ImageNotFoundException',
          483: 'RepositoryNotFoundException',
          484: 'ValidationException',
        },
        detail: {
          tags: [],
          description: 'Returns the replication status for a specified image.',
          operationId: 'DescribeImageReplicationStatus',
        },
      },
    )

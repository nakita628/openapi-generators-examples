import { Elysia } from 'elysia'
import {
  CreationTimestampSchema,
  DescribeImageTagsRequestSchema,
  DescribeImageTagsResponseSchema,
  ImageDigestSchema,
  ImageSizeInBytesSchema,
  ImageTagSchema,
  ImageTagDetailSchema,
  ImageTagDetailListSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  MediaTypeSchema,
  NextTokenSchema,
  PushTimestampSchema,
  ReferencedImageDetailSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDescribeimagetagsModel } from './model'

export const xAmzTargetSpencerfrontendserviceDescribeimagetags = new Elysia()
  .model({
    CreationTimestamp: CreationTimestampSchema,
    DescribeImageTagsRequest: DescribeImageTagsRequestSchema,
    DescribeImageTagsResponse: DescribeImageTagsResponseSchema,
    ImageDigest: ImageDigestSchema,
    ImageSizeInBytes: ImageSizeInBytesSchema,
    ImageTag: ImageTagSchema,
    ImageTagDetail: ImageTagDetailSchema,
    ImageTagDetailList: ImageTagDetailListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResults: MaxResultsSchema,
    MediaType: MediaTypeSchema,
    NextToken: NextTokenSchema,
    PushTimestamp: PushTimestampSchema,
    ReferencedImageDetail: ReferencedImageDetailSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSpencerfrontendserviceDescribeimagetagsModel.DescribeImageTagsQuery,
      headers: XAmzTargetSpencerfrontendserviceDescribeimagetagsModel.DescribeImageTagsHeaders,
      body: 'DescribeImageTagsRequest',
      response: {
        200: 'DescribeImageTagsResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'UnsupportedCommandException',
      },
      detail: {
        tags: [],
        description: 'Returns the image tag details for a repository in a public registry.',
        operationId: 'DescribeImageTags',
      },
    },
  )

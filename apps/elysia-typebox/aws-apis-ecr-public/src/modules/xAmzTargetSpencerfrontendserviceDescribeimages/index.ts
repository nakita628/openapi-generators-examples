import { Elysia } from 'elysia'
import {
  DescribeImagesRequestSchema,
  DescribeImagesResponseSchema,
  ImageDetailSchema,
  ImageDetailListSchema,
  ImageDigestSchema,
  ImageIdentifierSchema,
  ImageIdentifierListSchema,
  ImageNotFoundExceptionSchema,
  ImageSizeInBytesSchema,
  ImageTagSchema,
  ImageTagListSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  MediaTypeSchema,
  NextTokenSchema,
  PushTimestampSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDescribeimagesModel } from './model'

export const xAmzTargetSpencerfrontendserviceDescribeimages = new Elysia()
  .model({
    DescribeImagesRequest: DescribeImagesRequestSchema,
    DescribeImagesResponse: DescribeImagesResponseSchema,
    ImageDetail: ImageDetailSchema,
    ImageDetailList: ImageDetailListSchema,
    ImageDigest: ImageDigestSchema,
    ImageIdentifier: ImageIdentifierSchema,
    ImageIdentifierList: ImageIdentifierListSchema,
    ImageNotFoundException: ImageNotFoundExceptionSchema,
    ImageSizeInBytes: ImageSizeInBytesSchema,
    ImageTag: ImageTagSchema,
    ImageTagList: ImageTagListSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResults: MaxResultsSchema,
    MediaType: MediaTypeSchema,
    NextToken: NextTokenSchema,
    PushTimestamp: PushTimestampSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
  })
  .post('/#X-Amz-Target=SpencerFrontendService.DescribeImages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSpencerfrontendserviceDescribeimagesModel.DescribeImagesQuery,
    headers: XAmzTargetSpencerfrontendserviceDescribeimagesModel.DescribeImagesHeaders,
    body: 'DescribeImagesRequest',
    response: {
      200: 'DescribeImagesResponse',
      480: 'ServerException',
      481: 'InvalidParameterException',
      482: 'RepositoryNotFoundException',
      483: 'ImageNotFoundException',
      484: 'UnsupportedCommandException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns metadata that's related to the images in a repository in a public registry.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size. Therefore, it might return a larger image size than the image sizes that are returned by <a>DescribeImages</a>.</p> </note>",
      operationId: 'DescribeImages',
    },
  })

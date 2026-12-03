import { Elysia } from 'elysia'
import {
  ImageDigestSchema,
  ImageIdentifierSchema,
  ImageIdentifierListSchema,
  ImageTagSchema,
  InvalidParameterExceptionSchema,
  ListImagesFilterSchema,
  ListImagesRequestSchema,
  ListImagesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  TagStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerregistryV20150921ListimagesModel } from './model'

export const xAmzTargetAmazonec2containerregistryV20150921Listimages = new Elysia()
  .model({
    ImageDigest: ImageDigestSchema,
    ImageIdentifier: ImageIdentifierSchema,
    ImageIdentifierList: ImageIdentifierListSchema,
    ImageTag: ImageTagSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListImagesFilter: ListImagesFilterSchema,
    ListImagesRequest: ListImagesRequestSchema,
    ListImagesResponse: ListImagesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    RegistryId: RegistryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    TagStatus: TagStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.ListImages',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazonec2containerregistryV20150921ListimagesModel.ListImagesQuery,
      headers: XAmzTargetAmazonec2containerregistryV20150921ListimagesModel.ListImagesHeaders,
      body: 'ListImagesRequest',
      response: {
        200: 'ListImagesResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists all the image IDs for the specified repository.</p> <p>You can filter images based on whether or not they are tagged by using the <code>tagStatus</code> filter and specifying either <code>TAGGED</code>, <code>UNTAGGED</code> or <code>ANY</code>. For example, you can filter your results to return only <code>UNTAGGED</code> images and then pipe that result to a <a>BatchDeleteImage</a> operation to delete them. Or, you can filter your results to return only <code>TAGGED</code> images to list all of the tags in your repository.</p>',
        operationId: 'ListImages',
      },
    },
  )

import { Elysia } from 'elysia'
import {
  ClientLimitExceededExceptionSchema,
  FormatConfigValueSchema,
  GetImagesOutputSchema,
  ImageSchema,
  ImageContentSchema,
  ImageErrorSchema,
  ImagesSchema,
  InvalidArgumentExceptionSchema,
  NextTokenSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { GetimagesModel } from './model'

export const getimages = new Elysia()
  .model({
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    FormatConfigValue: FormatConfigValueSchema,
    GetImagesOutput: GetImagesOutputSchema,
    Image: ImageSchema,
    ImageContent: ImageContentSchema,
    ImageError: ImageErrorSchema,
    Images: ImagesSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NextToken: NextTokenSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/getImages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GetimagesModel.GetImagesQuery,
    headers: GetimagesModel.GetImagesHeaders,
    body: GetimagesModel.GetImagesBody,
    response: {
      200: 'GetImagesOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidArgumentException',
      482: 'ClientLimitExceededException',
      483: 'NotAuthorizedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of Images corresponding to each timestamp for a given time range, sampling interval, and image format configuration.',
      operationId: 'GetImages',
    },
  })

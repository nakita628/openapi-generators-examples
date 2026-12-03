import { Elysia } from 'elysia'
import {
  AreaOfInterestResultSchema,
  BoundingRectSchema,
  ComputerVisionErrorSchema,
  ImageMetadataSchema,
  ImageUrlSchema,
} from '../../components/schemas'
import { AreaofinterestModel } from './model'

export const areaofinterest = new Elysia()
  .model({
    AreaOfInterestResult: AreaOfInterestResultSchema,
    BoundingRect: BoundingRectSchema,
    ComputerVisionError: ComputerVisionErrorSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageUrl: ImageUrlSchema,
  })
  .post('/areaOfInterest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageUrl',
    response: { 200: 'AreaOfInterestResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation returns a bounding box around the most important area of the image.\r\nA successful response will be returned in JSON. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
      operationId: 'GetAreaOfInterest',
    },
  })

import { Elysia, t } from 'elysia'
import { ImageUrlSchema } from '../../components/schemas'
import { GeneratethumbnailModel } from './model'

export const generatethumbnail = new Elysia()
  .model({ ImageUrl: ImageUrlSchema })
  .post('/generateThumbnail', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GeneratethumbnailModel.GenerateThumbnailQuery,
    body: 'ImageUrl',
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'This operation generates a thumbnail image with the user-specified width and height. By default, the service analyzes the image, identifies the region of interest (ROI), and generates smart cropping coordinates based on the ROI. Smart cropping helps when you specify an aspect ratio that differs from that of the input image.\r\nA successful response contains the thumbnail image binary. If the request failed, the response contains an error code and a message to help determine what went wrong.\r\nUpon failure, the error code and an error message are returned. The error code could be one of InvalidImageUrl, InvalidImageFormat, InvalidImageSize, InvalidThumbnailSize, NotSupportedImage, FailedToProcess, Timeout, or InternalServerError.',
      operationId: 'GenerateThumbnail',
    },
  })

import { Elysia } from 'elysia'
import {
  ComputerVisionErrorSchema,
  ImageCaptionSchema,
  ImageDescriptionSchema,
  ImageDescriptionDetailsSchema,
  ImageMetadataSchema,
  ImageUrlSchema,
} from '../../components/schemas'
import { DescribeModel } from './model'

export const describe = new Elysia()
  .model({
    ComputerVisionError: ComputerVisionErrorSchema,
    ImageCaption: ImageCaptionSchema,
    ImageDescription: ImageDescriptionSchema,
    ImageDescriptionDetails: ImageDescriptionDetailsSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageUrl: ImageUrlSchema,
  })
  .post('/describe', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: DescribeModel.DescribeImageQuery,
    body: 'ImageUrl',
    response: { 200: 'ImageDescription', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'This operation generates a description of an image in human readable language with complete sentences. The description is based on a collection of content tags, which are also returned by the operation. More than one description can be generated for each image. Descriptions are ordered by their confidence score. Descriptions may include results from celebrity and landmark domain models, if applicable.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'DescribeImage',
    },
  })

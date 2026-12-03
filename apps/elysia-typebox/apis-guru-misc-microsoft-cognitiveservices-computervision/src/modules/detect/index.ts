import { Elysia } from 'elysia'
import {
  BoundingRectSchema,
  ComputerVisionErrorSchema,
  DetectResultSchema,
  DetectedObjectSchema,
  ImageMetadataSchema,
  ImageUrlSchema,
  ObjectHierarchySchema,
} from '../../components/schemas'
import { DetectModel } from './model'

export const detect = new Elysia()
  .model({
    BoundingRect: BoundingRectSchema,
    ComputerVisionError: ComputerVisionErrorSchema,
    DetectResult: DetectResultSchema,
    DetectedObject: DetectedObjectSchema,
    ImageMetadata: ImageMetadataSchema,
    ImageUrl: ImageUrlSchema,
    ObjectHierarchy: ObjectHierarchySchema,
  })
  .post('/detect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageUrl',
    response: { 200: 'DetectResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        'Performs object detection on the specified image.\r\nTwo input methods are supported -- (1) Uploading an image or (2) specifying an image URL.\r\nA successful response will be returned in JSON. If the request failed, the response will contain an error code and a message to help understand what went wrong.',
      operationId: 'DetectObjects',
    },
  })

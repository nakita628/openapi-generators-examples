import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  ImageSchema,
  ImageArnSchema,
  ImageDescriptionSchema,
  ImageDisplayNameSchema,
  ImageNameSchema,
  ImageNameContainsSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ImageStatusSchema,
  ImagesSchema,
  ListImagesRequestSchema,
  ListImagesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListimagesModel } from './model'

export const xAmzTargetSagemakerListimages = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    Image: ImageSchema,
    ImageArn: ImageArnSchema,
    ImageDescription: ImageDescriptionSchema,
    ImageDisplayName: ImageDisplayNameSchema,
    ImageName: ImageNameSchema,
    ImageNameContains: ImageNameContainsSchema,
    ImageSortBy: ImageSortBySchema,
    ImageSortOrder: ImageSortOrderSchema,
    ImageStatus: ImageStatusSchema,
    Images: ImagesSchema,
    ListImagesRequest: ListImagesRequestSchema,
    ListImagesResponse: ListImagesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListImages', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListimagesModel.ListImagesQuery,
    headers: XAmzTargetSagemakerListimagesModel.ListImagesHeaders,
    body: 'ListImagesRequest',
    response: { 200: 'ListImagesResponse' },
    detail: {
      tags: [],
      description:
        'Lists the images in your account and their properties. The list can be filtered by creation time or modified time, and whether the image name contains a specified string.',
      operationId: 'ListImages',
    },
  })

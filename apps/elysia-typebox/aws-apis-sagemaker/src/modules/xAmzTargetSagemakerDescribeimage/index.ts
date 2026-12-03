import { Elysia } from 'elysia'
import {
  DescribeImageRequestSchema,
  DescribeImageResponseSchema,
  FailureReasonSchema,
  ImageArnSchema,
  ImageDescriptionSchema,
  ImageDisplayNameSchema,
  ImageNameSchema,
  ImageStatusSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeimageModel } from './model'

export const xAmzTargetSagemakerDescribeimage = new Elysia()
  .model({
    DescribeImageRequest: DescribeImageRequestSchema,
    DescribeImageResponse: DescribeImageResponseSchema,
    FailureReason: FailureReasonSchema,
    ImageArn: ImageArnSchema,
    ImageDescription: ImageDescriptionSchema,
    ImageDisplayName: ImageDisplayNameSchema,
    ImageName: ImageNameSchema,
    ImageStatus: ImageStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeimageModel.DescribeImageHeaders,
    body: 'DescribeImageRequest',
    response: { 200: 'DescribeImageResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes a SageMaker image.', operationId: 'DescribeImage' },
  })

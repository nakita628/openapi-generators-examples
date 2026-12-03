import { Elysia } from 'elysia'
import {
  ImageArnSchema,
  ImageDeletePropertySchema,
  ImageDeletePropertyListSchema,
  ImageDescriptionSchema,
  ImageDisplayNameSchema,
  ImageNameSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  UpdateImageRequestSchema,
  UpdateImageResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateimageModel } from './model'

export const xAmzTargetSagemakerUpdateimage = new Elysia()
  .model({
    ImageArn: ImageArnSchema,
    ImageDeleteProperty: ImageDeletePropertySchema,
    ImageDeletePropertyList: ImageDeletePropertyListSchema,
    ImageDescription: ImageDescriptionSchema,
    ImageDisplayName: ImageDisplayNameSchema,
    ImageName: ImageNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    UpdateImageRequest: UpdateImageRequestSchema,
    UpdateImageResponse: UpdateImageResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateimageModel.UpdateImageHeaders,
    body: 'UpdateImageRequest',
    response: { 200: 'UpdateImageResponse', 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Updates the properties of a SageMaker image. To change the image\'s tags, use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_AddTags.html">AddTags</a> and <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteTags.html">DeleteTags</a> APIs.',
      operationId: 'UpdateImage',
    },
  })

import { Elysia } from 'elysia'
import {
  CreateImageRequestSchema,
  CreateImageResponseSchema,
  ImageArnSchema,
  ImageDescriptionSchema,
  ImageDisplayNameSchema,
  ImageNameSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  RoleArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateimageModel } from './model'

export const xAmzTargetSagemakerCreateimage = new Elysia()
  .model({
    CreateImageRequest: CreateImageRequestSchema,
    CreateImageResponse: CreateImageResponseSchema,
    ImageArn: ImageArnSchema,
    ImageDescription: ImageDescriptionSchema,
    ImageDisplayName: ImageDisplayNameSchema,
    ImageName: ImageNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    RoleArn: RoleArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateimageModel.CreateImageHeaders,
    body: 'CreateImageRequest',
    response: { 200: 'CreateImageResponse', 480: 'ResourceInUse', 481: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates a custom SageMaker image. A SageMaker image is a set of image versions. Each image version represents a container image stored in Amazon Elastic Container Registry (ECR). For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/studio-byoi.html">Bring your own SageMaker image</a>.',
      operationId: 'CreateImage',
    },
  })

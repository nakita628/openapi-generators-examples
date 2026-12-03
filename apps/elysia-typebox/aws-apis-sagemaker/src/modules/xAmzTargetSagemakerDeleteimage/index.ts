import { Elysia } from 'elysia'
import {
  DeleteImageRequestSchema,
  DeleteImageResponseSchema,
  ImageNameSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteimageModel } from './model'

export const xAmzTargetSagemakerDeleteimage = new Elysia()
  .model({
    DeleteImageRequest: DeleteImageRequestSchema,
    DeleteImageResponse: DeleteImageResponseSchema,
    ImageName: ImageNameSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteimageModel.DeleteImageHeaders,
    body: 'DeleteImageRequest',
    response: { 200: 'DeleteImageResponse', 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        "Deletes a SageMaker image and all versions of the image. The container images aren't deleted.",
      operationId: 'DeleteImage',
    },
  })

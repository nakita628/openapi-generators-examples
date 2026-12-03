import { Elysia } from 'elysia'
import {
  DeleteImageVersionRequestSchema,
  DeleteImageVersionResponseSchema,
  ImageNameSchema,
  ImageVersionNumberSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  SageMakerImageVersionAliasSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteimageversionModel } from './model'

export const xAmzTargetSagemakerDeleteimageversion = new Elysia()
  .model({
    DeleteImageVersionRequest: DeleteImageVersionRequestSchema,
    DeleteImageVersionResponse: DeleteImageVersionResponseSchema,
    ImageName: ImageNameSchema,
    ImageVersionNumber: ImageVersionNumberSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SageMakerImageVersionAlias: SageMakerImageVersionAliasSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteImageVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteimageversionModel.DeleteImageVersionHeaders,
    body: 'DeleteImageVersionRequest',
    response: { 200: 'DeleteImageVersionResponse', 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        "Deletes a version of a SageMaker image. The container image the version represents isn't deleted.",
      operationId: 'DeleteImageVersion',
    },
  })

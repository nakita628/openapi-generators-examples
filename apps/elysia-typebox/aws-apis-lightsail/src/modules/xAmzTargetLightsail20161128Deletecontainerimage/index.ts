import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceNameSchema,
  DeleteContainerImageRequestSchema,
  DeleteContainerImageResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeletecontainerimageModel } from './model'

export const xAmzTargetLightsail20161128Deletecontainerimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    DeleteContainerImageRequest: DeleteContainerImageRequestSchema,
    DeleteContainerImageResult: DeleteContainerImageResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteContainerImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletecontainerimageModel.DeleteContainerImageHeaders,
    body: 'DeleteContainerImageRequest',
    response: {
      200: 'DeleteContainerImageResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a container image that is registered to your Amazon Lightsail container service.',
      operationId: 'DeleteContainerImage',
    },
  })

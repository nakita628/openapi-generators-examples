import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerImageSchema,
  ContainerImageListSchema,
  ContainerServiceNameSchema,
  GetContainerImagesRequestSchema,
  GetContainerImagesResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerimagesModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerimages = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerImage: ContainerImageSchema,
    ContainerImageList: ContainerImageListSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    GetContainerImagesRequest: GetContainerImagesRequestSchema,
    GetContainerImagesResult: GetContainerImagesResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetContainerImages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetcontainerimagesModel.GetContainerImagesHeaders,
    body: 'GetContainerImagesRequest',
    response: {
      200: 'GetContainerImagesResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the container images that are registered to your Amazon Lightsail container service.</p> <note> <p>If you created a deployment on your Lightsail container service that uses container images from a public registry like Docker Hub, those images are not returned as part of this action. Those images are not registered to your Lightsail container service.</p> </note>',
      operationId: 'GetContainerImages',
    },
  })

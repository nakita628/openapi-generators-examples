import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceNameSchema,
  DeleteContainerServiceRequestSchema,
  DeleteContainerServiceResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128DeletecontainerserviceModel } from './model'

export const xAmzTargetLightsail20161128Deletecontainerservice = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    DeleteContainerServiceRequest: DeleteContainerServiceRequestSchema,
    DeleteContainerServiceResult: DeleteContainerServiceResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.DeleteContainerService', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128DeletecontainerserviceModel.DeleteContainerServiceHeaders,
    body: 'DeleteContainerServiceRequest',
    response: {
      200: 'DeleteContainerServiceResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description: 'Deletes your Amazon Lightsail container service.',
      operationId: 'DeleteContainerService',
    },
  })

import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServicePowerSchema,
  ContainerServicePowerListSchema,
  GetContainerServicePowersRequestSchema,
  GetContainerServicePowersResultSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  FloatSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerservicepowersModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerservicepowers = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServicePower: ContainerServicePowerSchema,
    ContainerServicePowerList: ContainerServicePowerListSchema,
    GetContainerServicePowersRequest: GetContainerServicePowersRequestSchema,
    GetContainerServicePowersResult: GetContainerServicePowersResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Float: FloatSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLightsail20161128GetcontainerservicepowersModel.GetContainerServicePowersHeaders,
    body: 'GetContainerServicePowersRequest',
    response: {
      200: 'GetContainerServicePowersResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the list of powers that can be specified for your Amazon Lightsail container services.</p> <p>The power specifies the amount of memory, the number of vCPUs, and the base price of the container service.</p>',
      operationId: 'GetContainerServicePowers',
    },
  })

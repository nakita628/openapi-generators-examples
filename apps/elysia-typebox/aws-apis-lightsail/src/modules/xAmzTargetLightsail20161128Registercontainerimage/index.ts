import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerImageSchema,
  ContainerLabelSchema,
  ContainerServiceNameSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  RegisterContainerImageRequestSchema,
  RegisterContainerImageResultSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128RegistercontainerimageModel } from './model'

export const xAmzTargetLightsail20161128Registercontainerimage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerImage: ContainerImageSchema,
    ContainerLabel: ContainerLabelSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    RegisterContainerImageRequest: RegisterContainerImageRequestSchema,
    RegisterContainerImageResult: RegisterContainerImageResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.RegisterContainerImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128RegistercontainerimageModel.RegisterContainerImageHeaders,
    body: 'RegisterContainerImageRequest',
    response: {
      200: 'RegisterContainerImageResult',
      480: 'ServiceException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers a container image to your Amazon Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>',
      operationId: 'RegisterContainerImage',
    },
  })

import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceMetadataEntrySchema,
  ContainerServiceMetadataEntryListSchema,
  GetContainerAPIMetadataRequestSchema,
  GetContainerAPIMetadataResultSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerapimetadataModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerapimetadata = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceMetadataEntry: ContainerServiceMetadataEntrySchema,
    ContainerServiceMetadataEntryList: ContainerServiceMetadataEntryListSchema,
    GetContainerAPIMetadataRequest: GetContainerAPIMetadataRequestSchema,
    GetContainerAPIMetadataResult: GetContainerAPIMetadataResultSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetContainerAPIMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetcontainerapimetadataModel.GetContainerAPIMetadataHeaders,
    body: 'GetContainerAPIMetadataRequest',
    response: {
      200: 'GetContainerAPIMetadataResult',
      480: 'ServiceException',
      481: 'AccessDeniedException',
      482: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about Amazon Lightsail containers, such as the current version of the Lightsail Control (lightsailctl) plugin.',
      operationId: 'GetContainerAPIMetadata',
    },
  })

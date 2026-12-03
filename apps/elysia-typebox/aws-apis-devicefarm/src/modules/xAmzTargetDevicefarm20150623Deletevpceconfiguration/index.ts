import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteVPCEConfigurationRequestSchema,
  DeleteVPCEConfigurationResultSchema,
  InvalidOperationExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeletevpceconfigurationModel } from './model'

export const xAmzTargetDevicefarm20150623Deletevpceconfiguration = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteVPCEConfigurationRequest: DeleteVPCEConfigurationRequestSchema,
    DeleteVPCEConfigurationResult: DeleteVPCEConfigurationResultSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDevicefarm20150623DeletevpceconfigurationModel.DeleteVPCEConfigurationHeaders,
    body: 'DeleteVPCEConfigurationRequest',
    response: {
      200: 'DeleteVPCEConfigurationResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'ServiceAccountException',
      483: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description: 'Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.',
      operationId: 'DeleteVPCEConfiguration',
    },
  })

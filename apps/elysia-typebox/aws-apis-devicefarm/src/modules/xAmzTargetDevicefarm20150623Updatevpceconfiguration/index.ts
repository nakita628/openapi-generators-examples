import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  InvalidOperationExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  ServiceDnsNameSchema,
  UpdateVPCEConfigurationRequestSchema,
  UpdateVPCEConfigurationResultSchema,
  VPCEConfigurationSchema,
  VPCEConfigurationDescriptionSchema,
  VPCEConfigurationNameSchema,
  VPCEServiceNameSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdatevpceconfigurationModel } from './model'

export const xAmzTargetDevicefarm20150623Updatevpceconfiguration = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    ServiceDnsName: ServiceDnsNameSchema,
    UpdateVPCEConfigurationRequest: UpdateVPCEConfigurationRequestSchema,
    UpdateVPCEConfigurationResult: UpdateVPCEConfigurationResultSchema,
    VPCEConfiguration: VPCEConfigurationSchema,
    VPCEConfigurationDescription: VPCEConfigurationDescriptionSchema,
    VPCEConfigurationName: VPCEConfigurationNameSchema,
    VPCEServiceName: VPCEServiceNameSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDevicefarm20150623UpdatevpceconfigurationModel.UpdateVPCEConfigurationHeaders,
    body: 'UpdateVPCEConfigurationRequest',
    response: {
      200: 'UpdateVPCEConfigurationResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'ServiceAccountException',
      483: 'InvalidOperationException',
    },
    detail: {
      tags: [],
      description:
        'Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.',
      operationId: 'UpdateVPCEConfiguration',
    },
  })

import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  GetVPCEConfigurationRequestSchema,
  GetVPCEConfigurationResultSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
  ServiceDnsNameSchema,
  VPCEConfigurationSchema,
  VPCEConfigurationDescriptionSchema,
  VPCEConfigurationNameSchema,
  VPCEServiceNameSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetvpceconfigurationModel } from './model'

export const xAmzTargetDevicefarm20150623Getvpceconfiguration = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    GetVPCEConfigurationRequest: GetVPCEConfigurationRequestSchema,
    GetVPCEConfigurationResult: GetVPCEConfigurationResultSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    ServiceDnsName: ServiceDnsNameSchema,
    VPCEConfiguration: VPCEConfigurationSchema,
    VPCEConfigurationDescription: VPCEConfigurationDescriptionSchema,
    VPCEConfigurationName: VPCEConfigurationNameSchema,
    VPCEServiceName: VPCEServiceNameSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetvpceconfigurationModel.GetVPCEConfigurationHeaders,
    body: 'GetVPCEConfigurationRequest',
    response: {
      200: 'GetVPCEConfigurationResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.',
      operationId: 'GetVPCEConfiguration',
    },
  })

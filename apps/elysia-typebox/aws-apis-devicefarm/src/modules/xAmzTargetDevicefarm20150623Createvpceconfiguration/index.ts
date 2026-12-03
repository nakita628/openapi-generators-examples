import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  CreateVPCEConfigurationRequestSchema,
  CreateVPCEConfigurationResultSchema,
  LimitExceededExceptionSchema,
  ServiceAccountExceptionSchema,
  ServiceDnsNameSchema,
  VPCEConfigurationSchema,
  VPCEConfigurationDescriptionSchema,
  VPCEConfigurationNameSchema,
  VPCEServiceNameSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623CreatevpceconfigurationModel } from './model'

export const xAmzTargetDevicefarm20150623Createvpceconfiguration = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    CreateVPCEConfigurationRequest: CreateVPCEConfigurationRequestSchema,
    CreateVPCEConfigurationResult: CreateVPCEConfigurationResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    ServiceDnsName: ServiceDnsNameSchema,
    VPCEConfiguration: VPCEConfigurationSchema,
    VPCEConfigurationDescription: VPCEConfigurationDescriptionSchema,
    VPCEConfigurationName: VPCEConfigurationNameSchema,
    VPCEServiceName: VPCEServiceNameSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDevicefarm20150623CreatevpceconfigurationModel.CreateVPCEConfigurationHeaders,
    body: 'CreateVPCEConfigurationRequest',
    response: {
      200: 'CreateVPCEConfigurationResult',
      480: 'ArgumentException',
      481: 'LimitExceededException',
      482: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.',
      operationId: 'CreateVPCEConfiguration',
    },
  })

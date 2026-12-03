import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  IntegerSchema,
  ListVPCEConfigurationsRequestSchema,
  ListVPCEConfigurationsResultSchema,
  PaginationTokenSchema,
  ServiceAccountExceptionSchema,
  ServiceDnsNameSchema,
  VPCEConfigurationSchema,
  VPCEConfigurationDescriptionSchema,
  VPCEConfigurationNameSchema,
  VPCEConfigurationsSchema,
  VPCEServiceNameSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListvpceconfigurationsModel } from './model'

export const xAmzTargetDevicefarm20150623Listvpceconfigurations = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Integer: IntegerSchema,
    ListVPCEConfigurationsRequest: ListVPCEConfigurationsRequestSchema,
    ListVPCEConfigurationsResult: ListVPCEConfigurationsResultSchema,
    PaginationToken: PaginationTokenSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    ServiceDnsName: ServiceDnsNameSchema,
    VPCEConfiguration: VPCEConfigurationSchema,
    VPCEConfigurationDescription: VPCEConfigurationDescriptionSchema,
    VPCEConfigurationName: VPCEConfigurationNameSchema,
    VPCEConfigurations: VPCEConfigurationsSchema,
    VPCEServiceName: VPCEServiceNameSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListvpceconfigurationsModel.ListVPCEConfigurationsHeaders,
    body: 'ListVPCEConfigurationsRequest',
    response: {
      200: 'ListVPCEConfigurationsResult',
      480: 'ArgumentException',
      481: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.',
      operationId: 'ListVPCEConfigurations',
    },
  })

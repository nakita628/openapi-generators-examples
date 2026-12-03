import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CreateVpcIngressConnectionRequestSchema,
  CreateVpcIngressConnectionResponseSchema,
  CustomerAccountIdSchema,
  DomainNameSchema,
  IngressVpcConfigurationSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TimestampSchema,
  VpcIngressConnectionSchema,
  VpcIngressConnectionNameSchema,
  VpcIngressConnectionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerCreatevpcingressconnectionModel } from './model'

export const xAmzTargetApprunnerCreatevpcingressconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CreateVpcIngressConnectionRequest: CreateVpcIngressConnectionRequestSchema,
    CreateVpcIngressConnectionResponse: CreateVpcIngressConnectionResponseSchema,
    CustomerAccountId: CustomerAccountIdSchema,
    DomainName: DomainNameSchema,
    IngressVpcConfiguration: IngressVpcConfigurationSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Timestamp: TimestampSchema,
    VpcIngressConnection: VpcIngressConnectionSchema,
    VpcIngressConnectionName: VpcIngressConnectionNameSchema,
    VpcIngressConnectionStatus: VpcIngressConnectionStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.CreateVpcIngressConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerCreatevpcingressconnectionModel.CreateVpcIngressConnectionHeaders,
    body: 'CreateVpcIngressConnectionRequest',
    response: {
      200: 'CreateVpcIngressConnectionResponse',
      480: 'InvalidRequestException',
      481: 'InvalidStateException',
      482: 'InternalServiceErrorException',
      483: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint.',
      operationId: 'CreateVpcIngressConnection',
    },
  })

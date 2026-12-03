import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CustomerAccountIdSchema,
  DomainNameSchema,
  IngressVpcConfigurationSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UpdateVpcIngressConnectionRequestSchema,
  UpdateVpcIngressConnectionResponseSchema,
  VpcIngressConnectionSchema,
  VpcIngressConnectionNameSchema,
  VpcIngressConnectionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerUpdatevpcingressconnectionModel } from './model'

export const xAmzTargetApprunnerUpdatevpcingressconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CustomerAccountId: CustomerAccountIdSchema,
    DomainName: DomainNameSchema,
    IngressVpcConfiguration: IngressVpcConfigurationSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UpdateVpcIngressConnectionRequest: UpdateVpcIngressConnectionRequestSchema,
    UpdateVpcIngressConnectionResponse: UpdateVpcIngressConnectionResponseSchema,
    VpcIngressConnection: VpcIngressConnectionSchema,
    VpcIngressConnectionName: VpcIngressConnectionNameSchema,
    VpcIngressConnectionStatus: VpcIngressConnectionStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerUpdatevpcingressconnectionModel.UpdateVpcIngressConnectionHeaders,
    body: 'UpdateVpcIngressConnectionRequest',
    response: {
      200: 'UpdateVpcIngressConnectionResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InvalidStateException',
      483: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Update an existing App Runner VPC Ingress Connection resource. The VPC Ingress Connection must be in one of the following states to be updated:</p> <ul> <li> <p> AVAILABLE </p> </li> <li> <p> FAILED_CREATION </p> </li> <li> <p> FAILED_UPDATE </p> </li> </ul>',
      operationId: 'UpdateVpcIngressConnection',
    },
  })

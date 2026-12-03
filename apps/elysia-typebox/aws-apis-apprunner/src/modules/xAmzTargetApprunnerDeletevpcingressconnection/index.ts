import { Elysia } from 'elysia'
import {
  AppRunnerResourceArnSchema,
  CustomerAccountIdSchema,
  DeleteVpcIngressConnectionRequestSchema,
  DeleteVpcIngressConnectionResponseSchema,
  DomainNameSchema,
  IngressVpcConfigurationSchema,
  InternalServiceErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  VpcIngressConnectionSchema,
  VpcIngressConnectionNameSchema,
  VpcIngressConnectionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetApprunnerDeletevpcingressconnectionModel } from './model'

export const xAmzTargetApprunnerDeletevpcingressconnection = new Elysia()
  .model({
    AppRunnerResourceArn: AppRunnerResourceArnSchema,
    CustomerAccountId: CustomerAccountIdSchema,
    DeleteVpcIngressConnectionRequest: DeleteVpcIngressConnectionRequestSchema,
    DeleteVpcIngressConnectionResponse: DeleteVpcIngressConnectionResponseSchema,
    DomainName: DomainNameSchema,
    IngressVpcConfiguration: IngressVpcConfigurationSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    VpcIngressConnection: VpcIngressConnectionSchema,
    VpcIngressConnectionName: VpcIngressConnectionNameSchema,
    VpcIngressConnectionStatus: VpcIngressConnectionStatusSchema,
  })
  .post('/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetApprunnerDeletevpcingressconnectionModel.DeleteVpcIngressConnectionHeaders,
    body: 'DeleteVpcIngressConnectionRequest',
    response: {
      200: 'DeleteVpcIngressConnectionResponse',
      480: 'InvalidRequestException',
      481: 'InternalServiceErrorException',
      482: 'ResourceNotFoundException',
      483: 'InvalidStateException',
    },
    detail: {
      tags: [],
      description:
        "<p>Delete an App Runner VPC Ingress Connection resource that's associated with an App Runner service. The VPC Ingress Connection must be in one of the following states to be deleted: </p> <ul> <li> <p> <code>AVAILABLE</code> </p> </li> <li> <p> <code>FAILED_CREATION</code> </p> </li> <li> <p> <code>FAILED_UPDATE</code> </p> </li> <li> <p> <code>FAILED_DELETION</code> </p> </li> </ul>",
      operationId: 'DeleteVpcIngressConnection',
    },
  })

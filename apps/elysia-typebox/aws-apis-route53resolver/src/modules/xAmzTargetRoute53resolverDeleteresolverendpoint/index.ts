import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatorRequestIdSchema,
  DeleteResolverEndpointRequestSchema,
  DeleteResolverEndpointResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  IpAddressCountSchema,
  NameSchema,
  ResolverEndpointSchema,
  ResolverEndpointDirectionSchema,
  ResolverEndpointStatusSchema,
  ResolverEndpointTypeSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  SecurityGroupIdsSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDeleteresolverendpointModel } from './model'

export const xAmzTargetRoute53resolverDeleteresolverendpoint = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DeleteResolverEndpointRequest: DeleteResolverEndpointRequestSchema,
    DeleteResolverEndpointResponse: DeleteResolverEndpointResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddressCount: IpAddressCountSchema,
    Name: NameSchema,
    ResolverEndpoint: ResolverEndpointSchema,
    ResolverEndpointDirection: ResolverEndpointDirectionSchema,
    ResolverEndpointStatus: ResolverEndpointStatusSchema,
    ResolverEndpointType: ResolverEndpointTypeSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverDeleteresolverendpointModel.DeleteResolverEndpointHeaders,
    body: 'DeleteResolverEndpointRequest',
    response: {
      200: 'DeleteResolverEndpointResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InvalidRequestException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint:</p> <ul> <li> <p> <b>Inbound</b>: DNS queries from your network are no longer routed to the DNS service for the specified VPC.</p> </li> <li> <p> <b>Outbound</b>: DNS queries from a VPC are no longer routed to your network.</p> </li> </ul>",
      operationId: 'DeleteResolverEndpoint',
    },
  })

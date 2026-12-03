import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatorRequestIdSchema,
  GetResolverEndpointRequestSchema,
  GetResolverEndpointResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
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
import { XAmzTargetRoute53resolverGetresolverendpointModel } from './model'

export const xAmzTargetRoute53resolverGetresolverendpoint = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    GetResolverEndpointRequest: GetResolverEndpointRequestSchema,
    GetResolverEndpointResponse: GetResolverEndpointResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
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
  .post('/#X-Amz-Target=Route53Resolver.GetResolverEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetresolverendpointModel.GetResolverEndpointHeaders,
    body: 'GetResolverEndpointRequest',
    response: {
      200: 'GetResolverEndpointResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint.",
      operationId: 'GetResolverEndpoint',
    },
  })

import { Elysia } from 'elysia'
import {
  InternalServiceErrorExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  IpSchema,
  IpAddressResponseSchema,
  IpAddressStatusSchema,
  IpAddressesResponseSchema,
  Ipv6Schema,
  ListResolverEndpointIpAddressesRequestSchema,
  ListResolverEndpointIpAddressesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  StatusMessageSchema,
  SubnetIdSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListresolverendpointipaddressesModel } from './model'

export const xAmzTargetRoute53resolverListresolverendpointipaddresses = new Elysia()
  .model({
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Ip: IpSchema,
    IpAddressResponse: IpAddressResponseSchema,
    IpAddressStatus: IpAddressStatusSchema,
    IpAddressesResponse: IpAddressesResponseSchema,
    Ipv6: Ipv6Schema,
    ListResolverEndpointIpAddressesRequest: ListResolverEndpointIpAddressesRequestSchema,
    ListResolverEndpointIpAddressesResponse: ListResolverEndpointIpAddressesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    StatusMessage: StatusMessageSchema,
    SubnetId: SubnetIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetRoute53resolverListresolverendpointipaddressesModel.ListResolverEndpointIpAddressesQuery,
      headers:
        XAmzTargetRoute53resolverListresolverendpointipaddressesModel.ListResolverEndpointIpAddressesHeaders,
      body: 'ListResolverEndpointIpAddressesRequest',
      response: {
        200: 'ListResolverEndpointIpAddressesResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'InternalServiceErrorException',
        483: 'InvalidNextTokenException',
        484: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description: 'Gets the IP addresses for a specified Resolver endpoint.',
        operationId: 'ListResolverEndpointIpAddresses',
      },
    },
  )

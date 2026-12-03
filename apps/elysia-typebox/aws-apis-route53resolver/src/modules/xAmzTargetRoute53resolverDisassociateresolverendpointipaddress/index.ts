import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatorRequestIdSchema,
  DisassociateResolverEndpointIpAddressRequestSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  IpSchema,
  IpAddressCountSchema,
  IpAddressUpdateSchema,
  Ipv6Schema,
  NameSchema,
  ResolverEndpointSchema,
  ResolverEndpointDirectionSchema,
  ResolverEndpointStatusSchema,
  ResolverEndpointTypeSchema,
  ResourceExistsExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  SecurityGroupIdsSchema,
  StatusMessageSchema,
  SubnetIdSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDisassociateresolverendpointipaddressModel } from './model'

export const xAmzTargetRoute53resolverDisassociateresolverendpointipaddress = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DisassociateResolverEndpointIpAddressRequest:
      DisassociateResolverEndpointIpAddressRequestSchema,
    DisassociateResolverEndpointIpAddressResponse:
      DisassociateResolverEndpointIpAddressResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Ip: IpSchema,
    IpAddressCount: IpAddressCountSchema,
    IpAddressUpdate: IpAddressUpdateSchema,
    Ipv6: Ipv6Schema,
    Name: NameSchema,
    ResolverEndpoint: ResolverEndpointSchema,
    ResolverEndpointDirection: ResolverEndpointDirectionSchema,
    ResolverEndpointStatus: ResolverEndpointStatusSchema,
    ResolverEndpointType: ResolverEndpointTypeSchema,
    ResourceExistsException: ResourceExistsExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    StatusMessage: StatusMessageSchema,
    SubnetId: SubnetIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverDisassociateresolverendpointipaddressModel.DisassociateResolverEndpointIpAddressHeaders,
      body: 'DisassociateResolverEndpointIpAddressRequest',
      response: {
        200: 'DisassociateResolverEndpointIpAddressResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'InvalidRequestException',
        483: 'ResourceExistsException',
        484: 'InternalServiceErrorException',
        485: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          '<p>Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one <code>DisassociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To add an IP address to an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverEndpointIpAddress.html">AssociateResolverEndpointIpAddress</a>. </p>',
        operationId: 'DisassociateResolverEndpointIpAddress',
      },
    },
  )

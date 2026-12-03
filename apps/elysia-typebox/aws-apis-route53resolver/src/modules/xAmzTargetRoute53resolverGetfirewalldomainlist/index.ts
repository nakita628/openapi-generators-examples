import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallDomainListSchema,
  FirewallDomainListStatusSchema,
  GetFirewallDomainListRequestSchema,
  GetFirewallDomainListResponseSchema,
  InternalServiceErrorExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ServicePrincipleSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetfirewalldomainlistModel } from './model'

export const xAmzTargetRoute53resolverGetfirewalldomainlist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallDomainList: FirewallDomainListSchema,
    FirewallDomainListStatus: FirewallDomainListStatusSchema,
    GetFirewallDomainListRequest: GetFirewallDomainListRequestSchema,
    GetFirewallDomainListResponse: GetFirewallDomainListResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ServicePrinciple: ServicePrincipleSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetFirewallDomainList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetfirewalldomainlistModel.GetFirewallDomainListHeaders,
    body: 'GetFirewallDomainListRequest',
    response: {
      200: 'GetFirewallDomainListResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the specified firewall domain list.',
      operationId: 'GetFirewallDomainList',
    },
  })

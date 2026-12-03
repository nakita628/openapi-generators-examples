import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreatorRequestIdSchema,
  DeleteFirewallDomainListRequestSchema,
  DeleteFirewallDomainListResponseSchema,
  FirewallDomainListSchema,
  FirewallDomainListStatusSchema,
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
import { XAmzTargetRoute53resolverDeletefirewalldomainlistModel } from './model'

export const xAmzTargetRoute53resolverDeletefirewalldomainlist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DeleteFirewallDomainListRequest: DeleteFirewallDomainListRequestSchema,
    DeleteFirewallDomainListResponse: DeleteFirewallDomainListResponseSchema,
    FirewallDomainList: FirewallDomainListSchema,
    FirewallDomainListStatus: FirewallDomainListStatusSchema,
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
  .post('/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverDeletefirewalldomainlistModel.DeleteFirewallDomainListHeaders,
    body: 'DeleteFirewallDomainListRequest',
    response: {
      200: 'DeleteFirewallDomainListResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified domain list. ',
      operationId: 'DeleteFirewallDomainList',
    },
  })

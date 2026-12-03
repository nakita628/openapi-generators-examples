import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreateFirewallDomainListRequestSchema,
  CreateFirewallDomainListResponseSchema,
  CreatorRequestIdSchema,
  FirewallDomainListSchema,
  FirewallDomainListStatusSchema,
  InternalServiceErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  Rfc3339TimeStringSchema,
  ServicePrincipleSchema,
  StatusMessageSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverCreatefirewalldomainlistModel } from './model'

export const xAmzTargetRoute53resolverCreatefirewalldomainlist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreateFirewallDomainListRequest: CreateFirewallDomainListRequestSchema,
    CreateFirewallDomainListResponse: CreateFirewallDomainListResponseSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallDomainList: FirewallDomainListSchema,
    FirewallDomainListStatus: FirewallDomainListStatusSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ServicePrinciple: ServicePrincipleSchema,
    StatusMessage: StatusMessageSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverCreatefirewalldomainlistModel.CreateFirewallDomainListHeaders,
    body: 'CreateFirewallDomainListRequest',
    response: {
      200: 'CreateFirewallDomainListResponse',
      480: 'LimitExceededException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using <a>ImportFirewallDomains</a>, or with domain strings, using <a>UpdateFirewallDomains</a>. ',
      operationId: 'CreateFirewallDomainList',
    },
  })

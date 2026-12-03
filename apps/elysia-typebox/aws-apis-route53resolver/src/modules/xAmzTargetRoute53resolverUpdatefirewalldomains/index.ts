import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  FirewallDomainListStatusSchema,
  FirewallDomainNameSchema,
  FirewallDomainUpdateOperationSchema,
  FirewallDomainsSchema,
  InternalServiceErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  UpdateFirewallDomainsRequestSchema,
  UpdateFirewallDomainsResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverUpdatefirewalldomainsModel } from './model'

export const xAmzTargetRoute53resolverUpdatefirewalldomains = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    FirewallDomainListStatus: FirewallDomainListStatusSchema,
    FirewallDomainName: FirewallDomainNameSchema,
    FirewallDomainUpdateOperation: FirewallDomainUpdateOperationSchema,
    FirewallDomains: FirewallDomainsSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFirewallDomainsRequest: UpdateFirewallDomainsRequestSchema,
    UpdateFirewallDomainsResponse: UpdateFirewallDomainsResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverUpdatefirewalldomainsModel.UpdateFirewallDomainsHeaders,
    body: 'UpdateFirewallDomainsRequest',
    response: {
      200: 'UpdateFirewallDomainsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'LimitExceededException',
      484: 'ConflictException',
      485: 'InternalServiceErrorException',
      486: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates the firewall domain list from an array of domain specifications. ',
      operationId: 'UpdateFirewallDomains',
    },
  })

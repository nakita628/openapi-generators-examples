import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  FirewallDomainNameSchema,
  FirewallDomainsSchema,
  InternalServiceErrorExceptionSchema,
  ListDomainMaxResultsSchema,
  ListFirewallDomainsRequestSchema,
  ListFirewallDomainsResponseSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewalldomainsModel } from './model'

export const xAmzTargetRoute53resolverListfirewalldomains = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    FirewallDomainName: FirewallDomainNameSchema,
    FirewallDomains: FirewallDomainsSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListDomainMaxResults: ListDomainMaxResultsSchema,
    ListFirewallDomainsRequest: ListFirewallDomainsRequestSchema,
    ListFirewallDomainsResponse: ListFirewallDomainsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListFirewallDomains', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListfirewalldomainsModel.ListFirewallDomainsQuery,
    headers: XAmzTargetRoute53resolverListfirewalldomainsModel.ListFirewallDomainsHeaders,
    body: 'ListFirewallDomainsRequest',
    response: {
      200: 'ListFirewallDomainsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the domains that you have defined for the specified firewall domain list. </p> <p>A single call might return only a partial list of the domains. For information, see <code>MaxResults</code>. </p>',
      operationId: 'ListFirewallDomains',
    },
  })

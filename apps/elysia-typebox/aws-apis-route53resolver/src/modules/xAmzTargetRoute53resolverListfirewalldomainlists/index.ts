import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallDomainListMetadataSchema,
  FirewallDomainListMetadataListSchema,
  InternalServiceErrorExceptionSchema,
  ListFirewallDomainListsRequestSchema,
  ListFirewallDomainListsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ServicePrincipleSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewalldomainlistsModel } from './model'

export const xAmzTargetRoute53resolverListfirewalldomainlists = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallDomainListMetadata: FirewallDomainListMetadataSchema,
    FirewallDomainListMetadataList: FirewallDomainListMetadataListSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListFirewallDomainListsRequest: ListFirewallDomainListsRequestSchema,
    ListFirewallDomainListsResponse: ListFirewallDomainListsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ServicePrinciple: ServicePrincipleSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetRoute53resolverListfirewalldomainlistsModel.ListFirewallDomainListsQuery,
      headers: XAmzTargetRoute53resolverListfirewalldomainlistsModel.ListFirewallDomainListsHeaders,
      body: 'ListFirewallDomainListsRequest',
      response: {
        200: 'ListFirewallDomainListsResponse',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'InternalServiceErrorException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling <a>ListFirewallDomains</a>. </p> <p>A single call to this list operation might return only a partial list of the domain lists. For information, see <code>MaxResults</code>. </p>',
        operationId: 'ListFirewallDomainLists',
      },
    },
  )

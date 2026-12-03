import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallRuleGroupMetadataSchema,
  FirewallRuleGroupMetadataListSchema,
  InternalServiceErrorExceptionSchema,
  ListFirewallRuleGroupsRequestSchema,
  ListFirewallRuleGroupsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ShareStatusSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewallrulegroupsModel } from './model'

export const xAmzTargetRoute53resolverListfirewallrulegroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRuleGroupMetadata: FirewallRuleGroupMetadataSchema,
    FirewallRuleGroupMetadataList: FirewallRuleGroupMetadataListSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListFirewallRuleGroupsRequest: ListFirewallRuleGroupsRequestSchema,
    ListFirewallRuleGroupsResponse: ListFirewallRuleGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ShareStatus: ShareStatusSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListfirewallrulegroupsModel.ListFirewallRuleGroupsQuery,
    headers: XAmzTargetRoute53resolverListfirewallrulegroupsModel.ListFirewallRuleGroupsHeaders,
    body: 'ListFirewallRuleGroupsRequest',
    response: {
      200: 'ListFirewallRuleGroupsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the minimal high-level information for the rule groups that you have defined. </p> <p>A single call might return only a partial list of the rule groups. For information, see <code>MaxResults</code>. </p>',
      operationId: 'ListFirewallRuleGroups',
    },
  })

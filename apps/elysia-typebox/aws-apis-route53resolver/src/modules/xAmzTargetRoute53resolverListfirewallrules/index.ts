import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActionSchema,
  BlockOverrideDnsTypeSchema,
  BlockOverrideDomainSchema,
  BlockResponseSchema,
  CreatorRequestIdSchema,
  FirewallRuleSchema,
  FirewallRulesSchema,
  InternalServiceErrorExceptionSchema,
  ListFirewallRulesRequestSchema,
  ListFirewallRulesResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  PrioritySchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewallrulesModel } from './model'

export const xAmzTargetRoute53resolverListfirewallrules = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Action: ActionSchema,
    BlockOverrideDnsType: BlockOverrideDnsTypeSchema,
    BlockOverrideDomain: BlockOverrideDomainSchema,
    BlockResponse: BlockResponseSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRule: FirewallRuleSchema,
    FirewallRules: FirewallRulesSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListFirewallRulesRequest: ListFirewallRulesRequestSchema,
    ListFirewallRulesResponse: ListFirewallRulesResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Priority: PrioritySchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.ListFirewallRules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53resolverListfirewallrulesModel.ListFirewallRulesQuery,
    headers: XAmzTargetRoute53resolverListfirewallrulesModel.ListFirewallRulesHeaders,
    body: 'ListFirewallRulesRequest',
    response: {
      200: 'ListFirewallRulesResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'InternalServiceErrorException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. </p> <p>A single call might return only a partial list of the rules. For information, see <code>MaxResults</code>. </p>',
      operationId: 'ListFirewallRules',
    },
  })

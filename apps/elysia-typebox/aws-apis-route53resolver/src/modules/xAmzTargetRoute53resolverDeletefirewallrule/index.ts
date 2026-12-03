import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActionSchema,
  BlockOverrideDnsTypeSchema,
  BlockOverrideDomainSchema,
  BlockResponseSchema,
  CreatorRequestIdSchema,
  DeleteFirewallRuleRequestSchema,
  DeleteFirewallRuleResponseSchema,
  FirewallRuleSchema,
  InternalServiceErrorExceptionSchema,
  NameSchema,
  PrioritySchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDeletefirewallruleModel } from './model'

export const xAmzTargetRoute53resolverDeletefirewallrule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Action: ActionSchema,
    BlockOverrideDnsType: BlockOverrideDnsTypeSchema,
    BlockOverrideDomain: BlockOverrideDomainSchema,
    BlockResponse: BlockResponseSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DeleteFirewallRuleRequest: DeleteFirewallRuleRequestSchema,
    DeleteFirewallRuleResponse: DeleteFirewallRuleResponseSchema,
    FirewallRule: FirewallRuleSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    Name: NameSchema,
    Priority: PrioritySchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.DeleteFirewallRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverDeletefirewallruleModel.DeleteFirewallRuleHeaders,
    body: 'DeleteFirewallRuleRequest',
    response: {
      200: 'DeleteFirewallRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified firewall rule.',
      operationId: 'DeleteFirewallRule',
    },
  })

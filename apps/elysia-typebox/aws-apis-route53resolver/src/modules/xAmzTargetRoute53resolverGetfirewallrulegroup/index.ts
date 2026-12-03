import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallRuleGroupSchema,
  FirewallRuleGroupStatusSchema,
  GetFirewallRuleGroupRequestSchema,
  GetFirewallRuleGroupResponseSchema,
  InternalServiceErrorExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ShareStatusSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetfirewallrulegroupModel } from './model'

export const xAmzTargetRoute53resolverGetfirewallrulegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRuleGroup: FirewallRuleGroupSchema,
    FirewallRuleGroupStatus: FirewallRuleGroupStatusSchema,
    GetFirewallRuleGroupRequest: GetFirewallRuleGroupRequestSchema,
    GetFirewallRuleGroupResponse: GetFirewallRuleGroupResponseSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ShareStatus: ShareStatusSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverGetfirewallrulegroupModel.GetFirewallRuleGroupHeaders,
    body: 'GetFirewallRuleGroupRequest',
    response: {
      200: 'GetFirewallRuleGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceErrorException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the specified firewall rule group. ',
      operationId: 'GetFirewallRuleGroup',
    },
  })

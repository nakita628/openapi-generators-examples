import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreatorRequestIdSchema,
  DeleteFirewallRuleGroupRequestSchema,
  DeleteFirewallRuleGroupResponseSchema,
  FirewallRuleGroupSchema,
  FirewallRuleGroupStatusSchema,
  InternalServiceErrorExceptionSchema,
  NameSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ShareStatusSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDeletefirewallrulegroupModel } from './model'

export const xAmzTargetRoute53resolverDeletefirewallrulegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DeleteFirewallRuleGroupRequest: DeleteFirewallRuleGroupRequestSchema,
    DeleteFirewallRuleGroupResponse: DeleteFirewallRuleGroupResponseSchema,
    FirewallRuleGroup: FirewallRuleGroupSchema,
    FirewallRuleGroupStatus: FirewallRuleGroupStatusSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    Name: NameSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ShareStatus: ShareStatusSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverDeletefirewallrulegroupModel.DeleteFirewallRuleGroupHeaders,
    body: 'DeleteFirewallRuleGroupRequest',
    response: {
      200: 'DeleteFirewallRuleGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
      484: 'InternalServiceErrorException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified firewall rule group. ',
      operationId: 'DeleteFirewallRuleGroup',
    },
  })

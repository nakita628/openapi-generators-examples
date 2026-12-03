import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActionSchema,
  BlockOverrideDnsTypeSchema,
  BlockOverrideDomainSchema,
  BlockOverrideTtlSchema,
  BlockResponseSchema,
  CreateFirewallRuleRequestSchema,
  CreateFirewallRuleResponseSchema,
  CreatorRequestIdSchema,
  FirewallRuleSchema,
  InternalServiceErrorExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  PrioritySchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ThrottlingExceptionSchema,
  UnsignedSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverCreatefirewallruleModel } from './model'

export const xAmzTargetRoute53resolverCreatefirewallrule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Action: ActionSchema,
    BlockOverrideDnsType: BlockOverrideDnsTypeSchema,
    BlockOverrideDomain: BlockOverrideDomainSchema,
    BlockOverrideTtl: BlockOverrideTtlSchema,
    BlockResponse: BlockResponseSchema,
    CreateFirewallRuleRequest: CreateFirewallRuleRequestSchema,
    CreateFirewallRuleResponse: CreateFirewallRuleResponseSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRule: FirewallRuleSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    Priority: PrioritySchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Unsigned: UnsignedSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.CreateFirewallRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRoute53resolverCreatefirewallruleModel.CreateFirewallRuleHeaders,
    body: 'CreateFirewallRuleRequest',
    response: {
      200: 'CreateFirewallRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
      484: 'InternalServiceErrorException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Creates a single DNS Firewall rule in the specified rule group, using the specified domain list.',
      operationId: 'CreateFirewallRule',
    },
  })

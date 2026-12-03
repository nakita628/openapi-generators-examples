import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreatorRequestIdSchema,
  DisassociateFirewallRuleGroupRequestSchema,
  DisassociateFirewallRuleGroupResponseSchema,
  FirewallRuleGroupAssociationSchema,
  FirewallRuleGroupAssociationStatusSchema,
  InternalServiceErrorExceptionSchema,
  MutationProtectionStatusSchema,
  NameSchema,
  PrioritySchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  Rfc3339TimeStringSchema,
  ServicePrincipleSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverDisassociatefirewallrulegroupModel } from './model'

export const xAmzTargetRoute53resolverDisassociatefirewallrulegroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    DisassociateFirewallRuleGroupRequest: DisassociateFirewallRuleGroupRequestSchema,
    DisassociateFirewallRuleGroupResponse: DisassociateFirewallRuleGroupResponseSchema,
    FirewallRuleGroupAssociation: FirewallRuleGroupAssociationSchema,
    FirewallRuleGroupAssociationStatus: FirewallRuleGroupAssociationStatusSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    MutationProtectionStatus: MutationProtectionStatusSchema,
    Name: NameSchema,
    Priority: PrioritySchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ServicePrinciple: ServicePrincipleSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetRoute53resolverDisassociatefirewallrulegroupModel.DisassociateFirewallRuleGroupHeaders,
    body: 'DisassociateFirewallRuleGroupRequest',
    response: {
      200: 'DisassociateFirewallRuleGroupResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ConflictException',
      484: 'InternalServiceErrorException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Disassociates a <a>FirewallRuleGroup</a> from a VPC, to remove DNS filtering from the VPC. ',
      operationId: 'DisassociateFirewallRuleGroup',
    },
  })

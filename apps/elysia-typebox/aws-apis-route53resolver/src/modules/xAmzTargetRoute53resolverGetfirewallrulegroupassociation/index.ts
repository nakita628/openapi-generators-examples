import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallRuleGroupAssociationSchema,
  FirewallRuleGroupAssociationStatusSchema,
  GetFirewallRuleGroupAssociationRequestSchema,
  GetFirewallRuleGroupAssociationResponseSchema,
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
} from '../../components/schemas'
import { XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel } from './model'

export const xAmzTargetRoute53resolverGetfirewallrulegroupassociation = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRuleGroupAssociation: FirewallRuleGroupAssociationSchema,
    FirewallRuleGroupAssociationStatus: FirewallRuleGroupAssociationStatusSchema,
    GetFirewallRuleGroupAssociationRequest: GetFirewallRuleGroupAssociationRequestSchema,
    GetFirewallRuleGroupAssociationResponse: GetFirewallRuleGroupAssociationResponseSchema,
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
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverGetfirewallrulegroupassociationModel.GetFirewallRuleGroupAssociationHeaders,
      body: 'GetFirewallRuleGroupAssociationRequest',
      response: {
        200: 'GetFirewallRuleGroupAssociationResponse',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'InternalServiceErrorException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC.',
        operationId: 'GetFirewallRuleGroupAssociation',
      },
    },
  )

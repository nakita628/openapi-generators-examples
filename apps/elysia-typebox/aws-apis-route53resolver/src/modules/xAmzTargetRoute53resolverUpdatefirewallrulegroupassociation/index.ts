import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreatorRequestIdSchema,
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
  UpdateFirewallRuleGroupAssociationRequestSchema,
  UpdateFirewallRuleGroupAssociationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverUpdatefirewallrulegroupassociationModel } from './model'

export const xAmzTargetRoute53resolverUpdatefirewallrulegroupassociation = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreatorRequestId: CreatorRequestIdSchema,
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
    UpdateFirewallRuleGroupAssociationRequest: UpdateFirewallRuleGroupAssociationRequestSchema,
    UpdateFirewallRuleGroupAssociationResponse: UpdateFirewallRuleGroupAssociationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53resolverUpdatefirewallrulegroupassociationModel.UpdateFirewallRuleGroupAssociationHeaders,
      body: 'UpdateFirewallRuleGroupAssociationRequest',
      response: {
        200: 'UpdateFirewallRuleGroupAssociationResponse',
        480: 'ResourceNotFoundException',
        481: 'ValidationException',
        482: 'ConflictException',
        483: 'AccessDeniedException',
        484: 'InternalServiceErrorException',
        485: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          'Changes the association of a <a>FirewallRuleGroup</a> with a VPC. The association enables DNS filtering for the VPC. ',
        operationId: 'UpdateFirewallRuleGroupAssociation',
      },
    },
  )

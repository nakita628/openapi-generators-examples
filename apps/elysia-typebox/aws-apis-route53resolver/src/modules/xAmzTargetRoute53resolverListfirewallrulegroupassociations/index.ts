import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  CreatorRequestIdSchema,
  FirewallRuleGroupAssociationSchema,
  FirewallRuleGroupAssociationStatusSchema,
  FirewallRuleGroupAssociationsSchema,
  InternalServiceErrorExceptionSchema,
  ListFirewallRuleGroupAssociationsRequestSchema,
  ListFirewallRuleGroupAssociationsResponseSchema,
  MaxResultsSchema,
  MutationProtectionStatusSchema,
  NameSchema,
  NextTokenSchema,
  PrioritySchema,
  ResourceIdSchema,
  Rfc3339TimeStringSchema,
  ServicePrincipleSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53resolverListfirewallrulegroupassociationsModel } from './model'

export const xAmzTargetRoute53resolverListfirewallrulegroupassociations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    CreatorRequestId: CreatorRequestIdSchema,
    FirewallRuleGroupAssociation: FirewallRuleGroupAssociationSchema,
    FirewallRuleGroupAssociationStatus: FirewallRuleGroupAssociationStatusSchema,
    FirewallRuleGroupAssociations: FirewallRuleGroupAssociationsSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    ListFirewallRuleGroupAssociationsRequest: ListFirewallRuleGroupAssociationsRequestSchema,
    ListFirewallRuleGroupAssociationsResponse: ListFirewallRuleGroupAssociationsResponseSchema,
    MaxResults: MaxResultsSchema,
    MutationProtectionStatus: MutationProtectionStatusSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Priority: PrioritySchema,
    ResourceId: ResourceIdSchema,
    Rfc3339TimeString: Rfc3339TimeStringSchema,
    ServicePrinciple: ServicePrincipleSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetRoute53resolverListfirewallrulegroupassociationsModel.ListFirewallRuleGroupAssociationsQuery,
      headers:
        XAmzTargetRoute53resolverListfirewallrulegroupassociationsModel.ListFirewallRuleGroupAssociationsHeaders,
      body: 'ListFirewallRuleGroupAssociationsRequest',
      response: {
        200: 'ListFirewallRuleGroupAssociationsResponse',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'InternalServiceErrorException',
        483: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. </p> <p>A single call might return only a partial list of the associations. For information, see <code>MaxResults</code>. </p>',
        operationId: 'ListFirewallRuleGroupAssociations',
      },
    },
  )

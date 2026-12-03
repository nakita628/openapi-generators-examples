import { Elysia } from 'elysia'
import {
  FirewallPolicyIdSchema,
  FirewallPolicyNameSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ListThirdPartyFirewallFirewallPoliciesRequestSchema,
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThirdPartyFirewallSchema,
  ThirdPartyFirewallFirewallPoliciesSchema,
  ThirdPartyFirewallFirewallPolicySchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListthirdpartyfirewallfirewallpoliciesModel } from './model'

export const xAmzTargetAwsfms20180101Listthirdpartyfirewallfirewallpolicies = new Elysia()
  .model({
    FirewallPolicyId: FirewallPolicyIdSchema,
    FirewallPolicyName: FirewallPolicyNameSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListThirdPartyFirewallFirewallPoliciesRequest:
      ListThirdPartyFirewallFirewallPoliciesRequestSchema,
    ListThirdPartyFirewallFirewallPoliciesResponse:
      ListThirdPartyFirewallFirewallPoliciesResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThirdPartyFirewall: ThirdPartyFirewallSchema,
    ThirdPartyFirewallFirewallPolicies: ThirdPartyFirewallFirewallPoliciesSchema,
    ThirdPartyFirewallFirewallPolicy: ThirdPartyFirewallFirewallPolicySchema,
  })
  .post(
    '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsfms20180101ListthirdpartyfirewallfirewallpoliciesModel.ListThirdPartyFirewallFirewallPoliciesQuery,
      headers:
        XAmzTargetAwsfms20180101ListthirdpartyfirewallfirewallpoliciesModel.ListThirdPartyFirewallFirewallPoliciesHeaders,
      body: 'ListThirdPartyFirewallFirewallPoliciesRequest',
      response: {
        200: 'ListThirdPartyFirewallFirewallPoliciesResponse',
        480: 'InvalidOperationException',
        481: 'InvalidInputException',
        482: 'ResourceNotFoundException',
        483: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          "Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account.",
        operationId: 'ListThirdPartyFirewallFirewallPolicies',
      },
    },
  )

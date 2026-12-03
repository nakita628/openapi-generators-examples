import { Elysia } from 'elysia'
import {
  FirewallPoliciesSchema,
  FirewallPolicyMetadataSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListFirewallPoliciesRequestSchema,
  ListFirewallPoliciesResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112ListfirewallpoliciesModel } from './model'

export const xAmzTargetNetworkfirewall20201112Listfirewallpolicies = new Elysia()
  .model({
    FirewallPolicies: FirewallPoliciesSchema,
    FirewallPolicyMetadata: FirewallPolicyMetadataSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFirewallPoliciesRequest: ListFirewallPoliciesRequestSchema,
    ListFirewallPoliciesResponse: ListFirewallPoliciesResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetNetworkfirewall20201112ListfirewallpoliciesModel.ListFirewallPoliciesQuery,
      headers:
        XAmzTargetNetworkfirewall20201112ListfirewallpoliciesModel.ListFirewallPoliciesHeaders,
      body: 'ListFirewallPoliciesRequest',
      response: {
        200: 'ListFirewallPoliciesResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. ',
        operationId: 'ListFirewallPolicies',
      },
    },
  )

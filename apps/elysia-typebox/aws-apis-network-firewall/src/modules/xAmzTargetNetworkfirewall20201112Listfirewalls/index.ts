import { Elysia } from 'elysia'
import {
  FirewallMetadataSchema,
  FirewallsSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListFirewallsRequestSchema,
  ListFirewallsResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ThrottlingExceptionSchema,
  VpcIdSchema,
  VpcIdsSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112ListfirewallsModel } from './model'

export const xAmzTargetNetworkfirewall20201112Listfirewalls = new Elysia()
  .model({
    FirewallMetadata: FirewallMetadataSchema,
    Firewalls: FirewallsSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFirewallsRequest: ListFirewallsRequestSchema,
    ListFirewallsResponse: ListFirewallsResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    VpcId: VpcIdSchema,
    VpcIds: VpcIdsSchema,
  })
  .post('/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetNetworkfirewall20201112ListfirewallsModel.ListFirewallsQuery,
    headers: XAmzTargetNetworkfirewall20201112ListfirewallsModel.ListFirewallsHeaders,
    body: 'ListFirewallsRequest',
    response: {
      200: 'ListFirewallsResponse',
      480: 'InvalidRequestException',
      481: 'InternalServerError',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs.</p> <p>Depending on your setting for max results and the number of firewalls, a single call might not return the full list. </p>',
      operationId: 'ListFirewalls',
    },
  })

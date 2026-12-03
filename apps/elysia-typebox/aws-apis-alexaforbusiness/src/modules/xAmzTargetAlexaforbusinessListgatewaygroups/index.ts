import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewayGroupDescriptionSchema,
  GatewayGroupNameSchema,
  GatewayGroupSummariesSchema,
  GatewayGroupSummarySchema,
  ListGatewayGroupsRequestSchema,
  ListGatewayGroupsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListgatewaygroupsModel } from './model'

export const xAmzTargetAlexaforbusinessListgatewaygroups = new Elysia()
  .model({
    Arn: ArnSchema,
    GatewayGroupDescription: GatewayGroupDescriptionSchema,
    GatewayGroupName: GatewayGroupNameSchema,
    GatewayGroupSummaries: GatewayGroupSummariesSchema,
    GatewayGroupSummary: GatewayGroupSummarySchema,
    ListGatewayGroupsRequest: ListGatewayGroupsRequestSchema,
    ListGatewayGroupsResponse: ListGatewayGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessListgatewaygroupsModel.ListGatewayGroupsQuery,
    headers: XAmzTargetAlexaforbusinessListgatewaygroupsModel.ListGatewayGroupsHeaders,
    body: 'ListGatewayGroupsRequest',
    response: { 200: 'ListGatewayGroupsResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
      operationId: 'ListGatewayGroups',
    },
  })

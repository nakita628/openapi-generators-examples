import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewayDescriptionSchema,
  GatewayNameSchema,
  GatewaySummariesSchema,
  GatewaySummarySchema,
  GatewayVersionSchema,
  ListGatewaysRequestSchema,
  ListGatewaysResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListgatewaysModel } from './model'

export const xAmzTargetAlexaforbusinessListgateways = new Elysia()
  .model({
    Arn: ArnSchema,
    GatewayDescription: GatewayDescriptionSchema,
    GatewayName: GatewayNameSchema,
    GatewaySummaries: GatewaySummariesSchema,
    GatewaySummary: GatewaySummarySchema,
    GatewayVersion: GatewayVersionSchema,
    ListGatewaysRequest: ListGatewaysRequestSchema,
    ListGatewaysResponse: ListGatewaysResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ListGateways', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAlexaforbusinessListgatewaysModel.ListGatewaysQuery,
    headers: XAmzTargetAlexaforbusinessListgatewaysModel.ListGatewaysHeaders,
    body: 'ListGatewaysRequest',
    response: { 200: 'ListGatewaysResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves a list of gateway summaries. Use GetGateway to retrieve details of a specific gateway. An optional gateway group ARN can be provided to only retrieve gateway summaries of gateways that are associated with that gateway group ARN.',
      operationId: 'ListGateways',
    },
  })

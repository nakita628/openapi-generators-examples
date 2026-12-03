import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InstanceArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTrafficDistributionGroupsResponseSchema,
  Name128Schema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TrafficDistributionGroupArnSchema,
  TrafficDistributionGroupIdSchema,
  TrafficDistributionGroupStatusSchema,
  TrafficDistributionGroupSummarySchema,
  TrafficDistributionGroupSummaryListSchema,
} from '../../components/schemas'
import { TrafficDistributionGroupsModel } from './model'

export const trafficDistributionGroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InstanceArn: InstanceArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTrafficDistributionGroupsResponse: ListTrafficDistributionGroupsResponseSchema,
    Name128: Name128Schema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TrafficDistributionGroupArn: TrafficDistributionGroupArnSchema,
    TrafficDistributionGroupId: TrafficDistributionGroupIdSchema,
    TrafficDistributionGroupStatus: TrafficDistributionGroupStatusSchema,
    TrafficDistributionGroupSummary: TrafficDistributionGroupSummarySchema,
    TrafficDistributionGroupSummaryList: TrafficDistributionGroupSummaryListSchema,
  })
  .get('/traffic-distribution-groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TrafficDistributionGroupsModel.ListTrafficDistributionGroupsQuery,
    headers: TrafficDistributionGroupsModel.ListTrafficDistributionGroupsHeaders,
    response: {
      200: 'ListTrafficDistributionGroupsResponse',
      480: 'InvalidRequestException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Lists traffic distribution groups.',
      operationId: 'ListTrafficDistributionGroups',
    },
  })

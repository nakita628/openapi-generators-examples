import { Elysia } from 'elysia'
import {
  DashboardSummariesSchema,
  DashboardSummarySchema,
  DescriptionSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDashboardsResponseSchema,
  NameSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { DashboardsProjectidModel } from './model'

export const dashboardsProjectid = new Elysia()
  .model({
    DashboardSummaries: DashboardSummariesSchema,
    DashboardSummary: DashboardSummarySchema,
    Description: DescriptionSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDashboardsResponse: ListDashboardsResponseSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/dashboards#projectId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DashboardsProjectidModel.ListDashboardsQuery,
    headers: DashboardsProjectidModel.ListDashboardsHeaders,
    response: {
      200: 'ListDashboardsResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.',
      operationId: 'ListDashboards',
    },
  })

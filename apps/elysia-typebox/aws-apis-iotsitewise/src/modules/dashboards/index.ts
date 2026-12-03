import { Elysia } from 'elysia'
import {
  ARNSchema,
  CreateDashboardResponseSchema,
  DashboardDefinitionSchema,
  DeleteDashboardResponseSchema,
  DescribeDashboardResponseSchema,
  DescriptionSchema,
  IDSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateDashboardResponseSchema,
} from '../../components/schemas'
import { DashboardsModel } from './model'

export const dashboards = new Elysia()
  .model({
    ARN: ARNSchema,
    CreateDashboardResponse: CreateDashboardResponseSchema,
    DashboardDefinition: DashboardDefinitionSchema,
    DeleteDashboardResponse: DeleteDashboardResponseSchema,
    DescribeDashboardResponse: DescribeDashboardResponseSchema,
    Description: DescriptionSchema,
    ID: IDSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateDashboardResponse: UpdateDashboardResponseSchema,
  })
  .post('/dashboards', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DashboardsModel.CreateDashboardHeaders,
    body: DashboardsModel.CreateDashboardBody,
    response: {
      201: 'CreateDashboardResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates a dashboard in an IoT SiteWise Monitor project.',
      operationId: 'CreateDashboard',
    },
  })
  .get('/dashboards/:dashboardId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.DescribeDashboardParams,
    headers: DashboardsModel.DescribeDashboardHeaders,
    response: {
      200: 'DescribeDashboardResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a dashboard.',
      operationId: 'DescribeDashboard',
    },
  })
  .put('/dashboards/:dashboardId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.UpdateDashboardParams,
    headers: DashboardsModel.UpdateDashboardHeaders,
    body: DashboardsModel.UpdateDashboardBody,
    response: {
      200: 'UpdateDashboardResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates an IoT SiteWise Monitor dashboard.',
      operationId: 'UpdateDashboard',
    },
  })
  .delete('/dashboards/:dashboardId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.DeleteDashboardParams,
    query: DashboardsModel.DeleteDashboardQuery,
    headers: DashboardsModel.DeleteDashboardHeaders,
    response: {
      204: 'DeleteDashboardResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Deletes a dashboard from IoT SiteWise Monitor.',
      operationId: 'DeleteDashboard',
    },
  })

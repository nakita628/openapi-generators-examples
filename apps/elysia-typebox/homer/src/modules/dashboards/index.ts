import { Elysia, t } from 'elysia'
import {
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { DashboardsModel } from './model'

export const dashboards = new Elysia()
  .model({
    DashboardElement: DashboardElementSchema,
    DashboardListResponse: DashboardListResponseSchema,
    DashboardResponse: DashboardResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/dashboards', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardsModel.dashboardsListQuery,
    response: {
      200: 'DashboardListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Dashboards'], summary: 'List dashboards', operationId: 'dashboardsList' },
  })
  .post('/dashboards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardElement',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Dashboards'], summary: 'Create dashboard', operationId: 'dashboardsCreate' },
  })
  .get('/dashboards/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.dashboardsGetParams,
    response: {
      200: 'DashboardResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Dashboards'], summary: 'Get dashboard', operationId: 'dashboardsGet' },
  })
  .put('/dashboards/:dashboardId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.dashboardsUpdateParams,
    body: 'DashboardElement',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Dashboards'], summary: 'Update dashboard', operationId: 'dashboardsUpdate' },
  })
  .delete('/dashboards/:dashboardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardsModel.dashboardsDeleteParams,
    response: { 204: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Dashboards'], summary: 'Delete dashboard', operationId: 'dashboardsDelete' },
  })

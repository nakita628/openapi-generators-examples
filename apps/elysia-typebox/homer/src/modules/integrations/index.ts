import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    GrafanaDashboardResponse: GrafanaDashboardResponseSchema,
    GrafanaFoldersResponse: GrafanaFoldersResponseSchema,
    GrafanaStatusResponse: GrafanaStatusResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/integrations/grafana/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GrafanaStatusResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Integrations'], summary: 'Grafana status', operationId: 'grafanaStatusGet' },
  })
  .get('/integrations/grafana/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: IntegrationsModel.grafanaFoldersListQuery,
    response: {
      200: 'GrafanaFoldersResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Grafana folders',
      operationId: 'grafanaFoldersList',
    },
  })
  .get('/integrations/grafana/dashboards/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.grafanaDashboardGetParams,
    response: {
      200: 'GrafanaDashboardResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Grafana dashboard by UID',
      operationId: 'grafanaDashboardGet',
    },
  })

import { Elysia, t } from 'elysia'
import {
  ChartEntityResponseSchemaSchema,
  ChartFavStarResponseResultSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  DatabaseSchema,
  GetFavStarIdsSchemaSchema,
  GetFavStarIdsSchema2Schema,
  Meta14Schema,
  Meta15Schema,
  Meta16Schema,
  Meta17Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  RolesSchema,
  UserSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  ThumbnailQuerySchemaSchema,
} from '../../components/schemas'
import { DashboardModel } from './model'

export const dashboard = new Elysia()
  .model({
    ChartEntityResponseSchema: ChartEntityResponseSchemaSchema,
    ChartFavStarResponseResult: ChartFavStarResponseResultSchema,
    DashboardDatasetSchema: DashboardDatasetSchemaSchema,
    DashboardGetResponseSchema: DashboardGetResponseSchemaSchema,
    DashboardRestApiGetList: DashboardRestApiGetListSchema,
    DashboardRestApiPost: DashboardRestApiPostSchema,
    DashboardRestApiPut: DashboardRestApiPutSchema,
    Database: DatabaseSchema,
    GetFavStarIdsSchema: GetFavStarIdsSchemaSchema,
    GetFavStarIdsSchema2: GetFavStarIdsSchema2Schema,
    Meta14: Meta14Schema,
    Meta15: Meta15Schema,
    Meta16: Meta16Schema,
    Meta17: Meta17Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    Roles: RolesSchema,
    User: UserSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
    ThumbnailQuerySchema: ThumbnailQuerySchemaSchema,
  })
  .get('/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardModel.getDashboardQuery,
    response: {
      200: DashboardModel.getDashboardResponse200,
      400: DashboardModel.getDashboardResponse400,
      401: DashboardModel.getDashboardResponse401,
      422: DashboardModel.getDashboardResponse422,
      500: DashboardModel.getDashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description:
        'Get a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getDashboard',
      security: [{ jwt: [] }],
    },
  })
  .post('/dashboard', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DashboardRestApiPost',
    response: {
      201: DashboardModel.postDashboardResponse201,
      302: t.Void(),
      400: DashboardModel.postDashboardResponse400,
      401: DashboardModel.postDashboardResponse401,
      404: DashboardModel.postDashboardResponse404,
      500: DashboardModel.postDashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Create a new Dashboard.',
      operationId: 'postDashboard',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dashboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardModel.deleteDashboardQuery,
    response: {
      200: DashboardModel.deleteDashboardResponse200,
      401: DashboardModel.deleteDashboardResponse401,
      403: DashboardModel.deleteDashboardResponse403,
      404: DashboardModel.deleteDashboardResponse404,
      422: DashboardModel.deleteDashboardResponse422,
      500: DashboardModel.deleteDashboardResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Deletes multiple Dashboards in a bulk operation.',
      operationId: 'deleteDashboard',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardModel.getDashboard_infoQuery,
    response: {
      200: DashboardModel.getDashboard_infoResponse200,
      400: DashboardModel.getDashboard_infoResponse400,
      401: DashboardModel.getDashboard_infoResponse401,
      422: DashboardModel.getDashboard_infoResponse422,
      500: DashboardModel.getDashboard_infoResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Several metadata information about dashboard API endpoints.',
      operationId: 'getDashboard_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardModel.getDashboardExportQuery,
    response: {
      200: t.Void(),
      400: DashboardModel.getDashboardExportResponse400,
      401: DashboardModel.getDashboardExportResponse401,
      404: DashboardModel.getDashboardExportResponse404,
      422: DashboardModel.getDashboardExportResponse422,
      500: DashboardModel.getDashboardExportResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Exports multiple Dashboards and downloads them as YAML files.',
      operationId: 'getDashboardExport',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/favorite_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: DashboardModel.getDashboardFavorite_statusQuery,
    response: {
      200: 'GetFavStarIdsSchema',
      400: DashboardModel.getDashboardFavorite_statusResponse400,
      401: DashboardModel.getDashboardFavorite_statusResponse401,
      404: DashboardModel.getDashboardFavorite_statusResponse404,
      500: DashboardModel.getDashboardFavorite_statusResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Check favorited dashboards for current user',
      operationId: 'getDashboardFavorite_status',
      security: [{ jwt: [] }],
    },
  })
  .post('/dashboard/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: DashboardModel.postDashboardImportBody,
    response: {
      200: DashboardModel.postDashboardImportResponse200,
      400: DashboardModel.postDashboardImportResponse400,
      401: DashboardModel.postDashboardImportResponse401,
      422: DashboardModel.postDashboardImportResponse422,
      500: DashboardModel.postDashboardImportResponse500,
    },
    detail: { tags: ['Dashboards'], operationId: 'postDashboardImport', security: [{ jwt: [] }] },
  })
  .get('/dashboard/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.getDashboardRelatedByColumn_nameParams,
    query: DashboardModel.getDashboardRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: DashboardModel.getDashboardRelatedByColumn_nameResponse400,
      401: DashboardModel.getDashboardRelatedByColumn_nameResponse401,
      404: DashboardModel.getDashboardRelatedByColumn_nameResponse404,
      500: DashboardModel.getDashboardRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Get a list of all possible owners for a dashboard.',
      operationId: 'getDashboardRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/:id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.getDashboardById_or_slugParams,
    response: {
      200: DashboardModel.getDashboardById_or_slugResponse200,
      302: t.Void(),
      400: DashboardModel.getDashboardById_or_slugResponse400,
      401: DashboardModel.getDashboardById_or_slugResponse401,
      404: DashboardModel.getDashboardById_or_slugResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Get a dashboard detail information.',
      operationId: 'getDashboardById_or_slug',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/:id_or_slug/charts', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.getDashboardById_or_slugChartsParams,
    response: {
      200: DashboardModel.getDashboardById_or_slugChartsResponse200,
      302: t.Void(),
      400: DashboardModel.getDashboardById_or_slugChartsResponse400,
      401: DashboardModel.getDashboardById_or_slugChartsResponse401,
      404: DashboardModel.getDashboardById_or_slugChartsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Get the chart definitions for a given dashboard',
      operationId: 'getDashboardById_or_slugCharts',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/:id_or_slug/datasets', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.getDashboardById_or_slugDatasetsParams,
    response: {
      200: DashboardModel.getDashboardById_or_slugDatasetsResponse200,
      302: t.Void(),
      400: DashboardModel.getDashboardById_or_slugDatasetsResponse400,
      401: DashboardModel.getDashboardById_or_slugDatasetsResponse401,
      404: DashboardModel.getDashboardById_or_slugDatasetsResponse404,
    },
    detail: {
      tags: ['Dashboards'],
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      operationId: 'getDashboardById_or_slugDatasets',
      security: [{ jwt: [] }],
    },
  })
  .put('/dashboard/:id_or_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.putDashboardById_or_slugParams,
    body: 'DashboardRestApiPut',
    response: {
      200: DashboardModel.putDashboardById_or_slugResponse200,
      400: DashboardModel.putDashboardById_or_slugResponse400,
      401: DashboardModel.putDashboardById_or_slugResponse401,
      403: DashboardModel.putDashboardById_or_slugResponse403,
      404: DashboardModel.putDashboardById_or_slugResponse404,
      422: DashboardModel.putDashboardById_or_slugResponse422,
      500: DashboardModel.putDashboardById_or_slugResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Changes a Dashboard.',
      operationId: 'putDashboardById_or_slug',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dashboard/:id_or_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.deleteDashboardById_or_slugParams,
    response: {
      200: DashboardModel.deleteDashboardById_or_slugResponse200,
      401: DashboardModel.deleteDashboardById_or_slugResponse401,
      403: DashboardModel.deleteDashboardById_or_slugResponse403,
      404: DashboardModel.deleteDashboardById_or_slugResponse404,
      422: DashboardModel.deleteDashboardById_or_slugResponse422,
      500: DashboardModel.deleteDashboardById_or_slugResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Deletes a Dashboard.',
      operationId: 'deleteDashboardById_or_slug',
      security: [{ jwt: [] }],
    },
  })
  .get('/dashboard/:id_or_slug/thumbnail/:digest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DashboardModel.getDashboardById_or_slugThumbnailByDigestParams,
    query: DashboardModel.getDashboardById_or_slugThumbnailByDigestQuery,
    response: {
      200: t.Void(),
      202: DashboardModel.getDashboardById_or_slugThumbnailByDigestResponse202,
      401: DashboardModel.getDashboardById_or_slugThumbnailByDigestResponse401,
      404: DashboardModel.getDashboardById_or_slugThumbnailByDigestResponse404,
      422: DashboardModel.getDashboardById_or_slugThumbnailByDigestResponse422,
      500: DashboardModel.getDashboardById_or_slugThumbnailByDigestResponse500,
    },
    detail: {
      tags: ['Dashboards'],
      description: 'Compute async or get already computed dashboard thumbnail from cache.',
      operationId: 'getDashboardById_or_slugThumbnailByDigest',
      security: [{ jwt: [] }],
    },
  })

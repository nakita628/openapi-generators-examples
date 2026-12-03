import { Elysia } from 'elysia'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../../components/schemas'
import { StatusDashboardsModel } from './model'

export const statusDashboards = new Elysia()
  .model({
    CursorPagination: CursorPaginationSchema,
    Impact: ImpactSchema,
    LiveListResponse: LiveListResponseSchema,
    StatusDashboard: StatusDashboardSchema,
  })
  .get('/status_dashboards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: StatusDashboardsModel.listStatusDashboardsHeaders,
    response: {
      200: StatusDashboardsModel.listStatusDashboardsResponse200,
      401: StatusDashboardsModel.listStatusDashboardsResponse401,
      403: StatusDashboardsModel.listStatusDashboardsResponse403,
      429: StatusDashboardsModel.listStatusDashboardsResponse429,
    },
    detail: {
      tags: ['Status Dashboards'],
      summary: 'List Status Dashboards',
      description:
        "Get all your account's custom Status Dashboard views.\n\nScoped OAuth requires: `status_dashboards.read`\n",
      operationId: 'listStatusDashboards',
    },
  })
  .get('/status_dashboards/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusDashboardsModel.getStatusDashboardByIdParams,
    headers: StatusDashboardsModel.getStatusDashboardByIdHeaders,
    response: {
      200: StatusDashboardsModel.getStatusDashboardByIdResponse200,
      400: StatusDashboardsModel.getStatusDashboardByIdResponse400,
      401: StatusDashboardsModel.getStatusDashboardByIdResponse401,
      403: StatusDashboardsModel.getStatusDashboardByIdResponse403,
      422: StatusDashboardsModel.getStatusDashboardByIdResponse422,
      429: StatusDashboardsModel.getStatusDashboardByIdResponse429,
    },
    detail: {
      tags: ['Status Dashboards'],
      summary: 'Get a single Status Dashboard by `id`',
      description:
        'Get a Status Dashboard by its PagerDuty `id`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      operationId: 'getStatusDashboardById',
    },
  })
  .get('/status_dashboards/:id/service_impacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdParams,
    query: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdQuery,
    headers: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdHeaders,
    response: {
      200: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse200,
      400: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse400,
      401: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse401,
      403: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse403,
      422: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse422,
      429: StatusDashboardsModel.getStatusDashboardServiceImpactsByIdResponse429,
    },
    detail: {
      tags: ['Status Dashboards'],
      summary: 'Get impacted Business Services for a Status Dashboard by `id`.',
      description:
        'Get impacted Business Services for a Status Dashboard by `id`\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the specified Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get Impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sorted response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      operationId: 'getStatusDashboardServiceImpactsById',
    },
  })
  .get('/status_dashboards/url_slugs/:url_slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatusDashboardsModel.getStatusDashboardByUrlSlugParams,
    headers: StatusDashboardsModel.getStatusDashboardByUrlSlugHeaders,
    response: {
      200: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse200,
      400: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse400,
      401: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse401,
      403: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse403,
      422: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse422,
      429: StatusDashboardsModel.getStatusDashboardByUrlSlugResponse429,
    },
    detail: {
      tags: ['Status Dashboards'],
      summary: 'Get a single Status Dashboard by `url_slug`',
      description:
        'Get a Status Dashboard by its PagerDuty `url_slug`.  A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
      operationId: 'getStatusDashboardByUrlSlug',
    },
  })
  .get(
    '/status_dashboards/url_slugs/:url_slug/service_impacts',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugParams,
      query: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugQuery,
      headers: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugHeaders,
      response: {
        200: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse200,
        400: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse400,
        401: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse401,
        403: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse403,
        422: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse422,
        429: StatusDashboardsModel.getStatusDashboardServiceImpactsByUrlSlugResponse429,
      },
      detail: {
        tags: ['Status Dashboards'],
        summary: 'Get impacted Business Services for a  Status Dashboard by `url_slug`',
        description:
          'Get Business Service Impacts for the Business Services on a Status Dashboard by its `url_slug`. A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sored response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
        operationId: 'getStatusDashboardServiceImpactsByUrlSlug',
      },
    },
  )

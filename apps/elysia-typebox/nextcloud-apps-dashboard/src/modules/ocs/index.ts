import { Elysia } from 'elysia'
import {
  OCSMetaSchema,
  WidgetSchema,
  WidgetItemSchema,
  WidgetItemsSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    OCSMeta: OCSMetaSchema,
    Widget: WidgetSchema,
    WidgetItem: WidgetItemSchema,
    WidgetItems: WidgetItemsSchema,
  })
  .get('/ocs/v2.php/apps/dashboard/api/v1/widget-items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.dashboardApiGetWidgetItemsQuery,
    headers: OcsModel.dashboardApiGetWidgetItemsHeaders,
    response: {
      200: OcsModel.dashboardApiGetWidgetItemsResponse200,
      401: OcsModel.dashboardApiGetWidgetItemsResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Get the items for the widgets',
      operationId: 'dashboard_api-get-widget-items',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dashboard/api/v2/widget-items', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.dashboardApiGetWidgetItemsV2Query,
    headers: OcsModel.dashboardApiGetWidgetItemsV2Headers,
    response: {
      200: OcsModel.dashboardApiGetWidgetItemsV2Response200,
      401: OcsModel.dashboardApiGetWidgetItemsV2Response401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Get the items for the widgets',
      operationId: 'dashboard_api-get-widget-items-v2',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dashboard/api/v1/widgets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.dashboardApiGetWidgetsHeaders,
    response: {
      200: OcsModel.dashboardApiGetWidgetsResponse200,
      401: OcsModel.dashboardApiGetWidgetsResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Get the widgets',
      operationId: 'dashboard_api-get-widgets',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dashboard/api/v3/layout', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.dashboardApiGetLayoutHeaders,
    response: {
      200: OcsModel.dashboardApiGetLayoutResponse200,
      401: OcsModel.dashboardApiGetLayoutResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Get the layout',
      operationId: 'dashboard_api-get-layout',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/dashboard/api/v3/layout', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.dashboardApiUpdateLayoutHeaders,
    body: OcsModel.dashboardApiUpdateLayoutBody,
    response: {
      200: OcsModel.dashboardApiUpdateLayoutResponse200,
      401: OcsModel.dashboardApiUpdateLayoutResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Update the layout',
      operationId: 'dashboard_api-update-layout',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/dashboard/api/v3/statuses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.dashboardApiGetStatusesHeaders,
    response: {
      200: OcsModel.dashboardApiGetStatusesResponse200,
      401: OcsModel.dashboardApiGetStatusesResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Get the statuses',
      operationId: 'dashboard_api-get-statuses',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/dashboard/api/v3/statuses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.dashboardApiUpdateStatusesHeaders,
    body: OcsModel.dashboardApiUpdateStatusesBody,
    response: {
      200: OcsModel.dashboardApiUpdateStatusesResponse200,
      401: OcsModel.dashboardApiUpdateStatusesResponse401,
    },
    detail: {
      tags: ['dashboard_api'],
      summary: 'Update the statuses',
      operationId: 'dashboard_api-update-statuses',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })

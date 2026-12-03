import { Elysia } from 'elysia'
import {
  ActivityLogSchema,
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  ActivityLogMetadataSchema,
  AdminSchema,
  AdminListSchema,
  ErrorSchema,
  PagesLinkSchema,
  TeamPriorityLevelSchema,
} from '../../components/schemas'
import { AdminsModel } from './model'

export const admins = new Elysia()
  .model({
    ActivityLog: ActivityLogSchema,
    ActivityLogEventTypeList: ActivityLogEventTypeListSchema,
    ActivityLogList: ActivityLogListSchema,
    ActivityLogMetadata: ActivityLogMetadataSchema,
    Admin: AdminSchema,
    AdminList: AdminListSchema,
    Error: ErrorSchema,
    PagesLink: PagesLinkSchema,
    TeamPriorityLevel: TeamPriorityLevelSchema,
  })
  .put('/admins/:admin_id/away', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.setAwayAdminParams,
    headers: AdminsModel.setAwayAdminHeaders,
    body: AdminsModel.setAwayAdminBody,
    response: {
      200: 'Admin',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      405: 'Error',
    },
    detail: {
      tags: ['Admins'],
      summary: 'Set an admin to away',
      description:
        'You can set an Admin as away for the Inbox.\n\nWhen `away_mode_reassign` is `true`, the request can return a `403` if the teammate does not have Inbox access.\n\nRequires the `update_admins` OAuth scope.\n',
      operationId: 'setAwayAdmin',
    },
  })
  .get('/admins/activity_logs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminsModel.listActivityLogsQuery,
    headers: AdminsModel.listActivityLogsHeaders,
    response: { 200: 'ActivityLogList', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'List all activity logs',
      description:
        'You can get a log of activities by all admins in an app.\n\nRequires the `read_admins` OAuth scope.\n',
      operationId: 'listActivityLogs',
    },
  })
  .post('/admins/activity_logs/search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminsModel.searchActivityLogsHeaders,
    body: AdminsModel.searchActivityLogsBody,
    response: { 200: 'ActivityLogList', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'Search activity logs',
      description:
        'Search and filter admin activity logs using a POST request with event type filter in the request body. You can find more details about the available event types in the List all activity log event types endpoint.\n\nResults are paginated by page number. Use `page` and `per_page` in the request body to choose a page. The `next` link in the response is a URL that keeps the query string of the request URL and sets `page` and `per_page` for the next page. It does not include the filters from your request body. To fetch the next page, send a POST request with the same request body to that URL. Query parameters in the `next` URL take precedence over `page` and `per_page` in the body.\n\nRequires the `read_admins` OAuth scope.\n',
      operationId: 'searchActivityLogs',
    },
  })
  .get('/admins/activity_log_event_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AdminsModel.listActivityLogEventTypesHeaders,
    response: { 200: 'ActivityLogEventTypeList', 401: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'List all activity log event types',
      description:
        'You can get a list of all activity log event types. This is useful for discovering valid values to use with the `event_types` filter on the Search activity logs endpoint.\n\nRequires the `read_admins` OAuth scope.\n',
      operationId: 'listActivityLogEventTypes',
    },
  })
  .get('/admins', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminsModel.listAdminsQuery,
    headers: AdminsModel.listAdminsHeaders,
    response: { 200: 'AdminList', 401: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'List all admins',
      description:
        'You can fetch a list of admins for a given workspace.\n\nRequires the `read_admins` OAuth scope.\n',
      operationId: 'listAdmins',
    },
  })
  .get('/admins/:admin_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AdminsModel.retrieveAdminParams,
    headers: AdminsModel.retrieveAdminHeaders,
    response: { 200: 'Admin', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Admins'],
      summary: 'Retrieve an admin',
      description:
        'You can retrieve the details of a single admin.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
      operationId: 'retrieveAdmin',
    },
  })
  .delete('/admins/remove', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminsModel.removeAdminQuery,
    headers: AdminsModel.removeAdminHeaders,
    response: {
      200: AdminsModel.removeAdminResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      405: 'Error',
    },
    detail: {
      tags: ['Admins'],
      summary: 'Remove an admin',
      description:
        "You can remove a single admin (teammate) from your workspace.\nRequires the `remove_admins` OAuth scope.\n\nThis removes the admin's access to the workspace. In most cases their\nwork is reassigned to the IDs given in the `reassign_*` parameters. In\nworkspaces with more than one seat type, no reassignment happens if the\nadmin has no seat, a Collaborator seat or a Lite seat.",
      operationId: 'removeAdmin',
    },
  })

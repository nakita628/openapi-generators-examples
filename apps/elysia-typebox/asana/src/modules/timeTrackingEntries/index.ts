import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  TaskCompactSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  UpdateTimeTrackingEntryRequestSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { TimeTrackingEntriesModel } from './model'

export const timeTrackingEntries = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    ProjectCompact: ProjectCompactSchema,
    TaskCompact: TaskCompactSchema,
    TimeTrackingCategoryCompact: TimeTrackingCategoryCompactSchema,
    TimeTrackingEntryBase: TimeTrackingEntryBaseSchema,
    TimeTrackingEntryCompact: TimeTrackingEntryCompactSchema,
    UpdateTimeTrackingEntryRequest: UpdateTimeTrackingEntryRequestSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/time_tracking_entries/:time_tracking_entry_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingEntriesModel.getTimeTrackingEntryParams,
    query: TimeTrackingEntriesModel.getTimeTrackingEntryQuery,
    response: {
      200: TimeTrackingEntriesModel.getTimeTrackingEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Get a time tracking entry',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>categories</code></td>\n    <td><code>time_tracking_categories:read</code></td>\n  </tr>\n</table>\n\nReturns the complete time tracking entry record for a single time tracking entry.',
      operationId: 'getTimeTrackingEntry',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_entries:read'] }],
    },
  })
  .put('/time_tracking_entries/:time_tracking_entry_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingEntriesModel.updateTimeTrackingEntryParams,
    query: TimeTrackingEntriesModel.updateTimeTrackingEntryQuery,
    body: TimeTrackingEntriesModel.updateTimeTrackingEntryBody,
    response: {
      200: TimeTrackingEntriesModel.updateTimeTrackingEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Update a time tracking entry',
      description:
        "A specific, existing time tracking entry can be updated by making a `PUT` request on\nthe URL for that time tracking entry. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated time tracking entry record.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `200` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
      operationId: 'updateTimeTrackingEntry',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/time_tracking_entries/:time_tracking_entry_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingEntriesModel.deleteTimeTrackingEntryParams,
    query: TimeTrackingEntriesModel.deleteTimeTrackingEntryQuery,
    response: {
      200: TimeTrackingEntriesModel.deleteTimeTrackingEntryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Delete a time tracking entry',
      description:
        "A specific, existing time tracking entry can be deleted by making a `DELETE` request on\nthe URL for that time tracking entry.\n\nReturns an empty data record.\n\n#### Access requirements\n\nThis endpoint is available only when time tracking is available through the domain's\nplan or add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error.",
      operationId: 'deleteTimeTrackingEntry',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/time_tracking_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeTrackingEntriesModel.getTimeTrackingEntriesQuery,
    response: {
      200: TimeTrackingEntriesModel.getTimeTrackingEntriesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Get multiple time tracking entries',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns a list of time tracking entries filtered to a task, attributed project, portfolio or user.',
      operationId: 'getTimeTrackingEntries',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_entries:read'] }],
    },
  })

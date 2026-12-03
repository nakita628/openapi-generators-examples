import { Elysia } from 'elysia'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TimesheetApprovalStatusesModel } from './model'

export const timesheetApprovalStatuses = new Elysia()
  .model({
    CreateTimesheetApprovalStatusRequest: CreateTimesheetApprovalStatusRequestSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TimesheetApprovalStatusCompact: TimesheetApprovalStatusCompactSchema,
    TimesheetApprovalStatusResponse: TimesheetApprovalStatusResponseSchema,
    UpdateTimesheetApprovalStatusRequest: UpdateTimesheetApprovalStatusRequestSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/timesheet_approval_statuses/:timesheet_approval_status_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimesheetApprovalStatusesModel.getTimesheetApprovalStatusParams,
    query: TimesheetApprovalStatusesModel.getTimesheetApprovalStatusQuery,
    response: {
      200: TimesheetApprovalStatusesModel.getTimesheetApprovalStatusResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Timesheet approval statuses'],
      summary: 'Get a timesheet approval status',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns the complete timesheet approval status record for a single timesheet approval status.',
      operationId: 'getTimesheetApprovalStatus',
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:read'] }],
    },
  })
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: TimesheetApprovalStatusesModel.updateTimesheetApprovalStatusParams,
      query: TimesheetApprovalStatusesModel.updateTimesheetApprovalStatusQuery,
      body: TimesheetApprovalStatusesModel.updateTimesheetApprovalStatusBody,
      response: {
        200: TimesheetApprovalStatusesModel.updateTimesheetApprovalStatusResponse200,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        402: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Timesheet approval statuses'],
        summary: 'Update a timesheet approval status',
        description:
          '<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nUpdates the approval status of a timesheet approval status. The update supports state transitions such as submitting, recalling submission, approving, and rejecting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Invalid transitions will result in a 400 error.',
        operationId: 'updateTimesheetApprovalStatus',
        security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:write'] }],
      },
    },
  )
  .get('/timesheet_approval_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimesheetApprovalStatusesModel.getTimesheetApprovalStatusesQuery,
    response: {
      200: TimesheetApprovalStatusesModel.getTimesheetApprovalStatusesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Timesheet approval statuses'],
      summary: 'Get multiple timesheet approval statuses',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns a list of timesheet approval statuses filtered by workspace and optionally by user, date range, or approval status.',
      operationId: 'getTimesheetApprovalStatuses',
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:read'] }],
    },
  })
  .post('/timesheet_approval_statuses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TimesheetApprovalStatusesModel.createTimesheetApprovalStatusQuery,
    body: TimesheetApprovalStatusesModel.createTimesheetApprovalStatusBody,
    response: {
      201: TimesheetApprovalStatusesModel.createTimesheetApprovalStatusResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Timesheet approval statuses'],
      summary: 'Create a timesheet approval status',
      description:
        "<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nCreates a new timesheet approval status for a user's timesheet week. The start_date must be a Monday or Sunday, and end_date must be the last day of that week (Sunday for a Monday start, Saturday for a Sunday start).\nReturns the created timesheet approval status record.",
      operationId: 'createTimesheetApprovalStatus',
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:write'] }],
    },
  })

import { Hono } from 'hono'
import {
  getTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler,
  putTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler,
  getTimesheetApprovalStatusesHandler,
  postTimesheetApprovalStatusesHandler,
} from '../routes'

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    getTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    putTimesheetApprovalStatusesTimesheetApprovalStatusGidHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/timesheet_approval_statuses',
    getTimesheetApprovalStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/timesheet_approval_statuses',
    postTimesheetApprovalStatusesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )

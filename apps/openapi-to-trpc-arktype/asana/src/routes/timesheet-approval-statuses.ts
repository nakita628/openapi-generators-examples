import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  NextPageSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

const t = initTRPC.create()

export const timesheetApprovalStatusesRouter = t.router({
  getTimesheetApprovalStatusesTimesheetApprovalStatusGid: t.procedure
    .input(
      type({
        timesheet_approval_status_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimesheetApprovalStatusesTimesheetApprovalStatusGid: t.procedure
    .input(
      type({
        timesheet_approval_status_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
        'data?': UpdateTimesheetApprovalStatusRequestSchema,
      }),
    )
    .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetApprovalStatuses: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        workspace: 'string',
        'user?': 'string',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'approval_statuses?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'approval_status' | 'created_at' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
      }),
    )
    .output(
      type({
        'data?': type(TimesheetApprovalStatusCompactSchema).array(),
        'next_page?': NextPageSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetApprovalStatuses: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
        ).array(),
        'data?': CreateTimesheetApprovalStatusRequestSchema,
      }),
    )
    .output(type({ 'data?': TimesheetApprovalStatusResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

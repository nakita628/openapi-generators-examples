import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  UpdateTimeTrackingEntryRequestSchema,
} from '../components'

const t = initTRPC.create()

export const timeTrackingEntriesRouter = t.router({
  getTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      type({
        time_tracking_entry_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'approval_status',
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'billable_status',
            'categories',
            'categories.color',
            'categories.name',
            'created_at',
            'created_by',
            'created_by.name',
            'description',
            'duration_minutes',
            'entered_on',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': TimeTrackingEntryBaseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(
      type({
        time_tracking_entry_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'approval_status',
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'billable_status',
            'categories',
            'categories.color',
            'categories.name',
            'created_at',
            'created_by',
            'created_by.name',
            'description',
            'duration_minutes',
            'entered_on',
            'task',
            'task.created_by',
            'task.name',
            'task.resource_subtype',
          ),
        ).array(),
        'data?': UpdateTimeTrackingEntryRequestSchema,
      }),
    )
    .output(type({ 'data?': TimeTrackingEntryBaseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeTrackingEntriesTimeTrackingEntryGid: t.procedure
    .input(type({ time_tracking_entry_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeTrackingEntries: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'task?': 'string',
        'attributable_to?': 'string',
        'portfolio?': 'string',
        'user?': 'string',
        'assignee?': 'string',
        'workspace?': 'string',
        'entered_on_start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'entered_on_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timesheet_approval_status?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(TimeTrackingEntryCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

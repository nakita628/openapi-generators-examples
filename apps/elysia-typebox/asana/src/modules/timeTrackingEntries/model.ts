import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  NextPageSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  UpdateTimeTrackingEntryRequestSchema,
} from '../../components/schemas'

export const TimeTrackingEntriesModel = {
  getTimeTrackingEntryParams: t.Object({ time_tracking_entry_gid: t.String() }),
  getTimeTrackingEntryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimeTrackingEntryResponse200: t.Object({ data: t.Optional(TimeTrackingEntryBaseSchema) }),
  updateTimeTrackingEntryParams: t.Object({ time_tracking_entry_gid: t.String() }),
  updateTimeTrackingEntryQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateTimeTrackingEntryBody: t.Object({ data: t.Optional(UpdateTimeTrackingEntryRequestSchema) }),
  updateTimeTrackingEntryResponse200: t.Object({ data: t.Optional(TimeTrackingEntryBaseSchema) }),
  deleteTimeTrackingEntryParams: t.Object({ time_tracking_entry_gid: t.String() }),
  deleteTimeTrackingEntryQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  deleteTimeTrackingEntryResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getTimeTrackingEntriesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    task: t.Optional(t.String()),
    attributable_to: t.Optional(t.String()),
    portfolio: t.Optional(t.String()),
    user: t.Optional(t.String()),
    assignee: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    entered_on_start_date: t.Optional(t.Date()),
    entered_on_end_date: t.Optional(t.Date()),
    timesheet_approval_status: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'assignee',
            'assignee.name',
            'attributable_to',
            'attributable_to.name',
            'attributable_to.resource_subtype',
            'categories',
            'categories.color',
            'categories.name',
            'created_by',
            'created_by.name',
            'duration_minutes',
            'entered_on',
            'offset',
            'path',
            'uri',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimeTrackingEntriesResponse200: t.Object({
    data: t.Optional(t.Array(TimeTrackingEntryCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
} as const

export type TimeTrackingEntriesModel = {
  [k in keyof typeof TimeTrackingEntriesModel]: UnwrapSchema<(typeof TimeTrackingEntriesModel)[k]>
}

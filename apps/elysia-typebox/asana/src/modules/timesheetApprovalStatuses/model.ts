import { t, type UnwrapSchema } from 'elysia'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  NextPageSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../../components/schemas'

export const TimesheetApprovalStatusesModel = {
  getTimesheetApprovalStatusParams: t.Object({ timesheet_approval_status_gid: t.String() }),
  getTimesheetApprovalStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'approval_status',
            'created_at',
            'end_date',
            'start_date',
            'user',
            'user.name',
            'workspace',
            'workspace.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimesheetApprovalStatusResponse200: t.Object({
    data: t.Optional(TimesheetApprovalStatusResponseSchema),
  }),
  updateTimesheetApprovalStatusParams: t.Object({ timesheet_approval_status_gid: t.String() }),
  updateTimesheetApprovalStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'approval_status',
            'created_at',
            'end_date',
            'start_date',
            'user',
            'user.name',
            'workspace',
            'workspace.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  updateTimesheetApprovalStatusBody: t.Object({
    data: t.Optional(UpdateTimesheetApprovalStatusRequestSchema),
  }),
  updateTimesheetApprovalStatusResponse200: t.Object({
    data: t.Optional(TimesheetApprovalStatusResponseSchema),
  }),
  getTimesheetApprovalStatusesQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    workspace: t.String(),
    user: t.Optional(t.String()),
    from_date: t.Optional(t.Date()),
    to_date: t.Optional(t.Date()),
    approval_statuses: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'approval_status',
            'created_at',
            'end_date',
            'offset',
            'path',
            'start_date',
            'uri',
            'user',
            'user.name',
            'workspace',
            'workspace.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTimesheetApprovalStatusesResponse200: t.Object({
    data: t.Optional(t.Array(TimesheetApprovalStatusCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  createTimesheetApprovalStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'approval_status',
            'created_at',
            'end_date',
            'start_date',
            'user',
            'user.name',
            'workspace',
            'workspace.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  createTimesheetApprovalStatusBody: t.Object({
    data: t.Optional(CreateTimesheetApprovalStatusRequestSchema),
  }),
  createTimesheetApprovalStatusResponse201: t.Object({
    data: t.Optional(TimesheetApprovalStatusResponseSchema),
  }),
} as const

export type TimesheetApprovalStatusesModel = {
  [k in keyof typeof TimesheetApprovalStatusesModel]: UnwrapSchema<
    (typeof TimesheetApprovalStatusesModel)[k]
  >
}

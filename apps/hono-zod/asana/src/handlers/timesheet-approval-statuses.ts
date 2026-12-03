import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', z.object({ timesheet_approval_status_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'approval_status',
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', z.object({ timesheet_approval_status_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'approval_status',
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: UpdateTimesheetApprovalStatusRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timesheet_approval_statuses',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        workspace: z.string(),
        user: z.string().exactOptional(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
        approval_statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timesheet_approval_statuses',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'approval_status',
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: CreateTimesheetApprovalStatusRequestSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

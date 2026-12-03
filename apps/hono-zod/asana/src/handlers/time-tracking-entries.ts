import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateTimeTrackingEntryRequestSchema } from '../components'

export const timeTrackingEntriesHandler = new Hono()
  .get(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', z.object({ time_tracking_entry_gid: z.string() })),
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', z.object({ time_tracking_entry_gid: z.string() })),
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: UpdateTimeTrackingEntryRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', z.object({ time_tracking_entry_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_entries',
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        task: z.string().exactOptional(),
        attributable_to: z.string().exactOptional(),
        portfolio: z.string().exactOptional(),
        user: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        entered_on_start_date: z.iso.date().exactOptional(),
        entered_on_end_date: z.iso.date().exactOptional(),
        timesheet_approval_status: z.string().exactOptional(),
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateTimeTrackingEntryRequestSchema } from '../components'

export const timeTrackingEntriesHandler = new Hono()
  .get(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', v.object({ time_tracking_entry_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', v.object({ time_tracking_entry_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: UpdateTimeTrackingEntryRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_entries/:time_tracking_entry_gid',
    sValidator('param', v.object({ time_tracking_entry_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_entries',
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          task: v.string(),
          attributable_to: v.string(),
          portfolio: v.string(),
          user: v.string(),
          assignee: v.string(),
          workspace: v.string(),
          entered_on_start_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          entered_on_end_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          timesheet_approval_status: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          offset: v.string(),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

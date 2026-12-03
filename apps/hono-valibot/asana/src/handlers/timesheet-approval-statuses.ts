import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', v.object({ timesheet_approval_status_gid: v.string() })),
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
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', v.object({ timesheet_approval_status_gid: v.string() })),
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
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: UpdateTimesheetApprovalStatusRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timesheet_approval_statuses',
    sValidator(
      'query',
      v.object({
        opt_pretty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        workspace: v.string(),
        user: v.optional(v.string()),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        approval_statuses: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        offset: v.optional(v.string()),
        opt_fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timesheet_approval_statuses',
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
                'created_at',
                'end_date',
                'start_date',
                'user',
                'user.name',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: CreateTimesheetApprovalStatusRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )

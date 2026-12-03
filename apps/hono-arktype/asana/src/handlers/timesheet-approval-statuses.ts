import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', type({ timesheet_approval_status_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    sValidator('param', type({ timesheet_approval_status_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': UpdateTimesheetApprovalStatusRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timesheet_approval_statuses',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workspace: 'string',
        'user?': 'string',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'approval_statuses?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timesheet_approval_statuses',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'approval_status' | 'created_at' | 'end_date' | 'start_date' | 'user' | 'user.name' | 'workspace' | 'workspace.name'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': CreateTimesheetApprovalStatusRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  UpdateTimeTrackingEntryRequestSchema,
  TimeTrackingEntryCompactSchema,
  TimeTrackingEntryBaseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const timeTrackingEntriesHandler = new Hono()
  .get(
    '/time_tracking_entries/:time_tracking_entry_gid',
    describeRoute({
      summary: 'Get a time tracking entry',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>categories</code></td>\n    <td><code>time_tracking_categories:read</code></td>\n  </tr>\n</table>\n\nReturns the complete time tracking entry record for a single time tracking entry.',
      tags: ['Time tracking entries'],
      operationId: 'getTimeTrackingEntry',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking entry.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': TimeTrackingEntryBaseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_entries:read'] }],
    }),
    validator('param', type({ time_tracking_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_entries/:time_tracking_entry_gid',
    describeRoute({
      summary: 'Update a time tracking entry',
      description:
        "A specific, existing time tracking entry can be updated by making a `PUT` request on\nthe URL for that time tracking entry. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated time tracking entry record.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `200` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
      tags: ['Time tracking entries'],
      operationId: 'updateTimeTrackingEntry',
      responses: {
        '200': {
          description: 'Successfully updated the time tracking entry.',
          content: {
            'application/json': {
              schema: resolver(type({ 'data?': TimeTrackingEntryBaseSchema })),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ time_tracking_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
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
        ),
      }),
    ),
    validator('json', type({ 'data?': UpdateTimeTrackingEntryRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_entries/:time_tracking_entry_gid',
    describeRoute({
      summary: 'Delete a time tracking entry',
      description:
        "A specific, existing time tracking entry can be deleted by making a `DELETE` request on\nthe URL for that time tracking entry.\n\nReturns an empty data record.\n\n#### Access requirements\n\nThis endpoint is available only when time tracking is available through the domain's\nplan or add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error.",
      tags: ['Time tracking entries'],
      operationId: 'deleteTimeTrackingEntry',
      responses: {
        '200': {
          description: 'Successfully deleted the specified time tracking entry.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    }),
    validator('param', type({ time_tracking_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_entries',
    describeRoute({
      summary: 'Get multiple time tracking entries',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns a list of time tracking entries filtered to a task, attributed project, portfolio or user.',
      tags: ['Time tracking entries'],
      operationId: 'getTimeTrackingEntries',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested time tracking entries.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(TimeTrackingEntryCompactSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_entries:read'] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            "'assignee' | 'assignee.name' | 'attributable_to' | 'attributable_to.name' | 'attributable_to.resource_subtype' | 'categories' | 'categories.color' | 'categories.name' | 'created_by' | 'created_by.name' | 'duration_minutes' | 'entered_on' | 'offset' | 'path' | 'uri'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

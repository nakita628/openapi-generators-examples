import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryUpdateRequestSchema,
} from '../components'

export const timeTrackingCategoriesHandler = new Hono()
  .get(
    '/time_tracking_categories/:time_tracking_category_gid',
    sValidator('param', type({ time_tracking_category_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_categories/:time_tracking_category_gid',
    sValidator('param', type({ time_tracking_category_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': TimeTrackingCategoryUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_categories/:time_tracking_category_gid',
    sValidator('param', type({ time_tracking_category_gid: 'string' })),
    sValidator(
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
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries',
    sValidator('param', type({ time_tracking_category_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
  .get(
    '/time_tracking_categories',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        workspace: 'string',
        'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name' | 'offset' | 'path' | 'uri'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/time_tracking_categories',
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'color' | 'is_archived' | 'name'").array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': TimeTrackingCategoryCreateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateScheduleRequestSchema,
  UpdateScheduleRequestSchema,
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  CreateCustomShiftsRequestSchema,
  UpdateCustomShiftRequestSchema,
  CreateOverridesRequestSchema,
  UpdateOverrideRequestSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/schedules',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'query?': 'string',
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'team_ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v3/schedules', sValidator('json', CreateScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': 'string',
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'final_schedule' | 'users'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/schedules/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id/audit/records',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': 'string',
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateCustomShiftsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', type({ id: 'string', custom_shift_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', type({ id: 'string', custom_shift_id: 'string' })),
    sValidator('json', UpdateCustomShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', type({ id: 'string', custom_shift_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_zone?': 'string',
        'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/overrides',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CreateOverridesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', type({ id: 'string', override_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', type({ id: 'string', override_id: 'string' })),
    sValidator('json', UpdateOverrideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', type({ id: 'string', override_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({}).describe('Empty body — rotations carry no configuration at creation time'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', type({ id: 'string', rotation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', type({ id: 'string', rotation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', type({ id: 'string', rotation_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', type({ id: 'string', rotation_id: 'string' })),
    sValidator('json', CreateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator('param', type({ id: 'string', rotation_id: 'string', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator('param', type({ id: 'string', rotation_id: 'string', event_id: 'string' })),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator('param', type({ id: 'string', rotation_id: 'string', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

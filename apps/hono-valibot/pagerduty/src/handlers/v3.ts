import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        user_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v3/schedules', sValidator('json', CreateScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['final_schedule', 'users'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/schedules/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id/audit/records',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CreateCustomShiftsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', v.object({ id: v.string(), custom_shift_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', v.object({ id: v.string(), custom_shift_id: v.string() })),
    sValidator('json', UpdateCustomShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', v.object({ id: v.string(), custom_shift_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        since: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        time_zone: v.optional(v.string()),
        overflow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/overrides',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CreateOverridesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', v.object({ id: v.string(), override_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', v.object({ id: v.string(), override_id: v.string() })),
    sValidator('json', UpdateOverrideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', v.object({ id: v.string(), override_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.description('Empty body — rotations carry no configuration at creation time'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', v.object({ id: v.string(), rotation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', v.object({ id: v.string(), rotation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', v.object({ id: v.string(), rotation_id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', v.object({ id: v.string(), rotation_id: v.string() })),
    sValidator('json', CreateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      v.object({ id: v.string(), rotation_id: v.string(), event_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      v.object({ id: v.string(), rotation_id: v.string(), event_id: v.string() }),
    ),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      v.object({ id: v.string(), rotation_id: v.string(), event_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        'team_ids[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v3/schedules', sValidator('json', CreateScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['final_schedule', 'users'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/schedules/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id/audit/records',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateCustomShiftsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', z.object({ id: z.string(), custom_shift_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', z.object({ id: z.string(), custom_shift_id: z.string() })),
    sValidator('json', UpdateCustomShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    sValidator('param', z.object({ id: z.string(), custom_shift_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        time_zone: z.string().exactOptional(),
        overflow: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/overrides',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CreateOverridesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', z.object({ id: z.string(), override_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', z.object({ id: z.string(), override_id: z.string() })),
    sValidator('json', UpdateOverrideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    sValidator('param', z.object({ id: z.string(), override_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({ description: 'Empty body — rotations carry no configuration at creation time' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', z.object({ id: z.string(), rotation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    sValidator('param', z.object({ id: z.string(), rotation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', z.object({ id: z.string(), rotation_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    sValidator('param', z.object({ id: z.string(), rotation_id: z.string() })),
    sValidator('json', CreateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }),
    ),
    sValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    sValidator(
      'param',
      z.object({ id: z.string(), rotation_id: z.string(), event_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

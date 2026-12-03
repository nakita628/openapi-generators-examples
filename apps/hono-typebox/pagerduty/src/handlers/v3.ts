import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        query: Type.Optional(Type.String()),
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
        user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v3/schedules', tbValidator('json', CreateScheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        time_zone: Type.Optional(Type.String()),
        overflow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'include[]': Type.Optional(
          Type.Array(Type.Union([Type.Literal('final_schedule'), Type.Literal('users')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/schedules/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/schedules/:id/audit/records',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.String({ format: 'date-time' }),
        until: Type.String({ format: 'date-time' }),
        time_zone: Type.Optional(Type.String()),
        overflow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/custom_shifts',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateCustomShiftsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    tbValidator('param', Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    tbValidator('param', Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    tbValidator('json', UpdateCustomShiftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/custom_shifts/:custom_shift_id',
    tbValidator('param', Type.Object({ id: Type.String(), custom_shift_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        since: Type.String({ format: 'date-time' }),
        until: Type.String({ format: 'date-time' }),
        time_zone: Type.Optional(Type.String()),
        overflow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/overrides',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CreateOverridesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/overrides/:override_id',
    tbValidator('param', Type.Object({ id: Type.String(), override_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/overrides/:override_id',
    tbValidator('param', Type.Object({ id: Type.String(), override_id: Type.String() })),
    tbValidator('json', UpdateOverrideRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/overrides/:override_id',
    tbValidator('param', Type.Object({ id: Type.String(), override_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        { description: 'Empty body — rotations carry no configuration at creation time' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id',
    tbValidator('param', Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id',
    tbValidator('param', Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    tbValidator('param', Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/schedules/:id/rotations/:rotation_id/events',
    tbValidator('param', Type.Object({ id: Type.String(), rotation_id: Type.String() })),
    tbValidator('json', CreateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
    ),
    tbValidator('json', UpdateEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/schedules/:id/rotations/:rotation_id/events/:event_id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), rotation_id: Type.String(), event_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

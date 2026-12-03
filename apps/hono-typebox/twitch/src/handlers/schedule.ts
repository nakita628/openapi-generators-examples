import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateChannelStreamScheduleSegmentBodySchema,
  UpdateChannelStreamScheduleSegmentBodySchema,
} from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        id: Type.Optional(Type.Array(Type.String())),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        utc_offset: Type.Optional(Type.String()),
        first: Type.Optional(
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
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/icalendar',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/settings',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        is_vacation_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        vacation_start_time: Type.Optional(Type.String({ format: 'date-time' })),
        vacation_end_time: Type.Optional(Type.String({ format: 'date-time' })),
        timezone: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule/segment',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', CreateChannelStreamScheduleSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/segment',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/segment',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), id: Type.String() })),
    tbValidator('json', UpdateChannelStreamScheduleSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )

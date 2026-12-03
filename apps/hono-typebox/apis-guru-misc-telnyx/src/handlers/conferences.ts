import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConferenceCallRequestSchema,
  ConferenceHoldRequestSchema,
  ConferenceMuteRequestSchema,
  ConferencePlayRequestSchema,
  ConferenceSpeakRequestSchema,
  ConferenceStopRequestSchema,
  ConferenceUnholdRequestSchema,
  ConferenceUnmuteRequestSchema,
  CreateConferenceRequestSchema,
  JoinConferenceRequestSchema,
  LeaveConferenceRequestSchema,
  StartRecordingRequestSchema,
  StopRecordingRequestSchema,
  UpdateConferenceRequestSchema,
} from '../components'

export const conferencesHandler = new Hono()
  .get(
    '/conferences',
    tbValidator(
      'query',
      Type.Object({
        'filter[name]': Type.Optional(Type.String()),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/conferences', tbValidator('json', CreateConferenceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/conferences/:conference_id/participants',
    tbValidator('param', Type.Object({ conference_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        'filter[muted]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'filter[on_hold]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'filter[whispering]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conferences/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/conferences/:id/actions/dial_participant',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/hold',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceHoldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/join',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', JoinConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/leave',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LeaveConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/mute',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceMuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/play',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferencePlayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_start',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_stop',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/speak',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/stop',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unhold',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceUnholdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unmute',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConferenceUnmuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/update',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

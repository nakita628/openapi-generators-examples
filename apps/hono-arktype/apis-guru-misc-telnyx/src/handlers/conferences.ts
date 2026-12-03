import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator(
      'query',
      type({
        'filter[name]?': 'string',
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/conferences', sValidator('json', CreateConferenceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/conferences/:conference_id/participants',
    sValidator('param', type({ conference_id: 'string' })),
    sValidator(
      'query',
      type({
        'filter[muted]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter[on_hold]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter[whispering]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conferences/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/conferences/:id/actions/dial_participant',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/hold',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceHoldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/join',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', JoinConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/leave',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LeaveConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/mute',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceMuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/play',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferencePlayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_start',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_stop',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/speak',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/stop',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unhold',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceUnholdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unmute',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConferenceUnmuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/update',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

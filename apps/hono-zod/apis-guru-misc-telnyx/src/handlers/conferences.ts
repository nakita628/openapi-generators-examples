import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'filter[name]': z.string().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/conferences', sValidator('json', CreateConferenceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/conferences/:conference_id/participants',
    sValidator('param', z.object({ conference_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'filter[muted]': z.stringbool().exactOptional(),
        'filter[on_hold]': z.stringbool().exactOptional(),
        'filter[whispering]': z.stringbool().exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conferences/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/conferences/:id/actions/dial_participant',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/hold',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceHoldRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/join',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', JoinConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/leave',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LeaveConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/mute',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceMuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/play',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferencePlayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_start',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', StartRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/record_stop',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', StopRecordingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/speak',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceSpeakRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/stop',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceStopRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unhold',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceUnholdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/unmute',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConferenceUnmuteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conferences/:id/actions/update',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateConferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

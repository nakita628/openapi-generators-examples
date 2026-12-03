import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { VoiceTranslateCreateJobRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'signed_url'[]"),
      }),
    ),
    sValidator('json', VoiceTranslateCreateJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    sValidator('param', type({ job_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'signed_url'[]"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    sValidator('param', type({ job_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

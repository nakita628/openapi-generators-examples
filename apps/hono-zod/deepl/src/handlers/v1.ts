import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VoiceTranslateCreateJobRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('signed_url')),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', VoiceTranslateCreateJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    sValidator(
      'param',
      z.object({ job_id: z.uuid().meta({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('signed_url')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    sValidator(
      'param',
      z.object({ job_id: z.string().meta({ examples: ['04DE5AD98A02647D83285A36021911C6'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

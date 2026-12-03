import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VoiceTranslateCreateJobRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('signed_url')),
          ),
        }),
      ),
    ),
    sValidator('json', VoiceTranslateCreateJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('signed_url')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    sValidator(
      'param',
      v.object({
        job_id: v.pipe(v.string(), v.metadata({ examples: ['04DE5AD98A02647D83285A36021911C6'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

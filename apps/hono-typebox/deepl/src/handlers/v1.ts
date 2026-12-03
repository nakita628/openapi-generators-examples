import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VoiceTranslateCreateJobRequestSchema } from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/jobs/voice/translate',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(Type.Literal('signed_url'))) }),
    ),
    tbValidator('json', VoiceTranslateCreateJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/jobs/voice/translate/:job_id',
    tbValidator(
      'param',
      Type.Object({
        job_id: Type.String({ format: 'uuid', examples: ['a74d88fb-ed2a-4943-a664-a4512398b994'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Array(Type.Literal('signed_url'))) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quality-evaluations/:job_id',
    tbValidator(
      'param',
      Type.Object({ job_id: Type.String({ examples: ['04DE5AD98A02647D83285A36021911C6'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

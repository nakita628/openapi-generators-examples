import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateFineTuneRequestSchema } from '../components'

export const fineTunesHandler = new Hono()
  .get('/fine-tunes', (c) => { throw new Error('Not implemented') })
  .post('/fine-tunes', sValidator('json', CreateFineTuneRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fine-tunes/:fine_tune_id',
    sValidator(
      'param',
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    sValidator(
      'param',
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    sValidator(
      'param',
      v.object({
        fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        stream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

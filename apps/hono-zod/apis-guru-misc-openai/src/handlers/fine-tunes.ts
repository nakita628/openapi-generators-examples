import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateFineTuneRequestSchema } from '../components'

export const fineTunesHandler = new Hono()
  .get('/fine-tunes', (c) => { throw new Error('Not implemented') })
  .post('/fine-tunes', sValidator('json', CreateFineTuneRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fine-tunes/:fine_tune_id',
    sValidator(
      'param',
      z.object({ fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    sValidator(
      'param',
      z.object({ fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    sValidator(
      'param',
      z.object({ fine_tune_id: z.string().meta({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] }) }),
    ),
    sValidator('query', z.object({ stream: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

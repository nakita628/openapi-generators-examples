import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateFineTuneRequestSchema } from '../components'

export const fineTunesHandler = new Hono()
  .get('/fine-tunes', (c) => { throw new Error('Not implemented') })
  .post('/fine-tunes', sValidator('json', CreateFineTuneRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/fine-tunes/:fine_tune_id',
    sValidator('param', type({ fine_tune_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fine-tunes/:fine_tune_id/cancel',
    sValidator('param', type({ fine_tune_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fine-tunes/:fine_tune_id/events',
    sValidator('param', type({ fine_tune_id: 'string' })),
    sValidator(
      'query',
      type({
        'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

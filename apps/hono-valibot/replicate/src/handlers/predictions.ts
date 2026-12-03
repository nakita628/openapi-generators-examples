import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SchemasVersionPredictionRequestSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      v.partial(
        v.object({
          created_after: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
          ),
          created_before: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-01T00:00:00Z'] }),
          ),
          source: v.literal('web'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator(
      'header',
      v.partial(
        v.object({
          prefer: v.pipe(
            v.pipe(v.string(), v.regex(/^wait(=([1-9]|[1-9][0-9]|60))?$/)),
            v.metadata({ examples: ['wait=5'] }),
          ),
          'cancel-after': v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
        }),
      ),
    ),
    sValidator('json', SchemasVersionPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    sValidator('param', v.object({ prediction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    sValidator('param', v.object({ prediction_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

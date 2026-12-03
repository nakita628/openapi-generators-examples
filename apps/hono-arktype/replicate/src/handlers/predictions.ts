import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SchemasVersionPredictionRequestSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      type({
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'source?': "'web'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator(
      'header',
      type({
        'prefer?': type('string').and(/^wait(=([1-9]|[1-9][0-9]|60))?$/),
        'cancel-after?': 'string',
      }),
    ),
    sValidator('json', SchemasVersionPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    sValidator('param', type({ prediction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    sValidator('param', type({ prediction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

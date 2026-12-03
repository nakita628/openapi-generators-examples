import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePredictionBodySchema, EndPredictionBodySchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/predictions', sValidator('json', CreatePredictionBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/predictions', sValidator('json', EndPredictionBodySchema), (c) => { throw new Error('Not implemented') })

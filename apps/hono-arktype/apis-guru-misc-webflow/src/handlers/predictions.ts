import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PostPredictionsSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
        'order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostPredictionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/predictions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })

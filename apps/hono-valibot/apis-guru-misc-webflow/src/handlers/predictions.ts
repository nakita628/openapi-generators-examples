import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PostPredictionsSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.string(),
          sortBy: v.string(),
          order: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostPredictionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/predictions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePredictionBodySchema, EndPredictionBodySchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/predictions', sValidator('json', CreatePredictionBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/predictions', sValidator('json', EndPredictionBodySchema), (c) => { throw new Error('Not implemented') })

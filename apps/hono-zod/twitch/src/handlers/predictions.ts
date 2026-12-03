import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatePredictionBodySchema, EndPredictionBodySchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/predictions', sValidator('json', CreatePredictionBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/predictions', sValidator('json', EndPredictionBodySchema), (c) => { throw new Error('Not implemented') })

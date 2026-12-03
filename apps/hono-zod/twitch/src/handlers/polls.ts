import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreatePollBodySchema, EndPollBodySchema } from '../components'

export const pollsHandler = new Hono()
  .get(
    '/polls',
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
  .post('/polls', sValidator('json', CreatePollBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/polls', sValidator('json', EndPollBodySchema), (c) => { throw new Error('Not implemented') })

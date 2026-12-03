import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePollBodySchema, EndPollBodySchema } from '../components'

export const pollsHandler = new Hono()
  .get(
    '/polls',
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
  .post('/polls', sValidator('json', CreatePollBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/polls', sValidator('json', EndPollBodySchema), (c) => { throw new Error('Not implemented') })

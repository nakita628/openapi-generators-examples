import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    sValidator(
      'query',
      v.object({ Code: v.pipe(v.string(), v.metadata({ examples: ['HFIHA'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    sValidator(
      'json',
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['OJFOA'] })),
          Secret: v.pipe(v.string(), v.metadata({ examples: [123456] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

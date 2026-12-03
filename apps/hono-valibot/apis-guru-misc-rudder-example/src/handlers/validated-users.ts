import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    sValidator(
      'json',
      v.object({
        validatedUsers: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
          v.description('list of user to put in validated list'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    sValidator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

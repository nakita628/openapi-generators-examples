import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  sValidator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('The user whose password you want to reset'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

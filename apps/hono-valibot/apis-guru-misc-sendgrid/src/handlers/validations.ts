import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validationsHandler = new Hono().post(
  '/validations/email',
  sValidator(
    'json',
    v.pipe(
      v.object({
        email: v.pipe(v.string(), v.description('The email address that you want to validate.')),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description('A one-word classifier for where this validation originated.'),
          ),
        ),
      }),
      v.metadata({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

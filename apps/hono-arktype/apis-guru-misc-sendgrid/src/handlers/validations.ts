import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validationsHandler = new Hono().post(
  '/validations/email',
  sValidator(
    'json',
    type({
      email: type('string').describe('The email address that you want to validate.'),
      'source?': type('string').describe(
        'A one-word classifier for where this validation originated.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

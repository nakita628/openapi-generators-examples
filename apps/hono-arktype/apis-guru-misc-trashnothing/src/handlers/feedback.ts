import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator(
    'form',
    type({
      message: type('string').describe('The message.'),
      'meta?': type('string').describe(
        'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
      ),
      subject: type('string').describe('The subject.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const feedbackHandler = new Hono().post(
  '/feedback',
  sValidator(
    'form',
    v.object({
      message: v.pipe(v.string(), v.description('The message.')),
      meta: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
          ),
        ),
      ),
      subject: v.pipe(v.string(), v.description('The subject.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

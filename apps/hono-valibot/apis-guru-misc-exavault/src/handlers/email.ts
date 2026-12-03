import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    sValidator(
      'json',
      v.object({
        emails: v.array(v.pipe(v.string(), v.email())),
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('header', v.object({ 'ev-api-key': v.string(), 'ev-access-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

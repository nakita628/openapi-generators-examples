import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    sValidator(
      'json',
      z.object({
        emails: z.array(z.email()),
        message: z
          .string()
          .meta({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('header', z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

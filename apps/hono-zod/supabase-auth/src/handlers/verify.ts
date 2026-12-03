import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    sValidator(
      'query',
      z.object({
        token: z.string(),
        type: z.enum(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
        redirect_to: z.url().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    sValidator(
      'json',
      z.object({
        type: z
          .enum([
            'signup',
            'recovery',
            'invite',
            'magiclink',
            'email_change',
            'sms',
            'phone_change',
          ])
          .exactOptional(),
        token: z.string().exactOptional(),
        token_hash: z
          .string()
          .meta({
            description:
              'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
          })
          .exactOptional(),
        email: z
          .email()
          .meta({ description: 'Applicable only if `type` is with regards to an email address.\n' })
          .exactOptional(),
        phone: z
          .string()
          .meta({ description: 'Applicable only if `type` is with regards to an phone number.\n' })
          .exactOptional(),
        redirect_to: z
          .url()
          .meta({
            description:
              '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

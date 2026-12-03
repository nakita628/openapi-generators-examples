import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    sValidator(
      'json',
      z.object({
        user_id: z.string().meta({ description: 'The ID representing the user' }),
        email_address: z
          .string()
          .meta({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'When created, the email address will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email_addresses/:email_address_id',
    sValidator('param', z.object({ email_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    sValidator('param', z.object({ email_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    sValidator('param', z.object({ email_address_id: z.string() })),
    sValidator(
      'json',
      z.object({
        verified: z
          .boolean()
          .nullable()
          .meta({ description: 'The email address will be marked as verified.' })
          .exactOptional(),
        primary: z
          .boolean()
          .nullable()
          .meta({
            description: 'Set this email address as the primary email address for the user.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    sValidator('param', z.object({ email_address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    sValidator('param', z.object({ email_address_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        verification_id: z
          .string()
          .meta({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
        code: z
          .string()
          .meta({ description: 'The verification code that was sent to the email address' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

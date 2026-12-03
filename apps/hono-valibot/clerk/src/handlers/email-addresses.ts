import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    sValidator(
      'json',
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        email_address: v.pipe(
          v.string(),
          v.description(
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('When created, the email address will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
            ),
          ),
        ),
        notify_primary_email_address_changed: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email_addresses/:email_address_id',
    sValidator('param', v.object({ email_address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    sValidator('param', v.object({ email_address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    sValidator('param', v.object({ email_address_id: v.string() })),
    sValidator(
      'json',
      v.object({
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The email address will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Set this email address as the primary email address for the user.'),
          ),
        ),
        notify_primary_email_address_changed: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    sValidator('param', v.object({ email_address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    sValidator('param', v.object({ email_address_id: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        verification_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the verification to check, such as one returned by prepare_verification',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('The verification code that was sent to the email address'),
        ),
        honor_lockout: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

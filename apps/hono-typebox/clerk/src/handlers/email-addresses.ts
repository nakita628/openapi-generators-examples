import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emailAddressesHandler = new Hono()
  .post(
    '/email_addresses',
    tbValidator(
      'json',
      Type.Object({
        user_id: Type.String({ description: 'The ID representing the user' }),
        email_address: Type.String({
          description:
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        }),
        verified: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'When created, the email address will be marked as verified.',
            }),
            Type.Null(),
          ]),
        ),
        primary: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
            }),
            Type.Null(),
          ]),
        ),
        notify_primary_email_address_changed: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
              default: false,
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email_addresses/:email_address_id',
    tbValidator('param', Type.Object({ email_address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email_addresses/:email_address_id',
    tbValidator('param', Type.Object({ email_address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/email_addresses/:email_address_id',
    tbValidator('param', Type.Object({ email_address_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        verified: Type.Optional(
          Type.Union([
            Type.Boolean({ description: 'The email address will be marked as verified.' }),
            Type.Null(),
          ]),
        ),
        primary: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Set this email address as the primary email address for the user.',
            }),
            Type.Null(),
          ]),
        ),
        notify_primary_email_address_changed: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
              default: false,
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/prepare_verification',
    tbValidator('param', Type.Object({ email_address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email_addresses/:email_address_id/attempt_verification',
    tbValidator('param', Type.Object({ email_address_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          verification_id: Type.String({
            description:
              'The ID of the verification to check, such as one returned by prepare_verification',
          }),
          code: Type.String({
            description: 'The verification code that was sent to the email address',
          }),
          honor_lockout: Type.Optional(
            Type.Boolean({
              description:
                "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

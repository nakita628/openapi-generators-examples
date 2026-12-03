import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const verifyHandler = new Hono()
  .get(
    '/verify',
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        type: Type.Union([
          Type.Literal('signup'),
          Type.Literal('invite'),
          Type.Literal('recovery'),
          Type.Literal('magiclink'),
          Type.Literal('email_change'),
        ]),
        redirect_to: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify',
    tbValidator(
      'json',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('signup'),
            Type.Literal('recovery'),
            Type.Literal('invite'),
            Type.Literal('magiclink'),
            Type.Literal('email_change'),
            Type.Literal('sms'),
            Type.Literal('phone_change'),
          ]),
        ),
        token: Type.Optional(Type.String()),
        token_hash: Type.Optional(
          Type.String({
            description:
              'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
          }),
        ),
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Applicable only if `type` is with regards to an email address.\n',
          }),
        ),
        phone: Type.Optional(
          Type.String({
            description: 'Applicable only if `type` is with regards to an phone number.\n',
          }),
        ),
        redirect_to: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const registrationHandler = new Hono()
  .post(
    '/registration',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({ description: 'The user email.', examples: ['user@mail.com'] }),
        tokenName: Type.Optional(
          Type.String({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registration/verify',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ description: 'Email to verify the login.' })),
        token: Type.String({ description: 'The token returned when the login was requested.' }),
        tokenName: Type.Optional(
          Type.String({
            description:
              'The desired name for the token. It will be displayed on the user account details.',
            examples: ['Your Client App Name'],
          }),
        ),
        ssoUserId: Type.Optional(
          Type.String({
            description:
              'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

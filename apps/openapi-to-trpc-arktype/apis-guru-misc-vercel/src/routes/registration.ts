import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const registrationRouter = t.router({
  postRegistration: t.procedure
    .input(
      type({
        email: type('string').describe('The user email.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
      }),
    )
    .output(
      type({
        securityCode: type('string').describe(
          'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
        ),
        token: type('string').describe(
          'The token used to verify the user accepted the login request',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistrationVerify: t.procedure
    .input(
      type({
        'email?': type('string').describe('Email to verify the login.'),
        token: type('string').describe('The token returned when the login was requested.'),
        'tokenName?': type('string').describe(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
        'ssoUserId?': type('string').describe(
          'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
        ),
      }),
    )
    .output(
      type({
        email: type('string').describe('Email address of the authenticated user.'),
        'teamId?': type('string').describe(
          'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
        ),
        token: type('string').describe(
          'The user authentication token that can be used to perform API requests.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

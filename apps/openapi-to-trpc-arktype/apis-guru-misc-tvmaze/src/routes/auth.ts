import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthPoll: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(
      type({
        'apikey?': type('string').describe("The user's API key"),
        'username?': type('string').describe("The user's username"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthStart: t.procedure
    .input(
      type({
        'email?': type('string').describe("The user's email address"),
        'email_confirmation?': type('boolean').describe(
          'Whether to email the user a confirmation link',
        ),
      }),
    )
    .output(
      type({
        'confirm_url?': type('string').describe(
          'URL where the user can confirm the authentication request',
        ),
        'token?': type('string').describe('Authentication token to use in the `poll` endpoint'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthValidate: t.procedure
    .output(
      type({
        'premium?': type('number.integer').describe(
          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

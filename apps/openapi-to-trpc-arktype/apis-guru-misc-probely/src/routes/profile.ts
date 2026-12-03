import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PasswordSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const profileRouter = t.router({
  getProfile: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProfileChangePassword: t.procedure
    .input(
      type({
        confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
          PasswordSchema,
        ),
        current_password: type(type('unknown').describe('Current user password')).and(
          PasswordSchema,
        ),
        password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      }),
    )
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema, RoleTypeSchema } from '../components'

const t = initTRPC.create()

export const authnRouter = t.router({
  getAuthnAccountLogin: t.procedure.input(type({ account: AccountNameSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthnAccountLoginAuthenticate: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        login: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthnAccountPassword: t.procedure.input(type({ account: AccountNameSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthnAccountApiKey: t.procedure
    .input(type({ account: AccountNameSchema, 'role?': RoleTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

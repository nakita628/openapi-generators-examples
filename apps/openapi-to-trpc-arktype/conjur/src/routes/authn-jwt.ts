import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnJwtRouter = t.router({
  postAuthnJwtServiceIdAccountAuthenticate: t.procedure
    .input(type({ account: AccountNameSchema, service_id: type('string').and(/^[^ :]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnJwtServiceIdAccountIdAuthenticate: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Represents the user/host identity'),
        service_id: type('string').and(/^[^ :]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

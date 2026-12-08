import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const caRouter = t.router({
  postCaAccountServiceIdSign: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        service_id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(type({ 'certificate?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

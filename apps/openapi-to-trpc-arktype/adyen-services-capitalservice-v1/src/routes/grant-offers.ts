import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(
      type({
        accountHolderId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GrantOffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersId: t.procedure
    .input(type({ id: 'string' }))
    .output(GrantOfferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

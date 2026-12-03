import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmountSchema,
  CalculatedGrantOfferSchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicOffersRouter = t.router({
  getDynamicOffers: t.procedure
    .input(
      type({
        accountHolderId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'financingType?': FinancingTypeSchema,
      }),
    )
    .output(GetDynamicOffersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdCalculate: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        amount: AmountSchema.describe(
          'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
        ),
      }),
    )
    .output(CalculatedGrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdGrantOffer: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        amount: AmountSchema.describe(
          'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
        ),
      }),
    )
    .output(GrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

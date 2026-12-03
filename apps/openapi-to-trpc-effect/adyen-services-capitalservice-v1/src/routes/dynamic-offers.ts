import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountHolderId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          financingType: Schema.optionalKey(FinancingTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDynamicOffersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          amount: AmountSchema.annotate({
            description:
              'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalculatedGrantOfferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdGrantOffer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          amount: AmountSchema.annotate({
            description:
              'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrantOfferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

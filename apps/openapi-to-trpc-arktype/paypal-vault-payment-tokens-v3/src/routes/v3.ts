import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomerVaultPaymentTokensResponseSchema,
  PaymentTokenRequestSchema,
  PaymentTokenResponseSchema,
  SetupTokenRequestSchema,
  SetupTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3VaultPaymentTokens: t.procedure
    .input(
      type({
        customer_id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'page_size?': 'number.integer >= 1 & number.integer <= 5',
        'page?': 'number.integer >= 1 & number.integer <= 10',
        'total_required?': 'boolean',
      }),
    )
    .output(CustomerVaultPaymentTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultPaymentTokens: t.procedure
    .input(PaymentTokenRequestSchema)
    .output(PaymentTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultPaymentTokensId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(PaymentTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3VaultPaymentTokensId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3VaultSetupTokens: t.procedure
    .input(SetupTokenRequestSchema)
    .output(SetupTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3VaultSetupTokensId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[0-9a-zA-Z_-]+$/)
          .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      }),
    )
    .output(SetupTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

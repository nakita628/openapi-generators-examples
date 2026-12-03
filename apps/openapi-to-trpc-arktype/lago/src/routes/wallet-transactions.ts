import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionCreateInputSchema,
  WalletTransactionFundingsPaginatedSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionSchema,
  WalletTransactionsSchema,
} from '../components'

const t = initTRPC.create()

export const walletTransactionsRouter = t.router({
  postWalletTransactions: t.procedure
    .input(WalletTransactionCreateInputSchema)
    .output(WalletTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoId: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(WalletTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionsLagoIdPaymentUrl: t.procedure
    .input(type({ lago_id: 'string.uuid' }))
    .output(WalletTransactionPaymentUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoIdConsumptions: t.procedure
    .input(
      type({ lago_id: 'string.uuid', 'page?': 'number.integer', 'per_page?': 'number.integer' }),
    )
    .output(WalletTransactionConsumptionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoIdFundings: t.procedure
    .input(
      type({ lago_id: 'string.uuid', 'page?': 'number.integer', 'per_page?': 'number.integer' }),
    )
    .output(WalletTransactionFundingsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

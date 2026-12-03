import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsEnhanceGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
} from '../components'

const t = initTRPC.create()

export const betaRouter = t.router({
  postBetaCreditV1BankEmploymentGet: t.procedure
    .input(CreditBankEmploymentGetRequestSchema)
    .output(CreditBankEmploymentGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Create: t.procedure
    .input(TransactionsRulesCreateRequestSchema)
    .output(TransactionsRulesCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1List: t.procedure
    .input(TransactionsRulesListRequestSchema)
    .output(TransactionsRulesListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Remove: t.procedure
    .input(TransactionsRulesRemoveRequestSchema)
    .output(TransactionsRulesRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsV1Enhance: t.procedure
    .input(TransactionsEnhanceGetRequestSchema)
    .output(TransactionsEnhanceGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

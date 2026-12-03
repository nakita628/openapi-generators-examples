import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExpenseClaimSchema,
  ExpenseClaimsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const ExpenseClaimsRouter = t.router({
  getExpenseClaims: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(ExpenseClaimsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaims: t.procedure
    .input(ExpenseClaimsSchema)
    .output(ExpenseClaimsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimID: t.procedure
    .input(type({ ExpenseClaimID: 'string.uuid' }))
    .output(ExpenseClaimsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExpenseClaimsExpenseClaimID: t.procedure
    .input(
      type({ ExpenseClaimID: 'string.uuid', 'ExpenseClaims?': type(ExpenseClaimSchema).array() }),
    )
    .output(ExpenseClaimsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(type({ ExpenseClaimID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExpenseClaimsExpenseClaimIDHistory: t.procedure
    .input(
      type({ ExpenseClaimID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

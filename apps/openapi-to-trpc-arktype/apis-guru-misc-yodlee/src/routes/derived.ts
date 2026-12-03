import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DerivedHoldingSummaryResponseSchema,
  DerivedNetworthResponseSchema,
  DerivedTransactionSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const derivedRouter = t.router({
  getDerivedHoldingSummary: t.procedure
    .input(type({ 'accountIds?': 'string', 'classificationType?': 'string', 'include?': 'string' }))
    .output(DerivedHoldingSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedNetworth: t.procedure
    .input(
      type({
        'accountIds?': 'string',
        'container?': 'string',
        'fromDate?': 'string',
        'include?': 'string',
        'interval?': 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'toDate?': 'string',
        'top?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(DerivedNetworthResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDerivedTransactionSummary: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'categoryId?': 'string',
        'categoryType?': 'string',
        'fromDate?': 'string',
        groupBy: 'string',
        'include?': 'string',
        'includeUserCategory?': 'boolean',
        'interval?': 'string',
        'toDate?': 'string',
      }),
    )
    .output(DerivedTransactionSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

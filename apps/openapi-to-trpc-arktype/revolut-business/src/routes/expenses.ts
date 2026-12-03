import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExpenseSchema, ExpensesSchema } from '../components'

const t = initTRPC.create()

export const expensesRouter = t.router({
  getExpenses: t.procedure
    .input(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'count?': 'number.integer >= 1 & number.integer <= 500',
        'state?':
          "'missing_info' | 'awaiting_review' | 'reverted' | 'pending_reimbursement' | 'refund_requested' | 'refunded' | 'approved' | 'rejected'",
        'transaction_type?':
          "'atm' | 'card_payment' | 'fee' | 'transfer' | 'external' | 'mileage_reimbursement' | 'rev_payment'",
      }),
    )
    .output(ExpensesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseId: t.procedure
    .input(type({ expense_id: 'string.uuid' }))
    .output(ExpenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExpensesExpenseIdReceiptsReceiptIdContent: t.procedure
    .input(type({ expense_id: 'string.uuid', receipt_id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

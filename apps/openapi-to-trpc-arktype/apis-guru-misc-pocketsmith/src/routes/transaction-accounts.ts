import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransactionAccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionAccountsRouter = t.router({
  getTransactionAccountsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TransactionAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionAccountsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'institution_id?': type('number.integer').describe(
          'The unique identifier of a new institution for the transaction account.',
        ),
        'starting_balance?': type('number').describe(
          'The starting balance amount of the transaction account.',
        ),
        'starting_balance_date?': type('string').describe(
          'The starting balance date of the transaction account.',
        ),
      }),
    )
    .output(TransactionAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionAccountsIdTransactions: t.procedure
    .input(
      type({
        id: 'number.integer',
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': 'number.integer',
        'type?': "'debit' | 'credit'",
        'needs_review?': 'number.integer',
        'search?': 'string',
        'page?': 'number.integer',
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionAccountsIdTransactions: t.procedure
    .input(
      type({
        id: 'number.integer',
        amount: type('number').describe(
          'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
        ),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A cheque number for the transaction.'),
        date: type('string').describe('The date when the transaction occurred.'),
        'is_transfer?': type('boolean').describe(
          'Whether the transaction should be indicated as a transfer.',
        ),
        'labels?': type('string').describe('A set of comma-separated labels for the transaction.'),
        'memo?': type('string').describe('A memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A note for the transaction.'),
        payee: type('string').describe('The payee/merchant of the transaction.'),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

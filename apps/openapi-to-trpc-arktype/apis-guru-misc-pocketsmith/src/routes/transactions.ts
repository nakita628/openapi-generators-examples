import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachmentSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransactionsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'amount?': type('number').describe('A new amount for the transaction.'),
        'category_id?': type('number.integer').describe(
          'The unique identifier of a new category for the transaction.',
        ),
        'cheque_number?': type('string').describe('A new cheque number for the transaction.'),
        'date?': type('string').describe('A new date for the transaction.'),
        'is_transfer?': type('boolean').describe('Whether the transaction is a transfer or not.'),
        'labels?': type('string').describe(
          'A new comma-separated set of labels for the transaction.',
        ),
        'memo?': type('string').describe('A new memo for the transaction.'),
        'needs_review?': type('boolean').describe(
          'Whether the transaction needs to be reviewed or not.',
        ),
        'note?': type('string').describe('A new note for the transaction.'),
        'payee?': type('string').describe('A new payee for the transaction.'),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTransactionsIdAttachments: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsIdAttachments: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attachment_id?': type('number.integer').describe(
          'The unique identifier of the attachment.',
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransactionsTransactionIdAttachmentsAttachmentId: t.procedure
    .input(type({ transaction_id: 'number.integer', attachment_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

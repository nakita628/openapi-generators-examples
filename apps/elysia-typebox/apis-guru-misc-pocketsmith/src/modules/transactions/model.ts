import { t, type UnwrapSchema } from 'elysia'
import { AttachmentSchema } from '../../components/schemas'

export const TransactionsModel = {
  getTransactionsByTransaction_idParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putTransactionsByTransaction_idParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putTransactionsByTransaction_idBody: t.Object({
    amount: t.Optional(
      t.Number({ example: 225, description: 'A new amount for the transaction.' }),
    ),
    category_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The unique identifier of a new category for the transaction.',
      }),
    ),
    cheque_number: t.Optional(
      t.String({
        example: '503113643691',
        description: 'A new cheque number for the transaction.',
      }),
    ),
    date: t.Optional(
      t.String({ example: '2018-02-27', description: 'A new date for the transaction.' }),
    ),
    is_transfer: t.Optional(
      t.Boolean({ example: false, description: 'Whether the transaction is a transfer or not.' }),
    ),
    labels: t.Optional(
      t.String({
        example: 'foo,bar,baz',
        description: 'A new comma-separated set of labels for the transaction.',
      }),
    ),
    memo: t.Optional(t.String({ example: 'Rent', description: 'A new memo for the transaction.' })),
    needs_review: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the transaction needs to be reviewed or not.',
      }),
    ),
    note: t.Optional(t.String({ description: 'A new note for the transaction.' })),
    payee: t.Optional(
      t.String({ example: 'Bill', description: 'A new payee for the transaction.' }),
    ),
  }),
  deleteTransactionsByTransaction_idParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTransactionsByTransaction_idAttachmentsParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTransactionsByTransaction_idAttachmentsResponse200: t.Array(AttachmentSchema),
  postTransactionsByTransaction_idAttachmentsParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postTransactionsByTransaction_idAttachmentsBody: t.Object({
    attachment_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1438154,
        description: 'The unique identifier of the attachment.',
      }),
    ),
  }),
  deleteTransactionsByTransaction_idAttachmentsByAttachment_idParams: t.Object({
    transaction_id: t.Integer({ maximum: 9007199254740991 }),
    attachment_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}

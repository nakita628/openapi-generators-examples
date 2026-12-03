import { t, type UnwrapSchema } from 'elysia'

export const CanceltransactionModel = {
  CancelTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelTransactionBody: t.Object({
    TransactionId: t.String({
      pattern: '[\\p{L}\\p{N}\\p{P}]*',
      minLength: 1,
      maxLength: 255,
      description: 'The transaction to cancel.',
    }),
  }),
} as const

export type CanceltransactionModel = {
  [k in keyof typeof CanceltransactionModel]: UnwrapSchema<(typeof CanceltransactionModel)[k]>
}

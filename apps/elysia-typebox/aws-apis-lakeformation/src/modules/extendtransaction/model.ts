import { t, type UnwrapSchema } from 'elysia'

export const ExtendtransactionModel = {
  ExtendTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExtendTransactionBody: t.Object({
    TransactionId: t.Optional(
      t.String({
        pattern: '[\\p{L}\\p{N}\\p{P}]*',
        minLength: 1,
        maxLength: 255,
        description: 'The transaction to extend.',
      }),
    ),
  }),
} as const

export type ExtendtransactionModel = {
  [k in keyof typeof ExtendtransactionModel]: UnwrapSchema<(typeof ExtendtransactionModel)[k]>
}

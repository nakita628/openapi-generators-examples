import { t, type UnwrapSchema } from 'elysia'

export const DescribetransactionModel = {
  DescribeTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeTransactionBody: t.Object({
    TransactionId: t.String({
      pattern: '[\\p{L}\\p{N}\\p{P}]*',
      minLength: 1,
      maxLength: 255,
      description: 'The transaction for which to return status.',
    }),
  }),
} as const

export type DescribetransactionModel = {
  [k in keyof typeof DescribetransactionModel]: UnwrapSchema<(typeof DescribetransactionModel)[k]>
}

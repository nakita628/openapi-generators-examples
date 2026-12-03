import { t, type UnwrapSchema } from 'elysia'

export const StarttransactionModel = {
  StartTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartTransactionBody: t.Object({
    TransactionType: t.Optional(
      t.UnionEnum(['READ_AND_WRITE', 'READ_ONLY'], {
        description:
          'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
        default: undefined,
      }),
    ),
  }),
} as const

export type StarttransactionModel = {
  [k in keyof typeof StarttransactionModel]: UnwrapSchema<(typeof StarttransactionModel)[k]>
}

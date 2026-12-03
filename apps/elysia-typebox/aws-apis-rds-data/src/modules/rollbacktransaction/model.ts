import { t, type UnwrapSchema } from 'elysia'

export const RollbacktransactionModel = {
  RollbackTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RollbackTransactionBody: t.Object({
    resourceArn: t.String({
      minLength: 11,
      maxLength: 100,
      description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
    }),
    secretArn: t.String({
      minLength: 11,
      maxLength: 100,
      description: 'The name or ARN of the secret that enables access to the DB cluster.',
    }),
    transactionId: t.String({
      minLength: 0,
      maxLength: 192,
      description: 'The identifier of the transaction to roll back.',
    }),
  }),
} as const

export type RollbacktransactionModel = {
  [k in keyof typeof RollbacktransactionModel]: UnwrapSchema<(typeof RollbacktransactionModel)[k]>
}

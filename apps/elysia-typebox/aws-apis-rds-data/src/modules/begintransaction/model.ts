import { t, type UnwrapSchema } from 'elysia'

export const BegintransactionModel = {
  BeginTransactionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BeginTransactionBody: t.Object({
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
    database: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
    ),
    schema: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name of the database schema.' }),
    ),
  }),
} as const

export type BegintransactionModel = {
  [k in keyof typeof BegintransactionModel]: UnwrapSchema<(typeof BegintransactionModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  BankAccountSchema,
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
} from '../../components/schemas'

export const BankAccountsModel = {
  GetBankAccountCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  GetBankAccountCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetBankAccountCollectionResponse200: t.Array(BankAccountSchema),
  PostBankAccountHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostBankAccountBody: t.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  GetBankAccountParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetBankAccountHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutBankAccountParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PutBankAccountHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutBankAccountBody: t.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  PatchBankAccountParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PatchBankAccountHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostBankAccountDeactivationParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostBankAccountDeactivationHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type BankAccountsModel = {
  [k in keyof typeof BankAccountsModel]: UnwrapSchema<(typeof BankAccountsModel)[k]>
}

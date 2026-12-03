import { t, type UnwrapSchema } from 'elysia'
import {
  BankAccountSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../../components/schemas'

export const BankAccountsModel = {
  bank_account_verifyParams: t.Object({
    bank_id: t.String({
      pattern: '^bank_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bank_`.',
    }),
  }),
  bank_account_retrieveParams: t.Object({
    bank_id: t.String({
      pattern: '^bank_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bank_`.',
    }),
  }),
  bank_account_deleteParams: t.Object({
    bank_id: t.String({
      pattern: '^bank_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `bank_`.',
    }),
  }),
  bank_accounts_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    metadata: t.Optional(MetadataSchema),
  }),
  bank_accounts_listResponse200: t.Intersect([
    ListSchema,
    t.Object({
      data: t.Optional(t.Array(BankAccountSchema, { description: 'list of bank_accounts' })),
    }),
  ]),
} as const

export type BankAccountsModel = {
  [k in keyof typeof BankAccountsModel]: UnwrapSchema<(typeof BankAccountsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const BalanceaccountsModel = {
  getBalanceAccountsBalanceAccountIdSweepsParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsBalanceAccountIdSweepsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postBalanceAccountsBalanceAccountIdSweepsParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdParams: t.Object({
    balanceAccountId: t.String(),
    sweepId: t.String(),
  }),
  deleteBalanceAccountsBalanceAccountIdSweepsSweepIdParams: t.Object({
    balanceAccountId: t.String(),
    sweepId: t.String(),
  }),
  patchBalanceAccountsBalanceAccountIdSweepsSweepIdParams: t.Object({
    balanceAccountId: t.String(),
    sweepId: t.String(),
  }),
  getBalanceAccountsIdParams: t.Object({ balanceAccountId: t.String() }),
  patchBalanceAccountsIdParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsIdPaymentInstrumentsParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsIdPaymentInstrumentsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    status: t.Optional(t.String()),
  }),
  getBalanceAccountsIdTransactionRulesParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesParams: t.Object({
    balanceAccountId: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesQuery: t.Object({
    currency: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
  }),
  postBalanceAccountsBalanceAccountIdPayoutSchedulesParams: t.Object({
    balanceAccountId: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdParams: t.Object({
    balanceAccountId: t.String(),
    id: t.String(),
  }),
  deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdParams: t.Object({
    balanceAccountId: t.String(),
    id: t.String(),
  }),
  patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdParams: t.Object({
    balanceAccountId: t.String(),
    id: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsParams: t.Object({
    balanceAccountId: t.String(),
    id: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsQuery: t.Object({
    results: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 10, maximum: 2147483647 })),
    offset: t.Integer({ format: 'int32', minimum: 1, maximum: 100 }),
  }),
  getBalanceAccountsBalanceAccountIdRecurringTopUpsParams: t.Object({
    balanceAccountId: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdRecurringTopUpsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 10 })),
    cursor: t.Optional(t.String()),
  }),
  postBalanceAccountsBalanceAccountIdRecurringTopUpsParams: t.Object({
    balanceAccountId: t.String(),
  }),
  deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdParams: t.Object({
    balanceAccountId: t.String(),
    topUpId: t.String(),
  }),
  patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdParams: t.Object({
    balanceAccountId: t.String(),
    topUpId: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsParams: t.Object({
    balanceAccountId: t.String(),
    sweepId: t.String(),
  }),
  getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsQuery: t.Object({
    results: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: 10, maximum: 2147483647, default: 10 }),
    ),
    cursor: t.Optional(t.String()),
  }),
  getBalanceAccountsIdTransferLimitsParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsIdTransferLimitsQuery: t.Object({
    scope: t.Optional(
      t.UnionEnum(['perDay', 'perTransaction'], {
        description:
          'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
        default: undefined,
      }),
    ),
    transferType: t.Optional(
      t.UnionEnum(['instant', 'all'], {
        description:
          'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'pendingSCA', 'scheduled'], {
        description:
          'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
        default: undefined,
      }),
    ),
  }),
  postBalanceAccountsIdTransferLimitsParams: t.Object({ balanceAccountId: t.String() }),
  postBalanceAccountsIdTransferLimitsHeaders: t.Object({
    'www-authenticate': t.Optional(t.String()),
  }),
  postBalanceAccountsIdTransferLimitsApproveParams: t.Object({ balanceAccountId: t.String() }),
  postBalanceAccountsIdTransferLimitsApproveHeaders: t.Object({
    'www-authenticate': t.Optional(t.String()),
  }),
  getBalanceAccountsIdTransferLimitsCurrentParams: t.Object({ balanceAccountId: t.String() }),
  getBalanceAccountsIdTransferLimitsCurrentQuery: t.Object({
    scope: t.Optional(
      t.UnionEnum(['perDay', 'perTransaction'], {
        description:
          'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
        default: undefined,
      }),
    ),
    transferType: t.Optional(
      t.UnionEnum(['instant', 'all'], {
        description:
          'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
        default: undefined,
      }),
    ),
  }),
  getBalanceAccountsIdTransferLimitsTransferLimitIdParams: t.Object({
    balanceAccountId: t.String(),
    transferLimitId: t.String(),
  }),
  deleteBalanceAccountsIdTransferLimitsTransferLimitIdParams: t.Object({
    balanceAccountId: t.String(),
    transferLimitId: t.String(),
  }),
} as const

export type BalanceaccountsModel = {
  [k in keyof typeof BalanceaccountsModel]: UnwrapSchema<(typeof BalanceaccountsModel)[k]>
}

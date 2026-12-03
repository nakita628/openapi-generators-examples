import { t } from 'elysia'

export const AmountSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const BalancesSchema = t.Object({
  available: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The balance that is available for use.',
    }),
  ),
  balance: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The sum of transactions that have already been settled.',
    }),
  ),
  pending: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The sum of transactions that will be settled in the future.',
    }),
  ),
  reserved: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The balance currently held in reserve.',
    }),
  ),
})

export const BalanceNotificationDataSchema = t.Object({
  balanceAccountId: t.String({ description: 'The unique identifier of the balance account.' }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  balances: BalancesSchema,
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  settingIds: t.Array(t.String(), {
    description: 'The unique identifier of the balance webhook setting.',
  }),
})

export const BalanceAccountBalanceNotificationRequestSchema = t.Object({
  data: BalanceNotificationDataSchema,
  environment: t.String({
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.balanceAccount.balance.updated', {
    description: 'Type of webhook.',
  }),
})

export const BalancePlatformNotificationResponseSchema = t.Object({
  notificationResponse: t.Optional(
    t.String({
      description:
        'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
    }),
  ),
})

export const ResourceReferenceSchema = t.Object({
  description: t.Optional(t.String({ description: 'The description of the resource.' })),
  id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
  reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
})

export const ReleaseBlockedBalanceNotificationDataSchema = t.Object({
  accountHolder: ResourceReferenceSchema,
  amount: AmountSchema,
  balanceAccount: ResourceReferenceSchema,
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  batchReference: t.Optional(
    t.String({ description: 'The reference of the batch that was released.' }),
  ),
  blockedBalanceAfter: t.Optional(AmountSchema),
  blockedBalanceBefore: t.Optional(AmountSchema),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  valueDate: t.Optional(
    t.Date({
      description:
        'The date and time when the amount was released, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
})

export const ReleasedBlockedBalanceNotificationRequestSchema = t.Object({
  data: ReleaseBlockedBalanceNotificationDataSchema,
  environment: t.String({
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.balanceAccount.balance.block.released', {
    description: 'Type of webhook.',
  }),
})

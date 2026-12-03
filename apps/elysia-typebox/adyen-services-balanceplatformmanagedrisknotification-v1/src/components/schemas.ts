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

export const ManagedRiskBalanceBlockReleasedNotificationRequestSchema = t.Object({
  data: ReleaseBlockedBalanceNotificationDataSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.balance.block.released', {
    description: 'Type of webhook.',
  }),
})

export const ReserveWaiverAppliedNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder whose reserves will be waived.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  eventDate: t.Date({
    description: 'The date in which a reserve waiver has been applied to this account.',
  }),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
})

export const ManagedRiskReserveWaiverAppliedNotificationRequestSchema = t.Object({
  data: ReserveWaiverAppliedNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.reserveWaiver.applied', {
    description: 'Type of webhook.',
  }),
})

export const ReserveWaiverRemovedNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description:
      'The unique identifier of the account holder whose reserves will no longer be waived.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  eventDate: t.Date({
    description: 'The date in which a reserve waiver has been removed from this account.',
  }),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
})

export const ManagedRiskReserveWaiverRemovedNotificationRequestSchema = t.Object({
  data: ReserveWaiverRemovedNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.reserveWaiver.removed', {
    description: 'Type of webhook.',
  }),
})

export const RollingReserveNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder whose risk settings changed.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  rollingReservePercentage: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "The percentage of your user's daily sales volume that is withheld from the settlement batch as a rolling reserve.",
  }),
  withHoldingPeriodInDays: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "The number of days after which we release the withheld percentage of your user's daily sales volume.",
  }),
})

export const ManagedRiskRollingReserveAppliedNotificationRequestSchema = t.Object({
  data: RollingReserveNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.rollingReserve.applied', {
    description: 'Type of webhook.',
  }),
})

export const RollingReserveLiftedNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder whose risk settings changed.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
})

export const ManagedRiskRollingReserveLiftedNotificationRequestSchema = t.Object({
  data: RollingReserveLiftedNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.rollingReserve.lifted', {
    description: 'Type of webhook.',
  }),
})

export const ManagedRiskRollingReserveUpdatedNotificationRequestSchema = t.Object({
  data: RollingReserveNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.rollingReserve.updated', {
    description: 'Type of webhook.',
  }),
})

export const SettlementDelayLiftedNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder whose risk settings changed.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  reason: t.UnionEnum(
    ['paymentProcessingEnabled', 'settlementDelayChanged', 'riskReviewPeriodPassed'],
    {
      description:
        "The reason for the change in your account holder's settlement delay.\n\nPossible values: **paymentProcessingEnabled**, **settlementDelayChanged**, **riskReviewPeriodPassed**.",
      default: undefined,
    },
  ),
})

export const ManagedRiskSettlementDelayLiftedNotificationRequestSchema = t.Object({
  data: SettlementDelayLiftedNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.settlementDelay.lifted', {
    description: 'Type of webhook.',
  }),
})

export const SettlementDelayConfigurationSchema = t.Object({
  paymentMethod: t.String({
    description: 'The payment method to which the settlement delay applies.',
  }),
  settlementDelay: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      "The updated settlement delay applied to your user's transactions. It indicates the number of days after which your user's funds become available in their balance account.",
  }),
})

export const SettlementDelayNotificationResourceSchema = t.Object({
  accountHolderId: t.String({
    description: 'The unique identifier of the account holder whose risk settings changed.',
  }),
  balancePlatform: t.Optional(
    t.String({ description: 'The unique identifier of the balance platform.' }),
  ),
  configurations: t.Array(SettlementDelayConfigurationSchema, {
    description: 'Contains information about the configuration of a settlement delay.',
  }),
  creationDate: t.Optional(
    t.Date({
      description:
        'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
    }),
  ),
  id: t.ReadonlyOptional(t.String({ description: 'The ID of the resource.', readOnly: true })),
  reason: t.UnionEnum(
    ['paymentProcessingEnabled', 'settlementDelayChanged', 'riskReviewPeriodPassed'],
    {
      description:
        "The reason for the change in your account holder's settlement delay.\n\nPossible values: **paymentProcessingEnabled**, **settlementDelayChanged**, **riskReviewPeriodPassed**.",
      default: undefined,
    },
  ),
})

export const ManagedRiskSettlementDelayNotificationRequestSchema = t.Object({
  data: SettlementDelayNotificationResourceSchema,
  environment: t.UnionEnum(['test', 'live'], {
    description:
      'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    default: undefined,
  }),
  timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
  type: t.Literal('balancePlatform.managedRisk.settlementDelay.updated', {
    description: 'Type of webhook.',
  }),
})

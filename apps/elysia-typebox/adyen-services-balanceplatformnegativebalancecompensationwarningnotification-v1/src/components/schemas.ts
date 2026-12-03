import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const ResourceReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const NegativeBalanceCompensationWarningNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    liableBalanceAccountId: t.Optional(
      t.String({
        description:
          'The balance account ID of the account that will be used to compensate the balance account whose balance is negative.',
      }),
    ),
    negativeBalanceSince: t.Optional(
      t.Date({ description: 'The date the balance for the account became negative.' }),
    ),
    scheduledCompensationAt: t.Optional(
      t.Date({
        description: 'The date when a compensation transfer to the account is scheduled to happen.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NegativeBalanceCompensationWarningNotificationRequestSchema = t.Object(
  {
    data: NegativeBalanceCompensationWarningNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.negativeBalanceCompensationWarning.scheduled', {
      description: 'Type of webhook.',
    }),
  },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  },
  { additionalProperties: false },
)

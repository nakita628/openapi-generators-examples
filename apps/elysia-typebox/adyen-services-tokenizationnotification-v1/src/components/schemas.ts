import { t } from 'elysia'

export const RecurringTokenSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The identifier of the merchant account related to the event that triggered the webhook.',
    }),
    shopperReference: t.String({
      description:
        'Your unique shopper reference that is associated with the `storedPaymentMethodId`.',
    }),
    storedPaymentMethodId: t.String({ description: 'The ID of the token.' }),
    type: t.String({ description: 'The type of the payment method.' }),
  },
  { additionalProperties: false },
)

export const RecurringTokenStoreOperationSchema = t.Object(
  {
    merchantAccount: t.String({
      description:
        'The identifier of the merchant account related to the event that triggered the webhook.',
    }),
    operation: t.String({
      description:
        'A text description that provides details about the operation, intended for audit purposes.',
    }),
    shopperReference: t.String({
      description:
        'Your unique shopper reference that is associated with the `storedPaymentMethodId`.',
    }),
    storedPaymentMethodId: t.String({ description: 'The ID of the token.' }),
    type: t.String({ description: 'The type of the payment method.' }),
  },
  { additionalProperties: false },
)

export const TokenizationAlreadyExistingDetailsNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2024-10-29T16:15:29+01:00',
      description: 'The date and time when the event happened, in ISO 8601 extended format.',
    }),
    data: RecurringTokenStoreOperationSchema,
    environment: t.UnionEnum(['test', 'live'], {
      example: 'live',
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      default: undefined,
    }),
    eventId: t.String({
      description: 'The PSP reference of the event that triggered the webhook.',
    }),
    type: t.Literal('recurring.token.alreadyExisting', { description: 'The type of webhook.' }),
    version: t.Optional(t.String({ example: '1', description: 'The version of this entity.' })),
  },
  { additionalProperties: false },
)

export const TokenizationCreatedDetailsNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2024-10-29T16:15:29+01:00',
      description: 'The date and time when the event happened, in ISO 8601 extended format.',
    }),
    data: RecurringTokenStoreOperationSchema,
    environment: t.UnionEnum(['test', 'live'], {
      example: 'live',
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      default: undefined,
    }),
    eventId: t.String({
      description: 'The PSP reference of the event that triggered the webhook.',
    }),
    type: t.Literal('recurring.token.created', { description: 'The type of webhook.' }),
    version: t.Optional(t.String({ example: '1', description: 'The version of this entity.' })),
  },
  { additionalProperties: false },
)

export const TokenizationDisabledDetailsNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2024-10-29T16:15:29+01:00',
      description: 'The date and time when the event happened, in ISO 8601 extended format.',
    }),
    data: RecurringTokenSchema,
    environment: t.UnionEnum(['test', 'live'], {
      example: 'live',
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      default: undefined,
    }),
    eventId: t.String({
      description: 'The PSP reference of the event that triggered the webhook.',
    }),
    type: t.Literal('recurring.token.disabled', { description: 'The type of webhook.' }),
    version: t.Optional(t.String({ example: '1', description: 'The version of this entity.' })),
  },
  { additionalProperties: false },
)

export const TokenizationNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TokenizationUpdatedDetailsNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2024-10-29T16:15:29+01:00',
      description: 'The date and time when the event happened, in ISO 8601 extended format.',
    }),
    data: RecurringTokenStoreOperationSchema,
    environment: t.UnionEnum(['test', 'live'], {
      example: 'live',
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      default: undefined,
    }),
    eventId: t.String({
      description: 'The PSP reference of the event that triggered the webhook.',
    }),
    type: t.Literal('recurring.token.updated', { description: 'The type of webhook.' }),
    version: t.Optional(t.String({ example: '1', description: 'The version of this entity.' })),
  },
  { additionalProperties: false },
)

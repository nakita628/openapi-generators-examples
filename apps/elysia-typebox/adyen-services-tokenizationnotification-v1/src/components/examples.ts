export const PostRecurringTokenAlreadyExistingRecurringTokenAlreadyExistingExample = {
  summary: 'Token already exists',
  value: {
    createdAt: '2025-06-30T16:40:23+02:00',
    eventId: 'QBQQ9DLNRHHKGK38',
    environment: 'test',
    data: {
      merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
      storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
      type: 'visastandarddebit',
      operation: 'alreadyExisting',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
    },
    type: 'recurring.token.alreadyExisting',
  },
} as const

export const PostRecurringTokenCreatedRecurringTokenCreatedExample = {
  summary: 'Token is created',
  value: {
    createdAt: '2025-06-30T16:40:23+02:00',
    eventId: 'QBQQ9DLNRHHKGK38',
    environment: 'test',
    data: {
      merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
      storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
      type: 'visastandarddebit',
      operation: 'created',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
    },
    type: 'recurring.token.created',
  },
} as const

export const PostRecurringTokenDisabledRecurringTokenDisabledExample = {
  summary: 'Token is disabled',
  value: {
    createdAt: '2025-06-30T16:40:23+02:00',
    eventId: 'QBQQ9DLNRHHKGK38',
    environment: 'test',
    data: {
      merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
      storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
      type: 'visastandarddebit',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
    },
    type: 'recurring.token.disabled',
  },
} as const

export const PostRecurringTokenUpdatedRecurringTokenUpdatedExample = {
  summary: 'Token details are updated',
  value: {
    createdAt: '2025-06-30T16:40:23+02:00',
    eventId: 'QBQQ9DLNRHHKGK38',
    environment: 'test',
    data: {
      merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
      storedPaymentMethodId: 'M5N7TQ4TG5PFWR50',
      type: 'visastandarddebit',
      operation: 'updated',
      shopperReference: 'YOUR_SHOPPER_REFERENCE',
    },
    type: 'recurring.token.updated',
  },
} as const

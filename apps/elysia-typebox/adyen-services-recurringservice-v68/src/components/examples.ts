export const PostDisableDisableARecurringContractExample = {
  summary: 'Disable a recurring contract',
  value: {
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    recurringDetailReference: '8314442372419167',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostListRecurringDetailsListAllRecurringDetailsExample = {
  summary: 'List recurring details of the specified contract value',
  value: {
    recurring: { contract: 'RECURRING' },
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
  },
} as const

export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPaymentExample = {
  summary: 'Request issuer to notify shopper of upcoming recurring payment',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    storedPaymentMethodId: '8415995487234100',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    amount: { currency: 'INR', value: 1000 },
    billingDate: '2021-03-16',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
} as const

export const PostNotifyShopperNotifyShopperOfUpcomingRecurringPayment200Example = {
  summary: "Example response for request 'notifyShopper'",
  value: {
    message: 'Request Processed Successfully',
    resultCode: 'Success',
    shopperNotificationReference: '9915003646742627',
    storedPaymentMethodId: '8415995487234100',
    pspReference: 'M5N7TQ4TG5PFWR50',
    reference: 'Example reference',
    displayedReference: 'exampleDisplayedReference',
  },
} as const

export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardDataExample = {
  summary: 'Schedule AccountUpdater with card data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    card: {
      expiryMonth: '03',
      expiryYear: '2030',
      holderName: 'Adyen Test',
      number: '4111111111111111',
    },
  },
} as const

export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithCardData200Example = {
  summary: 'Scheduled Account Updater with card data',
  value: { pspReference: 'QFQTPCQ8HXSKGK82', result: 'Success' },
} as const

export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenDataExample = {
  summary: 'Schedule AccountUpdater with token data',
  value: {
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    reference: 'YOUR_REFERENCE',
    shopperReference: 'YOUR_SHOPPER_REFERENCE',
    selectedRecurringDetailReference: '8814232895168272',
  },
} as const

export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData200Example = {
  summary: 'Scheduled Account Updater with token data',
  value: { pspReference: 'JLCMPCQ8HXSKGK82', result: 'Success' },
} as const

export const PostScheduleAccountUpdaterScheduleAccountUpdaterWithTokenData422Example = {
  summary: 'Error response for RecurringShopper not found',
  value: {
    status: 422,
    errorCode: '000',
    message: 'RecurringShopper not found',
    errorType: 'validation',
  },
} as const

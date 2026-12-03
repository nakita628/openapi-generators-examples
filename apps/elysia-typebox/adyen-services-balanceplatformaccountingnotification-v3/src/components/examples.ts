export const WebhookAckExample = {
  summary: 'Acknowledge Webhook',
  value: { notificationResponse: '[accepted]' },
} as const

export const PostBalancePlatformTransferCreatedBalancePlatformTransferCreatedExample = {
  summary: 'Incoming transfer',
  description: 'Example webhook for an incoming transfer',
  value: {
    data: {
      accountHolder: {
        description: 'Your description for the account holder',
        id: 'AH00000000000000000000001',
        reference: 'Your reference for the account holder',
      },
      amount: { currency: 'EUR', value: 9999 },
      balanceAccount: { id: 'BA00000000000000000000001' },
      balanceAccountId: 'BA00000000000000000000001',
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      category: 'platformPayment',
      creationDate: '2022-08-15T13:30:05+02:00',
      description: 'Your description for the transfer',
      direction: 'incoming',
      events: [{ bookingDate: '2022-08-15T13:30:18+02:00', mutations: [], status: 'received' }],
      id: '3JY1Y65VWIRGUETT',
      modificationMerchantReference: '<auto>',
      modificationPspReference: '8026605630053940',
      paymentMerchantReference: 'Payment reference',
      pspPaymentReference: 'CWBC43ZX2VTFWR82',
      reason: 'approved',
      reference: 'Your reference for the transfer',
      sequenceNumber: 1,
      status: 'received',
      type: 'capture',
    },
    environment: 'test',
    type: 'balancePlatform.transfer.created',
  },
} as const

export const PostBalancePlatformTransferUpdatedBalancePlatformTransferUpdatedExample = {
  summary: 'Incoming transfer status changed',
  description: "Example webhook when an incoming transfer's status changes",
  value: {
    data: {
      accountHolder: {
        description: 'Your description for the account holder',
        id: 'AH00000000000000000000001',
        reference: 'Your reference for the account holder',
      },
      amount: { currency: 'EUR', value: 9999 },
      balanceAccount: { id: 'BA00000000000000000000001' },
      balanceAccountId: 'BA00000000000000000000001',
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      balances: [{ currency: 'EUR', reserved: 9999 }],
      category: 'platformPayment',
      creationDate: '2022-08-15T13:30:05+02:00',
      description: 'Your description for the transfer',
      direction: 'incoming',
      events: [
        { bookingDate: '2022-08-15T13:30:18+02:00', mutations: [], status: 'received' },
        {
          bookingDate: '2022-08-15T13:30:18+02:00',
          mutations: [{ currency: 'EUR', reserved: 9999 }],
          status: 'authorised',
        },
      ],
      id: '3JY1Y65VWIRGUETT',
      modificationMerchantReference: '<auto>',
      modificationPspReference: '8026605630053940',
      paymentMerchantReference: 'Payment reference',
      pspPaymentReference: 'CWBC43ZX2VTFWR82',
      reason: 'approved',
      reference: 'Your reference for the transfer',
      sequenceNumber: 2,
      status: 'authorised',
      type: 'capture',
    },
    environment: 'test',
    type: 'balancePlatform.transfer.updated',
  },
} as const

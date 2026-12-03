export const PostBalancePlatformIncomingTransferCreatedBalancePlatformIncomingTransferCreatedExample =
  {
    summary: 'Pending incoming transfer',
    description: 'Example webhook when there is an incoming transfer',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-05-03T15:20:14+02:00',
        id: 'IZL6685QQEBKFOOY',
        accountHolder: { description: 'S. Eller', id: 'AH32272223222B5BBXP2Z8ZWS' },
        amount: { currency: 'EUR', value: 15000 },
        balanceAccount: { description: 'S. Eller - Main account', id: 'BA32272223222B5BQ3KWP86MW' },
        modification: {
          amount: { currency: 'EUR', value: 15000 },
          type: 'PendingIncomingTransfer',
        },
        originalAmount: { currency: 'EUR', value: 15000 },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        paymentId: 'IZL6685QQEBKFON0',
        status: 'PendingIncomingTransfer',
      },
      environment: 'test',
      timestamp: '2021-05-03T15:16:14+02:00',
      type: 'balancePlatform.incomingTransfer.created',
    },
  } as const

export const PostBalancePlatformIncomingTransferUpdatedBalancePlatformIncomingTransferUpdatedExample =
  {
    summary: 'Completed incoming transfer',
    description: 'Example webhook when an incoming transfer was completed and funds were settled',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-05-03T15:20:14+02:00',
        id: 'IZL6685QQEBKFOOY',
        accountHolder: { description: 'Liable account holder', id: 'AH32272223222B5BBXP2Z8ZWS' },
        amount: { currency: 'EUR', value: 1500 },
        balanceAccount: { description: 'second-account', id: 'BA32272223222B5BQ3KWP86MW' },
        modification: { amount: { currency: 'EUR', value: 1500 }, type: 'IncomingTransfer' },
        originalAmount: { currency: 'EUR', value: 1500 },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        paymentId: 'IZL6685QQEBKFON0',
        status: 'IncomingTransfer',
      },
      environment: 'test',
      timestamp: '2021-05-03T15:16:14+02:00',
      type: 'balancePlatform.incomingTransfer.updated',
    },
  } as const

export const PostBalancePlatformOutgoingTransferCreatedBalancePlatformOutgoingTransferCreatedExample =
  {
    summary: 'Completed outgoing funds transfer',
    description: 'Example webhook when an outgoing funds transfer was completed',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-05-03T15:20:06+02:00',
        id: '1W1UG35QQEBJLHZ8',
        accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: -1500 },
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        originalAmount: { currency: 'EUR', value: -1500 },
        modification: { amount: { currency: 'EUR', value: -1500 }, type: 'OutgoingTransfer' },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        paymentId: '1W1UG35QQEBJLHZ8',
        status: 'OutgoingTransfer',
        valueDate: '2021-08-10T14:57:01+02:00',
      },
      environment: 'test',
      timestamp: '2021-05-03T15:16:14+02:00',
      type: 'balancePlatform.outgoingTransfer.created',
    },
  } as const

export const PostBalancePlatformOutgoingTransferUpdatedBalancePlatformOutgoingTransferUpdatedExample =
  {
    summary: 'Outgoing funds transfer failed',
    description: 'Example webhook if an outgoing funds transfer failed',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-05-03T15:20:06+02:00',
        id: '1W1UG35QQEBJLHZ8',
        accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: -1500 },
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        originalAmount: { currency: 'EUR', value: -1500 },
        modification: { amount: { currency: 'EUR', value: -1500 }, type: 'OutgoingTransfer' },
        counterparty: { balanceAccountId: 'BA00000000000000000000001' },
        paymentId: '1W1UG35QQEBJLHZ8',
        status: 'TransferFailed',
        valueDate: '2021-08-10T14:57:01+02:00',
      },
      environment: 'test',
      timestamp: '2021-05-03T15:16:14+02:00',
      type: 'balancePlatform.outgoingTransfer.updated',
    },
  } as const

export const PostBalancePlatformPaymentCreatedBalancePlatformPaymentCreatedAuthorizedExample = {
  summary: 'Payment authorized',
  description: 'Example webhook when a payment made with an Adyen-issued card was authorized',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      creationDate: '2021-04-01T12:56:38+02:00',
      id: '1W1UG35QDNNE694X',
      accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
      amount: { currency: 'EUR', value: -2000 },
      authCode: '397402',
      balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
      merchantData: {
        mcc: '7999',
        merchantId: '526567789012346',
        nameLocation: {
          city: 'Amsterdam',
          country: 'NLD',
          name: 'Store-ecom',
          rawData: 'Store-ecom        Amsterdam     NLD',
        },
      },
      modification: { amount: { currency: 'EUR', value: -2000 }, type: 'Authorised' },
      originalAmount: { currency: 'EUR', value: -2000 },
      paymentInstrument: { description: 'C. Holden - card', id: 'PI32272223222B5CZW7BQ2V3T' },
      processingType: 'ecommerce',
      relayedAuthorisationData: { metadata: { key1: 'value1', key2: 'value2', key3: 'value3' } },
      status: 'Authorised',
      transactionRulesResult: { allRulesPassed: true },
      validationResult: [
        { result: 'valid', type: 'BalanceCheck' },
        { result: 'valid', type: 'AccountLookup' },
        { result: 'valid', type: 'RelayedAuthorisation' },
        { result: 'valid', type: 'Screening' },
        { result: 'valid', type: 'TransactionRules' },
        { result: 'valid', type: 'TransactionValidation' },
        { result: 'valid', type: 'PaymentInstrumentExpirationCheck' },
        { result: 'valid', type: 'MaxAuthAmount' },
        { result: 'valid', type: 'CVC2' },
      ],
    },
    environment: 'test',
    timestamp: '2021-04-01T12:52:38+02:00',
    type: 'balancePlatform.payment.created',
  },
} as const

export const PostBalancePlatformPaymentCreatedBalancePlatformPaymentCreatedFundsTransferExample = {
  summary: 'Outgoing transfer requested',
  description: 'Example webhook when an outgoing transfer was requested',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      creationDate: '2021-05-03T15:20:06+02:00',
      id: '1W1UG35QQEBJLHZ8',
      accountHolder: {
        description: 'Liable account holder',
        id: 'AH32272223222B59MTF7458DP',
        reference: 'Liable account holder',
      },
      amount: { currency: 'EUR', value: -15000 },
      balanceAccount: { description: 'Liable balance account', id: 'BA3227C223222B5B9SCR82TMV' },
      modification: { amount: { currency: 'EUR', value: -15000 }, type: 'Authorised' },
      originalAmount: { currency: 'EUR', value: -15000 },
      status: 'Authorised',
    },
    environment: 'test',
    timestamp: '2021-05-03T15:16:14+02:00',
    type: 'balancePlatform.payment.created',
  },
} as const

export const PostBalancePlatformPaymentCreatedBalancePlatformPaymentCreatedRefundRequestedExample =
  {
    summary: 'Refund requested',
    description: 'Example webhook when your user requests a refund',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-04-13T13:35:17+02:00',
        id: 'IZMP115QIFI1EXZK',
        accountHolder: { description: 'S. Eller', id: 'AH32272223222B59MTF7458DP' },
        amount: { currency: 'EUR', value: 2000 },
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        originalAmount: { currency: 'EUR', value: 2000 },
        modification: { amount: { currency: 'EUR', value: 2000 }, type: 'Authorised' },
        paymentInstrument: { description: 'Test card', id: 'PI3227C223222B5BKTS5RC3D3' },
        status: 'Authorised',
      },
      environment: 'test',
      timestamp: '2021-04-13T13:31:17+02:00',
      type: 'balancePlatform.payment.created',
    },
  } as const

export const PostBalancePlatformPaymentCreatedBalancePlatformPaymentCreatedRejectedExample = {
  summary: 'Payment declined',
  description: 'Example webhook when a payment made with an Adyen-issued card was declined',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      creationDate: '2021-03-15T10:30:43+01:00',
      id: '2L470J5Q6VVUAWGT',
      accountHolder: { description: 'S. Eller - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
      amount: { currency: 'EUR', value: -1000 },
      balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
      merchantData: {
        mcc: '7999',
        merchantId: '526567789012346',
        nameLocation: {
          city: 'Amsterdam',
          country: 'NLD',
          name: 'Store-ecom',
          rawData: 'Store-ecom        Amsterdam     NLD',
        },
      },
      modification: { amount: { currency: 'EUR', value: -1000 }, type: 'Refused' },
      originalAmount: { currency: 'EUR', value: -1000 },
      paymentInstrument: { description: 'C. Holden - card', id: 'PI32272223222B5CZW7BQ2V3T' },
      processingType: 'ecommerce',
      status: 'Refused',
      transactionRulesResult: {
        allRulesPassed: false,
        failedTransactionRules: [
          {
            reason:
              'This event exceeds the maximum allowed number of transactions (1) in interval monthly',
            transactionRule: {
              description: 'Allow 1 transactions per month',
              id: 'TR32272223222B5CSZ666CTKF',
              reference: 'myRule12345',
            },
            transactionRuleSource: { id: 'PI3227C223222B5BKTS5RC3D3', type: 'PaymentInstrument' },
          },
        ],
      },
      validationResult: [
        { result: 'valid', type: 'MaxAuthAmount' },
        { result: 'valid', type: 'CVC2' },
        { result: 'valid', type: 'BalanceCheck' },
        { result: 'valid', type: 'AccountLookup' },
        { result: 'invalid', type: 'TransactionRules' },
        { result: 'valid', type: 'TransactionValidation' },
        { result: 'notApplicable', type: 'RelayedAuthorisation' },
        { result: 'valid', type: 'PaymentInstrumentExpirationCheck' },
        { result: 'valid', type: 'Screening' },
      ],
    },
    environment: 'test',
    timestamp: '2021-03-15T10:27:43+01:00',
    type: 'balancePlatform.payment.created',
  },
} as const

export const PostBalancePlatformPaymentUpdatedBalancePlatformPaymentUpdatedExpiredExample = {
  summary: 'Payment authorization expired',
  description: 'Example webhook when a payment authorization expired',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      creationDate: '2021-03-25T11:42:05+01:00',
      id: '2L470J5QAVHDDZTW',
      accountHolder: { description: 'S.Hopper - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
      amount: { currency: 'EUR', value: -2500 },
      authCode: '995167',
      balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
      merchantData: {
        mcc: '7999',
        merchantId: '526567789012346',
        nameLocation: {
          city: 'Amsterdam',
          country: 'NLD',
          name: 'Store-ecom',
          rawData: 'Store-ecom        Amsterdam     NLD',
        },
      },
      modification: { amount: { currency: 'EUR', value: 2500 }, type: 'Expired' },
      originalAmount: { currency: 'EUR', value: -2500 },
      paymentInstrument: { description: 'S.Hopper - card', id: 'PI32272223222B5CZW7BQ2V3T' },
      processingType: 'ecommerce',
      relayedAuthorisationData: { metadata: { key1: 'value1', key2: 'value2', key3: 'value3' } },
      status: 'Expired',
      transactionRulesResult: { allRulesPassed: true },
      validationResult: [
        { result: 'valid', type: 'AccountLookup' },
        { result: 'valid', type: 'PaymentInstrumentExpirationCheck' },
        { result: 'valid', type: 'Screening' },
        { result: 'valid', type: 'TransactionValidation' },
        { result: 'valid', type: 'RelayedAuthorisation' },
        { result: 'valid', type: 'BalanceCheck' },
        { result: 'valid', type: 'CVC2' },
        { result: 'valid', type: 'MaxAuthAmount' },
        { result: 'valid', type: 'TransactionRules' },
      ],
    },
    environment: 'test',
    timestamp: '2021-03-25T11:40:05+01:00',
    type: 'balancePlatform.payment.updated',
  },
} as const

export const PostBalancePlatformPaymentUpdatedBalancePlatformPaymentUpdatedPartiallyCancelledExample =
  {
    summary: 'Part of payment authorization cancelled',
    description: 'Example webhook when a part of the authorization was cancelled',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-03-25T11:42:05+01:00',
        id: '2L470J5QAVHDDZTW',
        accountHolder: { description: 'S.Hopper - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: -2500 },
        authCode: '995167',
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        merchantData: {
          mcc: '7999',
          merchantId: '526567789012346',
          nameLocation: {
            city: 'Amsterdam',
            country: 'NLD',
            name: 'Store-ecom',
            rawData: 'Store-ecom        Amsterdam     NLD',
          },
        },
        modification: { amount: { currency: 'EUR', value: 1200 }, type: 'Expired' },
        originalAmount: { currency: 'EUR', value: -2500 },
        paymentInstrument: { description: 'S.Hopper - card', id: 'PI32272223222B5CZW7BQ2V3T' },
        processingType: 'ecommerce',
        relayedAuthorisationData: { metadata: { key1: 'value1', key2: 'value2', key3: 'value3' } },
        status: 'Expired',
        transactionRulesResult: { allRulesPassed: true },
        validationResult: [
          { result: 'valid', type: 'AccountLookup' },
          { result: 'valid', type: 'PaymentInstrumentExpirationCheck' },
          { result: 'valid', type: 'Screening' },
          { result: 'valid', type: 'TransactionValidation' },
          { result: 'valid', type: 'RelayedAuthorisation' },
          { result: 'valid', type: 'BalanceCheck' },
          { result: 'valid', type: 'CVC2' },
          { result: 'valid', type: 'MaxAuthAmount' },
          { result: 'valid', type: 'TransactionRules' },
        ],
      },
      environment: 'test',
      timestamp: '2021-03-25T11:40:05+01:00',
      type: 'balancePlatform.payment.updated',
    },
  } as const

export const PostBalancePlatformPaymentUpdatedBalancePlatformPaymentUpdatedPartiallyExpiredExample =
  {
    summary: 'Part of payment authorization expired',
    description: 'Example webhook when a part of the authorization expired',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2021-03-25T11:42:05+01:00',
        id: '2L470J5QAVHDDZTW',
        accountHolder: { description: 'S.Hopper - Staff 123', id: 'AH32272223222B5CZW6QZ2V34' },
        amount: { currency: 'EUR', value: -2500 },
        authCode: '995167',
        balanceAccount: { description: 'My Balance Account', id: 'BA3227C223222B5B9SCR82TMV' },
        merchantData: {
          mcc: '7999',
          merchantId: '526567789012346',
          nameLocation: {
            city: 'Amsterdam',
            country: 'NLD',
            name: 'Store-ecom',
            rawData: 'Store-ecom        Amsterdam     NLD',
          },
        },
        modification: { amount: { currency: 'EUR', value: 1200 }, type: 'Expired' },
        originalAmount: { currency: 'EUR', value: -2500 },
        paymentInstrument: { description: 'S.Hopper - card', id: 'PI32272223222B5CZW7BQ2V3T' },
        processingType: 'ecommerce',
        relayedAuthorisationData: { metadata: { key1: 'value1', key2: 'value2', key3: 'value3' } },
        status: 'Expired',
        transactionRulesResult: { allRulesPassed: true },
        validationResult: [
          { result: 'valid', type: 'AccountLookup' },
          { result: 'valid', type: 'PaymentInstrumentExpirationCheck' },
          { result: 'valid', type: 'Screening' },
          { result: 'valid', type: 'TransactionValidation' },
          { result: 'valid', type: 'RelayedAuthorisation' },
          { result: 'valid', type: 'BalanceCheck' },
          { result: 'valid', type: 'CVC2' },
          { result: 'valid', type: 'MaxAuthAmount' },
          { result: 'valid', type: 'TransactionRules' },
        ],
      },
      environment: 'test',
      timestamp: '2021-03-25T11:40:05+01:00',
      type: 'balancePlatform.payment.updated',
    },
  } as const

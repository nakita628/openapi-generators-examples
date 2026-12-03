export const DeleteTransactionRulesTransactionRuleIdSuccess200Example = {
  summary: 'Transaction rule deleted',
  description: 'Example response for successfully deleting a transaction rule',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: {
      entityReference: 'PG3227C223222C5GXR3M5592Q',
      entityType: 'paymentInstrumentGroup',
    },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'myRule12345',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    type: 'velocity',
    id: 'TR3227C223222C5GXT3DD5VCF',
  },
} as const

export const Generic400Example = {
  summary: 'Response code - 400 Bad request',
  value: {
    type: 'https://docs.adyen.com/errors/general/bad-request',
    title: 'Bad request',
    status: 400,
    detail: 'Empty input which would have resulted in a null result.',
    errorCode: '00_400',
  },
} as const

export const Generic401Example = {
  summary: 'Response code - 401 Unauthorized',
  value: {
    type: 'https://docs.adyen.com/errors/security/unauthorized',
    title: 'Unauthorized',
    status: 401,
    detail: 'Not authorized to access this service.',
    errorCode: '00_401',
  },
} as const

export const Generic403Example = {
  summary: 'Response code - 403 Forbidden.',
  value: {
    type: 'https://docs.adyen.com/errors/security/unauthorized',
    title: 'Forbidden',
    status: 403,
    detail: 'Not the right permission to access this service.',
    errorCode: '00_403',
  },
} as const

export const Generic404Example = {
  summary: 'Response code 404 - Not found',
  value: {
    type: 'https://docs.adyen.com/errors/general/not-found',
    title: 'Not found',
    status: 404,
    detail: 'Service not found.',
    errorCode: '00_404',
  },
} as const

export const Generic422Example = {
  summary: 'Response code - 422 Unprocessable Entity.',
  value: {
    type: 'https://docs.adyen.com/errors/general/invalid-field-value',
    title: 'Invalid Payment Instrument information provided',
    status: 422,
    detail: 'The balanceAccountId can only be changed when the status is Inactive or Requested',
    requestId: '1W1UI15PLVGC9V8O',
    errorCode: '30_031',
  },
} as const

export const Generic500Example = {
  summary: 'Response code - 500 Internal Server Error',
  value: {
    type: 'https://docs.adyen.com/errors/general/internal',
    title: 'An internal error happened',
    status: 500,
    detail: 'Unrecoverable error while trying to create payment instrument',
    requestId: '1WAF555PLWNTLYOQ',
    errorCode: '00_500',
  },
} as const

export const Generic503Example = {
  summary: 'Response code - 503 Internal Server Error',
  value: {
    type: 'https://docs.adyen.com/errors/general/processing-error',
    title: 'Error processing request',
    status: 500,
    detail: 'Error while determining the payment instrument workflow',
    requestId: '1W1UHY5O2CONU4R7',
    errorCode: '99_500',
  },
} as const

export const GetAccountHoldersIdBalanceAccountsSuccess200Example = {
  summary: 'List of balance accounts retrieved',
  description:
    'Example response when retrieving a list of balance accounts under an account holder',
  value: {
    balanceAccounts: [
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CTDNB66W2Z',
        status: 'active',
      },
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CTDQPM6W2H',
        status: 'active',
      },
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CVF5J63LMW',
        status: 'active',
      },
    ],
    hasNext: true,
    hasPrevious: false,
  },
} as const

export const GetAccountHoldersIdSuccess200Example = {
  summary: 'Account holder retrieved',
  description: 'Example response when retrieving an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
    reference: 'S.Eller-001',
    capabilities: {
      receiveFromPlatformPayments: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToTransferInstrument: {
        enabled: true,
        requested: true,
        allowed: false,
        transferInstruments: [
          {
            enabled: true,
            requested: true,
            allowed: false,
            id: 'SE322KH223222F5GXZFNM3BGP',
            verificationStatus: 'pending',
          },
        ],
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222C5GXQXF658WB',
    status: 'active',
  },
} as const

export const GetAccountHoldersIdTaxFormsSuccess200Example = {
  summary: 'Tax form retrieved for an account holder',
  description: 'Example response when retrieving a tax form for an account holder',
  value: {
    content: 'JVBERi0xLjcKJcfsj6IKJSVJbnZvY2F0aW9uOiBwYXRoL2dzd2luNjQuZXhlIC1kRGlzcGxh',
    contentType: 'application/pdf',
  },
} as const

export const GetBalanceAccountsBalanceAccountIdSweepsSuccess200Example = {
  summary: 'Sweeps under a balance account retrieved',
  description: 'Example response when retrieving sweeps under a balance account',
  value: {
    hasNext: false,
    hasPrevious: false,
    sweeps: [
      {
        id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        schedule: { type: 'daily' },
        status: 'active',
        targetAmount: { currency: 'EUR', value: 0 },
        triggerAmount: { currency: 'EUR', value: 0 },
        type: 'push',
        counterparty: { balanceAccountId: 'BA32272223222B5FTD2KR6TJD' },
        currency: 'EUR',
      },
    ],
  },
} as const

export const GetBalanceAccountsBalanceAccountIdSweepsSweepIdSuccess200Example = {
  summary: 'Sweep retrieved',
  description: 'Example response when retrieving a sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    schedule: { type: 'daily' },
    status: 'active',
    targetAmount: { currency: 'EUR', value: 0 },
    triggerAmount: { currency: 'EUR', value: 0 },
    type: 'push',
    counterparty: { balanceAccountId: 'BA32272223222B5FTD2KR6TJD' },
    currency: 'EUR',
  },
} as const

export const GetBalanceAccountsIdPaymentInstrumentsSuccess200Example = {
  summary: 'List of payment instruments retrieved',
  description:
    'Example response when retrieving a list of payment instruments under a balance account',
  value: {
    hasNext: true,
    hasPrevious: false,
    paymentInstruments: [
      {
        balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
        issuingCountryCode: 'GB',
        status: 'active',
        type: 'card',
        card: {
          brand: 'mc',
          brandVariant: 'mc',
          cardholderName: 'name',
          formFactor: 'virtual',
          bin: '555544',
          expiration: { month: '12', year: '2022' },
          lastFour: '2357',
          number: '************2357',
        },
        id: 'PI32272223222B59M5TM658DT',
      },
      {
        balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
        issuingCountryCode: 'GB',
        status: 'active',
        type: 'card',
        card: {
          brand: 'mc',
          brandVariant: 'mc',
          cardholderName: 'name',
          formFactor: 'virtual',
          bin: '555544',
          expiration: { month: '01', year: '2023' },
          lastFour: '8331',
          number: '************8331',
        },
        id: 'PI32272223222B59PXDGQDLSF',
      },
    ],
  },
} as const

export const GetBalanceAccountsIdSuccess200Example = {
  summary: 'Balance account details retrieved',
  description: 'Example response for retrieving a balance account',
  value: {
    accountHolderId: 'AH32272223222B59K6RTQBFNZ',
    defaultCurrencyCode: 'EUR',
    timeZone: 'Europe/Amsterdam',
    balances: [
      { available: 0, balance: 0, currency: 'EUR', reserved: 0, pending: 0, pendingAvailable: 0 },
    ],
    id: 'BA3227C223222B5BLP6JQC3FD',
    status: 'active',
  },
} as const

export const GetBalancePlatformsIdAccountHoldersSuccess200Example = {
  summary: 'List of account holders retrieved',
  description:
    'Example response when retrieving a list of account holders under a balance platform',
  value: {
    accountHolders: [
      {
        description: 'Test-305',
        legalEntityId: 'LE3227C223222D5D8S5S33M4M',
        reference: 'LegalEntity internal error test',
        id: 'AH32272223222B5GFSNSXFFL9',
        status: 'active',
      },
      {
        description: 'Test-751',
        legalEntityId: 'LE3227C223222D5D8S5TT3SRX',
        reference: 'LegalEntity internal error test',
        id: 'AH32272223222B5GFSNVGFFM7',
        status: 'active',
      },
      {
        description: 'Explorer Holder',
        legalEntityId: 'LE3227C223222D5D8S5TT3SRX',
        reference: 'Account from the Explorer Holder',
        id: 'AH32272223222B5GFWNRFFVR6',
        status: 'active',
      },
    ],
    hasNext: true,
    hasPrevious: true,
  },
} as const

export const GetBalancePlatformsIdSuccess200Example = {
  summary: 'Balance platform retrieved',
  description: 'Example response when retrieving a balance platform',
  value: { id: 'YOUR_BALANCE_PLATFORM', status: 'Active' },
} as const

export const GetCardordersIdItemsSuccess200Example = {
  summary: 'Item list of a specific card order retrieved',
  description: 'Example response for retrieving the item list of a specific card order',
  value: {
    data: [
      {
        card: { status: 'shipped' },
        cardOrderItemId: 'UNIQUE_CARD_ORDER_ITEM_ID',
        paymentInstrumentId: 'UNIQUE_PAYMENT_INSTRUMENT_ID',
        pin: { status: 'produced' },
        shippingMethod: 'Cardholder Post Basic National',
      },
    ],
    hasNext: false,
    hasPrevious: false,
  },
} as const

export const GetCardordersSuccess200Example = {
  summary: 'List of card orders retrieved',
  description: 'Example response for retrieving a paginated list of card orders',
  value: {
    cardOrders: [
      {
        beginDate: '2022-12-05T00:00:00+01:00',
        cardManufacturingProfileId: 'UNIQUE_CARD_MANUFACTURER_PROFILE_ID',
        endDate: '2022-12-06T00:00:00+01:00',
        id: 'UNIQUE_CARD_ORDER_ID',
        lockDate: '2023-04-14T16:43:02+02:00',
        serviceCenter: 'IDEMIA Sittard',
        status: 'closed',
      },
    ],
    hasNext: true,
    hasPrevious: false,
  },
} as const

export const GetPaymentInstrumentGroupsIdSuccess200Example = {
  summary: 'Payment instrument group retrieved',
  description: 'Example response when retrieving a payment instrument group',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    txVariant: 'mc',
    id: 'PG3227C223222B5CMD3FJFKGZ',
  },
} as const

export const GetPaymentInstrumentGroupsIdTransactionRulesSuccess200Example = {
  summary: 'Transaction rules for a payment instrument group retrieved',
  description:
    'Example response when retrieving a list of transaction rules applied to a payment instrument group',
  value: {
    transactionRules: [
      {
        aggregationLevel: 'paymentInstrument',
        description: 'Up to 1000 EUR per card for the last 12 hours',
        entityKey: {
          entityReference: 'PG3227C223222C5GXR3M5592Q',
          entityType: 'paymentInstrumentGroup',
        },
        interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
        outcomeType: 'hardBlock',
        reference: 'YOUR_REFERENCE_2918A',
        requestType: 'authorization',
        ruleRestrictions: {
          totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
        },
        status: 'inactive',
        type: 'velocity',
        id: 'TR3227C223222C5GXR3XP596N',
      },
      {
        aggregationLevel: 'paymentInstrument',
        description: 'NL only',
        entityKey: {
          entityReference: 'PG3227C223222C5GXR3M5592Q',
          entityType: 'paymentInstrumentGroup',
        },
        interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
        outcomeType: 'hardBlock',
        reference: 'myRule12345',
        requestType: 'authorization',
        ruleRestrictions: {
          totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
        },
        status: 'inactive',
        type: 'velocity',
        id: 'TR3227C223222C5GXR3WC595H',
      },
    ],
  },
} as const

export const GetPaymentInstrumentsIdRevealSuccess200Example = {
  summary: "Get the card's primary account number (PAN)",
  description: 'Example response for getting the card PAN',
  value: { cvc: '123', expiration: { month: '02', year: '2026' }, pan: '5555444411209883' },
} as const

export const GetPaymentInstrumentsIdSuccess200Example = {
  summary: 'Payment instruments retrieved',
  description:
    'Example response for retrieving payment instruments associated with a balance account',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'active',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '3548',
      number: '************3548',
    },
    id: 'PI32272223222B5CMD3MQ3HXX',
  },
} as const

export const GetPaymentInstrumentsIdTransactionRulesSuccess200Example = {
  summary: 'Transaction rules for a payment instrument retrieved',
  description:
    'Example response when retrieving a list of transaction rules applied to a payment instrument',
  value: {
    transactionRules: [
      {
        description: 'Only allow point-of-sale transactions',
        entityKey: {
          entityReference: 'PI3227C223222B5FN65FN5NS9',
          entityType: 'paymentInstrument',
        },
        interval: { timeZone: 'UTC', type: 'perTransaction' },
        outcomeType: 'hardBlock',
        reference: 'YOUR_REFERENCE_4F7346',
        requestType: 'authorization',
        ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
        startDate: '2022-08-02T16:07:00.851374+02:00',
        status: 'active',
        type: 'blockList',
        id: 'TR32272223222B5GFSGFLFCHM',
      },
      {
        description: 'Set the maximum number of active network tokens to one for this card',
        entityKey: {
          entityReference: 'PI3227C223222B5FN65FN5NS9',
          entityType: 'paymentInstrument',
        },
        interval: { timeZone: 'UTC', type: 'perTransaction' },
        outcomeType: 'hardBlock',
        reference: 'myRule123',
        requestType: 'authorization',
        ruleRestrictions: { activeNetworkTokens: { operation: 'greaterThanOrEqualTo', value: 1 } },
        startDate: '2022-10-03T14:48:28.999314+02:00',
        status: 'active',
        type: 'blockList',
        id: 'TR32272223222C5GQJ93L7J8Z',
      },
    ],
  },
} as const

export const GetPublicKeySuccess200Example = {
  summary: 'Response with public key',
  value: { publicKey: 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMII...', publicKeyExpiryDate: '2023-12-12' },
} as const

export const GetTransactionRulesTransactionRuleIdSuccess200Example = {
  summary: 'Transaction rules retrieved',
  description: 'Example response when retrieving a transaction rule',
  value: {
    transactionRule: {
      description: 'Only allow point-of-sale transactions',
      entityKey: { entityReference: 'PI3227C223222B5FN65FN5NS9', entityType: 'paymentInstrument' },
      interval: { timeZone: 'UTC', type: 'perTransaction' },
      outcomeType: 'hardBlock',
      reference: 'YOUR_REFERENCE_4F7346',
      requestType: 'authorization',
      ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
      startDate: '2022-08-02T16:07:00.851374+02:00',
      status: 'active',
      type: 'blockList',
      id: 'TR32272223222B5GFSGFLFCHM',
    },
  },
} as const

export const PatchAccountHoldersIdRequestAccountHolderCapabilityExample = {
  summary: 'Request account holder capability',
  description: 'Example request for the `receivePayments` capability for an account holder',
  value: {
    description: 'Account holder used for international payments and payouts',
    reference: 'S.Eller-001',
    capabilities: { receivePayments: { requested: true } },
  },
} as const

export const PatchAccountHoldersIdRequestAccountHolderCapability200Example = {
  summary: 'Account holder capability requested',
  description:
    'Example response for requesting the `receivePayments` capability for an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222F5GKQZZ9DS99',
    reference: 'S.Eller-001',
    capabilities: {
      receivePayments: {
        enabled: false,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222C5GKR23686TF',
    status: 'active',
  },
} as const

export const PatchAccountHoldersIdUpdateAccountHolderStatusExample = {
  summary: 'Deactivate an account holder',
  description: 'Example request for permanently deactivating an account holder',
  value: { status: 'closed' },
} as const

export const PatchAccountHoldersIdUpdateAccountHolderStatus200Example = {
  summary: 'Account holder deactivated',
  description: 'Example response for permanently deactivating an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222F5GKQZZ9DS99',
    reference: 'S.Eller-001',
    id: 'AH3227C223222C5GKR23686TF',
    status: 'closed',
  },
} as const

export const PatchBalanceAccountsBalanceAccountIdSweepsSweepIdUpdateSweepStatusExample = {
  summary: 'Update the status of a sweep',
  description: 'Example request for updating a sweep',
  value: { status: 'inactive' },
} as const

export const PatchBalanceAccountsBalanceAccountIdSweepsSweepIdUpdateSweepStatus200Example = {
  summary: 'Sweep status updated',
  description: 'Example response for updating a sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'inactive',
  },
} as const

export const PatchBalanceAccountsIdUpdateBalanceAccountExample = {
  summary: 'Update the time zone of a balance account',
  description: 'Example request for updating a balance account',
  value: { timeZone: 'Europe/Amsterdam' },
} as const

export const PatchBalanceAccountsIdUpdateBalanceAccount200Example = {
  summary: 'Time zone of a balance account updated',
  description: 'Example response for updating a balance account',
  value: {
    accountHolderId: 'AH32272223222B5GFSNVGFFM7',
    defaultCurrencyCode: 'EUR',
    timeZone: 'Europe/Amsterdam',
    balances: [{ available: 0, balance: 0, currency: 'EUR', reserved: 0 }],
    id: 'BA32272223222B59K6ZXHBFN6',
    status: 'active',
  },
} as const

export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentBalanceAccountExample = {
  summary: 'Update the balance account linked to a payment instrument',
  description: 'Example request for updating the balance account of a payment instrument',
  value: { balanceAccountId: 'BA32272223222B5CM82WL892M' },
} as const

export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentBalanceAccount200Example = {
  summary: 'Balance account updated',
  description: 'Example response for updating the balance account linked to a payment instrument',
  value: {
    balanceAccountId: 'BA32272223222B5CM82WL892M',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'inactive',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '5785',
      number: '************5785',
    },
    id: 'PI3227C223222B5CMD278FKGS',
  },
} as const

export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentStatusExample = {
  summary: 'Update the status of a payment instrument',
  description: 'Example request for updating the status of a payment instrument',
  value: { status: 'suspended' },
} as const

export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentStatus200Example = {
  summary: 'Payment instrument status updated',
  description: 'Example response for updating the status of a payment instrument',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'suspended',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '5785',
      number: '************5785',
    },
    id: 'PI3227C223222B5CMD278FKGS',
  },
} as const

export const PatchTransactionRulesTransactionRuleIdUpdateTransactionRuleStatusExample = {
  summary: 'Update the interval of transaction rule',
  description: 'Example request for updating the interval of a transaction rule',
  value: {
    description: 'Allow only point-of-sale transactions',
    reference: 'YOUR_REFERENCE_4F7346',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    status: 'inactive',
    interval: { type: 'weekly' },
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    type: 'blockList',
  },
} as const

export const PatchTransactionRulesTransactionRuleIdUpdateTransactionRuleStatus200Example = {
  summary: 'Transaction rule status updated',
  description: 'Example response for successfully updating the status of a transaction rule',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: {
      entityReference: 'PG3227C223222C5GXR3M5592Q',
      entityType: 'paymentInstrumentGroup',
    },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_2918A',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    startDate: '2022-11-17T00:07:09.10057663+01:00',
    status: 'inactive',
    type: 'velocity',
    id: 'TR3227C223222C5GXR3XP596N',
  },
} as const

export const PostAccountHoldersCreateAccountHolderExample = {
  summary: 'Create an account holder',
  description: 'Example request for creating an account holder',
  value: {
    description: 'Account holder used for international payments and payouts',
    reference: 'S.Eller-001',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
  },
} as const

export const PostAccountHoldersCreateAccountHolder200Example = {
  summary: 'Response for creating an account holder',
  description: 'Example response for creating an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
    reference: 'S.Eller-001',
    capabilities: {
      receiveFromPlatformPayments: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToTransferInstrument: {
        enabled: true,
        requested: true,
        allowed: false,
        requestedSettings: { interval: 'daily', maxAmount: { currency: 'EUR', value: 0 } },
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222H5J4DCLW9VBV',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPullExample = {
  summary: 'Create a sweep to pull funds in to a balance account',
  description: 'Example request for creating a pull sweep',
  value: {
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPull200Example = {
  summary: 'Sweep of pull type created',
  description: 'Example response for creating a pull sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushExample = {
  summary: 'Create a sweep to push funds out of a balance account',
  description: 'Example request for creating a push sweep',
  value: {
    counterparty: { balanceAccountId: 'BA32278887611B5FTD2KR6TJD' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPush200Example = {
  summary: 'Sweep of push type created',
  description: 'Example response for creating a push sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { balanceAccountId: 'BA32278887611B5FTD2KR6TJD' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushPrioritiesExample = {
  summary: 'Create a sweep to push funds out of a balance account with set priorities',
  description: 'Example request for creating a push sweep with priorities',
  value: {
    counterparty: { transferInstrumentId: 'SE322JV223222J5HGLCGF2WDV' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    priorities: ['fast', 'instant'],
    category: 'bank',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
} as const

export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushPriorities200Example = {
  summary: 'Sweep of push type with priorities created',
  description: 'Example response for creating a push sweep with priorities',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN9',
    counterparty: { transferInstrumentId: 'SE322JV223222J5HGLCGF2WDV' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    priorities: ['fast', 'instant'],
    category: 'bank',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountExample = {
  summary: 'Create a balance account',
  description: 'Example request for creating a balance account',
  value: {
    accountHolderId: 'AH32272223222C5GXTD343TKP',
    description: 'S.Hopper - Main balance account',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccount200Example = {
  summary: 'Create a balance account',
  description: 'Example request for creating a balance account',
  value: {
    accountHolderId: 'AH32272223222C5GXTD343TKP',
    defaultCurrencyCode: 'EUR',
    description: 'S.Hopper - Main balance account',
    timeZone: 'Europe/Amsterdam',
    balances: [{ available: 0, balance: 0, currency: 'EUR', reserved: 0 }],
    id: 'BA3227C223222H5J4DCGQ9V9L',
    status: 'active',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountCADExample = {
  summary: 'Create a balance account - CAD default currency',
  description: 'Example request for creating a balance account with CAD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'CAD Balance Account',
    defaultCurrencyCode: 'CAD',
    timeZone: 'America/Toronto',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountCAD200Example = {
  summary: 'Create a balance account - CAD default currency',
  description: 'Example request for creating a balance account with CAD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'CAD',
    description: 'CAD Balance Account',
    timeZone: 'America/Toronto',
    balances: [{ available: 0, balance: 0, currency: 'CAD', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountGBPExample = {
  summary: 'Create a balance account - GBP default currency',
  description: 'Example request for creating a balance account with GBP as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'GBP Balance Account',
    defaultCurrencyCode: 'GBP',
    timeZone: 'Europe/London',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountGBP200Example = {
  summary: 'Create a balance account - GBP default currency',
  description: 'Example request for creating a balance account with GBP as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'GBP',
    description: 'GBP Balance Account',
    timeZone: 'Europe/London',
    balances: [{ available: 0, balance: 0, currency: 'GBP', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountUSDExample = {
  summary: 'Create a balance account - USD default currency',
  description: 'Example request for creating a balance account with USD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'USD Balance Account',
    defaultCurrencyCode: 'USD',
    timeZone: 'America/Chicago',
  },
} as const

export const PostBalanceAccountsCreateBalanceAccountUSD200Example = {
  summary: 'Create a balance account - USD default currency',
  description: 'Example request for creating a balance account with USD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'USD',
    description: 'USD Balance Account',
    timeZone: 'America/Chicago',
    balances: [{ available: 0, balance: 0, currency: 'USD', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
} as const

export const PostPaymentInstrumentGroupsCreatePaymentInstrumentGroupsExample = {
  summary: 'Create a payment instrument group',
  description: 'Example request for creating a payment instrument group',
  value: { balancePlatform: 'YOUR_BALANCE_PLATFORM', txVariant: 'mc' },
} as const

export const PostPaymentInstrumentGroupsCreatePaymentInstrumentGroups200Example = {
  summary: 'Create a payment instrument group',
  description: 'Example request for creating a payment instrument group',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    txVariant: 'mc',
    id: 'PG32272223222H5J4DCRVC9DH',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNLExample = {
  summary: 'Create a business account in NL',
  description: 'Example request for creating a business account in NL',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'NL',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNL200Example = {
  summary: 'Business account in NL created',
  description: 'Example response for creating a business account in NL',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'NL',
    status: 'active',
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    bankAccount: { formFactor: 'physical', type: 'iban', iban: 'NL20ADYB2017000035' },
    id: 'PI322LJ223222B5DJS7CD9LWL',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNLDELocalIBANExample = {
  summary: 'Create a local IBAN in DE (first create an NL business account)',
  description: 'Example request for creating a local IBAN in DE',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'DE',
    bankAccount: { formFactor: 'virtual' },
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNLDELocalIBAN200Example = {
  summary: 'Virtual business account in DE (local IBAN) created',
  description: 'Example response for creating a local IBAN business account in DE',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'DE',
    status: 'active',
    type: 'bankAccount',
    bankAccount: { type: 'iban', iban: 'DE20100190002300001206', formFactor: 'virtual' },
    id: 'PI3227C223226C5JW49ZHBQMS',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNLFRLocalIBANExample = {
  summary: 'Create a local IBAN in FR (first create an NL business account)',
  description: 'Example request for creating a local IBAN in FR',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'FR',
    bankAccount: { formFactor: 'virtual' },
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountNLFRLocalIBAN200Example = {
  summary: 'Virtual business account in FR (local IBAN) created',
  description: 'Example response for creating a local IBAN business account in FR',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'FR',
    status: 'active',
    type: 'bankAccount',
    bankAccount: { type: 'iban', iban: 'FR7621733712350230000110741', formFactor: 'virtual' },
    id: 'PI3227C223226C5JW49ZAHSYD',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountUKExample = {
  summary: 'Create a business account in the UK',
  description: 'Example request for creating a business account in the UK',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA328R4223227F5KMH9NJB2S4',
    issuingCountryCode: 'GB',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountUK200Example = {
  summary: 'Business account in the UK created',
  description: 'Example response for creating a business account in the UK',
  value: {
    balanceAccountId: 'BA328R4223227F5KMH9NJB2S4',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'GB',
    status: 'active',
    type: 'bankAccount',
    bankAccount: {
      accountNumber: '20010731',
      formFactor: 'physical',
      iban: 'GB68ADYX04295720010731',
      sortCode: '042957',
      type: 'ukLocal',
    },
    id: 'PI328Q9223227F5KMH9P92MDG',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountUSExample = {
  summary: 'Create a business account in the US',
  description: 'Example request for creating a business account in the US',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'US',
  },
} as const

export const PostPaymentInstrumentsCreateBusinessAccountUS200Example = {
  summary: 'Business account in the US created',
  description: 'Example response for creating a business account in the US',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'US',
    status: 'active',
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    bankAccount: {
      accountNumber: '333720756',
      accountType: 'checking',
      formFactor: 'physical',
      routingNumber: '210000210',
      type: 'usLocal',
    },
    id: 'PI322LJ223222B5DJS7CD9LWL',
  },
} as const

export const PostPaymentInstrumentsCreatePhysicalCardExample = {
  summary: 'Create a physical card',
  description: 'Example request for creating a physical card',
  value: {
    type: 'card',
    issuingCountryCode: 'NL',
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S.Hopper - Main card',
    status: 'inactive',
    card: {
      formFactor: 'physical',
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Sam Hopper',
      deliveryContact: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          stateOrProvince: 'NH',
          line1: 'Brannan Street',
          line2: '274',
          postalCode: '1020CD',
        },
        name: { firstName: 'Sam', lastName: 'Hopper' },
      },
      configuration: { configurationProfileId: 'CP123AB45678C91ABCD2ABCDE' },
    },
  },
} as const

export const PostPaymentInstrumentsCreatePhysicalCard200Example = {
  summary: 'Physical card created',
  description: 'Example response for creating a physical card',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'NL',
    status: 'inactive',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Sam Hopper',
      formFactor: 'physical',
      number: '************5785',
      bin: '555544',
      expiration: { month: '08', year: '2024' },
      lastFour: '2765',
      authentication: { password: '******', phone: { number: '+123456789', type: 'mobile' } },
      deliveryContact: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          stateOrProvince: 'NH',
          line1: 'Brannan Street',
          line2: '274',
          postalCode: '1020CD',
        },
        name: { firstName: 'Sam', lastName: 'Hopper' },
      },
      configuration: { configurationProfileId: 'CP123AB45678C91ABCD2ABCDE' },
    },
    id: 'PI3227C223222B5BPCMFXD2XG',
  },
} as const

export const PostPaymentInstrumentsCreateVirtualCardExample = {
  summary: 'Create a virtual card',
  description: 'Example request for creating a virtual card',
  value: {
    type: 'card',
    description: 'My test card',
    balanceAccountId: 'BA3227C223222B5FG88S28BGN',
    issuingCountryCode: 'NL',
    card: {
      cardholderName: 'Simon Hopper',
      brand: 'mc',
      brandVariant: 'mcdebit',
      formFactor: 'virtual',
    },
  },
} as const

export const PostPaymentInstrumentsCreateVirtualCard200Example = {
  summary: 'Virtual card created',
  description: 'Example response for creating a virtual card',
  value: {
    balanceAccountId: 'BA3227C223222B5FG88S28BGN',
    description: 'My test card',
    issuingCountryCode: 'NL',
    status: 'active',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      cvc: '136',
      expiration: { month: '11', year: '2025' },
      lastFour: '3703',
      number: '5555444411213703',
    },
    id: 'PI32272223222C5GXTDWH3TTN',
  },
} as const

export const PostPinsChangeRequestPinChangeExample = {
  summary: 'Request a PIN change',
  value: {
    paymentInstrumentId: 'PI6789678967896789',
    encryptedKey: '75989E8881284D10153ABACF022EEA09F5...',
    encryptedPinBlock: '63E5060591EF65F48DD1D4FECD0FECD5',
    token: '5555341244441115',
  },
} as const

export const PostPinsChangeRequestPinChange200Example = {
  summary: 'Request completed',
  value: { status: 'completed' },
} as const

export const PostPinsRevealRequestPinBlockExample = {
  summary: 'Request a PIN block',
  value: {
    paymentInstrumentId: 'PI3227C223222B5BPCMFXD2XG',
    encryptedKey: '75989E8881284D10153ABACF022EEA09F5...',
  },
} as const

export const PostPinsRevealRequestPinBlock200Example = {
  summary: 'Response with encrypted PIN block',
  value: { encryptedPinBlock: '63E5060591EF65F48DD1D4FECD0FECD5', token: '5555341244441115' },
} as const

export const PostTransactionRulesCreateTransactionRuleAllowPosExample = {
  summary: 'Allow only point-of-sale transactions',
  description: 'Example request to allow only point-of-sale transactions',
  value: {
    description: 'Allow only point-of-sale transactions',
    reference: 'YOUR_REFERENCE_4F7346',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    status: 'active',
    interval: { type: 'perTransaction' },
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    type: 'blockList',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleAllowPos200Example = {
  summary: 'Transaction rule to allow only point-of-sale transactions',
  description: 'Example response for allowing only point-of-sale transactions',
  value: {
    description: 'Allow only point-of-sale transactions',
    entityKey: { entityReference: 'PI3227C223222B5FG88SB8BHR', entityType: 'paymentInstrument' },
    interval: { timeZone: 'UTC', type: 'perTransaction' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_4F7346',
    requestType: 'authorization',
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    startDate: '2023-06-29T22:34:36.173226192+02:00',
    status: 'active',
    type: 'blockList',
    id: 'TR3227C223222H5J4D9ML9V4D',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleIncreaseScoreExample = {
  summary: 'Increase the score of a card',
  description: 'Example request to increase the score of a card',
  value: {
    description: 'Assign score if more than 500 EUR in 2 hours',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    interval: { type: 'sliding', duration: { value: 2, unit: 'hours' } },
    outcomeType: 'scoreBased',
    reference: 'myRule11789',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 50000 } },
    },
    score: 20,
    type: 'velocity',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleIncreaseScore200Example = {
  summary: 'Transaction rule for increasing the score of a card',
  description: 'Example response to increase the score of a card',
  value: {
    description: 'Assign score if more than 500 EUR in 2 hours',
    entityKey: { entityReference: 'PI3227C223222B5FG88SB8BHR', entityType: 'paymentInstrument' },
    interval: { duration: { unit: 'hours', value: 2 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'scoreBased',
    reference: 'myRule11789',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 50000 } },
    },
    score: 20,
    status: 'inactive',
    type: 'velocity',
    id: 'TR3227C223222H5J4D9S39V59',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleLimitSlidingExample = {
  summary: 'Limit total amount in the last 12 hours',
  description: 'Example request to limit the total amount in a sliding interval',
  value: {
    description: 'Up to 1000 EUR per card for the last 12 hours',
    reference: 'YOUR_REFERENCE_2918A',
    status: 'active',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    aggregationLevel: 'paymentInstrument',
    interval: { type: 'sliding', duration: { value: 12, unit: 'hours' } },
    outcomeType: 'hardBlock',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { value: 100000, currency: 'EUR' } },
    },
    type: 'velocity',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleLimitSliding200Example = {
  summary: 'Transaction rule for limiting total amount in the last 12 hours',
  description: 'Example response to limit the total amount in a sliding interval',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_2918A',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    startDate: '2023-06-29T22:39:06.887628679+02:00',
    status: 'active',
    type: 'velocity',
    id: 'TR32272223222H5J4D9Z8C97H',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleLimitTransactionExample = {
  summary: 'Limit international payments',
  description: 'Example request to limit total amount of international transactions',
  value: {
    description: 'Up to 50 EUR international transactions',
    reference: 'YOUR_REFERENCE_B2634',
    status: 'active',
    entityKey: { entityType: 'balanceAccount', entityReference: 'BA3227C223222B5FN65355NR3' },
    interval: { type: 'daily' },
    outcomeType: 'hardBlock',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 5000 } },
      internationalTransaction: { operation: 'equals', value: true },
    },
    type: 'velocity',
  },
} as const

export const PostTransactionRulesCreateTransactionRuleLimitTransaction200Example = {
  summary: 'Transaction rule for limiting international payments',
  description: 'Example response to limit total amount of international transactions',
  value: {
    description: 'Up to 50 EUR international transactions',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    interval: { timeOfDay: '00:00:00', timeZone: 'UTC', type: 'daily' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_B2634',
    requestType: 'authorization',
    ruleRestrictions: {
      internationalTransaction: { operation: 'equals', value: true },
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 5000 } },
    },
    startDate: '2023-06-29T22:39:54.068487152+02:00',
    status: 'active',
    type: 'velocity',
    id: 'TR3227C223222H5J4DB2X9V65',
  },
} as const

export const PostTransferRoutesCalculateTransferRoutesCalculateExample = {
  summary: 'Calculate transfer routes',
  description: 'Example request for calculating transfer routes',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    currency: 'USD',
    category: 'bank',
    counterparty: {
      bankAccount: { accountIdentification: { type: 'iban', iban: 'NL91ABNA0417164300' } },
    },
  },
} as const

export const PostTransferRoutesCalculateTransferRoutesCalculate200Example = {
  summary: 'Response for calculating transfer routes',
  description: 'Example response for calculating transfer routes',
  value: {
    transferRoutes: [
      {
        country: 'NL',
        currency: 'USD',
        priority: 'crossBorder',
        requirements: [
          {
            description: 'Amount of transfer must be at least 100, and no greater than 99999999999',
            max: 99999999999,
            min: 100,
            type: 'amountMinMaxRequirement',
          },
          {
            description: 'Country, street and city is required.',
            requiredAddressFields: ['line1', 'city', 'country'],
            type: 'addressRequirement',
          },
          {
            description: 'Bank account identification type must be iban or numberAndBic',
            bankAccountIdentificationTypes: ['iban', 'numberAndBic'],
            type: 'bankAccountIdentificationTypeRequirement',
          },
          {
            issuingCountryCode: 'NL',
            paymentInstrumentType: 'BankAccount',
            type: 'paymentInstrumentRequirement',
          },
        ],
      },
      {
        country: 'NL',
        currency: 'USD',
        priority: 'wire',
        requirements: [
          {
            description: 'Amount of transfer must be at least 100, and no greater than 99999999999',
            max: 99999999999,
            min: 100,
            type: 'amountMinMaxRequirement',
          },
          {
            description: 'Country, street and city is required.',
            requiredAddressFields: ['line1', 'city', 'country'],
            type: 'addressRequirement',
          },
          {
            description: 'Bank account identification type must be iban or numberAndBic',
            bankAccountIdentificationTypes: ['iban', 'numberAndBic'],
            type: 'bankAccountIdentificationTypeRequirement',
          },
          {
            issuingCountryCode: 'NL',
            paymentInstrumentType: 'BankAccount',
            type: 'paymentInstrumentRequirement',
          },
        ],
      },
    ],
  },
} as const

export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationIbanExample = {
  summary: 'Validate an IBAN',
  value: { accountIdentification: { type: 'iban', iban: '1001001234' } },
} as const

export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationIban422Example =
  {
    summary: 'Invalid IBAN details',
    value: {
      type: 'https://docs.adyen.com/errors/validation',
      title: 'Invalid bank account identification details provided',
      detail: 'Provided IBAN is incorrect',
      status: 422,
      invalidFields: [{ name: 'iban', value: '1001001234', message: 'Invalid IBAN.' }],
      errorCode: '33_01',
    },
  } as const

export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationUsExample = {
  summary: 'Validate a US bank account',
  value: {
    accountIdentification: {
      type: 'usLocal',
      accountNumber: '12345JHDhjkf67890',
      accountType: 'checking',
      routingNumber: '121000567',
    },
  },
} as const

export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationUs422Example = {
  summary: 'Invalid US bank account details',
  value: {
    type: 'https://docs.adyen.com/errors/validation',
    title: 'Invalid bank account identification details provided',
    detail: 'Provided account number and the routing number are incorrect',
    status: 422,
    invalidFields: [
      { name: 'accountNumber', value: '12345JHDhjkf67890', message: 'Invalid account number.' },
      { name: 'routingNumber', value: '121000567', message: 'Invalid routing number.' },
    ],
    errorCode: '33_01',
  },
} as const

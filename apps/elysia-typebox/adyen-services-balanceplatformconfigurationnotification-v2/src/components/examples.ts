export const PostBalancePlatformAccountHolderCreatedBalancePlatformAccountHolderCreatedExample = {
  summary: 'Account holder created with LEM API v1, v2',
  description: 'Example webhook when an account holder was created with LEM API v1, v2',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      accountHolder: {
        contactDetails: {
          email: 'test@adyen.com',
          phone: { number: '0612345678', type: 'mobile' },
          address: {
            houseNumberOrName: '23',
            city: 'Amsterdam',
            country: 'NL',
            postalCode: '12345',
            street: 'Main Street 1',
          },
        },
        description: 'Shelly Eller',
        legalEntityId: 'LE00000000000000000001',
        reference: 'YOUR_REFERENCE-2412C',
        capabilities: {
          issueCard: {
            enabled: true,
            requested: true,
            allowed: false,
            verificationStatus: 'pending',
          },
          receiveFromTransferInstrument: {
            enabled: true,
            requested: true,
            allowed: false,
            verificationStatus: 'pending',
          },
          sendToTransferInstrument: {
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
          receiveFromBalanceAccount: {
            enabled: true,
            requested: true,
            allowed: false,
            verificationStatus: 'pending',
          },
        },
        id: 'AH00000000000000000001',
        status: 'active',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.accountHolder.created',
  },
} as const

export const PostBalancePlatformAccountHolderCreatedBalancePlatformAccountHolderCreatedLemV3Example =
  {
    summary: 'Account holder created with LEM API v3',
    description: 'Example webhook when an account holder was created with LEM API v3',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        accountHolder: {
          legalEntityId: 'LE00000000000000000001',
          reference: 'YOUR_REFERENCE-2412C',
          capabilities: {
            sendToTransferInstrument: {
              enabled: true,
              requested: true,
              allowed: false,
              problems: [
                {
                  entity: { id: 'LE00000000000000000001', type: 'LegalEntity' },
                  verificationErrors: [
                    {
                      code: '2_902',
                      message: 'Terms Of Service forms are not accepted.',
                      remediatingActions: [{ code: '2_902', message: 'Accept TOS' }],
                      type: 'invalidInput',
                    },
                  ],
                },
                {
                  entity: { id: 'SE00000000000000000001', type: 'BankAccount' },
                  verificationErrors: [
                    {
                      code: '2_8037',
                      message: "'bankStatement' was missing.",
                      remediatingActions: [{ code: '1_703', message: 'Upload a bank statement' }],
                      type: 'dataMissing',
                    },
                  ],
                },
                {
                  entity: { id: 'SE00000000000000000002', type: 'BankAccount' },
                  verificationErrors: [
                    {
                      code: '2_8037',
                      message: "'bankStatement' was missing.",
                      remediatingActions: [{ code: '1_703', message: 'Upload a bank statement' }],
                      type: 'dataMissing',
                    },
                  ],
                },
                {
                  entity: { id: 'LE00000000000000000001', type: 'LegalEntity' },
                  verificationErrors: [
                    {
                      code: '2_8189',
                      message: "'UBO through control' was missing.",
                      remediatingActions: [
                        {
                          code: '2_151',
                          message:
                            "Add 'organization.entityAssociations' of type 'uboThroughControl' to legal entity",
                        },
                      ],
                      type: 'dataMissing',
                    },
                    {
                      code: '1_50',
                      message: "Organization details couldn't be verified",
                      subErrors: [
                        {
                          code: '1_5016',
                          message: "The tax ID number couldn't be verified",
                          remediatingActions: [
                            { code: '1_500', message: 'Update organization details' },
                            { code: '1_501', message: 'Upload a registration document' },
                          ],
                          type: 'invalidInput',
                        },
                      ],
                      type: 'invalidInput',
                    },
                    {
                      code: '2_8067',
                      message: "'Signatory' was missing.",
                      remediatingActions: [
                        {
                          code: '2_124',
                          message:
                            "Add 'organization.entityAssociations' of type 'signatory' to legal entity",
                        },
                      ],
                      type: 'dataMissing',
                    },
                  ],
                },
              ],
              transferInstruments: [
                {
                  enabled: true,
                  requested: true,
                  allowed: false,
                  id: 'SE00000000000000000001',
                  verificationStatus: 'pending',
                },
                {
                  enabled: true,
                  requested: true,
                  allowed: false,
                  id: 'SE00000000000000000002',
                  verificationStatus: 'pending',
                },
              ],
              verificationStatus: 'pending',
            },
          },
          id: 'AH00000000000000000001',
          status: 'active',
        },
      },
      environment: 'live',
      timestamp: '2024-12-15T15:42:03+01:00',
      type: 'balancePlatform.accountHolder.created',
    },
  } as const

export const PostBalancePlatformAccountHolderUpdatedBalancePlatformAccountHolderUpdatedExample = {
  summary: 'Account holder updated with LEM API v1, v2',
  description: 'Example webhook when an account holder was updated with LEM API v1, v2',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      accountHolder: {
        description: 'Shelly Eller',
        legalEntityId: 'LE00000000000000000001',
        reference: 'YOUR_REFERENCE-2412C',
        capabilities: {
          sendToTransferInstrument: {
            enabled: true,
            requested: true,
            allowed: false,
            problems: [
              {
                entity: { id: 'LE00000000000000000001', type: 'BankAccount' },
                verificationErrors: [
                  {
                    code: '2_8037',
                    message: "'bankStatement' was missing.",
                    remediatingActions: [{ code: '1_703', message: 'Upload a bank statement' }],
                    type: 'dataMissing',
                  },
                ],
              },
            ],
            verificationStatus: 'invalid',
          },
        },
        id: 'AH00000000000000000001',
        status: 'active',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.accountHolder.updated',
  },
} as const

export const PostBalancePlatformAccountHolderUpdatedBalancePlatformAccountHolderUpdatedLemV3Example =
  {
    summary: 'Account holder updated with LEM API v3',
    description: 'Example webhook when an account holder was updated with LEM API v3',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        accountHolder: {
          legalEntityId: 'LE00000000000000000001',
          reference: 'YOUR_REFERENCE-2412C',
          capabilities: {
            sendToTransferInstrument: {
              enabled: true,
              requested: true,
              allowed: false,
              problems: [
                {
                  entity: { id: 'LE00000000000000000001', type: 'LegalEntity' },
                  verificationErrors: [
                    {
                      code: '2_902',
                      message: 'Terms Of Service forms are not accepted.',
                      remediatingActions: [{ code: '2_902', message: 'Accept TOS' }],
                      type: 'invalidInput',
                    },
                  ],
                },
                {
                  entity: { id: 'SE00000000000000000001', type: 'BankAccount' },
                  verificationErrors: [
                    {
                      code: '2_8037',
                      message: "'bankStatement' was missing.",
                      remediatingActions: [{ code: '1_703', message: 'Upload a bank statement' }],
                      type: 'dataMissing',
                    },
                  ],
                },
                {
                  entity: { id: 'SE00000000000000000002', type: 'BankAccount' },
                  verificationErrors: [
                    {
                      code: '2_8037',
                      message: "'bankStatement' was missing.",
                      remediatingActions: [{ code: '1_703', message: 'Upload a bank statement' }],
                      type: 'dataMissing',
                    },
                  ],
                },
                {
                  entity: { id: 'LE00000000000000000001', type: 'LegalEntity' },
                  verificationErrors: [
                    {
                      code: '2_8189',
                      message: "'UBO through control' was missing.",
                      remediatingActions: [
                        {
                          code: '2_151',
                          message:
                            "Add 'organization.entityAssociations' of type 'uboThroughControl' to legal entity",
                        },
                      ],
                      type: 'dataMissing',
                    },
                    {
                      code: '1_50',
                      message: "Organization details couldn't be verified",
                      subErrors: [
                        {
                          code: '1_5016',
                          message: "The tax ID number couldn't be verified",
                          remediatingActions: [
                            { code: '1_500', message: 'Update organization details' },
                            { code: '1_501', message: 'Upload a registration document' },
                          ],
                          type: 'invalidInput',
                        },
                      ],
                      type: 'invalidInput',
                    },
                    {
                      code: '2_8067',
                      message: "'Signatory' was missing.",
                      remediatingActions: [
                        {
                          code: '2_124',
                          message:
                            "Add 'organization.entityAssociations' of type 'signatory' to legal entity",
                        },
                      ],
                      type: 'dataMissing',
                    },
                  ],
                },
              ],
              transferInstruments: [
                {
                  enabled: true,
                  requested: true,
                  allowed: false,
                  id: 'SE00000000000000000001',
                  verificationStatus: 'pending',
                },
                {
                  enabled: true,
                  requested: true,
                  allowed: false,
                  id: 'SE00000000000000000002',
                  verificationStatus: 'pending',
                },
              ],
              verificationStatus: 'pending',
            },
          },
          id: 'AH00000000000000000001',
          status: 'active',
        },
      },
      environment: 'live',
      timestamp: '2024-12-15T15:42:03+01:00',
      type: 'balancePlatform.accountHolder.updated',
    },
  } as const

export const PostBalancePlatformBalanceAccountCreatedBalancePlatformBalanceAccountCreatedExample = {
  summary: 'Balance account created',
  description: 'Example webhook when a balance account was created',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      balanceAccount: {
        accountHolderId: 'AH00000000000000000001',
        defaultCurrencyCode: 'EUR',
        id: 'BA00000000000000000001',
        status: 'active',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.balanceAccount.created',
  },
} as const

export const PostBalancePlatformBalanceAccountRecurringTopUpCreatedBalancePlatformRecurringTopUpCreatedExample =
  {
    summary: 'Recurring top-up created',
    description: 'Example webhook when a recurring top-up was created',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2026-04-17T10:30:00+01:00',
        accountId: 'BA00000000000000000001',
        webhookTopUpConfiguration: {
          id: 'TU4227C224555B5FTD2NT2JV4WN5',
          description: 'Top up when balance is low',
          status: 'active',
          topUpAmount: { fixedAmount: { currency: 'EUR', value: 10000 } },
          trigger: { schedule: 'weekly', threshold: { currency: 'EUR', value: 5000 } },
          counterparty: { transferInstrumentId: 'SE00000000000000000001' },
          referenceForBeneficiary: 'TopUpFromSavings',
          mandate: {
            reference: 'MND00000000000000000001',
            creationDate: '2026-04-17T10:30:00+01:00',
          },
        },
      },
      environment: 'test',
      timestamp: '2026-04-17T10:30:00+01:00',
      type: 'balancePlatform.balanceAccount.recurringTopUp.created',
    },
  } as const

export const PostBalancePlatformBalanceAccountRecurringTopUpCreatedBalancePlatformRecurringTopUpCreated200Example =
  { summary: 'Acknowledge Webhook', value: { notificationResponse: '[accepted]' } } as const

export const PostBalancePlatformBalanceAccountRecurringTopUpDeletedBalancePlatformRecurringTopUpDeletedExample =
  {
    summary: 'Recurring top-up deleted',
    description: 'Example webhook when a recurring top-up was deleted',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2026-04-17T10:30:00+01:00',
        accountId: 'BA00000000000000000001',
        webhookTopUpConfiguration: {
          id: 'TU4227C224555B5FTD2NT2JV4WN5',
          description: 'Top up when balance is low',
          status: 'active',
          topUpAmount: { fixedAmount: { currency: 'EUR', value: 10000 } },
          trigger: { schedule: 'weekly', threshold: { currency: 'EUR', value: 5000 } },
          counterparty: { transferInstrumentId: 'SE00000000000000000001' },
          referenceForBeneficiary: 'TopUpFromSavings',
          mandate: {
            reference: 'MND00000000000000000001',
            creationDate: '2026-04-17T10:30:00+01:00',
          },
        },
      },
      environment: 'test',
      timestamp: '2026-04-17T16:20:00+01:00',
      type: 'balancePlatform.balanceAccount.recurringTopUp.deleted',
    },
  } as const

export const PostBalancePlatformBalanceAccountRecurringTopUpDeletedBalancePlatformRecurringTopUpDeleted200Example =
  { summary: 'Acknowledge Webhook', value: { notificationResponse: '[accepted]' } } as const

export const PostBalancePlatformBalanceAccountRecurringTopUpUpdatedBalancePlatformRecurringTopUpUpdatedExample =
  {
    summary: 'Recurring top-up updated',
    description: 'Example webhook when a recurring top-up was updated',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        creationDate: '2026-04-17T10:30:00+01:00',
        accountId: 'BA00000000000000000001',
        webhookTopUpConfiguration: {
          id: 'TU4227C224555B5FTD2NT2JV4WN5',
          description: 'Top up when balance is low - updated',
          status: 'inactive',
          topUpAmount: { fixedAmount: { currency: 'EUR', value: 15000 } },
          trigger: { schedule: 'monthly', threshold: { currency: 'EUR', value: 3000 } },
          counterparty: { transferInstrumentId: 'SE00000000000000000001' },
          referenceForBeneficiary: 'TopUpFromSavings',
          mandate: {
            reference: 'MND00000000000000000001',
            creationDate: '2026-04-17T10:30:00+01:00',
          },
          disabledReason: 'counterpartyAccountBlocked',
          reasonDetail: 'The counterparty account is blocked.',
        },
      },
      environment: 'test',
      timestamp: '2026-04-17T14:45:00+01:00',
      type: 'balancePlatform.balanceAccount.recurringTopUp.updated',
    },
  } as const

export const PostBalancePlatformBalanceAccountRecurringTopUpUpdatedBalancePlatformRecurringTopUpUpdated200Example =
  { summary: 'Acknowledge Webhook', value: { notificationResponse: '[accepted]' } } as const

export const PostBalancePlatformBalanceAccountUpdatedBalancePlatformBalanceAccountUpdatedExample = {
  summary: 'Balance account updated',
  description: 'Example webhook when a balance account was updated',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      balanceAccount: {
        accountHolderId: 'AH00000000000000000001',
        defaultCurrencyCode: 'EUR',
        id: 'BA00000000000000000001',
        status: 'active',
        timeZone: 'Europe/Amsterdam',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.balanceAccount.updated',
  },
} as const

export const PostBalancePlatformBalanceAccountSweepCreatedBalancePlatformSweepCreatedExample = {
  summary: 'Sweep created',
  description: 'Example webhook when a sweep was created',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      accountId: 'BA00000000000000000001',
      sweep: {
        id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        schedule: { type: 'weekly' },
        status: 'active',
        targetAmount: { currency: 'EUR', value: 0 },
        triggerAmount: { currency: 'EUR', value: 0 },
        type: 'push',
        counterparty: { balanceAccountId: 'BA00000000000000000002' },
        currency: 'EUR',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.balanceAccountSweep.created',
  },
} as const

export const PostBalancePlatformBalanceAccountSweepDeletedBalancePlatformSweepDeletedExample = {
  summary: 'Sweep deleted',
  description: 'Example webhook when a sweep was deleted',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      accountId: 'BA00000000000000000001',
      sweep: {
        id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        schedule: { type: 'weekly' },
        status: 'active',
        targetAmount: { currency: 'EUR', value: 0 },
        triggerAmount: { currency: 'EUR', value: 0 },
        type: 'push',
        counterparty: { balanceAccountId: 'BA00000000000000000002' },
        currency: 'EUR',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.balanceAccountSweep.deleted',
  },
} as const

export const PostBalancePlatformBalanceAccountSweepUpdatedBalancePlatformSweepUpdatedExample = {
  summary: 'Sweep updated',
  description: 'Example webhook when a sweep was updated',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      accountId: 'BA00000000000000000001',
      sweep: {
        id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        schedule: { type: 'weekly' },
        status: 'inactive',
        targetAmount: { currency: 'EUR', value: 0 },
        triggerAmount: { currency: 'EUR', value: 0 },
        type: 'push',
        counterparty: { balanceAccountId: 'BA00000000000000000002' },
        currency: 'EUR',
      },
    },
    environment: 'test',
    timestamp: '2024-12-15T15:42:03+01:00',
    type: 'balancePlatform.balanceAccountSweep.updated',
  },
} as const

export const PostBalancePlatformBalanceAccountSweepExecutionFailedBalancePlatformSweepExecutionFailedExample =
  {
    summary: 'Sweep execution failed',
    description: 'Example webhook when a sweep execution fails',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: 'SWPE00000000000000000000000003',
        balanceAccountId: 'BA00000000000000000001',
        balanceAccountSweepId: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        result: 'failed',
        resultDetails: { reason: 'Missing capabilities', reasonCode: 'missingCapabilities' },
        triggeredAt: '2026-05-11T12:52:00Z',
      },
      environment: 'test',
      timestamp: '2026-05-11T12:52:00.727Z',
      type: 'balancePlatform.balanceAccountSweepExecution.failed',
    },
  } as const

export const PostBalancePlatformBalanceAccountSweepExecutionSkippedBalancePlatformSweepExecutionSkippedExample =
  {
    summary: 'Sweep execution skipped',
    description: 'Example webhook when a sweep execution is skipped',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: 'SWPE00000000000000000000000002',
        balanceAccountId: 'BA00000000000000000001',
        balanceAccountSweepId: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        result: 'skipped',
        resultDetails: { reason: 'No balance to pay out', reasonCode: 'noBalanceToPayOut' },
        triggeredAt: '2026-05-11T13:02:00Z',
      },
      environment: 'test',
      timestamp: '2026-05-11T13:02:00.982Z',
      type: 'balancePlatform.balanceAccountSweepExecution.skipped',
    },
  } as const

export const PostBalancePlatformBalanceAccountSweepExecutionSucceededBalancePlatformSweepExecutionSucceededExample =
  {
    summary: 'Sweep execution succeeded',
    description: 'Example webhook when a sweep execution succeeds',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        id: 'SWPE00000000000000000000000001',
        balanceAccountId: 'BA00000000000000000001',
        balanceAccountSweepId: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        result: 'succeeded',
        resultDetails: { transferId: '1VVF0D5U66PIUIVP' },
        triggeredAt: '2026-05-11T12:57:00Z',
      },
      environment: 'test',
      timestamp: '2026-05-11T12:57:01.346Z',
      type: 'balancePlatform.balanceAccountSweepExecution.succeeded',
    },
  } as const

export const PostBalancePlatformCardorderCreatedBalancePlatformCardorderCreatedProcessingExample = {
  summary: 'Order for physical card with a PIN was successful',
  description: 'Example webhook for when a user successfully orders a physical card with a PIN',
  value: {
    data: {
      card: { status: 'processing' },
      cardOrderItemId: 'OI00000000000000000000001',
      paymentInstrumentId: 'PI00000000000000000000001',
      pin: { status: 'processing' },
      shippingMethod: 'dhlInternationalExpressBulk',
    },
    environment: 'test',
    type: 'balancePlatform.cardorder.created',
  },
} as const

export const PostBalancePlatformCardorderCreatedBalancePlatformCardorderCreatedRejectedExample = {
  summary: 'Order for physical card with a PIN was rejected',
  description:
    'Example webhook for when a user orders a physical card with a PIN, but it is rejected',
  value: {
    data: {
      card: { errorMessage: 'Unknown value in the image field', status: 'rejected' },
      cardOrderItemId: 'OI00000000000000000000001',
      paymentInstrumentId: 'PI00000000000000000000001',
      pin: { errorMessage: 'Unknown value in the image field', status: 'rejected' },
      shippingMethod: 'dhlInternationalExpressBulk',
    },
    environment: 'test',
    type: 'balancePlatform.cardorder.created',
  },
} as const

export const PostBalancePlatformCardorderUpdatedBalancePlatformCardorderUpdatedProducedExample = {
  summary: 'Physical card with a PIN was produced',
  description: 'Example webhook for when a physical card with a PIN has been produced',
  value: {
    data: {
      card: { status: 'produced' },
      cardOrderItemId: 'OI00000000000000000000001',
      paymentInstrumentId: 'PI00000000000000000000001',
      pin: { status: 'produced' },
      shippingMethod: 'dhlInternationalExpressBulk',
    },
    environment: 'test',
    type: 'balancePlatform.cardorder.updated',
  },
} as const

export const PostBalancePlatformCardorderUpdatedBalancePlatformCardorderUpdatedShippedCardExample =
  {
    summary: 'Physical card was shipped',
    description: 'Example webhook for when a physical card has been shipped',
    value: {
      data: {
        card: { status: 'shipped', trackingNumber: '12345ABCDEF' },
        cardOrderItemId: 'OI00000000000000000000001',
        paymentInstrumentId: 'PI00000000000000000000001',
        shippingMethod: 'laposteLettreVert',
      },
      environment: 'test',
      type: 'balancePlatform.cardorder.updated',
    },
  } as const

export const PostBalancePlatformCardorderUpdatedBalancePlatformCardorderUpdatedShippedPinExample = {
  summary: 'PIN for physical card was shipped',
  description: 'Example webhook for when the PIN for a physical card has been shipped',
  value: {
    data: {
      cardOrderItemId: 'OI00000000000000000000001',
      paymentInstrumentId: 'PI00000000000000000000001',
      pin: { status: 'shipped', trackingNumber: '9876543210' },
      shippingMethod: 'dhlInternationalExpressLetter',
    },
    environment: 'test',
    type: 'balancePlatform.cardorder.updated',
  },
} as const

export const PostBalancePlatformPaymentInstrumentCreated01BalancePlatformPaymentInstrumentCardCreatedExample =
  {
    summary: 'Card created',
    description: 'Example webhook when a card was created',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        paymentInstrument: {
          balanceAccountId: 'BA00000000000000000001',
          description: 'C. Holden - card',
          issuingCountryCode: 'GB',
          status: 'active',
          type: 'card',
          card: {
            cardholderName: 'Carl Holden',
            formFactor: 'virtual',
            brand: 'mc',
            brandVariant: 'mc',
            number: '4010100000000000000',
            bin: '555544',
            expiration: { month: '04', year: '2030' },
            lastFour: '2732',
          },
          id: 'PI00000000000000000001',
        },
      },
      environment: 'test',
      timestamp: '2026-03-24T09:30:12+01:00',
      type: 'balancePlatform.paymentInstrument.created',
    },
  } as const

export const PostBalancePlatformPaymentInstrumentCreated02BalancePlatformPaymentInstrumentBusinessAccountCreatedExample =
  {
    summary: 'Business account created',
    description: 'Example webhook when a business account was created',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        paymentInstrument: {
          balanceAccountId: 'BA00000000000000000001',
          issuingCountryCode: 'NL',
          status: 'active',
          type: 'bankAccount',
          bankAccount: { type: 'iban', iban: 'NL11ADYB00000000' },
          id: 'PI00000000000000000001',
        },
      },
      environment: 'test',
      timestamp: '2026-03-24T09:30:12+01:00',
      type: 'balancePlatform.paymentInstrument.created',
    },
  } as const

export const PostBalancePlatformPaymentInstrumentUpdatedBalancePlatformPaymentInstrumentUpdatedExample =
  {
    summary: 'Card updated',
    description: 'Example webhook when a card was updated',
    value: {
      data: {
        balancePlatform: 'YOUR_BALANCE_PLATFORM',
        paymentInstrument: {
          balanceAccountId: 'BA00000000000000000001',
          description: 'C. Holden - card',
          issuingCountryCode: 'GB',
          status: 'suspended',
          type: 'card',
          card: {
            cardholderName: 'Carl Holden',
            formFactor: 'virtual',
            brand: 'mc',
            brandVariant: 'mc',
            number: '4010100000000000000',
            bin: '555544',
            expiration: { month: '04', year: '2024' },
            lastFour: '2732',
          },
          id: 'PI00000000000000000001',
        },
      },
      environment: 'test',
      timestamp: '2024-12-15T15:42:03+01:00',
      type: 'balancePlatform.paymentInstrument.updated',
    },
  } as const

export const PostBalancePlatformScoreTriggeredBalancePlatformScoreTriggeredExample = {
  summary: 'Score signal triggered',
  description: 'Example webhook when a risk score signal is triggered',
  value: {
    data: {
      balancePlatform: 'YOUR_BALANCE_PLATFORM',
      creationDate: '2023-03-16T13:58:31+01:00',
      id: 'V4HZ4RBFJGXXGN82',
      accountHolder: {
        reference: 'YOUR_ACCOUNT_HOLDER_REFERENCE',
        description: 'S.Hopper - Staff 123',
        id: 'AH00000000000000000000001',
      },
      accountHolderStatus: 'Active',
      automatedActions: ['bumpKYCTier'],
      riskScore: 67,
      scoreSignalsTriggered: [
        'DistinctAddressUsage',
        'HighNumberOfLegalEntitiesInIdentity',
        'HighNumberOfAccountsInIdentity',
        'AccountAge',
        'LEMCountry',
        'LegalEntityEmailReferral',
      ],
      signalSourceTypes: ['LegalEntityEmailReferral'],
    },
    environment: 'test',
    timestamp: '2023-03-16T13:58:31+01:00',
    type: 'balancePlatform.score.triggered',
  },
} as const

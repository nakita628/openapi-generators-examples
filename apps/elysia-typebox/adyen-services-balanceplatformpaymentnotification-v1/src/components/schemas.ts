import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: t.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: t.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: t.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { additionalProperties: false },
)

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

export const BalancePlatformNotificationResponseSchema = t.Object(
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

export const NameSchema = t.Object(
  {
    firstName: t.Optional(t.String({ description: 'The first name.' })),
    fullName: t.Optional(t.String({ description: 'The full name.' })),
    infix: t.Optional(t.String({ description: 'The infix in the name, if any.' })),
    lastName: t.Optional(t.String({ description: 'The last name.' })),
  },
  { additionalProperties: false },
)

export const BankAccountInfoSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    ownerName: t.Optional(NameSchema),
  },
  { additionalProperties: false },
)

export const NameLocationSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The city where the merchant is located.' })),
    country: t.Optional(
      t.String({
        description:
          'The country where the merchant is located in [three-letter country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.',
      }),
    ),
    countryOfOrigin: t.Optional(
      t.String({
        description:
          'The home country in [three-digit country code](https://en.wikipedia.org/wiki/ISO_3166-1_numeric) format, used for government-controlled merchants such as embassies.',
      }),
    ),
    name: t.Optional(t.String({ description: "The name of the merchant's shop or service." })),
    rawData: t.Optional(t.String({ description: 'The raw data.' })),
    state: t.Optional(t.String({ description: 'The state where the merchant is located.' })),
  },
  { additionalProperties: false },
)

export const MerchantDataSchema = t.Object(
  {
    acquirerId: t.Optional(
      t.String({ description: "The unique identifier of the merchant's acquirer." }),
    ),
    mcc: t.Optional(t.String({ description: 'The merchant category code.' })),
    merchantId: t.Optional(t.String({ description: 'The unique identifier of the merchant.' })),
    nameLocation: t.Optional(NameLocationSchema),
    postalCode: t.Optional(t.String({ description: 'The postal code of the merchant.' })),
  },
  { additionalProperties: false },
)

export const CounterpartySchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).',
      }),
    ),
    bankAccount: t.Optional(BankAccountInfoSchema),
    merchant: t.Optional(MerchantDataSchema),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/transferInstruments__resParam_id).',
      }),
    ),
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

export const NotificationModificationDataSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    type: t.Optional(
      t.String({
        description:
          'The type of modification.\n\nPossible values: **Authorised**, **Cancelled**, **Captured**, **Error**, **Expired**, **OutgoingTransfer**, **PendingIncomingTransfer**, **PendingRefund**, **IncomingTransfer**, **Refunded**, **Refused**, **AuthAdjustmentAuthorised**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PlatformPaymentSchema = t.Object(
  {
    account: t.Optional(t.String({ description: 'The account given in the related split.' })),
    description: t.Optional(t.String({ description: 'The description of the related split.' })),
    modificationMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the modification.' }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The pspReference of the modification.' }),
    ),
    paymentMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the payment.' }),
    ),
    paymentPspReference: t.Optional(t.String({ description: 'The pspReference of the payment.' })),
    reference: t.Optional(t.String({ description: 'The reference of the related split.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'AcquiringFees',
          'AdyenCommission',
          'AdyenFees',
          'AdyenMarkup',
          'BalanceAccount',
          'ChargebackRemainder',
          'Commission',
          'DCCMarkup',
          'DCCPlatformCommission',
          'Default',
          'Interchange',
          'PaymentFee',
          'Remainder',
          'SchemeFee',
          'Surcharge',
          'Tip',
          'TopUp',
          'VAT',
        ],
        { description: 'The type of the related split.', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSecureSchema = t.Object(
  {
    acsTransactionId: t.Optional(
      t.String({ description: 'The transaction identifier for the Access Control Server' }),
    ),
    authenticationResult: t.Optional(
      t.String({ description: 'The result from the performed authentication' }),
    ),
    authenticationType: t.Optional(
      t.String({ description: 'The type of the performed authentication' }),
    ),
    dsTransactionId: t.Optional(
      t.String({ description: 'The transaction identifier for the Directory server' }),
    ),
  },
  { additionalProperties: false },
)

export const IncomingTransferNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    counterparty: t.Optional(CounterpartySchema),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Your description for the transfer. If you send a description longer than 140 characters, the text is truncated.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    modification: t.Optional(NotificationModificationDataSchema),
    originalAmount: t.Optional(AmountSchema),
    paymentId: t.Optional(
      t.String({
        description:
          'The ID of the original payment authorisation, refund, or funds transfer request. Use this to trace the original request from the `balancePlatform.payment.created` webhook.',
      }),
    ),
    paymentInstrument: t.Optional(ResourceReferenceSchema),
    platformPayment: t.Optional(PlatformPaymentSchema),
    reference: t.Optional(
      t.String({
        maxLength: 80,
        description: 'An Adyen-generated unique reference for the transfer.',
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The event status. The possible values depend on the `type`.\n\n* **Authorised**, **Refused**, or **Error** for type `balancePlatform.payment.created`\n\n * **Expired** or **Cancelled** or **AuthAdjustmentAuthorised** or **AuthAdjustmentRefused** for type `balancePlatform.payment.updated`\n\n* **PendingIncomingTransfer** for type `balancePlatform.incomingTransfer.created` \n\n* **Refunded** or **IncomingTransfer** for type `balancePlatform.incomingTransfer.updated`\n\n * **Captured** or **OutgoingTransfer** for type `balancePlatform.outgoingTransfer.created`\n\n* **TransferConfirmed**, **TransferSentOut**, or **TransferFailed** for type `balancePlatform.outgoingTransfer.updated`\n\n  ',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    valueDate: t.Optional(
      t.Date({
        description:
          'Indicates the expected settlement date of this transaction, in ISO 8601 extended format. For example, **2021-08-17T15:34:37+02:00**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IncomingTransferNotificationRequestSchema = t.Object(
  {
    data: IncomingTransferNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.incomingTransfer.updated', 'balancePlatform.incomingTransfer.created'],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const RelayedAuthorisationDataSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The `metadata` object from the relayed authorisation response from your server.',
      }),
    ),
    reference: t.Optional(
      t.String({
        description: 'The `reference` from the relayed authorisation response from your server.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'The value can be **Authorised** or **Refused**, based on the `authorisationDecision.status` in the relayed authorisation response from your server.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransactionRuleReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const TransactionRuleSourceSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the resource, when applicable.' })),
    type: t.Optional(
      t.String({
        description:
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TransactionEventViolationSchema = t.Object(
  {
    reason: t.Optional(
      t.String({ description: 'An explanation about why the transaction rule failed.' }),
    ),
    transactionRule: t.Optional(TransactionRuleReferenceSchema),
    transactionRuleSource: t.Optional(TransactionRuleSourceSchema),
  },
  { additionalProperties: false },
)

export const TransactionRulesResultSchema = t.Object(
  {
    advice: t.Optional(t.String({ description: 'The advice given by the Risk analysis.' })),
    allRulesPassed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the transaction passed the evaluation for all transaction rules.',
      }),
    ),
    failedTransactionRules: t.Optional(
      t.Array(TransactionEventViolationSchema, {
        description:
          'Array containing all the transaction rules that the transaction violated. This list is only sent when `allRulesPassed` is **false**.',
      }),
    ),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The score of the Risk analysis.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OutgoingTransferNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    counterparty: CounterpartySchema,
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Your description for the transfer. If you send a description longer than 140 characters, the text is truncated.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    merchantData: t.Optional(MerchantDataSchema),
    modification: t.Optional(NotificationModificationDataSchema),
    originalAmount: t.Optional(AmountSchema),
    paymentId: t.Optional(
      t.String({
        description:
          'The ID of the original payment authorisation, refund, or funds transfer request. Use this to trace the original request from the `balancePlatform.payment.created` webhook.',
      }),
    ),
    paymentInstrument: t.Optional(ResourceReferenceSchema),
    platformPayment: t.Optional(PlatformPaymentSchema),
    processingType: t.Optional(
      t.UnionEnum(
        [
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'purchaseWithCashback',
          'recurring',
          'token',
          'unknown',
        ],
        {
          description:
            'Contains information about how the payment was processed. Possible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**, **unknown**.',
          default: undefined,
        },
      ),
    ),
    purposeCode: t.Optional(
      t.String({
        description:
          'Indicates the purpose of the outgoing transfer. Adyen sets this to:\n\n* **payoutManual** when the transfer was triggered by a one-off payout using the [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) endpoint.\n\n * **payoutSweep** when the transfer was triggered by a scheduled payout using [`sweepConfigurations`](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_sweepConfigurations).',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 80,
        description:
          "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    relayedAuthorisationData: t.Optional(RelayedAuthorisationDataSchema),
    status: t.Optional(
      t.String({
        description:
          'The event status. The possible values depend on the `type`.\n\n* **Authorised**, **Refused**, or **Error** for type `balancePlatform.payment.created`\n\n * **Expired** or **Cancelled** or **AuthAdjustmentAuthorised** or **AuthAdjustmentRefused** for type `balancePlatform.payment.updated`\n\n* **PendingIncomingTransfer** for type `balancePlatform.incomingTransfer.created` \n\n* **Refunded** or **IncomingTransfer** for type `balancePlatform.incomingTransfer.updated`\n\n * **Captured** or **OutgoingTransfer** for type `balancePlatform.outgoingTransfer.created`\n\n* **TransferConfirmed**, **TransferSentOut**, or **TransferFailed** for type `balancePlatform.outgoingTransfer.updated`\n\n  ',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    transactionRulesResult: t.Optional(TransactionRulesResultSchema),
    valueDate: t.Optional(
      t.Date({
        description:
          'Indicates the expected settlement date of this transaction, in ISO 8601 extended format. For example, **2021-08-17T15:34:37+02:00**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OutgoingTransferNotificationRequestSchema = t.Object(
  {
    data: OutgoingTransferNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.outgoingTransfer.created', 'balancePlatform.outgoingTransfer.updated'],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const ValidationResultSchema = t.Object(
  {
    result: t.Optional(
      t.String({
        description:
          'The result of the check.\n\nPossible values:\n\n- **valid**: The validation was successful.\n\n- **invalid**: The validation failed.\n\n- **notValidated**: The validation was not performed because some services were unreachable or Adyen does not have the information needed to perform the check.\n\n- **notApplicable**: The validation is not applicable.',
      }),
    ),
    type: t.Optional(t.String({ description: 'Type of check.' })),
  },
  { additionalProperties: false },
)

export const PaymentNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    authCode: t.Optional(t.String({ description: 'The authorisation code for the payment.' })),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Your description for the transfer. If you send a description longer than 140 characters, the text is truncated.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    merchantData: t.Optional(MerchantDataSchema),
    modification: t.Optional(NotificationModificationDataSchema),
    originalAmount: t.Optional(AmountSchema),
    paymentInstrument: t.Optional(ResourceReferenceSchema),
    platformPayment: t.Optional(PlatformPaymentSchema),
    processingType: t.Optional(
      t.UnionEnum(
        [
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'purchaseWithCashback',
          'recurring',
          'token',
          'unknown',
        ],
        {
          description:
            'Contains information about how the payment was processed. Possible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**, **unknown**.',
          default: undefined,
        },
      ),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 80,
        description:
          "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    relayedAuthorisationData: t.Optional(RelayedAuthorisationDataSchema),
    status: t.Optional(
      t.String({
        description:
          'The event status. The possible values depend on the `type`.\n\n* **Authorised**, **Refused**, or **Error** for type `balancePlatform.payment.created`\n\n * **Expired** or **Cancelled** or **AuthAdjustmentAuthorised** or **AuthAdjustmentRefused** for type `balancePlatform.payment.updated`\n\n* **PendingIncomingTransfer** for type `balancePlatform.incomingTransfer.created` \n\n* **Refunded** or **IncomingTransfer** for type `balancePlatform.incomingTransfer.updated`\n\n * **Captured** or **OutgoingTransfer** for type `balancePlatform.outgoingTransfer.created`\n\n* **TransferConfirmed**, **TransferSentOut**, or **TransferFailed** for type `balancePlatform.outgoingTransfer.updated`\n\n  ',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    transactionRulesResult: t.Optional(TransactionRulesResultSchema),
    validationResult: t.Optional(
      t.Array(ValidationResultSchema, {
        description:
          'Array of checks that Adyen performed to validate the payment and the result of each.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentNotificationRequestSchema = t.Object(
  {
    data: PaymentNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(['balancePlatform.payment.created', 'balancePlatform.payment.updated'], {
      description: 'Type of webhook.',
      default: undefined,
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

export const TransactionNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    authCode: t.Optional(t.String({ description: 'The authorisation code for the payment.' })),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    counterparty: CounterpartySchema,
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Your description for the transfer. If you send a description longer than 140 characters, the text is truncated.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    merchantData: t.Optional(MerchantDataSchema),
    modification: t.Optional(NotificationModificationDataSchema),
    originalAmount: t.Optional(AmountSchema),
    paymentId: t.Optional(
      t.String({
        description:
          'The ID of the original payment authorisation, refund, or funds transfer request. Use this to trace the original request from the `balancePlatform.payment.created` webhook.',
      }),
    ),
    paymentInstrument: t.Optional(ResourceReferenceSchema),
    platformPayment: t.Optional(PlatformPaymentSchema),
    processingType: t.Optional(
      t.UnionEnum(
        [
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'purchaseWithCashback',
          'recurring',
          'token',
          'unknown',
        ],
        {
          description:
            'Contains information about how the payment was processed. Possible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**, **unknown**.',
          default: undefined,
        },
      ),
    ),
    purposeCode: t.Optional(
      t.String({
        description:
          'Indicates the purpose of the outgoing transfer. Adyen sets this to:\n\n* **payoutManual** when the transfer was triggered by a one-off payout using the [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) endpoint.\n\n * **payoutSweep** when the transfer was triggered by a scheduled payout using [`sweepConfigurations`](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_sweepConfigurations).',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 80,
        description:
          "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    relayedAuthorisationData: t.Optional(RelayedAuthorisationDataSchema),
    status: t.Optional(
      t.String({
        description:
          'The event status. The possible values depend on the `type`.\n\n* **Authorised**, **Refused**, or **Error** for type `balancePlatform.payment.created`\n\n * **Expired** or **Cancelled** or **AuthAdjustmentAuthorised** or **AuthAdjustmentRefused** for type `balancePlatform.payment.updated`\n\n* **PendingIncomingTransfer** for type `balancePlatform.incomingTransfer.created` \n\n* **Refunded** or **IncomingTransfer** for type `balancePlatform.incomingTransfer.updated`\n\n * **Captured** or **OutgoingTransfer** for type `balancePlatform.outgoingTransfer.created`\n\n* **TransferConfirmed**, **TransferSentOut**, or **TransferFailed** for type `balancePlatform.outgoingTransfer.updated`\n\n  ',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    transactionRulesResult: t.Optional(TransactionRulesResultSchema),
    validationResult: t.Optional(
      t.Array(ValidationResultSchema, {
        description:
          'Array of checks that Adyen performed to validate the payment and the result of each.',
      }),
    ),
    valueDate: t.Optional(
      t.Date({
        description:
          'Indicates the expected settlement date of this transaction, in ISO 8601 extended format. For example, **2021-08-17T15:34:37+02:00**.',
      }),
    ),
  },
  { additionalProperties: false },
)

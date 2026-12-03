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

export const BankCategoryDataSchema = t.Object(
  {
    priority: t.Optional(
      t.UnionEnum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'], {
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Required for transfers with `category` **bank**.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
        default: undefined,
      }),
    ),
    type: t.Optional(t.Literal('bank', { description: '**bank**', default: 'bank' })),
  },
  { additionalProperties: false },
)

export const InternalCategoryDataSchema = t.Object(
  {
    modificationMerchantReference: t.Optional(
      t.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The capture reference included in the transfer.' }),
    ),
    type: t.Optional(t.Literal('internal', { description: '**internal**', default: 'internal' })),
  },
  { additionalProperties: false },
)

export const RelayedAuthorisationDataSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Contains key-value pairs of your references and descriptions, for example, `customId`:`your-own-custom-field-12345`.',
      }),
    ),
    reference: t.Optional(
      t.String({ description: 'Your reference for the relayed authorisation data.' }),
    ),
  },
  { additionalProperties: false },
)

export const ThreeDSecureSchema = t.Object(
  {
    acsTransactionId: t.Optional(
      t.String({ description: 'The transaction identifier for the Access Control Server' }),
    ),
  },
  { additionalProperties: false },
)

export const TransferNotificationValidationFactSchema = t.Object(
  {
    result: t.Optional(t.String({ description: 'The evaluation result of the validation fact.' })),
    type: t.Optional(t.String({ description: 'The type of the validation fact.' })),
  },
  { additionalProperties: false },
)

export const IssuedCardSchema = t.Object(
  {
    authorisationType: t.Optional(
      t.String({
        description:
          'The authorisation type. For example, **defaultAuthorisation**, **preAuthorisation**, **finalAuthorisation**',
      }),
    ),
    networkVariant: t.Optional(
      t.UnionEnum(['maestro_us', 'mastercard', 'visa'], {
        description:
          'The card variant associated with the payment network used to route or process the transaction. For single-network cards, this matches the `brandVariant`. For US dual-network cards routed over an alternate network, this value reflects the specific tier or sub-type under that processing network.',
        default: undefined,
      }),
    ),
    panEntryMode: t.Optional(
      t.UnionEnum(['chip', 'cof', 'contactless', 'ecommerce', 'magstripe', 'manual', 'token'], {
        description:
          'Indicates the method used for entering the PAN to initiate a transaction.\n\nPossible values: **manual**, **chip**, **magstripe**, **contactless**, **cof**, **ecommerce**, **token**.',
        default: undefined,
      }),
    ),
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
        ],
        {
          description:
            'Contains information about how the payment was processed.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **purchaseWithCashback**, **recurring**, **token**.',
          default: undefined,
        },
      ),
    ),
    relayedAuthorisationData: t.Optional(RelayedAuthorisationDataSchema),
    schemeTraceId: t.Optional(
      t.String({
        description:
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme. The `schemeTraceID` should refer to an original `schemeUniqueTransactionID` provided in an earlier payment (not necessarily processed by Adyen). A `schemeTraceId` is typically available for authorization adjustments or recurring payments.',
      }),
    ),
    schemeUniqueTransactionId: t.Optional(
      t.String({
        description:
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    type: t.Optional(
      t.Literal('issuedCard', { description: '**issuedCard**', default: 'issuedCard' }),
    ),
    validationFacts: t.Optional(
      t.Array(TransferNotificationValidationFactSchema, {
        description:
          'The evaluation of the validation facts. See [validation checks](https://docs.adyen.com/issuing/validation-checks) for more information.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaymentInstrumentSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
    tokenType: t.Optional(
      t.String({ description: 'The type of wallet that the network token is associated with.' }),
    ),
  },
  { additionalProperties: false },
)

export const PlatformPaymentSchema = t.Object(
  {
    modificationMerchantReference: t.Optional(
      t.String({ description: "The capture's merchant reference included in the transfer." }),
    ),
    modificationPspReference: t.Optional(
      t.String({ description: 'The capture reference included in the transfer.' }),
    ),
    paymentMerchantReference: t.Optional(
      t.String({ description: "The payment's merchant reference included in the transfer." }),
    ),
    platformPaymentType: t.Optional(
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
        {
          description:
            "Specifies the nature of the transfer. This parameter helps categorize transfers so you can reconcile transactions at a later time, using the Balance Platform Accounting Report for [marketplaces](https://docs.adyen.com/marketplaces/reports-and-fees/balance-platform-accounting-report/) or [platforms](https://docs.adyen.com/platforms/reports-and-fees/balance-platform-accounting-report/).\n\nPossible values:\n\n* **AcquiringFees**: The acquiring fee (the aggregated amount of interchange and scheme fee) incurred on a transaction.\n\n* **AdyenCommission**: The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing).\n\n* **AdyenFees**: All transaction fees due to Adyen. This is the aggregated amount of Adyen's commission and markup.\n\n* **AdyenMarkup**: The transaction fee due to Adyen under [Interchange++ pricing](https://www.adyen.com/pricing).\n\n* **BalanceAccount**: The amount booked to your user after the deduction of the relevant fees.\n\n* **Commission**: Your platform's or marketplace's commission on a transaction.\n\n* **DCCPlatformCommission**: **deprecated** The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **DCCMarkup**: The Dynamic Currency Conversion (DCC) fee on a transaction.\n\n* **Interchange**: The interchange fee (fee paid to the issuer) incurred on a transaction.\n\n* **PaymentFee**: The aggregated amount of all transaction fees.\n\n* **Remainder**: The leftover amount after currency conversion.\n\n* **SchemeFee**: The scheme fee incurred on a transaction.\n\n* **Surcharge**: The surcharge paid by the customer on a transaction.\n\n* **Tip**: The tip paid by the customer.\n\n* **TopUp**: An incoming transfer to top up your user's balance account.\n\n* **VAT**: The value-added tax charged on the payment.",
          default: undefined,
        },
      ),
    ),
    pspPaymentReference: t.Optional(
      t.String({ description: 'The payment reference included in the transfer.' }),
    ),
    type: t.Optional(
      t.Literal('platformPayment', {
        description: '**platformPayment**',
        default: 'platformPayment',
      }),
    ),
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

export const ResourceReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const TransferViewSchema = t.Object(
  {
    categoryData: t.Optional(
      t.Union(
        [
          BankCategoryDataSchema,
          InternalCategoryDataSchema,
          IssuedCardSchema,
          PlatformPaymentSchema,
        ],
        { description: 'The relevant data according to the transfer category.' },
      ),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    reference: t.String({
      description:
        "The [`reference`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_reference) from the `/transfers` request. If you haven't provided any, Adyen generates a unique reference.",
    }),
  },
  { additionalProperties: false },
)

export const TransactionSchema = t.Object(
  {
    accountHolder: ResourceReferenceSchema,
    amount: AmountSchema,
    balanceAccount: ResourceReferenceSchema,
    balancePlatform: t.String({ description: 'The unique identifier of the balance platform.' }),
    bookingDate: t.Date({
      description: 'The date the transaction was booked into the balance account.',
    }),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The `description` from the `/transfers` request.' }),
    ),
    id: t.String({ description: 'The unique identifier of the transaction.' }),
    paymentInstrument: t.Optional(PaymentInstrumentSchema),
    referenceForBeneficiary: t.Optional(
      t.String({
        description:
          'The reference sent to or received from the counterparty.\n\n* For outgoing funds, this is the [`referenceForBeneficiary`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__resParam_referenceForBeneficiary) from the  [`/transfers`](https://docs.adyen.com/api-explorer/#/transfers/latest/post/transfers__reqParam_referenceForBeneficiary) request.\n\n * For incoming funds, this is the reference from the sender.',
      }),
    ),
    status: t.UnionEnum(['booked', 'pending'], {
      description:
        'The status of the transaction.\n\n Possible values:\n\n* **pending**: The transaction is still pending.\n\n* **booked**: The transaction has been booked to the balance account.\n\n',
      default: undefined,
    }),
    transfer: t.Optional(TransferViewSchema),
    valueDate: t.Date({
      description: 'The date the transfer amount becomes available in the balance account.',
    }),
  },
  { additionalProperties: false },
)

export const TransactionNotificationRequestV4Schema = t.Object(
  {
    data: TransactionSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Optional(
      t.Literal('balancePlatform.transaction.created', { description: 'Type of the webhook.' }),
    ),
  },
  { additionalProperties: false },
)

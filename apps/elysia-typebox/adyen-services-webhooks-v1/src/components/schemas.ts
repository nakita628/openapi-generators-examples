import { t } from 'elysia'

export const AchNotificationOfChangeNotificationRequestDataNocSchema = t.Object(
  {
    newBankAccountNumber: t.Optional(t.String({ description: 'New bank account number.' })),
    newBankAccountType: t.Optional(
      t.UnionEnum(['Checking', 'Savings'], {
        description:
          'New bank account type.\n\nPossible values:\n*  **Savings**\n*  **Checking**\n\n',
        default: undefined,
      }),
    ),
    newBranchCode: t.Optional(t.String({ description: 'New branch code.' })),
    reasonCode: t.UnionEnum(
      ['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C09', 'C10', 'C11', 'C12'],
      {
        description:
          'Notification of Change reason code.\n\nPossible values:\n*  **C01** : Incorrect bank account number.\n*  **C02** : Incorrect transit/routing number.\n*  **C03** : Incorrect transit/routing number and bank account number.\n*  **C04** : Bank account name change.\n*  **C05** : Incorrect payment code.\n*  **C06** : Incorrect bank account number and transit code.\n*  **C07** : Incorrect transit/routing number, bank account number and payment code.\n*  **C09** : Incorrect individual ID number.\n*  **C10** : Incorrect company name.\n*  **C11** : Incorrect company identification.\n*  **C12** : Incorrect company name and company ID.\n\n',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const AchNotificationOfChangeNotificationRequestDataSchema = t.Object(
  {
    notificationOfChange: AchNotificationOfChangeNotificationRequestDataNocSchema,
    pspReference: t.String({ description: 'PSP Reference.' }),
    shopperReference: t.String({ description: 'Shopper reference.' }),
  },
  { additionalProperties: false },
)

export const AchNotificationOfChangeNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({ description: 'Timestamp for when the webhook was created.' }),
    data: t.Optional(AchNotificationOfChangeNotificationRequestDataSchema),
    environment: t.Optional(
      t.String({
        description:
          'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
      }),
    ),
    type: t.String({ description: 'Type of notification.' }),
    version: t.Optional(t.String({ description: 'The version of this webhook type.' })),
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

export const AuthorisationAdjustmentAdditionalDataSchema = t.Object(
  {
    adjustAuthorisationData: t.Optional(t.String()),
    authCode: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    merchantAdviceCode: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const AuthorisationAdjustmentNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(AuthorisationAdjustmentAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const AuthorisationAdjustmentNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(AuthorisationAdjustmentNotificationRequestItemSchema),
})

export const AuthorisationAdjustmentNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(AuthorisationAdjustmentNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthorisationAdjustmentNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(AuthorisationAdjustmentAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const AuthorisationNotificationAdditionalDataSchema = t.Object(
  {
    'GoPay.gopayAccountId': t.Optional(
      t.String({
        description: "A GoPay shopper's wallet ID. Used by merchant for Risk and Fraud checks.",
      }),
    ),
    PaymentAccountReference: t.Optional(t.String()),
    accountValidation: t.Optional(t.String()),
    acquirerAccountCode: t.Optional(t.String({ description: 'The acquirer account code.' })),
    acquirerCode: t.Optional(t.String({ description: 'The acquirer code.' })),
    acquirerReference: t.Optional(t.String({ description: 'The acquirer reference.' })),
    acquirerResponseCode: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    adjustAuthorisationData: t.Optional(t.String()),
    'airline.<name>': t.Optional(t.String({ description: 'Information related to airlines.' })),
    alias: t.Optional(t.String({ description: 'Alias for this card.' })),
    aliasType: t.Optional(t.String({ description: 'Alias type.' })),
    allow3DS2: t.Optional(t.String()),
    'antfinancialosp.timestamp': t.Optional(t.String()),
    'applicationinfo.<name>': t.Optional(
      t.String({ description: 'Shopper device application info in a dynamic format.' }),
    ),
    arn: t.Optional(t.String({ description: 'Acquirer Reference Number of the dispute.' })),
    authCode: t.Optional(t.String()),
    authDateTime: t.Optional(t.String()),
    authenticationType: t.Optional(t.String({ description: '3DS authentication type' })),
    authorisationMid: t.Optional(t.String({ description: 'Authorisation MID of the acquirer.' })),
    authorisedAmountCurrency: t.Optional(
      t.String({ description: 'The currency authorised for a dynamic zero auth request.' }),
    ),
    authorisedAmountValue: t.Optional(
      t.String({ description: 'The amount authorised for a dynamic zero auth request.' }),
    ),
    avsResult: t.Optional(t.String({ description: 'Address Verification Service result.' })),
    avsResultRaw: t.Optional(t.String({ description: 'Address Verification Service result raw.' })),
    'bankAccount.iban': t.Optional(t.String()),
    'bankAccount.ownerName': t.Optional(t.String()),
    bankAccountNumber: t.Optional(t.String({ description: 'The bank account number.' })),
    bankLocation: t.Optional(t.String({ description: 'The bank location.' })),
    bankLocationId: t.Optional(t.String({ description: 'The bank location ID.' })),
    bankName: t.Optional(t.String({ description: 'The bank name.' })),
    bankSummary: t.Optional(t.String()),
    bankVerificationResult: t.Optional(t.String({ description: 'The bank verification result.' })),
    bankVerificationResultRaw: t.Optional(
      t.String({ description: 'The bank verification result raw.' }),
    ),
    bic: t.Optional(t.String({ description: 'Business Identifier Code.' })),
    'billingAddress.city': t.Optional(t.String()),
    'billingAddress.country': t.Optional(t.String()),
    'billingAddress.houseNumberOrName': t.Optional(t.String()),
    'billingAddress.postalCode': t.Optional(t.String()),
    'billingAddress.stateOrProvince': t.Optional(t.String()),
    'billingAddress.street': t.Optional(t.String()),
    binRangeId: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    browserCode: t.Optional(t.String({ description: 'Browser code.' })),
    captureDelayHours: t.Optional(
      t.String({ description: 'The amount of delay after authorisation.' }),
    ),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the capture.' }),
    ),
    capturePspReference: t.Optional(t.String({ description: 'The PSP reference of the capture.' })),
    cardBin: t.Optional(t.String({ description: 'Card Bank Identification number.' })),
    cardFunction: t.Optional(t.String()),
    cardIssuerCountryId: t.Optional(t.String()),
    cardIssuingBank: t.Optional(t.String({ description: 'Card issuing bank.' })),
    cardIssuingCountry: t.Optional(t.String({ description: 'Card issuing country.' })),
    cardIssuingCurrency: t.Optional(t.String({ description: 'Card issuing currency.' })),
    cardPaymentMethod: t.Optional(t.String({ description: 'Card payment method.' })),
    cardProductId: t.Optional(
      t.String({
        description: 'The card product identifier for the card used in the transaction.',
      }),
    ),
    cardSchemeEnhancedDataLevel: t.Optional(
      t.String({ description: 'Card scheme enhanced data level.' }),
    ),
    cardSummary: t.Optional(t.String({ description: 'Card summary' })),
    cavv: t.Optional(
      t.String({ description: 'Secure Cardholder Authentication Verification Value.' }),
    ),
    cavvAlgorithm: t.Optional(t.String({ description: 'CAVV algorithm.' })),
    challengeCancel: t.Optional(
      t.String({ description: 'Information about the 3DS challenge being canceled.' }),
    ),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    countryCode: t.Optional(t.String()),
    currentBalanceCurrency: t.Optional(t.String()),
    currentBalanceValue: t.Optional(t.String()),
    cvcResult: t.Optional(t.String({ description: 'Card Verification Code result.' })),
    cvcResultRaw: t.Optional(t.String({ description: 'Card Verification Code result raw.' })),
    'deliveryAddress.city': t.Optional(t.String()),
    'deliveryAddress.country': t.Optional(t.String()),
    'deliveryAddress.houseNumberOrName': t.Optional(t.String()),
    'deliveryAddress.postalCode': t.Optional(
      t.String({ description: 'Delivery address: postal code.' }),
    ),
    'deliveryAddress.stateOrProvince': t.Optional(t.String()),
    'deliveryAddress.street': t.Optional(t.String()),
    deviceType: t.Optional(t.String({ description: 'Type of device the request was made from.' })),
    'directdebit_GB.dateOfSignature': t.Optional(
      t.String({ description: 'Direct debit GB: date of signature.' }),
    ),
    'directdebit_GB.mandateId': t.Optional(
      t.String({ description: 'Direct debit GB: mandate ID.' }),
    ),
    'directdebit_GB.sequenceType': t.Optional(
      t.String({ description: 'Direct debit GB: sequence type.' }),
    ),
    'directdebit_GB.serviceUserName': t.Optional(
      t.String({ description: 'Direct debit GB: service user name.' }),
    ),
    'directdebit_GB.serviceUserNumber': t.Optional(
      t.String({ description: 'Direct debit GB: service user number.' }),
    ),
    domesticRefusalReasonRaw: t.Optional(t.String()),
    domesticShopperAdvice: t.Optional(t.String()),
    dsTransID: t.Optional(t.String()),
    eci: t.Optional(t.String({ description: '3DS: Electronic Commerce Indicator.' })),
    expiryDate: t.Optional(t.String({ description: 'Expiry date of the card.' })),
    extraCostsCurrency: t.Optional(
      t.String({
        description:
          'Additional cost used in [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification).',
      }),
    ),
    extraCostsValue: t.Optional(t.String({ description: 'Related additional cost value.' })),
    extraCostsValueGratuity: t.Optional(
      t.String({ description: 'Gratuity related additional cost value.' }),
    ),
    extraCostsValueSurcharge: t.Optional(
      t.String({ description: 'Surcharge related additional cost value.' }),
    ),
    'fraudCheck-<check ID>-<name>': t.Optional(
      t.String({ description: 'Information on the fraud check in a dynamic format.' }),
    ),
    fraudManualReview: t.Optional(
      t.String({ description: 'Indicates if the risk check was done manually.' }),
    ),
    fraudOffset: t.Optional(t.String({ description: 'The fraud offset.' })),
    fraudResultType: t.Optional(t.String({ description: 'Result type of the fraud check.' })),
    fraudRiskLevel: t.Optional(
      t.UnionEnum(['veryLow', 'low', 'medium', 'high', 'veryHigh'], {
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        default: undefined,
      }),
    ),
    fundingSource: t.Optional(t.String({ description: 'Funding source.' })),
    fundsAvailability: t.Optional(t.String()),
    grossCurrency: t.Optional(t.String({ description: 'Chargeback gross currency.' })),
    grossValue: t.Optional(t.String({ description: 'Chargeback gross value.' })),
    hmacSignature: t.Optional(t.String()),
    iDealConsumerAccountNumber: t.Optional(
      t.String({ description: 'Only included for iDeal payments.' }),
    ),
    iDealConsumerBIC: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iDealConsumerCity: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iDealConsumerIBAN: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iDealConsumerIban: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iDealConsumerName: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iDealTransactionId: t.Optional(t.String({ description: 'Only included for iDeal payments.' })),
    iban: t.Optional(t.String({ description: 'International Bank Account Number.' })),
    inferredRefusalReason: t.Optional(t.String()),
    'installments.value': t.Optional(t.String()),
    interactionCounter: t.Optional(t.String({ description: '3DS interaction counter.' })),
    isCardCommercial: t.Optional(
      t.String({ description: 'Indicates if the card is used for business purposes only.' }),
    ),
    issuerBin: t.Optional(t.String()),
    'issuerComments.cardholderName': t.Optional(t.String({ description: 'Card holder name.' })),
    issuerConcentratorName: t.Optional(t.String()),
    issuerCountry: t.Optional(t.String({ description: 'Country of the card issuer.' })),
    'latestCard.bin': t.Optional(t.String()),
    'latestCard.expiryDate': t.Optional(t.String()),
    'latestCard.summary': t.Optional(t.String()),
    liabilityShift: t.Optional(t.String({ description: 'Risk liability shift.' })),
    mcBankNetReferenceNumber: t.Optional(t.String()),
    mcFinancialNetworkCode: t.Optional(t.String()),
    merchantAdviceCode: t.Optional(t.String()),
    'merchantIntegration.type': t.Optional(t.String()),
    'merchantIntegration.version': t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    merchantReference: t.Optional(t.String()),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A set of key-value pairs provided in the request, prefixed with 'metadata.'. For example, 'metadata.myField: myValue'",
      }),
    ),
    modifiedShopperReference: t.Optional(t.String()),
    networkProcessingMode: t.Optional(
      t.String({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    'networkToken.available': t.Optional(t.String()),
    'networkToken.bin': t.Optional(t.String()),
    'networkToken.tokenSummary': t.Optional(t.String()),
    networkTxDate: t.Optional(
      t.String({
        description:
          'The network transaction date for Mastercard transactions processed by Bank of America Merchant Services (BAMS).',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description: 'The network transaction reference from the scheme, when available.',
      }),
    ),
    'nfc.expire': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.issue': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.pin.provided': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.uid': t.Optional(t.String({ description: 'NFC related.' })),
    oneyRawResponse: t.Optional(t.String()),
    'opi.transToken': t.Optional(
      t.String({
        description: 'The transaction token to be used in your Oracle Opera integration.',
      }),
    ),
    ownerCity: t.Optional(t.String({ description: 'Owner city.' })),
    ownerName: t.Optional(t.String({ description: 'Owner name.' })),
    payULatamTrazabilityCode: t.Optional(t.String({ description: 'Related to PayU in LATAM.' })),
    paymentLinkId: t.Optional(t.String({ description: 'ID of the Checkout payment link.' })),
    paymentMethod: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    payoutEligible: t.Optional(t.String()),
    paypalAddressStatus: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalBillingName: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalEmail: t.Optional(
      t.String({
        description: "The buyer's PayPal account email address.\n\nExample: paypaltest@adyen.com",
      }),
    ),
    paypalErrorCode: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalErrorDescription: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalPairingId: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalPayerId: t.Optional(
      t.String({ description: "The buyer's PayPal ID.\n\nExample: LF5HCWWBRV2KL" }),
    ),
    paypalPayerResidenceCountry: t.Optional(
      t.String({ description: "The buyer's country of residence.\n\nExample: NL" }),
    ),
    paypalPayerStatus: t.Optional(
      t.String({ description: "The status of the buyer's PayPal account.\n\nExample: unverified" }),
    ),
    paypalPhone: t.Optional(t.String({ description: 'Related to PayPal.' })),
    paypalProtectionEligibility: t.Optional(
      t.String({
        description:
          'The eligibility for PayPal Seller Protection for this payment.\n\nExample: Ineligible',
      }),
    ),
    paypalRisk: t.Optional(t.String({ description: 'Related to PayPal.' })),
    'pix.endToEndId': t.Optional(
      t.String({ description: 'The unique end-to-end identifier of the Pix transaction.' }),
    ),
    'pix.originalAmountCurrency': t.Optional(
      t.String({
        description:
          'The three-character ISO currency code of the original Pix transaction amount.',
      }),
    ),
    'pix.originalAmountValue': t.Optional(
      t.String({ description: 'The original amount of the Pix transaction, in minor units.' }),
    ),
    'pix.payer.bankName': t.Optional(
      t.String({ description: "The name of the Pix payer's bank." }),
    ),
    'pix.payer.isbp': t.Optional(
      t.String({
        description:
          "The ISPB (Identificador do Sistema de Pagamentos Brasileiro) code of the Pix payer's bank.",
      }),
    ),
    'pix.payer.name': t.Optional(t.String({ description: 'The full name of the Pix payer.' })),
    'pix.payer.taxId': t.Optional(
      t.String({ description: 'The tax identification number (CPF or CNPJ) of the Pix payer.' }),
    ),
    platform: t.Optional(t.String()),
    realtimeAccountUpdaterStatus: t.Optional(
      t.String({ description: 'Real time Account Update status.' }),
    ),
    'receipt.retrievalReferenceNumber': t.Optional(t.String()),
    'receipt.systemTraceAuditNumber': t.Optional(t.String()),
    'recurring.contractTypes': t.Optional(t.String()),
    'recurring.firstPspReference': t.Optional(t.String()),
    'recurring.recurringDetailReference': t.Optional(
      t.String({
        description:
          "The new tokenization.storedPaymentMethodId field replaces this field.\nThe `recurringDetailReference` returned in the `/payments` response when you stored the shopper's payment details.",
      }),
    ),
    'recurring.shopperReference': t.Optional(
      t.String({
        description:
          "The new tokenization.shopperReferencefield replaces this field.\nThe shopper reference you set when you made the request to store the shopper's payment details.",
      }),
    ),
    recurringProcessingModel: t.Optional(
      t.String({ description: 'The recurring processing model the request was flagged with.' }),
    ),
    redirectUrl: t.Optional(t.String()),
    referred: t.Optional(
      t.String({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: t.Optional(
      t.String({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    'retry.rescueScheduled': t.Optional(
      t.String({ description: 'Indicates if an auto rescue for a payment is scheduled.' }),
    ),
    returnUrl: t.Optional(t.String()),
    riskExperimentReference: t.Optional(t.String()),
    riskProfile: t.Optional(t.String({ description: 'Related to Risk.' })),
    riskProfileReference: t.Optional(t.String({ description: 'Related to Risk.' })),
    'riskdata.<name>': t.Optional(t.String({ description: 'Risk data in a dynamic format.' })),
    scaExemptionRequested: t.Optional(t.String()),
    'sepadirectdebit.dateOfSignature': t.Optional(t.String()),
    'sepadirectdebit.mandateId': t.Optional(t.String()),
    'sepadirectdebit.sequenceType': t.Optional(t.String()),
    shopperCountry: t.Optional(t.String({ description: 'Country of the shopper.' })),
    shopperEmail: t.Optional(t.String({ description: 'Email of the shopper.' })),
    shopperIP: t.Optional(t.String({ description: 'IP of the shopper.' })),
    shopperInteraction: t.Optional(
      t.String({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperLocale: t.Optional(t.String({ description: 'The locale of the shopper.' })),
    shopperName: t.Optional(t.String()),
    shopperReference: t.Optional(t.String()),
    shopperSocialSecurityNumber: t.Optional(
      t.String({ description: 'The social security number of the shopper.' }),
    ),
    shopperStatement: t.Optional(
      t.String({ description: "The text to be shown on the shopper's bank statement." }),
    ),
    shopperTelephone: t.Optional(t.String({ description: 'The telephone number of the shopper.' })),
    store: t.Optional(
      t.String({ description: 'Identifier of the store processing the transaction.' }),
    ),
    'swish.payerAlias': t.Optional(
      t.String({ description: "A Swish shopper's telephone number." }),
    ),
    tenderReference: t.Optional(
      t.String({ description: 'Tender reference. For point-of-sale integrations only.' }),
    ),
    terminalId: t.Optional(
      t.String({ description: 'Terminal ID. For point-of-sale integrations only.' }),
    ),
    threeDAuthenticated: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: t.Optional(
      t.String({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: t.Optional(
      t.String({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: t.Optional(t.String({ description: 'The 3D Secure 2 version.' })),
    tokenTxVariant: t.Optional(
      t.String({ description: 'Payment method variant of the token/wallet payment method.' }),
    ),
    'tokenization.shopperReference': t.Optional(
      t.String({
        description:
          'The reference for the shopper that you sent when tokenizing the payment details.',
      }),
    ),
    'tokenization.store.operationType': t.Optional(
      t.UnionEnum(['created', 'updated', 'alreadyExisting'], {
        description:
          'The operation performed on the token. Possible values:\n\n* **created**: the token has been created.\n* **updated**: the existing token has been updated.\n* **alreadyExisting**: the details have already been stored.\n',
        default: undefined,
      }),
    ),
    'tokenization.storedPaymentMethodId': t.Optional(
      t.String({
        description: 'The reference that uniquely identifies tokenized payment details.',
      }),
    ),
    totalFraudScore: t.Optional(t.String({ description: 'Total fraud score from risk.' })),
    transactionId: t.Optional(t.String()),
    transactionLinkId: t.Optional(t.String()),
    'txScreening.appliedRule': t.Optional(t.String()),
    'txScreening.checkSum': t.Optional(t.String()),
    'txScreening.resolution': t.Optional(t.String()),
    untokenisedCardSummary: t.Optional(
      t.String({ description: 'Card summary without tokenization.' }),
    ),
    visaTransactionId: t.Optional(t.String()),
    xid: t.Optional(
      t.String({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthorisationNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(AuthorisationNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('AUTHORISATION', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    operations: t.Optional(
      t.Array(t.UnionEnum(['CAPTURE', 'CANCEL', 'REFUND'], { default: undefined }), {
        description:
          'The possible follow-up actions for the payment. For example, an authorized payment that has been captured can only have the refund action as a follow-up.\n\nPossible values:\n\n * **CAPTURE**: The funds for the authorized payment can be captured.\n\n * **CANCEL**: The authorized payment can be cancelled.\n\n * **REFUND**: The payment can be refunded.\n\nThe list can be empty, for example for a payment that was declined.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        example: '874574:1935:11/2012',
        description:
          'If `success` = `true` and `paymentMethod` = `visa`, `mc`, or `amex` then this field contains the following details: \nAuthorisation code, last 4 digits of the card, card expiry date. \n In case of failure, this contains information about the authorisation failure',
      }),
    ),
    success: t.String({
      description:
        'If `true`: The payment request was successful. \n If `false`: The payment request failed. \n Check the `reason` field for failure information.',
    }),
  },
  { additionalProperties: false },
)

export const AuthorisationNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(AuthorisationNotificationRequestItemSchema),
})

export const AuthorisationNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(AuthorisationNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthorisationNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(AuthorisationNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('AUTHORISATION', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    operations: t.Optional(
      t.Array(t.UnionEnum(['CAPTURE', 'CANCEL', 'REFUND'], { default: undefined }), {
        description:
          'The possible follow-up actions for the payment. For example, an authorized payment that has been captured can only have the refund action as a follow-up.\n\nPossible values:\n\n * **CAPTURE**: The funds for the authorized payment can be captured.\n\n * **CANCEL**: The authorized payment can be cancelled.\n\n * **REFUND**: The payment can be refunded.\n\nThe list can be empty, for example for a payment that was declined.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        example: '874574:1935:11/2012',
        description:
          'If `success` = `true` and `paymentMethod` = `visa`, `mc`, or `amex` then this field contains the following details: \nAuthorisation code, last 4 digits of the card, card expiry date. \n In case of failure, this contains information about the authorisation failure',
      }),
    ),
    success: t.String({
      description:
        'If `true`: The payment request was successful. \n If `false`: The payment request failed. \n Check the `reason` field for failure information.',
    }),
  },
  { additionalProperties: false },
)

export const AutoRescueAdditionalDataSchema = t.Object(
  {
    bookingDate: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    'retry.rescueReference': t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const AutoRescueNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(AutoRescueAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const AutoRescueNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(AutoRescueNotificationRequestItemSchema),
})

export const AutoRescueNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(AutoRescueNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AutoRescueNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(AutoRescueAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const BaseModificationAdditionalDataSchema = t.Object(
  {
    bookingDate: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const CancelOrRefundAdditionalDataSchema = t.Object(
  {
    acquirerErrorCode: t.Optional(t.String()),
    acquirerErrorDescription: t.Optional(t.String()),
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authCode: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    'modification.action': t.Optional(t.String()),
    originalMerchantReference: t.Optional(t.String()),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    shopperCountry: t.Optional(t.String()),
    store: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const CancelOrRefundNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(CancelOrRefundAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const CancelOrRefundNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(CancelOrRefundNotificationRequestItemSchema),
})

export const CancelOrRefundNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(CancelOrRefundNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CancelOrRefundNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(CancelOrRefundAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const CancellationAdditionalDataSchema = t.Object(
  {
    PaymentAccountReference: t.Optional(t.String()),
    accountValidation: t.Optional(t.String()),
    acquirerAccountCode: t.Optional(t.String()),
    acquirerCode: t.Optional(t.String()),
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    alias: t.Optional(t.String()),
    aliasType: t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authCode: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    authorisationMid: t.Optional(t.String()),
    avsResult: t.Optional(t.String()),
    avsResultRaw: t.Optional(t.String()),
    bankAccountNumber: t.Optional(t.String()),
    bankLocationId: t.Optional(t.String()),
    bankName: t.Optional(t.String()),
    bic: t.Optional(t.String()),
    'billingAddress.city': t.Optional(t.String()),
    'billingAddress.country': t.Optional(t.String()),
    'billingAddress.houseNumberOrName': t.Optional(t.String()),
    'billingAddress.postalCode': t.Optional(t.String()),
    'billingAddress.stateOrProvince': t.Optional(t.String()),
    'billingAddress.street': t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    cardBin: t.Optional(t.String()),
    cardHolderName: t.Optional(t.String()),
    cardIssuingBank: t.Optional(t.String()),
    cardIssuingCountry: t.Optional(t.String()),
    cardIssuingCurrency: t.Optional(t.String()),
    cardPaymentMethod: t.Optional(t.String()),
    cardSchemeEnhancedDataLevel: t.Optional(t.String()),
    cardSummary: t.Optional(t.String()),
    cavv: t.Optional(t.String()),
    cavvAlgorithm: t.Optional(t.String()),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    countryCode: t.Optional(t.String()),
    cvcResult: t.Optional(t.String()),
    cvcResultRaw: t.Optional(t.String()),
    'deliveryAddress.city': t.Optional(t.String()),
    'deliveryAddress.country': t.Optional(t.String()),
    'deliveryAddress.houseNumberOrName': t.Optional(t.String()),
    'deliveryAddress.stateOrProvince': t.Optional(t.String()),
    'deliveryAddress.street': t.Optional(t.String()),
    eci: t.Optional(t.String()),
    expiryDate: t.Optional(t.String()),
    'fraudCheck-<check ID>-<name>': t.Optional(
      t.String({ description: 'Information on the fraud check in a dynamic format.' }),
    ),
    fraudManualReview: t.Optional(
      t.String({ description: 'Indicates if the risk check was done manually.' }),
    ),
    fraudOffset: t.Optional(t.String({ description: 'The fraud offset.' })),
    fraudResultType: t.Optional(t.String({ description: 'Result type of the fraud check.' })),
    fraudRiskLevel: t.Optional(
      t.UnionEnum(['veryLow', 'low', 'medium', 'high', 'veryHigh'], {
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        default: undefined,
      }),
    ),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    'pix.endToEndId': t.Optional(
      t.String({ description: 'The unique end-to-end identifier of the Pix transaction.' }),
    ),
    'pix.originalAmountCurrency': t.Optional(
      t.String({
        description:
          'The three-character ISO currency code of the original Pix transaction amount.',
      }),
    ),
    'pix.originalAmountValue': t.Optional(
      t.String({ description: 'The original amount of the Pix transaction, in minor units.' }),
    ),
    'pix.payer.bankName': t.Optional(
      t.String({ description: "The name of the Pix payer's bank." }),
    ),
    'pix.payer.isbp': t.Optional(
      t.String({
        description:
          "The ISPB (Identificador do Sistema de Pagamentos Brasileiro) code of the Pix payer's bank.",
      }),
    ),
    'pix.payer.name': t.Optional(t.String({ description: 'The full name of the Pix payer.' })),
    'pix.payer.taxId': t.Optional(
      t.String({ description: 'The tax identification number (CPF or CNPJ) of the Pix payer.' }),
    ),
    'riskdata.<name>': t.Optional(t.String({ description: 'Risk data in a dynamic format.' })),
    shopperCountry: t.Optional(t.String()),
    shopperSocialSecurityNumber: t.Optional(t.String()),
    store: t.Optional(t.String()),
    totalFraudScore: t.Optional(t.String({ description: 'Total fraud score from risk.' })),
  },
  { additionalProperties: false },
)

export const CancellationNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(CancellationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const CancellationNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(CancellationNotificationRequestItemSchema),
})

export const CancellationNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(CancellationNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CancellationNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(CancellationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const CaptureAdditionalDataSchema = t.Object(
  {
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    'riskdata.<name>': t.Optional(t.String({ description: 'Risk data in a dynamic format.' })),
    shopperCountry: t.Optional(t.String()),
    store: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const CaptureNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(CaptureAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const CaptureNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(CaptureNotificationRequestItemSchema),
})

export const CaptureNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(CaptureNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CaptureNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(CaptureAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const DisputesNotificationAdditionalDataSchema = t.Object(
  {
    InvoiceCreditorAccount: t.Optional(t.String()),
    arn: t.Optional(t.String({ description: 'Acquirer Reference Number of the dispute.' })),
    autoDefended: t.Optional(
      t.String({ description: 'Indicates if the dispute was automatically defended.' }),
    ),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the capture.' }),
    ),
    capturePspReference: t.Optional(t.String({ description: 'The PSP reference of the capture.' })),
    chargebackReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=chargeback_0_1) for the chargeback.',
      }),
    ),
    chargebackSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the chargeback.' }),
    ),
    defendable: t.Optional(t.String({ description: 'Indicates if you can defend the dispute.' })),
    defensePeriodEndsAt: t.Optional(
      t.String({
        description:
          'When the defense period ends. Format: [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    disputeStatus: t.Optional(
      t.UnionEnum(
        ['Unresponded', 'Responded', 'Expired', 'Undefended', 'Accepted', 'Pending', 'Lost', 'Won'],
        {
          description:
            'More information about the [stage the dispute is in](https://docs.adyen.com/risk-management/disputes-api/dispute-notifications/). This parameter is not returned for disputed payments processed in Brazil.',
          default: undefined,
        },
      ),
    ),
    grossCurrency: t.Optional(t.String({ description: 'Chargeback gross currency.' })),
    grossValue: t.Optional(t.String({ description: 'Chargeback gross value.' })),
    hmacSignature: t.Optional(t.String()),
    modificationMerchantReferences: t.Optional(t.String()),
    nofReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=notification_of_fraud_2_3) for the Notification of Fraud (NOF).',
      }),
    ),
    nofSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the Notification of Fraud (NOF).' }),
    ),
    paymentMethodVariant: t.Optional(
      t.String({
        description:
          'The Adyen [sub-variant of the payment method](https://docs.adyen.com/development-resources/paymentmethodvariant) used for the payment request.',
      }),
    ),
    rfiReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=request_for_information_1_2) for the Request for Information (RFI).',
      }),
    ),
    rfiSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the Request for Information (RFI).' }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'The ID that uniquely identifies the shopper. This is the same as the `shopperReference` used in the initial payment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DisputesNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(DisputesNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const DisputesNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(DisputesNotificationRequestItemSchema),
})

export const ChargebackNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ChargebackReversedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DirectDebitNoticeOfChangeNotificationRequestDataNocSchema = t.Object(
  {
    newBankAccountNumber: t.Optional(
      t.String({
        example: '123456789',
        description: 'The corrected bank account number provided by the receiving bank.',
      }),
    ),
    newBankAccountType: t.Optional(
      t.UnionEnum(['Checking', 'Savings'], {
        example: 'Checking',
        description:
          'The corrected bank account type provided by the receiving bank. This field is specific to ACH Direct Debit transactions.\n\nPossible values:\n*  **Savings**\n*  **Checking**\n\n',
        default: undefined,
      }),
    ),
    newBankLocationId: t.Optional(
      t.String({
        example: '004001234',
        description:
          'The corrected bank location ID provided by the receiving bank. This field is specific to EFT PAD transactions.',
      }),
    ),
    newBranchCode: t.Optional(
      t.String({
        example: '987654321',
        description:
          'The corrected bank routing number provided by the receiving bank. This field is specific to ACH Direct Debit transactions.',
      }),
    ),
    reasonCode: t.Optional(
      t.UnionEnum(['C01', 'C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C09', 'C10', 'C11', 'C12'], {
        example: 'C01',
        description:
          'A standard code from the ACH network that specifies the reason for a Notice of Change (e.g., an incorrect account number). This field is specific to ACH Direct Debit transactions.\n\nPossible values:\n*  **C01** : Incorrect bank account number.\n*  **C02** : Incorrect transit/routing number.\n*  **C03** : Incorrect transit/routing number and bank account number.\n*  **C04** : Bank account name change.\n*  **C05** : Incorrect payment code.\n*  **C06** : Incorrect bank account number and transit code.\n*  **C07** : Incorrect transit/routing number, bank account number and payment code.\n*  **C09** : Incorrect individual ID number.\n*  **C10** : Incorrect company name.\n*  **C11** : Incorrect company identification.\n*  **C12** : Incorrect company name and company ID.\n\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DirectDebitNotificationOfChangeNotificationRequestDataSchema = t.Object(
  {
    notificationOfChange: DirectDebitNoticeOfChangeNotificationRequestDataNocSchema,
    pspReference: t.String({ description: 'PSP Reference.' }),
    shopperReference: t.String({ description: 'Shopper reference.' }),
  },
  { additionalProperties: false },
)

export const DirectDebitNoticeOfChangeNotificationRequestSchema = t.Object(
  {
    createdAt: t.Date({
      example: '2025-07-08T10:00:00Z',
      description: 'The timestamp indicating when the webhook was created.',
    }),
    data: t.Optional(DirectDebitNotificationOfChangeNotificationRequestDataSchema),
    environment: t.Optional(
      t.UnionEnum(['live', 'test', 'beta'], {
        example: 'live',
        description: 'The environment from which the webhook originated.',
        default: undefined,
      }),
    ),
    type: t.UnionEnum(['ach.notificationOfChange', 'eft.notificationOfChange'], {
      example: 'ach.notificationOfChange',
      description: 'The type of notification.',
      default: undefined,
    }),
    version: t.Optional(
      t.String({ example: '1', description: 'The version of this webhook type.' }),
    ),
  },
  { additionalProperties: false },
)

export const DisputeDefensePeriodEndedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DisputesNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(DisputesNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const ExpireNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(BaseModificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('EXPIRE', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({ description: 'Always `true`.' }),
  },
  { additionalProperties: false },
)

export const ExpireNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(ExpireNotificationRequestItemSchema),
})

export const ExpireNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(ExpireNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ExpireNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(BaseModificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('EXPIRE', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({ description: 'Always `true`.' }),
  },
  { additionalProperties: false },
)

export const GenericNotificationRequestItemRecursiveSchema = t.Object(
  {
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    amount: AmountSchema,
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
  },
  { additionalProperties: false },
)

export const GenericNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(GenericNotificationRequestItemRecursiveSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const GenericNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(GenericNotificationRequestItemSchema),
})

export const InformationSuppliedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssuerCommentsNotificationAdditionalDataSchema = t.Object(
  {
    InvoiceCreditorAccount: t.Optional(t.String()),
    arn: t.Optional(t.String({ description: 'Acquirer Reference Number of the dispute.' })),
    autoDefended: t.Optional(
      t.String({ description: 'Indicates if the dispute was automatically defended.' }),
    ),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the capture.' }),
    ),
    capturePspReference: t.Optional(t.String({ description: 'The PSP reference of the capture.' })),
    chargebackReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=chargeback_0_1) for the chargeback.',
      }),
    ),
    chargebackSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the chargeback.' }),
    ),
    defendable: t.Optional(t.String({ description: 'Indicates if you can defend the dispute.' })),
    defensePeriodEndsAt: t.Optional(
      t.String({
        description:
          'When the defense period ends. Format: [ISO 8601](https://www.w3.org/TR/NOTE-datetime) format with time zone offset: YYYY-MM-DDThh:mm:ss+TZD, for example, **2020-12-18T10:15:30+01:00**.',
      }),
    ),
    disputeStatus: t.Optional(
      t.UnionEnum(
        ['Unresponded', 'Responded', 'Expired', 'Undefended', 'Accepted', 'Pending', 'Lost', 'Won'],
        {
          description:
            'More information about the [stage the dispute is in](https://docs.adyen.com/risk-management/disputes-api/dispute-notifications/). This parameter is not returned for disputed payments processed in Brazil.',
          default: undefined,
        },
      ),
    ),
    grossCurrency: t.Optional(t.String({ description: 'Chargeback gross currency.' })),
    grossValue: t.Optional(t.String({ description: 'Chargeback gross value.' })),
    hmacSignature: t.Optional(t.String()),
    'issuerComments.attemptedReturnDate': t.Optional(t.String()),
    'issuerComments.cancellationDate': t.Optional(t.String()),
    'issuerComments.cancellationMethod': t.Optional(t.String()),
    'issuerComments.chReceivedOrExpectedMerchandise': t.Optional(t.String()),
    'issuerComments.creditVoucherOrTransactionReceiptDate': t.Optional(t.String()),
    'issuerComments.damagedOrDefectiveOrderInfo': t.Optional(t.String()),
    'issuerComments.dateOfService': t.Optional(t.String()),
    'issuerComments.descCounterfeitMerchandise': t.Optional(t.String()),
    'issuerComments.disputeAmountChangeReason': t.Optional(t.String()),
    'issuerComments.expectedReceiptDateTime': t.Optional(t.String()),
    'issuerComments.explanation': t.Optional(t.String()),
    'issuerComments.explanationOfCreditPresented': t.Optional(t.String()),
    'issuerComments.howChAttemptReturnAndDispOfMerchandise': t.Optional(t.String()),
    'issuerComments.howMerchandiseOrServiceMisrepresented': t.Optional(t.String()),
    'issuerComments.howTermsOfContractNotHonoredByMerchant': t.Optional(t.String()),
    'issuerComments.merchandiseOrServices': t.Optional(t.String()),
    'issuerComments.merchandiseServiceReceivedDate': t.Optional(t.String()),
    'issuerComments.merchandiseWasCounterfeitDate': t.Optional(t.String()),
    'issuerComments.note': t.Optional(t.String()),
    'issuerComments.orderDetailsNotAsDescribed': t.Optional(t.String()),
    'issuerComments.purchasedInfo': t.Optional(t.String()),
    'issuerComments.purchasedInfoAndQualityIssue': t.Optional(t.String()),
    'issuerComments.returnMethod': t.Optional(t.String()),
    'issuerComments.returnedMerchandiseReceivedDate': t.Optional(t.String()),
    'issuerComments.serviceReceivedDate': t.Optional(t.String()),
    'issuerComments.type': t.Optional(t.String()),
    'issuerComments.whatWasNotReceived': t.Optional(t.String()),
    'issuerComments.whatWasOrdered': t.Optional(t.String()),
    'issuerComments.whatWasPurchased': t.Optional(t.String()),
    'issuerComments.whereIsMerchandiseLocated': t.Optional(t.String()),
    modificationMerchantReferences: t.Optional(t.String()),
    nofReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=notification_of_fraud_2_3) for the Notification of Fraud (NOF).',
      }),
    ),
    nofSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the Notification of Fraud (NOF).' }),
    ),
    paymentMethodVariant: t.Optional(
      t.String({
        description:
          'The Adyen [sub-variant of the payment method](https://docs.adyen.com/development-resources/paymentmethodvariant) used for the payment request.',
      }),
    ),
    rfiReasonCode: t.Optional(
      t.String({
        description:
          'The [reason code](https://docs.adyen.com/risk-management/understanding-disputes/dispute-reason-codes/?tab=request_for_information_1_2) for the Request for Information (RFI).',
      }),
    ),
    rfiSchemeCode: t.Optional(
      t.String({ description: 'The card scheme for the Request for Information (RFI).' }),
    ),
    shopperReference: t.Optional(
      t.String({
        description:
          'The ID that uniquely identifies the shopper. This is the same as the `shopperReference` used in the initial payment.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssuerCommentsNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(IssuerCommentsNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const IssuerCommentsNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(IssuerCommentsNotificationRequestItemSchema),
})

export const IssuerCommentsNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(IssuerCommentsNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IssuerCommentsNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(IssuerCommentsNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const IssuerResponseTimeframeExpiredNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(IssuerCommentsNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ModificationNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(BaseModificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const ModificationNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(ModificationNotificationRequestItemSchema),
})

export const ModificationNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(ModificationNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ModificationNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(BaseModificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const NotificationAdditionalDataSchema = t.Object(
  {
    PaymentAccountReference: t.Optional(
      t.String({ description: 'Reference of the payment account.' }),
    ),
    acquirerAccountCode: t.Optional(t.String({ description: 'The acquirer account code.' })),
    acquirerCode: t.Optional(t.String({ description: 'The acquirer code.' })),
    acquirerReference: t.Optional(t.String({ description: 'The acquirer reference.' })),
    'acsRenderingType.acsInterface': t.Optional(
      t.String({ description: 'ACS interface. Related to 3DS.' }),
    ),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String({ description: 'ACS UI template.' })),
    alias: t.Optional(t.String({ description: 'Alias for this card.' })),
    aliasType: t.Optional(t.String({ description: 'Alias type.' })),
    arn: t.Optional(t.String({ description: 'Acquirer Reference Number of the dispute.' })),
    authCode: t.Optional(t.String({ description: 'Authcode of the scheme.' })),
    authenticationType: t.Optional(t.String({ description: '3DS authentication type' })),
    authorisationMid: t.Optional(t.String({ description: 'Authorisation MID of the acquirer.' })),
    authorisedAmountCurrency: t.Optional(
      t.String({ description: 'The currency authorised for a dynamic zero auth request.' }),
    ),
    authorisedAmountValue: t.Optional(
      t.String({ description: 'The amount authorised for a dynamic zero auth request.' }),
    ),
    avsResult: t.Optional(t.String({ description: 'Address Verification Service result.' })),
    avsResultRaw: t.Optional(t.String({ description: 'Address Verification Service result raw.' })),
    bankAccountNumber: t.Optional(t.String({ description: 'The bank account number.' })),
    bankLocation: t.Optional(t.String({ description: 'The bank location.' })),
    bankLocationId: t.Optional(t.String({ description: 'The bank location ID.' })),
    bankName: t.Optional(t.String({ description: 'The bank name.' })),
    bankVerificationResult: t.Optional(t.String({ description: 'The bank verification result.' })),
    bankVerificationResultRaw: t.Optional(
      t.String({ description: 'The bank verification result raw.' }),
    ),
    bic: t.Optional(t.String({ description: 'Business Identifier Code.' })),
    'billingAddress.city': t.Optional(t.String({ description: 'BillingAddress: county.' })),
    'billingAddress.houseNumberOrName': t.Optional(
      t.String({ description: 'BillingAddress: house number or name.' }),
    ),
    'billingAddress.postalCode': t.Optional(
      t.String({ description: 'BillingAddress: postal code.' }),
    ),
    'billingAddress.stateOrProvince': t.Optional(
      t.String({ description: 'BillingAddress: state or province' }),
    ),
    'billingAddress.street': t.Optional(t.String({ description: 'BillingAddress: street' })),
    browserCode: t.Optional(t.String({ description: 'Browser code.' })),
    captureDelayHours: t.Optional(
      t.String({ description: 'The amount of delay after authorisation.' }),
    ),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the capture.' }),
    ),
    capturePspReference: t.Optional(t.String({ description: 'The PSP reference of the capture.' })),
    cardBin: t.Optional(t.String({ description: 'Card Bank Identification number.' })),
    cardIssuingBank: t.Optional(t.String({ description: 'Card issuing bank.' })),
    cardIssuingCountry: t.Optional(t.String({ description: 'Card issuing country.' })),
    cardIssuingCurrency: t.Optional(t.String({ description: 'Card issuing currency.' })),
    cardPaymentMethod: t.Optional(t.String({ description: 'Card payment method.' })),
    cardSchemeEnhancedDataLevel: t.Optional(
      t.String({ description: 'Card scheme enhanced data level.' }),
    ),
    cardSummary: t.Optional(t.String({ description: 'Card summary' })),
    cavv: t.Optional(
      t.String({ description: 'Secure Cardholder Authentication Verification Value.' }),
    ),
    cavvAlgorithm: t.Optional(t.String({ description: 'CAVV algorithm.' })),
    challengeCancel: t.Optional(
      t.String({ description: 'Information about the 3DS challenge being canceled.' }),
    ),
    checkoutSessionId: t.Optional(t.String({ description: 'ID of the Checkout Session.' })),
    cvcResult: t.Optional(t.String({ description: 'Card Verification Code result.' })),
    cvcResultRaw: t.Optional(t.String({ description: 'Card Verification Code result raw.' })),
    'deliveryAddress.city': t.Optional(t.String({ description: 'Delivery address: city.' })),
    'deliveryAddress.country': t.Optional(t.String({ description: 'Delivery address: country.' })),
    'deliveryAddress.houseNumberOrName': t.Optional(
      t.String({ description: 'Delivery address: house number or name.' }),
    ),
    'deliveryAddress.postalCode': t.Optional(
      t.String({ description: 'Delivery address: postal code.' }),
    ),
    'deliveryAddress.stateOrProvince': t.Optional(
      t.String({ description: 'Delivery address: state or province.' }),
    ),
    'deliveryAddress.street': t.Optional(t.String({ description: 'Delivery address: street.' })),
    deviceType: t.Optional(t.String({ description: 'Type of device the request was made from.' })),
    'directdebit_GB.dateOfSignature': t.Optional(
      t.String({ description: 'Direct debit GB: date of signature.' }),
    ),
    'directdebit_GB.mandateId': t.Optional(
      t.String({ description: 'Direct debit GB: mandate ID.' }),
    ),
    'directdebit_GB.sequenceType': t.Optional(
      t.String({ description: 'Direct debit GB: sequence type.' }),
    ),
    'directdebit_GB.serviceUserName': t.Optional(
      t.String({ description: 'Direct debit GB: service user name.' }),
    ),
    'directdebit_GB.serviceUserNumber': t.Optional(
      t.String({ description: 'Direct debit GB: service user number.' }),
    ),
    eci: t.Optional(t.String({ description: '3DS: Electronic Commerce Indicator.' })),
    expiryDate: t.Optional(t.String({ description: 'Expiry date of the card.' })),
    extraCostsCurrency: t.Optional(
      t.String({
        description:
          'Additional cost used in [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification).',
      }),
    ),
    extraCostsValue: t.Optional(t.String({ description: 'Related additional cost value.' })),
    extraCostsValueGratuity: t.Optional(
      t.String({ description: 'Gratuity related additional cost value.' }),
    ),
    extraCostsValueSurcharge: t.Optional(
      t.String({ description: 'Surcharge related additional cost value.' }),
    ),
    'fraudCheck-<check ID>-<name>': t.Optional(
      t.String({ description: 'Information on the fraud check in a dynamic format.' }),
    ),
    fraudManualReview: t.Optional(
      t.String({ description: 'Indicates if the risk check was done manually.' }),
    ),
    fraudOffset: t.Optional(t.String({ description: 'The fraud offset.' })),
    fraudResultType: t.Optional(t.String({ description: 'Result type of the fraud check.' })),
    fraudRiskLevel: t.Optional(
      t.UnionEnum(['veryLow', 'low', 'medium', 'high', 'veryHigh'], {
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        default: undefined,
      }),
    ),
    fundingSource: t.Optional(t.String({ description: 'Funding source.' })),
    grossCurrency: t.Optional(t.String({ description: 'Chargeback gross currency.' })),
    grossValue: t.Optional(t.String({ description: 'Chargeback gross value.' })),
    iban: t.Optional(t.String({ description: 'International Bank Account Number.' })),
    'installments.value': t.Optional(
      t.String({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      }),
    ),
    interactionCounter: t.Optional(t.String({ description: '3DS interaction counter.' })),
    'issuerComments.cardholderName': t.Optional(t.String({ description: 'Card holder name.' })),
    issuerCountry: t.Optional(t.String({ description: 'Country of the card issuer.' })),
    'latestCard.bin': t.Optional(t.String({ description: 'Recurring: Latest card BIN.' })),
    'latestCard.expiryDate': t.Optional(
      t.String({ description: 'Recurring: Latest card expiry date.' }),
    ),
    'latestCard.summary': t.Optional(t.String({ description: 'Recurring: Latest card summary.' })),
    liabilityShift: t.Optional(t.String({ description: 'Risk liability shift.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A set of key-value pairs provided in the request, prefixed with 'metadata.'. For example, 'metadata.myField: myValue'",
      }),
    ),
    networkProcessingMode: t.Optional(
      t.String({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    'networkToken.available': t.Optional(t.String({ description: 'Recurring related.' })),
    'networkToken.bin': t.Optional(t.String({ description: 'Recurring related.' })),
    'networkToken.tokenSummary': t.Optional(t.String({ description: 'Recurring related.' })),
    networkTxDate: t.Optional(
      t.String({
        description:
          'The network transaction date for Mastercard transactions processed by Bank of America Merchant Services (BAMS).',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description: 'The network transaction reference from the scheme, when available.',
      }),
    ),
    'nfc.expire': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.issue': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.pin.provided': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.uid': t.Optional(t.String({ description: 'NFC related.' })),
    'opi.transToken': t.Optional(t.String({ description: 'Trans token related to Oracle Opera.' })),
    ownerCity: t.Optional(t.String({ description: 'Owner city.' })),
    ownerName: t.Optional(t.String({ description: 'Owner name.' })),
    payULatamTrazabilityCode: t.Optional(t.String({ description: 'Related to PayU in LATAM.' })),
    paymentLinkId: t.Optional(t.String({ description: 'ID of the Checkout payment link.' })),
    realtimeAccountUpdaterStatus: t.Optional(
      t.String({ description: 'Real time Account Update status.' }),
    ),
    'recurring.contractTypes': t.Optional(t.String({ description: 'Recurring contract types.' })),
    'recurring.firstPspReference': t.Optional(
      t.String({ description: 'Recurring first PSP reference.' }),
    ),
    'recurring.recurringDetailReference': t.Optional(
      t.String({
        description:
          'The [token for stored payment details](https://docs.adyen.com/online-payments/tokenization/create-and-use-tokens/) to make recurring payments.',
      }),
    ),
    referred: t.Optional(
      t.String({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: t.Optional(
      t.String({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    'retry.rescueScheduled': t.Optional(
      t.String({ description: 'Indicates if an auto rescue for a payment is scheduled.' }),
    ),
    riskProfile: t.Optional(t.String({ description: 'Related to Risk.' })),
    riskProfileReference: t.Optional(t.String({ description: 'Related to Risk.' })),
    shopperCountry: t.Optional(t.String({ description: 'Country of the shopper.' })),
    shopperEmail: t.Optional(t.String({ description: 'Email of the shopper.' })),
    shopperIP: t.Optional(t.String({ description: 'IP of the shopper.' })),
    shopperInteraction: t.Optional(
      t.String({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperLocale: t.Optional(t.String({ description: 'The locale of the shopper.' })),
    shopperSocialSecurityNumber: t.Optional(
      t.String({ description: 'The social security number of the shopper.' }),
    ),
    shopperStatement: t.Optional(
      t.String({ description: "The text to be shown on the shopper's bank statement." }),
    ),
    shopperTelephone: t.Optional(t.String({ description: 'The telephone number of the shopper.' })),
    store: t.Optional(
      t.String({ description: 'Identifier of the store processing the transaction.' }),
    ),
    tenderReference: t.Optional(
      t.String({ description: 'Tender reference. For point-of-sale integrations only.' }),
    ),
    terminalId: t.Optional(
      t.String({ description: 'Terminal ID. For point-of-sale integrations only.' }),
    ),
    threeDAuthenticated: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: t.Optional(
      t.String({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: t.Optional(
      t.String({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: t.Optional(t.String({ description: 'The 3D Secure 2 version.' })),
    tokenTxVariant: t.Optional(
      t.String({ description: 'Payment method variant of the token/wallet payment method.' }),
    ),
    totalFraudScore: t.Optional(t.String({ description: 'Total fraud score from risk.' })),
    untokenisedCardSummary: t.Optional(
      t.String({ description: 'Card summary without tokenization.' }),
    ),
    xid: t.Optional(
      t.String({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationOfChargebackNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationOfFraudNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(NotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const NotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(NotificationRequestItemSchema),
})

export const NotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(NotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(NotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const PaidoutReversedNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(NotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('PAIDOUT_REVERSED', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({ description: "The PSP reference for the Capture's PSP reference." }),
    reason: t.Optional(
      t.String({
        description:
          'Contains the bank statement description if present, else it contains `PaidOutReversed`.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const PaidoutReversedNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(PaidoutReversedNotificationRequestItemSchema),
})

export const PaidoutReversedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(PaidoutReversedNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaidoutReversedNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(NotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('PAIDOUT_REVERSED', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({ description: "The PSP reference for the Capture's PSP reference." }),
    reason: t.Optional(
      t.String({
        description:
          'Contains the bank statement description if present, else it contains `PaidOutReversed`.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const PayoutAdditionalDataSchema = t.Object(
  {
    authCode: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    cardBin: t.Optional(t.String()),
    cardHolderName: t.Optional(t.String()),
    cardSummary: t.Optional(t.String()),
    expiryDate: t.Optional(t.String()),
    fundingSource: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const PayoutNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(PayoutAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const PayoutNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(PayoutNotificationRequestItemSchema),
})

export const PayoutNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(PayoutNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(PayoutAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const PrearbitrationAcceptedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationDeclineNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationIssuerWithdrawnNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationLostNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationOpenNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationSchemeArbitrationNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PrearbitrationWonNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RecurringContractNotificationAdditionalDataSchema = t.Object(
  {
    'GoPay.gopayAccountId': t.Optional(
      t.String({
        description: "A GoPay shopper's wallet ID. Used by merchant for Risk and Fraud checks.",
      }),
    ),
    PaymentAccountReference: t.Optional(
      t.String({ description: 'Reference of the payment account.' }),
    ),
    acquirerAccountCode: t.Optional(t.String({ description: 'The acquirer account code.' })),
    acquirerCode: t.Optional(t.String({ description: 'The acquirer code.' })),
    acquirerReference: t.Optional(t.String({ description: 'The acquirer reference.' })),
    'acsRenderingType.acsInterface': t.Optional(
      t.String({ description: 'ACS interface. Related to 3DS.' }),
    ),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String({ description: 'ACS UI template.' })),
    alias: t.Optional(t.String({ description: 'Alias for this card.' })),
    aliasType: t.Optional(t.String({ description: 'Alias type.' })),
    arn: t.Optional(t.String({ description: 'Acquirer Reference Number of the dispute.' })),
    authCode: t.Optional(t.String({ description: 'Authcode of the scheme.' })),
    authenticationType: t.Optional(t.String({ description: '3DS authentication type' })),
    authorisationMid: t.Optional(t.String({ description: 'Authorisation MID of the acquirer.' })),
    authorisedAmountCurrency: t.Optional(
      t.String({ description: 'The currency authorised for a dynamic zero auth request.' }),
    ),
    authorisedAmountValue: t.Optional(
      t.String({ description: 'The amount authorised for a dynamic zero auth request.' }),
    ),
    avsResult: t.Optional(t.String({ description: 'Address Verification Service result.' })),
    avsResultRaw: t.Optional(t.String({ description: 'Address Verification Service result raw.' })),
    bankLocation: t.Optional(t.String({ description: 'The bank location.' })),
    bankLocationId: t.Optional(t.String({ description: 'The bank location ID.' })),
    bankVerificationResult: t.Optional(t.String({ description: 'The bank verification result.' })),
    bankVerificationResultRaw: t.Optional(
      t.String({ description: 'The bank verification result raw.' }),
    ),
    'billingAddress.city': t.Optional(t.String({ description: 'BillingAddress: county.' })),
    'billingAddress.houseNumberOrName': t.Optional(
      t.String({ description: 'BillingAddress: house number or name.' }),
    ),
    'billingAddress.postalCode': t.Optional(
      t.String({ description: 'BillingAddress: postal code.' }),
    ),
    'billingAddress.stateOrProvince': t.Optional(
      t.String({ description: 'BillingAddress: state or province' }),
    ),
    'billingAddress.street': t.Optional(t.String({ description: 'BillingAddress: street' })),
    browserCode: t.Optional(t.String({ description: 'Browser code.' })),
    captureDelayHours: t.Optional(
      t.String({ description: 'The amount of delay after authorisation.' }),
    ),
    captureMerchantReference: t.Optional(
      t.String({ description: 'The merchant reference of the capture.' }),
    ),
    capturePspReference: t.Optional(t.String({ description: 'The PSP reference of the capture.' })),
    cardBin: t.Optional(t.String({ description: 'Card Bank Identification number.' })),
    cardIssuingBank: t.Optional(t.String({ description: 'Card issuing bank.' })),
    cardIssuingCountry: t.Optional(t.String({ description: 'Card issuing country.' })),
    cardIssuingCurrency: t.Optional(t.String({ description: 'Card issuing currency.' })),
    cardPaymentMethod: t.Optional(t.String({ description: 'Card payment method.' })),
    cardSchemeEnhancedDataLevel: t.Optional(
      t.String({ description: 'Card scheme enhanced data level.' }),
    ),
    cardSummary: t.Optional(t.String({ description: 'Card summary' })),
    cavv: t.Optional(
      t.String({ description: 'Secure Cardholder Authentication Verification Value.' }),
    ),
    cavvAlgorithm: t.Optional(t.String({ description: 'CAVV algorithm.' })),
    challengeCancel: t.Optional(
      t.String({ description: 'Information about the 3DS challenge being canceled.' }),
    ),
    checkoutSessionId: t.Optional(t.String({ description: 'ID of the Checkout Session.' })),
    cvcResult: t.Optional(t.String({ description: 'Card Verification Code result.' })),
    cvcResultRaw: t.Optional(t.String({ description: 'Card Verification Code result raw.' })),
    'deliveryAddress.city': t.Optional(t.String({ description: 'Delivery address: city.' })),
    'deliveryAddress.country': t.Optional(t.String({ description: 'Delivery address: country.' })),
    'deliveryAddress.houseNumberOrName': t.Optional(
      t.String({ description: 'Delivery address: house number or name.' }),
    ),
    'deliveryAddress.postalCode': t.Optional(
      t.String({ description: 'Delivery address: postal code.' }),
    ),
    'deliveryAddress.stateOrProvince': t.Optional(
      t.String({ description: 'Delivery address: state or province.' }),
    ),
    'deliveryAddress.street': t.Optional(t.String({ description: 'Delivery address: street.' })),
    deviceType: t.Optional(t.String({ description: 'Type of device the request was made from.' })),
    'directdebit_GB.dateOfSignature': t.Optional(
      t.String({ description: 'Direct debit GB: date of signature.' }),
    ),
    'directdebit_GB.mandateId': t.Optional(
      t.String({ description: 'Direct debit GB: mandate ID.' }),
    ),
    'directdebit_GB.sequenceType': t.Optional(
      t.String({ description: 'Direct debit GB: sequence type.' }),
    ),
    'directdebit_GB.serviceUserName': t.Optional(
      t.String({ description: 'Direct debit GB: service user name.' }),
    ),
    'directdebit_GB.serviceUserNumber': t.Optional(
      t.String({ description: 'Direct debit GB: service user number.' }),
    ),
    eci: t.Optional(t.String({ description: '3DS: Electronic Commerce Indicator.' })),
    expiryDate: t.Optional(t.String({ description: 'Expiry date of the card.' })),
    extraCostsCurrency: t.Optional(
      t.String({
        description:
          'Additional cost used in [BIN or card verification](https://docs.adyen.com/payment-methods/cards/bin-data-and-card-verification).',
      }),
    ),
    extraCostsValue: t.Optional(t.String({ description: 'Related additional cost value.' })),
    extraCostsValueGratuity: t.Optional(
      t.String({ description: 'Gratuity related additional cost value.' }),
    ),
    extraCostsValueSurcharge: t.Optional(
      t.String({ description: 'Surcharge related additional cost value.' }),
    ),
    'fraudCheck-<check ID>-<name>': t.Optional(
      t.String({ description: 'Information on the fraud check in a dynamic format.' }),
    ),
    fraudManualReview: t.Optional(
      t.String({ description: 'Indicates if the risk check was done manually.' }),
    ),
    fraudOffset: t.Optional(t.String({ description: 'The fraud offset.' })),
    fraudResultType: t.Optional(t.String({ description: 'Result type of the fraud check.' })),
    fraudRiskLevel: t.Optional(
      t.UnionEnum(['veryLow', 'low', 'medium', 'high', 'veryHigh'], {
        description:
          'The risk level of the transaction as classified by the [machine learning](https://docs.adyen.com/risk-management/configure-your-risk-profile/machine-learning-rules/) fraud risk rule. The risk level indicates the likelihood that a transaction will result in a fraudulent dispute. Possible values:\n* veryLow\n* low\n* medium\n* high\n* veryHigh\n\n',
        default: undefined,
      }),
    ),
    fundingSource: t.Optional(t.String({ description: 'Funding source.' })),
    grossCurrency: t.Optional(t.String({ description: 'Chargeback gross currency.' })),
    grossValue: t.Optional(t.String({ description: 'Chargeback gross value.' })),
    'installments.value': t.Optional(
      t.String({
        description:
          'The number of installments that the payment amount should be charged with.\n\nExample: 5\n> Only relevant for card payments in countries that support installments.',
      }),
    ),
    interactionCounter: t.Optional(t.String({ description: '3DS interaction counter.' })),
    'issuerComments.cardholderName': t.Optional(t.String({ description: 'Card holder name.' })),
    issuerCountry: t.Optional(t.String({ description: 'Country of the card issuer.' })),
    'latestCard.bin': t.Optional(t.String({ description: 'Recurring: Latest card BIN.' })),
    'latestCard.expiryDate': t.Optional(
      t.String({ description: 'Recurring: Latest card expiry date.' }),
    ),
    'latestCard.summary': t.Optional(t.String({ description: 'Recurring: Latest card summary.' })),
    liabilityShift: t.Optional(t.String({ description: 'Risk liability shift.' })),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "A set of key-value pairs provided in the request, prefixed with 'metadata.'. For example, 'metadata.myField: myValue'",
      }),
    ),
    networkProcessingMode: t.Optional(
      t.String({
        description:
          'Indicates the processing flow.\n\nPossible values:\n* **sale**: You do not need to separately capture the funds, because capture happens automatically as part of the transaction. \n* **auth**: If you have not [configured automatic capture for the transaction](https://docs.adyen.com/online-payments/capture#types-of-capture), you must manually capture the funds.',
      }),
    ),
    'networkToken.available': t.Optional(t.String({ description: 'Recurring related.' })),
    'networkToken.bin': t.Optional(t.String({ description: 'Recurring related.' })),
    'networkToken.tokenSummary': t.Optional(t.String({ description: 'Recurring related.' })),
    networkTxDate: t.Optional(
      t.String({
        description:
          'The network transaction date for Mastercard transactions processed by Bank of America Merchant Services (BAMS).',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description: 'The network transaction reference from the scheme, when available.',
      }),
    ),
    'nfc.expire': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.issue': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.pin.provided': t.Optional(t.String({ description: 'NFC related.' })),
    'nfc.uid': t.Optional(t.String({ description: 'NFC related.' })),
    'opi.transToken': t.Optional(t.String({ description: 'Trans token related to Oracle Opera.' })),
    ownerCity: t.Optional(t.String({ description: 'Owner city.' })),
    payULatamTrazabilityCode: t.Optional(t.String({ description: 'Related to PayU in LATAM.' })),
    paymentLinkId: t.Optional(t.String({ description: 'ID of the Checkout payment link.' })),
    realtimeAccountUpdaterStatus: t.Optional(
      t.String({ description: 'Real time Account Update status.' }),
    ),
    'recurring.contractTypes': t.Optional(t.String({ description: 'Recurring contract types.' })),
    'recurring.firstPspReference': t.Optional(
      t.String({ description: 'Recurring first PSP reference.' }),
    ),
    'recurring.recurringDetailReference': t.Optional(
      t.String({
        description:
          'The [token for stored payment details](https://docs.adyen.com/online-payments/tokenization/create-and-use-tokens/) to make recurring payments.',
      }),
    ),
    referred: t.Optional(
      t.String({
        description:
          'If the payment is referred, this field is set to true.\n\nThis field is unavailable if the payment is referred and is usually not returned with ecommerce transactions.\n\nExample: true',
      }),
    ),
    refusalReasonRaw: t.Optional(
      t.String({
        description:
          'Raw refusal reason received from the acquirer, where available.\n\nExample: AUTHORISED',
      }),
    ),
    'retry.rescueScheduled': t.Optional(
      t.String({ description: 'Indicates if an auto rescue for a payment is scheduled.' }),
    ),
    riskProfile: t.Optional(t.String({ description: 'Related to Risk.' })),
    riskProfileReference: t.Optional(t.String({ description: 'Related to Risk.' })),
    shopperCountry: t.Optional(t.String({ description: 'Country of the shopper.' })),
    shopperEmail: t.Optional(t.String({ description: 'Email of the shopper.' })),
    shopperIP: t.Optional(t.String({ description: 'IP of the shopper.' })),
    shopperInteraction: t.Optional(
      t.String({
        description: 'The shopper interaction type of the payment request.\n\nExample: Ecommerce',
      }),
    ),
    shopperLocale: t.Optional(t.String({ description: 'The locale of the shopper.' })),
    shopperReference: t.Optional(
      t.String({
        description:
          'The ID that uniquely identifies the shopper. The `shopperReference` is the same as the `shopperReference` used in the initial payment.',
      }),
    ),
    shopperSocialSecurityNumber: t.Optional(
      t.String({ description: 'The social security number of the shopper.' }),
    ),
    shopperStatement: t.Optional(
      t.String({ description: "The text to be shown on the shopper's bank statement." }),
    ),
    shopperTelephone: t.Optional(t.String({ description: 'The telephone number of the shopper.' })),
    store: t.Optional(
      t.String({ description: 'Identifier of the store processing the transaction.' }),
    ),
    tenderReference: t.Optional(
      t.String({ description: 'Tender reference. For point-of-sale integrations only.' }),
    ),
    terminalId: t.Optional(
      t.String({ description: 'Terminal ID. For point-of-sale integrations only.' }),
    ),
    threeDAuthenticated: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS authentication was completed on this payment.\n\nExample: true',
      }),
    ),
    threeDAuthenticatedResponse: t.Optional(
      t.String({
        description: 'The raw 3DS authentication result from the card issuer.\n\nExample: N',
      }),
    ),
    threeDOffered: t.Optional(
      t.String({
        description:
          'A Boolean value indicating whether 3DS was offered for this payment.\n\nExample: true',
      }),
    ),
    threeDOfferedResponse: t.Optional(
      t.String({
        description:
          'The raw enrollment result from the 3DS directory services of the card schemes.\n\nExample: Y',
      }),
    ),
    threeDSVersion: t.Optional(t.String({ description: 'The 3D Secure 2 version.' })),
    tokenTxVariant: t.Optional(
      t.String({ description: 'Payment method variant of the token/wallet payment method.' }),
    ),
    totalFraudScore: t.Optional(t.String({ description: 'Total fraud score from risk.' })),
    untokenisedCardSummary: t.Optional(
      t.String({ description: 'Card summary without tokenization.' }),
    ),
    xid: t.Optional(
      t.String({
        description:
          "The 3DS transaction ID of the 3DS session sent in notifications. The value is Base64-encoded and is returned for transactions with directoryResponse 'N' or 'Y'. \n\nExample: ODgxNDc2MDg2MDExODk5MAAAAAA=",
      }),
    ),
  },
  { additionalProperties: false },
)

export const RecurringContractNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(RecurringContractNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('RECURRING_CONTRACT', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalPsp: t.String({ description: 'The `pspReference` of the initial payment.' }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        'The [token for stored payment details](https://docs.adyen.com/online-payments/tokenization/create-and-use-tokens/) to make recurring payments. This is the same as the `recurringDetailReference`.',
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RecurringContractNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(RecurringContractNotificationRequestItemSchema),
})

export const RecurringContractNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(RecurringContractNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RecurringContractNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(RecurringContractNotificationAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('RECURRING_CONTRACT', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalPsp: t.String({ description: 'The `pspReference` of the initial payment.' }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        'The [token for stored payment details](https://docs.adyen.com/online-payments/tokenization/create-and-use-tokens/) to make recurring payments. This is the same as the `recurringDetailReference`.',
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundAdditionalDataSchema = t.Object(
  {
    acquirerErrorCode: t.Optional(t.String()),
    acquirerErrorDescription: t.Optional(t.String()),
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    networkTxDate: t.Optional(
      t.String({
        description:
          'The network transaction date for Mastercard transactions processed by Bank of America Merchant Services (BAMS).',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description: 'The network transaction reference from the scheme, when available.',
      }),
    ),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    shopperCountry: t.Optional(t.String()),
    store: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RefundFailedAdditionalDataSchema = t.Object(
  {
    acquirerErrorCode: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    refusalReason: t.Optional(
      t.String({
        description:
          'The Adyen-mapped [refusal reason](https://docs.adyen.com/development-resources/refusal-reasons).\n\nExample: **Refused**',
      }),
    ),
    refusalReasonCode: t.Optional(
      t.String({
        description:
          'The Adyen code that maps to the [refusal reason](https://docs.adyen.com/development-resources/refusal-reasons).\n\nExample: **2**',
      }),
    ),
    refusalReasonRaw: t.Optional(
      t.String({ description: 'The raw refusal reason from the acquirer, where available.' }),
    ),
    shopperCountry: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RefundCaptureFailedNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(RefundFailedAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundCaptureFailedNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(RefundCaptureFailedNotificationRequestItemSchema),
})

export const RefundCaptureFailedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(RefundCaptureFailedNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundCaptureFailedNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(RefundFailedAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const SettlementReversalAdditionalDataSchema = t.Object(
  {
    bookingDate: t.Optional(t.String()),
    expectedValueDate: t.Optional(
      t.String({
        description:
          'The expected value date of the settlement. Format: yyyy-MM-dd. To receive this field in the webhook, you must enable **Include Settlement Reference** in the additional settings when you [configure the webhook in your Customer Area](https://docs.adyen.com/development-resources/webhooks/configure-and-manage#set-up-webhooks-in-your-customer-area). This setting also enables the `settlementReference` field.',
      }),
    ),
    hmacSignature: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    settlementReference: t.Optional(
      t.String({
        description:
          'The reference of the original settlement. To receive this field in the webhook, you must enable **Include Settlement Reference** in the additional settings when you [configure the webhook in your Customer Area](https://docs.adyen.com/development-resources/webhooks/configure-and-manage#set-up-webhooks-in-your-customer-area). This setting also enables the `expectedValueDate` field.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundNotClearedNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(SettlementReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REFUND_NOT_CLEARED', {
      description: 'The type of event for which you receive the webhook.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.String({
      description:
        'For modifications, this field corresponds to the payment request reference assigned to the original payment.',
    }),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundNotClearedNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(RefundNotClearedNotificationRequestItemSchema),
})

export const RefundNotClearedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(RefundNotClearedNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundNotClearedNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(SettlementReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REFUND_NOT_CLEARED', {
      description: 'The type of event for which you receive the webhook.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.String({
      description:
        'For modifications, this field corresponds to the payment request reference assigned to the original payment.',
    }),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(RefundAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(RefundNotificationRequestItemSchema),
})

export const RefundNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(RefundNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(RefundAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundWithDataAdditionalDataSchema = t.Object(
  {
    PaymentAccountReference: t.Optional(t.String()),
    acquirerAccountCode: t.Optional(t.String()),
    acquirerCode: t.Optional(t.String()),
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    alias: t.Optional(t.String()),
    aliasType: t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authCode: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    authorisationMid: t.Optional(t.String()),
    avsResult: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    cardBin: t.Optional(t.String()),
    cardHolderName: t.Optional(t.String()),
    cardIssuingBank: t.Optional(t.String()),
    cardIssuingCountry: t.Optional(t.String()),
    cardIssuingCurrency: t.Optional(t.String()),
    cardPaymentMethod: t.Optional(t.String()),
    cardSummary: t.Optional(t.String()),
    cavv: t.Optional(t.String()),
    cavvAlgorithm: t.Optional(t.String()),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    cvcResult: t.Optional(t.String()),
    eci: t.Optional(t.String()),
    expiryDate: t.Optional(t.String()),
    fundingSource: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    isCardCommercial: t.Optional(t.String()),
    issuerCountry: t.Optional(t.String()),
    liabilityShift: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    networkTxDate: t.Optional(
      t.String({
        description:
          'The network transaction date for Mastercard transactions processed by Bank of America Merchant Services (BAMS).',
      }),
    ),
    networkTxReference: t.Optional(
      t.String({
        description: 'The network transaction reference from the scheme, when available.',
      }),
    ),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    'pix.endToEndId': t.Optional(
      t.String({ description: 'The unique end-to-end identifier of the Pix transaction.' }),
    ),
    'pix.originalAmountCurrency': t.Optional(
      t.String({
        description:
          'The three-character ISO currency code of the original Pix transaction amount.',
      }),
    ),
    'pix.originalAmountValue': t.Optional(
      t.String({ description: 'The original amount of the Pix transaction, in minor units.' }),
    ),
    'pix.payer.bankName': t.Optional(
      t.String({ description: "The name of the Pix payer's bank." }),
    ),
    'pix.payer.isbp': t.Optional(
      t.String({
        description:
          "The ISPB (Identificador do Sistema de Pagamentos Brasileiro) code of the Pix payer's bank.",
      }),
    ),
    'pix.payer.name': t.Optional(t.String({ description: 'The full name of the Pix payer.' })),
    'pix.payer.taxId': t.Optional(
      t.String({ description: 'The tax identification number (CPF or CNPJ) of the Pix payer.' }),
    ),
    refusalReasonRaw: t.Optional(t.String()),
    shopperCountry: t.Optional(t.String()),
    shopperIP: t.Optional(t.String()),
    shopperInteraction: t.Optional(t.String()),
    store: t.Optional(t.String()),
    tenderReference: t.Optional(t.String()),
    terminalId: t.Optional(t.String()),
    threeDAuthenticated: t.Optional(t.String()),
    threeDAuthenticatedResponse: t.Optional(t.String()),
    threeDOffered: t.Optional(t.String()),
    threeDOfferedResponse: t.Optional(t.String()),
    xid: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const RefundWithDataNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(RefundWithDataAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const RefundWithDataNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(RefundWithDataNotificationRequestItemSchema),
})

export const RefundWithDataNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(RefundWithDataNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RefundWithDataNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(RefundWithDataAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.UnionEnum(
      [
        'AUTHENTICATION',
        'AUTHORISATION',
        'AUTHORISATION_ADJUSTMENT',
        'AUTORESCUE',
        'CANCELLATION',
        'CANCEL_AUTORESCUE',
        'CANCEL_OR_REFUND',
        'CAPTURE',
        'CAPTURE_FAILED',
        'CHARGEBACK',
        'CHARGEBACK_REVERSED',
        'DISPUTE_DEFENSE_PERIOD_ENDED',
        'EXPIRE',
        'HANDLED_EXTERNALLY',
        'INFORMATION_SUPPLIED',
        'ISSUER_COMMENTS',
        'ISSUER_RESPONSE_TIMEFRAME_EXPIRED',
        'MANUAL_REVIEW_ACCEPT',
        'MANUAL_REVIEW_REJECT',
        'NOTIFICATION_OF_CHARGEBACK',
        'NOTIFICATION_OF_FRAUD',
        'OFFER_CLOSED',
        'ORDER_CLOSED',
        'ORDER_OPENED',
        'PAYOUT_DECLINE',
        'PAYOUT_EXPIRE',
        'PAYOUT_THIRDPARTY',
        'POSTPONED_REFUND',
        'PREARBITRATION_LOST',
        'PREARBITRATION_OPEN',
        'PREARBITRATION_WON',
        'RECURRING_CONTRACT',
        'REFUND',
        'REFUNDED_REVERSED',
        'REFUND_FAILED',
        'REFUND_NOT_CLEARED',
        'REFUND_WITH_DATA',
        'REQUEST_FOR_INFORMATION',
        'REVERSAL',
        'SECOND_CHARGEBACK',
        'SETTLED_REVERSED',
        'TECHNICAL_CANCEL',
        'VOID_PENDING_REFUND',
      ],
      { description: 'The type of event the notification item is for.', default: undefined },
    ),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const ReportAdditionalDataSchema = t.Object(
  { hmacSignature: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const ReportAvailableNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(ReportAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REPORT_AVAILABLE', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({ description: 'Contains the file name of the report.' }),
    reason: t.String({
      description: 'Contains the download URL where you can obtain a copy of the report.',
    }),
    success: t.String({ description: 'Always `true`.' }),
  },
  { additionalProperties: false },
)

export const ReportAvailableNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(ReportAvailableNotificationRequestItemSchema),
})

export const ReportAvailableNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(ReportAvailableNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReportAvailableNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(ReportAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REPORT_AVAILABLE', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({ description: 'Contains the file name of the report.' }),
    reason: t.String({
      description: 'Contains the download URL where you can obtain a copy of the report.',
    }),
    success: t.String({ description: 'Always `true`.' }),
  },
  { additionalProperties: false },
)

export const RequestForInformationNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReversalAdditionalDataSchema = t.Object(
  {
    acquirerReference: t.Optional(t.String()),
    'acsRenderingType.acsInterface': t.Optional(t.String()),
    'acsRenderingType.acsUiTemplate': t.Optional(t.String()),
    arn: t.Optional(t.String()),
    authenticationType: t.Optional(t.String()),
    bookingDate: t.Optional(t.String()),
    cancellableUntil: t.Optional(
      t.String({
        description:
          'The UTC date and time until which the refund can still be cancelled. Format: ISO 8601, for example **2024-05-21T14:32:00Z**. Only present while the refund is actually being held.',
      }),
    ),
    checkoutSessionId: t.Optional(t.String()),
    coBrandedWith: t.Optional(t.String()),
    hmacSignature: t.Optional(t.String()),
    interactionCounter: t.Optional(t.String()),
    merchantOrderReference: t.Optional(t.String()),
    'modification.action': t.Optional(
      t.UnionEnum(['cancel', 'refund', 'cancelRefund'], {
        description: 'The operation the reversal resolved to.',
        default: undefined,
      }),
    ),
    'modification.status': t.Optional(
      t.UnionEnum(['authorised', 'submitted', 'cancelled', 'refused', 'error', 'failed'], {
        description: 'The status of the operation the reversal resolved to.',
        default: undefined,
      }),
    ),
    paymentLinkId: t.Optional(t.String()),
    paymentMethodVariant: t.Optional(t.String()),
    refundPspReference: t.Optional(
      t.String({
        description: 'The PSP reference of the refund targeted by a reversal cancellation.',
      }),
    ),
    shopperCountry: t.Optional(t.String()),
    store: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ReversalNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(ReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REVERSAL', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const ReversalNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(ReversalNotificationRequestItemSchema),
})

export const ReversalNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(ReversalNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ReversalNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(ReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('REVERSAL', {
      description: 'The type of event the notification item is for.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.Optional(
      t.String({
        description:
          'For modifications, this field corresponds to the payment request assigned to the original payment.',
      }),
    ),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const SchemeArbitrationLostNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SchemeArbitrationWonNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SecondChargebackNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(DisputesNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SettledReversedNotificationRequestItemSchema = t.Object(
  {
    additionalData: t.Optional(SettlementReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('SETTLED_REVERSED', {
      description: 'The type of event for which you receive the webhook.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.String({
      description:
        'For modifications, this field corresponds to the payment request reference assigned to the original payment.',
    }),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

export const SettledReversedNotificationRequestItemWrapperSchema = t.Object({
  NotificationRequestItem: t.Optional(SettledReversedNotificationRequestItemSchema),
})

export const SettledReversedNotificationRequestSchema = t.Object(
  {
    live: t.Optional(
      t.String({
        description:
          'Informs about the origin of the notification. The value is **true** when originating from the live environment, **false** for the test environment.',
      }),
    ),
    notificationItems: t.Optional(
      t.Array(SettledReversedNotificationRequestItemWrapperSchema, {
        description: 'A container object for the details included in the notification.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SettledReversedNotificationRequestItemRecursiveSchema = t.Object(
  {
    additionalData: t.Optional(SettlementReversalAdditionalDataSchema),
    amount: AmountSchema,
    eventCode: t.Literal('SETTLED_REVERSED', {
      description: 'The type of event for which you receive the webhook.',
    }),
    eventDate: t.Date({
      example: '2021-07-17T13:42:40+01:00',
      description:
        'The time when the event was generated. Format: ISO 8601; yyyy-MM-DDThh:mm:ssTZD',
    }),
    merchantAccountCode: t.String({
      description:
        'The merchant account identifier used in the transaction the notification item is for.',
    }),
    merchantReference: t.String({
      description: 'Your reference to uniquely identify the payment.',
    }),
    originalReference: t.String({
      description:
        'For modifications, this field corresponds to the payment request reference assigned to the original payment.',
    }),
    paymentMethod: t.Optional(
      t.String({
        example: 'visa, mc, iDeal',
        description: 'The payment method used in the transaction.',
      }),
    ),
    pspReference: t.String({
      description:
        "Adyen's 16-character unique reference associated with the transaction or request. This value is globally unique. Use it when communicating with us about this request.",
    }),
    reason: t.Optional(
      t.String({
        description:
          'If `success` = `false`, then this includes a short message with an explanation for the refusal.',
      }),
    ),
    success: t.String({
      description:
        'Informs about the outcome of the event (`eventCode`) the notification is for. \nIf `true`: the event was executed successfully. \nIf `false`: the event was not executed successfully.',
    }),
  },
  { additionalProperties: false },
)

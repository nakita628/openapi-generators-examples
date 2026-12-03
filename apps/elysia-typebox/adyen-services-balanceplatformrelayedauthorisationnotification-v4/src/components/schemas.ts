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

export const AmountAdjustmentSchema = t.Object(
  {
    amount: t.Optional(AmountSchema),
    amountAdjustmentType: t.Optional(
      t.UnionEnum(['atmMarkup', 'authHoldReserve', 'exchange', 'forexMarkup'], {
        description:
          'The type of markup that is applied to an authorised payment.\n\nPossible values: **exchange**, **forexMarkup**, **authHoldReserve**, **atmMarkup**.',
        default: undefined,
      }),
    ),
    basepoints: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The basepoints associated with the applied markup.',
      }),
    ),
    fixedAmount: t.Optional(AmountSchema),
    floorAmount: t.Optional(AmountSchema),
    limitAmount: t.Optional(AmountSchema),
  },
  { additionalProperties: false },
)

export const PhoneSchema = t.Object(
  {
    number: t.String({
      description:
        'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
    }),
    type: t.UnionEnum(['landline', 'mobile'], {
      description: 'Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AuthenticationSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email address where the one-time password (OTP) is sent.' }),
    ),
    password: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
      }),
    ),
    phone: t.Optional(PhoneSchema),
  },
  { additionalProperties: false },
)

export const AuthorisationDecisionRequestSchema = t.Object(
  {
    reasonCode: t.Optional(t.String({ description: 'The reason of the authorization decision.' })),
    status: t.Optional(
      t.String({
        description:
          'The status of the authorization decision. Possible values: **Authorised** or **Refused**.',
      }),
    ),
    statusCode: t.Optional(t.String({ description: 'The code of the authorization decision.' })),
  },
  { additionalProperties: false },
)

export const AuthorisationDecisionResponseSchema = t.Object(
  {
    refusalReason: t.Optional(
      t.String({ description: 'The reason for refusing the authorization.' }),
    ),
    status: t.UnionEnum(['Authorised', 'Refused'], {
      description:
        'The status of the authorization. \n\nPossible values: \n\n* **Authorised** \n\n* **Refused** \n\nFor more information, refer to [Use relayed authorization](https://docs.adyen.com/issuing/authorisation/relayed-authorisation/).',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const BalanceMutationSchema = t.Object(
  {
    balanceAfter: t.Optional(AmountSchema),
    balanceBefore: t.Optional(AmountSchema),
    currency: t.Optional(
      t.String({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
      }),
    ),
    mutationAmount: t.Optional(AmountSchema),
    type: t.Optional(t.String({ description: 'The type of the mutation.' })),
  },
  { additionalProperties: false },
)

export const BankAccountDetailsSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({ description: 'The bank account number, without separators or whitespace.' }),
    ),
    accountType: t.Optional(
      t.String({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    branchNumber: t.Optional(
      t.String({ description: 'The bank account branch number, without separators or whitespace' }),
    ),
    formFactor: t.Optional(
      t.String({
        description:
          'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
        default: 'physical',
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    routingNumber: t.Optional(
      t.String({
        description:
          'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    ),
    sortCode: t.Optional(
      t.String({
        description:
          'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: t.String({ description: '**iban** or **usLocal** or **ukLocal**', default: 'iban' }),
  },
  { additionalProperties: false },
)

export const BulkAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    company: t.Optional(t.String({ description: 'The name of the company.' })),
    country: t.String({
      description: 'The two-character ISO-3166-1 alpha-2 country code. For example, **US**.',
    }),
    email: t.Optional(t.String({ description: 'The email address.' })),
    houseNumberOrName: t.Optional(t.String({ description: 'The house number or name.' })),
    line1: t.Optional(
      t.String({
        description:
          'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
      }),
    ),
    line2: t.Optional(
      t.String({
        description:
          'Additional information about the delivery address. For example, an apartment number.',
      }),
    ),
    line3: t.Optional(
      t.String({ description: 'Additional information about the delivery address.' }),
    ),
    mobile: t.Optional(t.String({ description: 'The full telephone number.' })),
    name: t.Optional(
      t.String({
        description: 'The recipient’s name (person or contact), for example ‘John Doe’.',
      }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
      }),
    ),
    street: t.Optional(t.String({ description: 'The streetname of the house.' })),
  },
  { additionalProperties: false },
)

export const CardConfigurationSchema = t.Object(
  {
    activation: t.Optional(
      t.String({
        description:
          'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
      }),
    ),
    activationUrl: t.Optional(
      t.String({
        maxLength: 255,
        description:
          "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
      }),
    ),
    bulkAddress: t.Optional(BulkAddressSchema),
    cardImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the card image. This image is printed on the full front of the card.',
      }),
    ),
    carrier: t.Optional(
      t.String({
        description:
          'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
      }),
    ),
    carrierImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
      }),
    ),
    configurationProfileId: t.String({
      description:
        'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
    }),
    currency: t.Optional(
      t.String({
        description:
          'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
      }),
    ),
    envelope: t.Optional(
      t.String({
        description: 'Overrides the envelope design ID defined in the card configuration profile. ',
      }),
    ),
    insert: t.Optional(
      t.String({
        description:
          'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
      }),
    ),
    languages: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language codes of the card. For example, **[en,es]**.',
      }),
    ),
    logoImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
      }),
    ),
    pinMailer: t.Optional(
      t.String({
        description:
          'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
      }),
    ),
    printLine: t.Optional(
      t.String({
        description:
          'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
      }),
    ),
    shipmentMethod: t.Optional(
      t.String({
        description:
          'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeliveryAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    line1: t.Optional(
      t.String({
        description:
          'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
      }),
    ),
    line2: t.Optional(
      t.String({
        description:
          'Additional information about the delivery address. For example, an apartment number.',
      }),
    ),
    line3: t.Optional(
      t.String({ description: 'Additional information about the delivery address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const DeliveryContactSchema = t.Object(
  {
    address: DeliveryAddressSchema,
    company: t.Optional(t.String({ description: 'The company name of the contact.' })),
    email: t.Optional(t.String({ description: 'The email address of the contact.' })),
    name: NameSchema,
    phone: t.Optional(PhoneSchema),
    webAddress: t.Optional(t.String({ description: "The URL of the contact's website." })),
  },
  { additionalProperties: false },
)

export const ExpirySchema = t.Object(
  {
    month: t.Optional(t.String({ description: 'The month in which the card will expire.' })),
    year: t.Optional(t.String({ description: 'The year in which the card will expire.' })),
  },
  { additionalProperties: false },
)

export const CardSchema = t.Object(
  {
    authentication: t.Optional(AuthenticationSchema),
    bin: t.Optional(
      t.String({ description: 'The bank identification number (BIN) of the card number.' }),
    ),
    brand: t.String({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
    brandVariant: t.String({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
    cardholderName: t.String({
      maxLength: 26,
      description: 'The name of the cardholder.\n Maximum length: 26 characters.',
    }),
    configuration: t.Optional(CardConfigurationSchema),
    cvc: t.Optional(
      t.String({
        description:
          'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
      }),
    ),
    deliveryContact: t.Optional(DeliveryContactSchema),
    expiration: t.Optional(ExpirySchema),
    formFactor: t.UnionEnum(['physical', 'unknown', 'virtual'], {
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
      default: undefined,
    }),
    lastFour: t.Optional(t.String({ description: 'Last last four digits of the card number.' })),
    number: t.Optional(
      t.String({
        description:
          'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
      }),
    ),
    threeDSecure: t.Optional(
      t.String({
        description:
          'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      }),
    ),
    usage: t.Optional(
      t.String({
        description:
          'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IbanAccountIdentificationSchema = t.Object(
  {
    bic: t.Optional(t.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." })),
    iban: t.String({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: t.Literal('iban', { description: '**iban**', default: 'iban' }),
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

export const PaymentInstrumentSchema = t.Object(
  {
    additionalBankAccountIdentifications: t.Optional(
      t.Array(IbanAccountIdentificationSchema, {
        description:
          'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
        deprecated: true,
      }),
    ),
    balanceAccountId: t.String({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
    bankAccount: t.Optional(BankAccountDetailsSchema),
    card: t.Optional(CardSchema),
    description: t.Optional(
      t.String({
        maxLength: 300,
        description: 'Your description for the payment instrument, maximum 300 characters.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the payment instrument.' }),
    issuingCountryCode: t.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
    paymentInstrumentGroupId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the payment instrument, maximum 150 characters.',
      }),
    ),
    replacedById: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument that replaced this payment instrument.',
      }),
    ),
    replacementOfId: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'inactive', 'suspended'], {
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
        default: undefined,
      }),
    ),
    statusComment: t.Optional(
      t.String({
        description:
          'The status comment provides additional information for the statusReason of the payment instrument.',
      }),
    ),
    statusReason: t.Optional(
      t.UnionEnum(
        [
          'accountClosure',
          'damaged',
          'endOfLife',
          'expired',
          'lost',
          'other',
          'stolen',
          'suspectedFraud',
          'transactionRule',
        ],
        {
          description:
            'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
          default: undefined,
        },
      ),
    ),
    type: t.UnionEnum(['bankAccount', 'card'], {
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
      default: undefined,
    }),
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

export const TransactionScoringSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'The type of score.' })),
    value: t.Optional(t.String({ description: 'The value of the score.' })),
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

export const TransactionRuleReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    outcomeType: t.Optional(t.String({ description: 'The outcome type of the rule.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The transaction score determined by the rule. Returned only when `outcomeType` is **scoreBased**.',
      }),
    ),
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
    allHardBlockRulesPassed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the transaction passed the evaluation for all hardblock rules',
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
    triggeredTransactionRules: t.Optional(
      t.Array(TransactionEventViolationSchema, {
        description: 'Array containing all the transaction rules that the transaction triggered.',
      }),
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

export const RelayedAuthorisationRequestSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    amount: t.Optional(AmountSchema),
    amountAdjustments: t.Optional(
      t.Array(AmountAdjustmentSchema, {
        description: 'The amount adjustments in the transaction.',
      }),
    ),
    authCode: t.Optional(t.String({ description: 'The authorization code for the payment.' })),
    authorisationDecision: t.Optional(AuthorisationDecisionRequestSchema),
    authorisationType: t.Optional(
      t.String({
        description:
          'The authorization type.\n\nPossible values:\n* **finalAuthorisation**\n* **preAuthorisation**\n* **defaultAuthorisation**',
      }),
    ),
    balanceAccount: t.Optional(ResourceReferenceSchema),
    balanceMutations: t.Optional(
      t.Array(BalanceMutationSchema, { description: 'The list of balance mutations per event.' }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    entryMode: t.Optional(
      t.String({
        description:
          'The entry mode of the information of the payment instrument. For example: **contactless**, **chip**, **magstripe**.',
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'The environment from which the webhook originated.\nPossible values: **test**, **live**.\n',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the transfer.' })),
    merchantData: t.Optional(MerchantDataSchema),
    originalAmount: t.Optional(AmountSchema),
    paymentInstrument: t.Optional(PaymentInstrumentSchema),
    processingType: t.Optional(
      t.String({
        description:
          'The processing type used for this payment. For example: **ecommerce**, **pos**, **moto**.',
      }),
    ),
    reference: t.Optional(t.String({ description: 'The reference of the payment.' })),
    schemeRiskScore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The risk score provided by the card schemes.',
      }),
    ),
    schemeTraceId: t.Optional(
      t.String({
        description:
          'The identifier of the original payment. This ID is provided by the scheme and can be alphanumeric or numeric, depending on the scheme.',
      }),
    ),
    schemeUniqueTransactionId: t.Optional(
      t.String({
        description:
          'The unique identifier created by the scheme. This ID can be alphanumeric or numeric depending on the scheme.',
      }),
    ),
    scores: t.Optional(
      t.Array(TransactionScoringSchema, { description: 'The list of transaction scores.' }),
    ),
    threeDSecure: t.Optional(ThreeDSecureSchema),
    transactionRulesResult: t.Optional(TransactionRulesResultSchema),
    type: t.Optional(
      t.Literal('balancePlatform.authorisation.relayed', { description: 'Type of notification.' }),
    ),
    validationResult: t.Optional(
      t.Array(ValidationResultSchema, {
        description:
          'Contains the checks that Adyen performed to validate the payment and the result of each.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const RelayedAuthorisationResponseSchema = t.Object(
  {
    authorisationDecision: t.Optional(AuthorisationDecisionResponseSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Object that contains key-value pairs that you can use in your reporting or other business process.',
      }),
    ),
    reference: t.Optional(t.String({ description: 'Reference of the payment.' })),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)

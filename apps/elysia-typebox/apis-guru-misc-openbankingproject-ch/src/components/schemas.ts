import { t } from 'elysia'

export const CashAccountTypeSchema = t.String({
  description: 'ExternalCashAccountType1Code from ISO 20022.\n',
})

export const CurrencyCodeSchema = t.String({
  pattern: '[A-Z]{3}',
  example: 'EUR',
  description: 'ISO 4217 Alpha 3 currency code.\n',
})

export const IbanSchema = t.String({
  pattern: '[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}',
  example: 'FR7612345987650123456789014',
  description: 'IBAN of an account.',
})

export const OtherAccountIdentification1CHSchema = t.String({
  maxLength: 34,
  example: '90-100100-0',
  description:
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
})

export const AccountReference16CHSchema = t.Object(
  {
    cashAccountType: t.Optional(CashAccountTypeSchema),
    currency: t.Optional(CurrencyCodeSchema),
    iban: t.Optional(IbanSchema),
    otherAccountIdentification: t.Optional(OtherAccountIdentification1CHSchema),
  },
  {
    description:
      'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
  },
)

export const BicfiSchema = t.String({
  pattern: '[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}',
  example: 'AAAADEBBXXX',
  description: 'BICFI\n',
})

export const CreditorIdSchema = t.String({
  maxLength: 35,
  example: 'Creditor Id 5678',
  description: 'Identification of Creditors, e.g. a SEPA Creditor ID.',
})

export const CreditorNameSchema = t.String({
  maxLength: 70,
  example: 'Creditor Name',
  description: 'Creditor name.',
})

export const ReportExchangeRateSchema = t.Object(
  {
    contractIdentification: t.Optional(t.String()),
    exchangeRate: t.String(),
    quotationDate: t.Date(),
    sourceCurrency: CurrencyCodeSchema,
    targetCurrency: CurrencyCodeSchema,
    unitCurrency: t.String(),
  },
  { description: 'Exchange Rate.' },
)

export const ReportExchangeRateListSchema = t.Array(ReportExchangeRateSchema, {
  description: 'Array of exchange rates.',
})

export const DebtorNameSchema = t.String({
  maxLength: 70,
  example: 'Debtor Name',
  description: 'Debtor name.',
})

export const PurposeCodeSchema = t.UnionEnum(['SALA', 'PENS'], {
  description:
    'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
  default: undefined,
})

export const RemittanceInformationStructuredSchema = t.Object(
  {
    SCORorQRRorIPI: t.Optional(
      t.UnionEnum(['SCOR', 'QRR', 'IPI'], { example: 'SCOR', default: undefined }),
    ),
    additionalRemittanceInformation: t.Optional(t.String({ maxLength: 140 })),
    reference: t.String({ maxLength: 35, example: '15 00011 23456 78901 23456 78901' }),
    referenceIssuer: t.Optional(t.String({ maxLength: 35 })),
    referenceType: t.Optional(t.String({ maxLength: 35 })),
  },
  { description: 'Structured remittance information.\n' },
)

export const RemittanceInformationStructuredArraySchema = t.Array(
  RemittanceInformationStructuredSchema,
  { description: 'Array of structured remittance information.\n' },
)

export const RemittanceInformationUnstructuredSchema = t.String({
  maxLength: 140,
  example: 'Ref Number Merchant',
  description: 'Unstructured remittance information.\n',
})

export const RemittanceInformationUnstructuredArraySchema = t.Array(
  RemittanceInformationUnstructuredSchema,
  {
    example: ['Ref Number Merchant', 'Some Other Text'],
    description: 'Array of unstructured remittance information.\n',
  },
)

export const AmountValueSchema = t.String({
  pattern: '-?[0-9]{1,14}(\\.[0-9]{1,3})?',
  example: '5877.78',
  description:
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
})

export const AmountSchema = t.Object(
  { amount: AmountValueSchema, currency: CurrencyCodeSchema },
  { example: { amount: '123', currency: 'EUR' } },
)

export const UltimateCreditorSchema = t.String({
  maxLength: 70,
  example: 'Ultimate Creditor',
  description: 'Ultimate creditor.',
})

export const UltimateDebtorSchema = t.String({
  maxLength: 70,
  example: 'Ultimate Debtor',
  description: 'Ultimate debtor.',
})

export const EntryDetailsElementSchema = t.Object({
  checkId: t.Optional(t.String({ maxLength: 35, description: 'Identification of a Cheque.' })),
  creditorAccount: t.Optional(AccountReference16CHSchema),
  creditorAgent: t.Optional(BicfiSchema),
  creditorId: t.Optional(CreditorIdSchema),
  creditorName: t.Optional(CreditorNameSchema),
  currencyExchange: t.Optional(ReportExchangeRateListSchema),
  debtorAccount: t.Optional(AccountReference16CHSchema),
  debtorAgent: t.Optional(BicfiSchema),
  debtorName: t.Optional(DebtorNameSchema),
  endToEndId: t.Optional(t.String({ maxLength: 35, description: 'Unique end to end identity.' })),
  mandateId: t.Optional(
    t.String({ maxLength: 35, description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' }),
  ),
  purposeCode: t.Optional(PurposeCodeSchema),
  remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
  remittanceInformationStructuredArray: t.Optional(RemittanceInformationStructuredArraySchema),
  remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: t.Optional(RemittanceInformationUnstructuredArraySchema),
  transactionAmount: AmountSchema,
  ultimateCreditor: t.Optional(UltimateCreditorSchema),
  ultimateDebtor: t.Optional(UltimateDebtorSchema),
})

export const HrefEntrySchema = t.String({
  example: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983',
  description: 'Link to a resource.',
})

export const HrefTypeSchema = t.Object(
  { href: t.Optional(HrefEntrySchema) },
  { description: 'Link to a resource.' },
)

export const LinksAllSchema = t.Object(
  {
    account: t.Optional(HrefTypeSchema),
    authoriseTransaction: t.Optional(HrefTypeSchema),
    balances: t.Optional(HrefTypeSchema),
    cardAccount: t.Optional(HrefTypeSchema),
    cardTransactions: t.Optional(HrefTypeSchema),
    confirmation: t.Optional(HrefTypeSchema),
    download: t.Optional(HrefTypeSchema),
    first: t.Optional(HrefTypeSchema),
    last: t.Optional(HrefTypeSchema),
    next: t.Optional(HrefTypeSchema),
    previous: t.Optional(HrefTypeSchema),
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    selectAuthenticationMethod: t.Optional(HrefTypeSchema),
    self: t.Optional(HrefTypeSchema),
    startAuthorisation: t.Optional(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithProprietaryData: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: t.Optional(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: t.Optional(HrefTypeSchema),
    status: t.Optional(HrefTypeSchema),
    transactionDetails: t.Optional(HrefTypeSchema),
    transactions: t.Optional(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    updateAdditionalPsuAuthentication: t.Optional(HrefTypeSchema),
    updateEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    updateProprietaryData: t.Optional(HrefTypeSchema),
    updatePsuAuthentication: t.Optional(HrefTypeSchema),
    updatePsuIdentification: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description: 'A _link object with all availabel link types.\n',
  },
)

export const MessageCode400AISSchema = t.UnionEnum(
  [
    'FORMAT_ERROR',
    'PARAMETER_NOT_CONSISTENT',
    'PARAMETER_NOT_SUPPORTED',
    'SERVICE_INVALID',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'RESOURCE_BLOCKED',
    'TIMESTAMP_INVALID',
    'PERIOD_INVALID',
    'SCA_METHOD_UNKNOWN',
    'SCA_INVALID',
    'CONSENT_UNKNOWN',
    'SESSIONS_NOT_SUPPORTED',
  ],
  {
    description: 'Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).',
    default: undefined,
  },
)

export const TppErrorDetailSchema = t.String({
  maxLength: 500,
  description:
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
})

export const TppErrorTitleSchema = t.String({
  maxLength: 70,
  description:
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
})

export const Error400AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode400AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode400AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
  },
)

export const TppMessageCategorySchema = t.UnionEnum(['ERROR', 'WARNING'], {
  description: 'Category of the TPP message category.',
  default: undefined,
})

export const TppMessageTextSchema = t.String({
  maxLength: 500,
  description: 'Additional explaining text to the TPP.',
})

export const TppMessage400AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error400NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage400AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  },
)

export const MessageCode400PIISSchema = t.UnionEnum(
  [
    'FORMAT_ERROR',
    'PARAMETER_NOT_CONSISTENT',
    'PARAMETER_NOT_SUPPORTED',
    'SERVICE_INVALID',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'RESOURCE_BLOCKED',
    'TIMESTAMP_INVALID',
    'PERIOD_INVALID',
    'SCA_METHOD_UNKNOWN',
    'SCA_INVALID',
    'CONSENT_UNKNOWN',
    'CARD_INVALID',
    'NO_PIIS_ACTIVATION',
  ],
  {
    description: 'Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).',
    default: undefined,
  },
)

export const TppMessage400PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error400NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage400PIISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  },
)

export const MessageCode400PISSchema = t.UnionEnum(
  [
    'FORMAT_ERROR',
    'PARAMETER_NOT_CONSISTENT',
    'PARAMETER_NOT_SUPPORTED',
    'SERVICE_INVALID',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'RESOURCE_BLOCKED',
    'TIMESTAMP_INVALID',
    'PERIOD_INVALID',
    'SCA_METHOD_UNKNOWN',
    'SCA_INVALID',
    'CONSENT_UNKNOWN',
    'PAYMENT_FAILED',
    'EXECUTION_DATE_INVALID',
  ],
  {
    description: 'Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).',
    default: undefined,
  },
)

export const TppMessage400PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error400NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage400PISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  },
)

export const MessageCode400SBSSchema = t.UnionEnum(
  [
    'FORMAT_ERROR',
    'PARAMETER_NOT_CONSISTENT',
    'PARAMETER_NOT_SUPPORTED',
    'SERVICE_INVALID',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'RESOURCE_BLOCKED',
    'TIMESTAMP_INVALID',
    'PERIOD_INVALID',
    'SCA_METHOD_UNKNOWN',
    'SCA_INVALID',
    'CONSENT_UNKNOWN',
    'REFERENCE_MIX_INVALID',
  ],
  {
    description: 'Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).',
    default: undefined,
  },
)

export const TppMessage400SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error400NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage400SBSSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  },
)

export const Error400PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode400PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode400PIISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
  },
)

export const Error400PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode400PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode400PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
  },
)

export const Error400SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode400SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode400SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
  },
)

export const MessageCode401AISSchema = t.UnionEnum(
  [
    'CERTIFICATE_INVALID',
    'ROLE_INVALID',
    'CERTIFICATE_EXPIRED',
    'CERTIFICATE_BLOCKED',
    'CERTIFICATE_REVOKE',
    'CERTIFICATE_MISSING',
    'SIGNATURE_INVALID',
    'SIGNATURE_MISSING',
    'CORPORATE_ID_INVALID',
    'PSU_CREDENTIALS_INVALID',
    'CONSENT_INVALID',
    'CONSENT_EXPIRED',
    'TOKEN_UNKNOWN',
    'TOKEN_INVALID',
    'TOKEN_EXPIRED',
  ],
  {
    description: 'Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).',
    default: undefined,
  },
)

export const Error401AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode401AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode401AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
  },
)

export const TppMessage401AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error401NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage401AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode401PIISSchema = t.UnionEnum(
  [
    'CERTIFICATE_INVALID',
    'ROLE_INVALID',
    'CERTIFICATE_EXPIRED',
    'CERTIFICATE_BLOCKED',
    'CERTIFICATE_REVOKE',
    'CERTIFICATE_MISSING',
    'SIGNATURE_INVALID',
    'SIGNATURE_MISSING',
    'CORPORATE_ID_INVALID',
    'PSU_CREDENTIALS_INVALID',
    'CONSENT_INVALID',
    'CONSENT_EXPIRED',
    'TOKEN_UNKNOWN',
    'TOKEN_INVALID',
    'TOKEN_EXPIRED',
  ],
  {
    description: 'Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).',
    default: undefined,
  },
)

export const TppMessage401PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error401NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage401PIISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode401PISSchema = t.UnionEnum(
  [
    'CERTIFICATE_INVALID',
    'ROLE_INVALID',
    'CERTIFICATE_EXPIRED',
    'CERTIFICATE_BLOCKED',
    'CERTIFICATE_REVOKE',
    'CERTIFICATE_MISSING',
    'SIGNATURE_INVALID',
    'SIGNATURE_MISSING',
    'CORPORATE_ID_INVALID',
    'PSU_CREDENTIALS_INVALID',
    'CONSENT_INVALID',
    'CONSENT_EXPIRED',
    'TOKEN_UNKNOWN',
    'TOKEN_INVALID',
    'TOKEN_EXPIRED',
    'REQUIRED_KID_MISSING',
  ],
  {
    description: 'Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).',
    default: undefined,
  },
)

export const TppMessage401PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error401NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage401PISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode401SBSSchema = t.UnionEnum(
  [
    'CERTIFICATE_INVALID',
    'ROLE_INVALID',
    'CERTIFICATE_EXPIRED',
    'CERTIFICATE_BLOCKED',
    'CERTIFICATE_REVOKE',
    'CERTIFICATE_MISSING',
    'SIGNATURE_INVALID',
    'SIGNATURE_MISSING',
    'CORPORATE_ID_INVALID',
    'PSU_CREDENTIALS_INVALID',
    'CONSENT_INVALID',
    'CONSENT_EXPIRED',
    'TOKEN_UNKNOWN',
    'TOKEN_INVALID',
    'TOKEN_EXPIRED',
  ],
  {
    description:
      'Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).',
    default: undefined,
  },
)

export const TppMessage401SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error401NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage401SBSSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const Error401PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode401PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode401PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
  },
)

export const Error401PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode401PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode401PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
  },
)

export const Error401SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode401SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode401SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
  },
)

export const MessageCode403AISSchema = t.UnionEnum(
  ['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'],
  {
    description: 'Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).',
    default: undefined,
  },
)

export const Error403AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode403AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode403AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
  },
)

export const TppMessage403AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error403NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage403AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  },
)

export const MessageCode403PIISSchema = t.UnionEnum(
  ['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'],
  {
    description: 'Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).',
    default: undefined,
  },
)

export const TppMessage403PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error403NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage403PIISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  },
)

export const MessageCode403PISSchema = t.UnionEnum(
  ['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED', 'PRODUCT_INVALID'],
  {
    description:
      'Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).',
    default: undefined,
  },
)

export const TppMessage403PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error403NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage403PISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  },
)

export const MessageCode403SBSSchema = t.UnionEnum(
  ['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED'],
  {
    description: 'Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).',
    default: undefined,
  },
)

export const TppMessage403SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error403NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage403SBSSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  },
)

export const Error403PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode403PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode403PIISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
  },
)

export const Error403PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode403PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode403PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
  },
)

export const Error403SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode403SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode403SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
  },
)

export const MessageCode404AISSchema = t.Literal('RESOURCE_UNKNOWN', {
  description: 'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).',
})

export const Error404AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode404AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode404AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
  },
)

export const TppMessage404AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error404NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage404AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  },
)

export const MessageCode404PIISSchema = t.Literal('RESOURCE_UNKNOWN', {
  description: 'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).',
})

export const TppMessage404PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error404NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage404PIISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  },
)

export const MessageCode404PISSchema = t.UnionEnum(['RESOURCE_UNKNOWN', 'PRODUCT_UNKNOWN'], {
  description: 'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).',
  default: undefined,
})

export const TppMessage404PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error404NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage404PISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  },
)

export const MessageCode404SBSSchema = t.Literal('RESOURCE_UNKNOWN', {
  description: 'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
})

export const TppMessage404SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error404NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage404SBSSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  },
)

export const Error404PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode404PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode404PIISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
  },
)

export const Error404PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode404PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode404PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
  },
)

export const Error404SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode404SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode404SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
  },
)

export const MessageCode405AISSchema = t.Literal('SERVICE_INVALID', {
  description: 'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export const Error405AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode405AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode405AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
  },
)

export const TppMessage405AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error405NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage405AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode405PIISSchema = t.Literal('SERVICE_INVALID', {
  description: 'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export const TppMessage405PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error405NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage405PIISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode405PISSchema = t.Literal('SERVICE_INVALID', {
  description:
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export const TppMessage405PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error405NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage405PISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode405PISCANCSchema = t.UnionEnum(
  ['CANCELLATION_INVALID', 'SERVICE_INVALID'],
  {
    description:
      'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
    default: undefined,
  },
)

export const TppMessage405PISCANCSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error405NGPISCANCSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    tppMessages: t.Optional(t.Array(TppMessage405PISCANCSchema)),
  },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const MessageCode405SBSSchema = t.Literal('SERVICE_INVALID', {
  description: 'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export const TppMessage405SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error405NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage405SBSSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  },
)

export const Error405PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode405PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode405PIISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
  },
)

export const Error405PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode405PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode405PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
  },
)

export const Error405PISCANCSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode405PISCANCSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode405PISCANCSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
  },
)

export const Error405SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode405SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode405SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
  },
)

export const MessageCode406AISSchema = t.Literal('REQUESTED_FORMATS_INVALID', {
  description: 'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).',
})

export const Error406AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode406AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode406AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
  },
)

export const TppMessage406AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error406NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage406AISSchema)) },
  {
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
  },
)

export const MessageCode409AISSchema = t.Literal('STATUS_INVALID', {
  description: 'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).',
})

export const Error409AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode409AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode409AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
  },
)

export const TppMessage409AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error409NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage409AISSchema)) },
  {
    example: [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  },
)

export const MessageCode409PIISSchema = t.Literal('STATUS_INVALID', {
  description: 'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).',
})

export const TppMessage409PIISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error409NGPIISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage409PIISSchema)) },
  {
    example: [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  },
)

export const MessageCode409PISSchema = t.Literal('STATUS_INVALID', {
  description: 'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).',
})

export const TppMessage409PISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error409NGPISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage409PISSchema)) },
  {
    example: [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  },
)

export const MessageCode409SBSSchema = t.UnionEnum(['REFERENCE_STATUS_INVALID', 'STATUS_INVALID'], {
  description: 'Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).',
  default: undefined,
})

export const TppMessage409SBSSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error409NGSBSSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage409SBSSchema)) },
  {
    example: [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  },
)

export const Error409PIISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode409PIISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode409PIISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
  },
)

export const Error409PISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode409PISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode409PISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
  },
)

export const Error409SBSSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode409SBSSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode409SBSSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
  },
)

export const MessageCode429AISSchema = t.Literal('ACCESS_EXCEEDED', {
  description: 'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).',
})

export const Error429AISSchema = t.Object(
  {
    _links: t.Optional(LinksAllSchema),
    additionalErrors: t.Optional(
      t.Array(
        t.Object(
          {
            code: MessageCode429AISSchema,
            detail: t.Optional(TppErrorDetailSchema),
            title: t.Optional(TppErrorTitleSchema),
          },
          {
            description:
              'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
          },
        ),
        {
          description:
            'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        },
      ),
    ),
    code: MessageCode429AISSchema,
    detail: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
      }),
    ),
    type: t.String({
      format: 'uri',
      maxLength: 70,
      description:
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    }),
  },
  {
    description:
      'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
  },
)

export const TppMessage429AISSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const Error429NGAISSchema = t.Object(
  { _links: t.Optional(LinksAllSchema), tppMessages: t.Optional(t.Array(TppMessage429AISSchema)) },
  {
    example: [
      {
        category: 'ERROR',
        code: 'ACCESS_EXCEEDED',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
    description:
      'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
  },
)

export const MessageCode2XXSchema = t.Literal('WARNING', {
  description: 'Message codes for HTTP Error codes 2XX.',
})

export const LinksAccountDetailsSchema = t.Object(
  { balances: t.Optional(HrefTypeSchema), transactions: t.Optional(HrefTypeSchema) },
  {
    additionalProperties: HrefTypeSchema,
    description:
      'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  },
)

export const LinksAccountReportSchema = t.Object(
  {
    account: HrefTypeSchema,
    first: t.Optional(HrefTypeSchema),
    last: t.Optional(HrefTypeSchema),
    next: t.Optional(HrefTypeSchema),
    previous: t.Optional(HrefTypeSchema),
  },
  { additionalProperties: HrefTypeSchema },
)

export const LinksAuthorisationConfirmationSchema = t.Object(
  { scaStatus: t.Optional(HrefTypeSchema) },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  },
)

export const LinksCardAccountReportSchema = t.Object(
  {
    card: t.Optional(HrefTypeSchema),
    cardAccount: t.Optional(HrefTypeSchema),
    first: t.Optional(HrefTypeSchema),
    last: t.Optional(HrefTypeSchema),
    next: t.Optional(HrefTypeSchema),
    previous: t.Optional(HrefTypeSchema),
  },
  { additionalProperties: HrefTypeSchema },
)

export const LinksConsentsSchema = t.Object(
  {
    confirmation: t.Optional(HrefTypeSchema),
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    self: t.Optional(HrefTypeSchema),
    startAuthorisation: t.Optional(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: t.Optional(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: t.Optional(HrefTypeSchema),
    status: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  },
)

export const LinksDownloadSchema = t.Object(
  { download: HrefTypeSchema },
  {
    additionalProperties: HrefTypeSchema,
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  },
)

export const LinksGetConsentSchema = t.Object(
  { account: t.Optional(HrefTypeSchema), 'card-account': t.Optional(HrefTypeSchema) },
  {
    additionalProperties: HrefTypeSchema,
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  },
)

export const LinksPaymentInitiationSchema = t.Object(
  {
    confirmation: t.Optional(HrefTypeSchema),
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    self: t.Optional(HrefTypeSchema),
    startAuthorisation: t.Optional(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: t.Optional(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: t.Optional(HrefTypeSchema),
    status: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    example: {
      scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
      self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
    },
    description:
      "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
  },
)

export const LinksPaymentInitiationCancelSchema = t.Object(
  {
    startAuthorisation: t.Optional(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  },
)

export const LinksSelectPsuAuthenticationMethodSchema = t.Object(
  {
    authoriseTransaction: t.Optional(HrefTypeSchema),
    confirmation: t.Optional(HrefTypeSchema),
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    updateAdditionalPsuAuthentication: t.Optional(HrefTypeSchema),
    updatePsuAuthentication: t.Optional(HrefTypeSchema),
    updatePsuIdentification: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  },
)

export const LinksSigningBasketSchema = t.Object(
  {
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    self: t.Optional(HrefTypeSchema),
    startAuthorisation: t.Optional(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: t.Optional(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: t.Optional(HrefTypeSchema),
    status: t.Optional(HrefTypeSchema),
  },
  {
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  },
)

export const LinksStartScaProcessSchema = t.Object(
  {
    authoriseTransaction: t.Optional(HrefTypeSchema),
    confirmation: t.Optional(HrefTypeSchema),
    scaOAuth: t.Optional(HrefTypeSchema),
    scaRedirect: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    selectAuthenticationMethod: t.Optional(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: t.Optional(HrefTypeSchema),
    updatePsuIdentification: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  },
)

export const LinksTransactionDetailsSchema = t.Object(
  { transactionDetails: HrefTypeSchema },
  { additionalProperties: HrefTypeSchema },
)

export const LinksUpdatePsuAuthenticationSchema = t.Object(
  {
    authoriseTransaction: t.Optional(HrefTypeSchema),
    scaStatus: t.Optional(HrefTypeSchema),
    selectAuthenticationMethod: t.Optional(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: t.Optional(HrefTypeSchema),
    updateAdditionalPsuAuthentication: t.Optional(HrefTypeSchema),
  },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  },
)

export const LinksUpdatePsuIdentificationSchema = t.Object(
  { scaStatus: t.Optional(HrefTypeSchema), selectAuthenticationMethod: t.Optional(HrefTypeSchema) },
  {
    additionalProperties: HrefTypeSchema,
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  },
)

export const AdditionalInformationAccessSchema = t.Object(
  {
    ownerName: t.Optional(
      t.Array(AccountReference16CHSchema, {
        description:
          'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
      }),
    ),
    trustedBeneficiaries: t.Optional(
      t.Array(AccountReference16CHSchema, {
        description:
          'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
      }),
    ),
  },
  {
    description:
      'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
  },
)

export const AccountAccessSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(AccountReference16CHSchema, {
        description:
          'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
      }),
    ),
    additionalInformation: t.Optional(AdditionalInformationAccessSchema),
    allPsd2: t.Optional(
      t.UnionEnum(['allAccounts', 'allAccountsWithOwnerName'], {
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        default: undefined,
      }),
    ),
    availableAccounts: t.Optional(
      t.UnionEnum(['allAccounts', 'allAccountsWithOwnerName'], {
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        default: undefined,
      }),
    ),
    availableAccountsWithBalance: t.Optional(
      t.UnionEnum(['allAccounts', 'allAccountsWithOwnerName'], {
        description:
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        default: undefined,
      }),
    ),
    balances: t.Optional(
      t.Array(AccountReference16CHSchema, {
        description:
          'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
      }),
    ),
    restrictedTo: t.Optional(
      t.Array(CashAccountTypeSchema, {
        description:
          'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
      }),
    ),
    transactions: t.Optional(
      t.Array(AccountReference16CHSchema, {
        description:
          'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
      }),
    ),
  },
  { description: 'Requested access services for a consent.\n' },
)

export const BalanceTypeSchema = t.UnionEnum(
  [
    'closingBooked',
    'expected',
    'openingBooked',
    'interimAvailable',
    'interimBooked',
    'forwardAvailable',
    'nonInvoiced',
  ],
  {
    description:
      'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
    default: undefined,
  },
)

export const BalanceSchema = t.Object(
  {
    balanceAmount: AmountSchema,
    balanceType: BalanceTypeSchema,
    creditLimitIncluded: t.Optional(
      t.Boolean({
        example: false,
        description:
          'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
      }),
    ),
    lastChangeDateTime: t.Optional(
      t.Date({
        description:
          'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
      }),
    ),
    lastCommittedTransaction: t.Optional(
      t.String({
        maxLength: 35,
        description:
          '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
      }),
    ),
    referenceDate: t.Optional(t.Date({ description: 'Indicates the date of the balance.' })),
  },
  { description: 'A single balance element.\n' },
)

export const BalanceListSchema = t.Array(BalanceSchema, {
  description:
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
})

export const BbanSchema = t.String({
  pattern: '[a-zA-Z0-9]{1,30}',
  example: 'BARC12345612345678',
  description:
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
})

export const DisplayNameSchema = t.String({
  maxLength: 70,
  description: 'Name of the account as defined by the PSU within online channels.\n',
})

export const MsisdnSchema = t.String({
  maxLength: 35,
  example: '+49 170 1234567',
  description: 'Mobile phone number.',
})

export const OwnerNameSchema = t.String({
  maxLength: 140,
  example: 'John Doe',
  description:
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
})

export const AccountStatusSchema = t.UnionEnum(['enabled', 'deleted', 'blocked'], {
  description:
    'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
  default: undefined,
})

export const AccountDetailsSchema = t.Object(
  {
    _links: t.Optional(LinksAccountDetailsSchema),
    balances: t.Optional(BalanceListSchema),
    bban: t.Optional(BbanSchema),
    bic: t.Optional(BicfiSchema),
    cashAccountType: t.Optional(CashAccountTypeSchema),
    currency: CurrencyCodeSchema,
    details: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
      }),
    ),
    displayName: t.Optional(DisplayNameSchema),
    iban: t.Optional(IbanSchema),
    linkedAccounts: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
      }),
    ),
    msisdn: t.Optional(MsisdnSchema),
    name: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
      }),
    ),
    ownerName: t.Optional(OwnerNameSchema),
    product: t.Optional(
      t.String({
        maxLength: 35,
        description: 'Product name of the bank for this account, proprietary definition.',
      }),
    ),
    resourceId: t.Optional(
      t.String({
        description:
          'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
      }),
    ),
    status: t.Optional(AccountStatusSchema),
    usage: t.Optional(
      t.UnionEnum(['PRIV', 'ORGA'], {
        description:
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
  },
)

export const AccountIdSchema = t.String({
  example: 'qwer3456tzui7890',
  description:
    'This identification is denoting the addressed account, where the transaction has been performed.',
})

export const AccountListSchema = t.Object(
  { accounts: t.Array(AccountDetailsSchema) },
  { description: 'List of accounts with details.\n' },
)

export const AdditionalInformationSchema = t.String({
  maxLength: 500,
  example: 'Some additional transaction related information.',
  description:
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
})

export const DayOfExecutionSchema = t.UnionEnum(
  [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
    '13',
    '14',
    '15',
    '16',
    '17',
    '18',
    '19',
    '20',
    '21',
    '22',
    '23',
    '24',
    '25',
    '26',
    '27',
    '28',
    '29',
    '30',
    '31',
  ],
  {
    description:
      'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
    default: undefined,
  },
)

export const EndDateSchema = t.Date({
  description:
    'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
})

export const ExecutionRuleSchema = t.UnionEnum(['following', 'preceding'], {
  description:
    '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
  default: undefined,
})

export const FrequencyCodeSchema = t.UnionEnum(
  [
    'Daily',
    'Weekly',
    'EveryTwoWeeks',
    'Monthly',
    'EveryTwoMonths',
    'Quarterly',
    'SemiAnnual',
    'Annual',
    'MonthlyVariable',
  ],
  {
    description:
      'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
    default: undefined,
  },
)

export const MonthsOfExecutionSchema = t.Array(
  t.UnionEnum(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], {
    default: undefined,
  }),
  {
    description:
      'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
  },
)

export const StartDateSchema = t.Date({
  description:
    'The first applicable day of execution starting from this date is the first payment.\n',
})

export const StandingOrderDetailsSchema = t.Object(
  {
    dayOfExecution: t.Optional(DayOfExecutionSchema),
    endDate: t.Optional(EndDateSchema),
    executionRule: t.Optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    limitAmount: t.Optional(AmountSchema),
    monthsOfExecution: t.Optional(MonthsOfExecutionSchema),
    multiplicator: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
      }),
    ),
    startDate: StartDateSchema,
    withinAMonthFlag: t.Optional(
      t.Boolean({
        description:
          'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
      }),
    ),
  },
  { description: 'Details of underlying standing orders.\n' },
)

export const AdditionalInformationStructuredSchema = t.Object(
  { standingOrderDetails: StandingOrderDetailsSchema },
  {
    description:
      'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
  },
)

export const BankTransactionCodeSchema = t.String({
  example: 'PMNT-RDDT-ESDD',
  description:
    "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
})

export const BookingDateSchema = t.Date({
  description: 'The date when an entry is posted to an account on the ASPSPs books.\n',
})

export const EntryDetailsSchema = t.Array(EntryDetailsElementSchema, {
  description:
    'Might be used by the ASPSP to transport details about transactions within a batch.\n',
})

export const EntryReferenceSchema = t.String({
  maxLength: 35,
  description:
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
})

export const ProprietaryBankTransactionCodeSchema = t.String({
  maxLength: 35,
  description:
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
})

export const RemittanceInformationStructuredMax140Schema = t.String({
  maxLength: 140,
  description: 'Structured remittance information Max\n',
})

export const TransactionIdSchema = t.String({
  example: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
  description:
    'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
})

export const TransactionsSchema = t.Object(
  {
    _links: t.Optional(LinksTransactionDetailsSchema),
    additionalInformation: t.Optional(AdditionalInformationSchema),
    additionalInformationStructured: t.Optional(AdditionalInformationStructuredSchema),
    balanceAfterTransaction: t.Optional(BalanceSchema),
    bankTransactionCode: t.Optional(BankTransactionCodeSchema),
    batchIndicator: t.Optional(
      t.Boolean({
        description: 'If this indicator equals true, then the related entry is a batch entry.\n',
      }),
    ),
    batchNumberOfTransactions: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Shall be used if and only if the batchIndicator is contained and equals true.\n',
      }),
    ),
    bookingDate: t.Optional(BookingDateSchema),
    checkId: t.Optional(t.String({ maxLength: 35, description: 'Identification of a Cheque.' })),
    creditorAccount: t.Optional(AccountReference16CHSchema),
    creditorAgent: t.Optional(BicfiSchema),
    creditorId: t.Optional(CreditorIdSchema),
    creditorName: t.Optional(CreditorNameSchema),
    currencyExchange: t.Optional(ReportExchangeRateListSchema),
    debtorAccount: t.Optional(AccountReference16CHSchema),
    debtorAgent: t.Optional(BicfiSchema),
    debtorName: t.Optional(DebtorNameSchema),
    endToEndId: t.Optional(t.String({ maxLength: 35, description: 'Unique end to end identity.' })),
    entryDetails: t.Optional(EntryDetailsSchema),
    entryReference: t.Optional(EntryReferenceSchema),
    mandateId: t.Optional(
      t.String({
        maxLength: 35,
        description: 'Identification of Mandates, e.g. a SEPA Mandate ID.',
      }),
    ),
    proprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeSchema),
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredMax140Schema),
    remittanceInformationStructuredArray: t.Optional(RemittanceInformationStructuredArraySchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: t.Optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    transactionAmount: AmountSchema,
    transactionId: t.Optional(TransactionIdSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
    valueDate: t.Optional(
      t.Date({
        description:
          'The Date at which assets become available to the account owner in case of a credit.',
      }),
    ),
  },
  { description: 'Transaction details.' },
)

export const TransactionListSchema = t.Array(TransactionsSchema, {
  description: 'Array of transaction details.',
})

export const AccountReportSchema = t.Object(
  {
    _links: LinksAccountReportSchema,
    booked: t.Optional(TransactionListSchema),
    information: t.Optional(TransactionListSchema),
    pending: t.Optional(TransactionListSchema),
  },
  {
    description:
      'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
  },
)

export const CountryCodeSchema = t.String({
  pattern: '[A-Z]{2}',
  example: 'SE',
  description: 'ISO 3166 ALPHA2 country code.',
})

export const AddressSchema = t.Object(
  {
    buildingNumber: t.Optional(t.String()),
    country: CountryCodeSchema,
    postCode: t.Optional(t.String()),
    streetName: t.Optional(t.String({ maxLength: 70 })),
    townName: t.Optional(t.String()),
  },
  {
    example: {
      buildingnNumber: '89',
      country: 'FR',
      postCode: '75000',
      streetName: 'rue blue',
      townName: 'Paris',
    },
  },
)

export const AuthenticationMethodIdSchema = t.String({
  maxLength: 35,
  example: 'myAuthenticationID',
  description:
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
})

export const AuthenticationTypeSchema = t.UnionEnum(
  ['SMS_OTP', 'CHIP_OTP', 'PHOTO_OTP', 'PUSH_OTP', 'SMTP_OTP'],
  {
    description:
      "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
    default: undefined,
  },
)

export const AuthenticationObjectSchema = t.Object(
  {
    authenticationMethodId: AuthenticationMethodIdSchema,
    authenticationType: AuthenticationTypeSchema,
    authenticationVersion: t.Optional(
      t.String({
        description:
          'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
      }),
    ),
    explanation: t.Optional(
      t.String({
        example: 'Detailed information about the SCA method for the PSU.',
        description: 'Detailed information about the SCA method for the PSU.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'SMS OTP on phone +49160 xxxxx 28',
        description:
          'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
      }),
    ),
  },
  { description: 'Authentication object.\n' },
)

export const AuthorisationConfirmationSchema = t.Object(
  {
    confirmationCode: t.String({
      description: 'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
    }),
  },
  { description: 'Content of the body of an authorisation confirmation request\n' },
)

export const PsuMessageTextSchema = t.String({
  maxLength: 500,
  description: 'Text to be displayed to the PSU.',
})

export const ScaStatusAuthorisationConfirmationSchema = t.UnionEnum(['finalised', 'failed'], {
  description:
    "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
  default: undefined,
})

export const AuthorisationConfirmationResponseSchema = t.Object(
  {
    _links: LinksAuthorisationConfirmationSchema,
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaStatus: ScaStatusAuthorisationConfirmationSchema,
  },
  { description: 'Body of the JSON response for an authorisation confirmation request.' },
)

export const AuthorisationIdSchema = t.String({
  example: '123auth456',
  description: 'Resource identification of the related SCA.',
})

export const AuthorisationsListSchema = t.Array(AuthorisationIdSchema, {
  description: 'An array of all authorisationIds.',
})

export const AuthorisationsSchema = t.Object(
  { authorisationIds: AuthorisationsListSchema },
  { description: 'An array of all authorisationIds.' },
)

export const AuthorizationSchema = t.String({
  description: 'Authorization by OAuth2 based Protocol.\n',
})

export const BasketIdSchema = t.String({
  example: '1234-basket-567',
  description: 'Resource identification of the generated signing basket resource.',
})

export const BatchBookingPreferredSchema = t.Boolean({
  example: false,
  description:
    "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
})

export const ChargeBearerSchema = t.UnionEnum(['DEBT', 'CRED', 'SHAR', 'SLEV'], {
  description: 'Charge Bearer. ChargeBearerType1Code from ISO20022.',
  default: undefined,
})

export const PostalAddress6CHSchema = t.Object(
  {
    addressLine1: t.Optional(t.String({ maxLength: 70 })),
    addressLine2: t.Optional(t.String({ maxLength: 70 })),
    buildingNumber: t.Optional(t.String({ maxLength: 16 })),
    country: t.Optional(CountryCodeSchema),
    postCode: t.Optional(t.String({ maxLength: 16 })),
    streetName: t.Optional(t.String({ maxLength: 70 })),
    townName: t.Optional(t.String({ maxLength: 35 })),
  },
  {
    description:
      'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
  },
)

export const InstitutionalIdentification2Schema = t.Object(
  {
    clearingSystemIdCode: t.String({ minLength: 1, maxLength: 5 }),
    clearingSystemMemberId: t.String({ maxLength: 35 }),
  },
  {
    description:
      'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
  },
)

export const CreditorAgent7CHSchema = t.Object(
  {
    address: t.Optional(PostalAddress6CHSchema),
    bic: t.Optional(BicfiSchema),
    iid: t.Optional(InstitutionalIdentification2Schema),
    name: t.Optional(t.String({ maxLength: 35 })),
  },
  {
    description:
      'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
  },
)

export const CreditorAgentNameSchema = t.String({
  maxLength: 35,
  example: 'Creditor Id 1234',
  description: 'Creditor agent name.',
})

export const CreditorNameAndAddressSchema = t.String({
  maxLength: 140,
  example: 'Max Masters, Main Street 1, 12345 City, Example Country',
  description: 'Creditor Name and Address in a free text field.',
})

export const DebtorIdSchema = t.String({
  maxLength: 35,
  example: 'Debtor Id 1234',
  description: 'Debtor Id.',
})

export const ExchangeRateInformation1Schema = t.Object(
  {
    contractIdentification: t.Optional(t.String({ maxLength: 35 })),
    exchangeRate: t.Optional(t.String()),
    rateType: t.Optional(t.UnionEnum(['SPOT', 'SALE', 'AGRD'], { default: undefined })),
  },
  { description: 'as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1' },
)

export const ExternalServiceLevel1CodeSchema = t.UnionEnum(['SEPA', 'PRPT', 'SDVA', 'URGP'], {
  description:
    'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
  default: undefined,
})

export const PaymentInitiationBulkElementJsonSchema = t.Object(
  {
    chargeBearer: t.Optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: t.Optional(AddressSchema),
    creditorAgent: t.Optional(CreditorAgent7CHSchema),
    creditorAgentName: t.Optional(CreditorAgentNameSchema),
    creditorId: t.Optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: t.Optional(CreditorNameAndAddressSchema),
    debtorId: t.Optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endToEndIdentification: t.String({ maxLength: 35 }),
    equivalentAmount: t.Optional(AmountSchema),
    exchangeRateInformation: t.Optional(ExchangeRateInformation1Schema),
    instructedAmount: t.Optional(AmountSchema),
    intermediaryAgent: t.Optional(BicfiSchema),
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    serviceLevel: t.Optional(ExternalServiceLevel1CodeSchema),
    transactionCurrency: t.Optional(CurrencyCodeSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
  },
  {
    description:
      'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  },
)

export const TransactionStatusSchema = t.UnionEnum(
  [
    'ACCC',
    'ACCP',
    'ACSC',
    'ACSP',
    'ACTC',
    'ACWC',
    'ACWP',
    'RCVD',
    'PDNG',
    'RJCT',
    'CANC',
    'ACFC',
    'PATC',
    'PART',
  ],
  {
    example: 'ACCP',
    description:
      "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
    default: undefined,
  },
)

export const BulkPaymentInitiationWithStatusResponseSchema = t.Object(
  {
    acceptorTransactionDateTime: t.Optional(t.Date()),
    batchBookingPreferred: t.Optional(BatchBookingPreferredSchema),
    debtorAccount: AccountReference16CHSchema,
    paymentInformationId: t.Optional(t.String({ maxLength: 35 })),
    payments: t.Array(PaymentInitiationBulkElementJsonSchema, {
      description:
        'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    }),
    requestedExecutionDate: t.Optional(t.Date()),
    transactionStatus: t.Optional(TransactionStatusSchema),
  },
  {
    description:
      'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
  },
)

export const DebtorAgent7CHSchema = t.Object(
  { bic: t.Optional(BicfiSchema), iid: t.Optional(InstitutionalIdentification2Schema) },
  {
    description:
      'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
  },
)

export const BulkPaymentInitiationJsonSchema = t.Object(
  {
    batchBookingPreferred: t.Optional(BatchBookingPreferredSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: DebtorAgent7CHSchema,
    payments: t.Array(PaymentInitiationBulkElementJsonSchema, {
      description:
        'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    }),
    requestedExecutionDate: t.Optional(t.Date()),
    requestedExecutionTime: t.Optional(t.Date()),
  },
  {
    description:
      'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
  },
)

export const Camt052Schema = t.String({ description: 'camt.052 XML message.\n' })

export const Camt053Schema = t.String({
  example: { $ref: '#/components/examples/camt.053_simple_xml' },
  description: 'camt.053 XML message.\n',
})

export const Camt054Schema = t.String({ description: 'camt.054 XML message.\n' })

export const CardAcceptorPhoneSchema = t.String({
  pattern: '\\+[0-9]{1,3}\\-[0-9()+\\-]{1,30}',
  description:
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
})

export const DebitAccountingSchema = t.Boolean({
  description:
    'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
})

export const MaskedPanSchema = t.String({
  maxLength: 35,
  example: '123456xxxxxx1234',
  description: 'Masked Primary Account Number.\n',
})

export const CardAccountDetailsSchema = t.Object(
  {
    _links: t.Optional(LinksAccountDetailsSchema),
    balances: t.Optional(BalanceListSchema),
    creditLimit: t.Optional(AmountSchema),
    currency: CurrencyCodeSchema,
    debitAccounting: t.Optional(DebitAccountingSchema),
    details: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
      }),
    ),
    displayName: t.Optional(DisplayNameSchema),
    maskedPan: MaskedPanSchema,
    name: t.Optional(
      t.String({
        maxLength: 70,
        description:
          'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
      }),
    ),
    ownerName: t.Optional(OwnerNameSchema),
    product: t.Optional(
      t.String({
        maxLength: 35,
        description: 'Product Name of the Bank for this account, proprietary definition.\n',
      }),
    ),
    resourceId: t.Optional(
      t.String({
        description:
          'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
      }),
    ),
    status: t.Optional(AccountStatusSchema),
    usage: t.Optional(
      t.UnionEnum(['PRIV', 'ORGA'], {
        description:
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
        default: undefined,
      }),
    ),
  },
  { description: 'Card account details.\n' },
)

export const CardAccountListSchema = t.Object(
  { cardAccounts: t.Array(CardAccountDetailsSchema) },
  { description: 'List of card accounts with details.\n' },
)

export const CardTransactionIdSchema = t.String({
  maxLength: 35,
  description: 'Unique end to end identity.',
})

export const MerchantCategoryCodeSchema = t.String({
  minLength: 4,
  maxLength: 4,
  description: 'Merchant category code.',
})

export const TerminalIdSchema = t.String({
  maxLength: 35,
  description: 'Identification of the Terminal, where the card has been used.',
})

export const TransactionDateSchema = t.Date({ description: 'Date of the actual card transaction.' })

export const CardTransactionSchema = t.Object(
  {
    acceptorTransactionDateTime: t.Optional(
      t.Date({
        description: 'Timestamp of the actual card transaction within the acceptance system',
      }),
    ),
    bookingDate: t.Optional(BookingDateSchema),
    cardAcceptorAddress: t.Optional(AddressSchema),
    cardAcceptorId: t.Optional(t.String({ maxLength: 35 })),
    cardAcceptorPhone: t.Optional(CardAcceptorPhoneSchema),
    cardTransactionId: t.Optional(CardTransactionIdSchema),
    currencyExchange: t.Optional(ReportExchangeRateListSchema),
    invoiced: t.Optional(t.Boolean()),
    markupFee: t.Optional(AmountSchema),
    markupFeePercentage: t.Optional(t.String({ example: '0.3' })),
    maskedPAN: t.Optional(MaskedPanSchema),
    merchantCategoryCode: t.Optional(MerchantCategoryCodeSchema),
    originalAmount: t.Optional(AmountSchema),
    proprietaryBankTransactionCode: t.Optional(ProprietaryBankTransactionCodeSchema),
    terminalId: t.Optional(TerminalIdSchema),
    transactionAmount: AmountSchema,
    transactionDate: t.Optional(TransactionDateSchema),
    transactionDetails: t.Optional(t.String({ maxLength: 140 })),
  },
  { description: 'Card transaction information.' },
)

export const CardTransactionListSchema = t.Array(CardTransactionSchema, {
  description: 'Array of transaction details.',
})

export const CardAccountReportSchema = t.Object(
  {
    _links: LinksCardAccountReportSchema,
    booked: CardTransactionListSchema,
    pending: t.Optional(CardTransactionListSchema),
  },
  {
    description:
      'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
  },
)

export const CardAccountsTransactionsResponse200Schema = t.Object(
  {
    _links: t.Optional(LinksDownloadSchema),
    balances: t.Optional(BalanceListSchema),
    cardAccount: t.Optional(AccountReference16CHSchema),
    cardTransactions: t.Optional(CardAccountReportSchema),
    debitAccounting: t.Optional(DebitAccountingSchema),
  },
  {
    description:
      'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
  },
)

export const ChallengeDataSchema = t.Object(
  {
    additionalInformation: t.Optional(
      t.String({
        description:
          'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
      }),
    ),
    data: t.Optional(
      t.Array(t.String(), { description: 'A collection of strings as challenge data.' }),
    ),
    image: t.Optional(
      t.String({
        format: 'byte',
        description:
          'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
      }),
    ),
    imageLink: t.Optional(
      t.String({
        description: 'A link where the ASPSP will provides the challenge image for the TPP.',
      }),
    ),
    otpFormat: t.Optional(
      t.UnionEnum(['characters', 'integer'], {
        description:
          'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
        default: undefined,
      }),
    ),
    otpMaxLength: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximal length for the OTP to be typed in by the PSU.',
      }),
    ),
  },
  {
    description:
      "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
  },
)

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export const CombinedServiceIndicatorSchema = t.Boolean({
  example: false,
  description:
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
})

export const ConfirmationOfFundsSchema = t.Object(
  {
    account: AccountReference16CHSchema,
    cardNumber: t.Optional(
      t.String({
        maxLength: 35,
        description:
          'Card Number of the card issued by the PIISP.\nShould be delivered if available.\n',
      }),
    ),
    instructedAmount: AmountSchema,
    payee: t.Optional(t.String({ maxLength: 70, description: 'Name payee.' })),
  },
  {
    description:
      'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
  },
)

export const ConsentIdSchema = t.String({
  description:
    'ID of the corresponding consent object as returned by an account information consent request.\n',
})

export const ConsentIdListSchema = t.Array(ConsentIdSchema, {
  minItems: 1,
  description: 'A list of consentIds.',
})

export const ConsentStatusSchema = t.UnionEnum(
  [
    'received',
    'rejected',
    'valid',
    'revokedByPsu',
    'expired',
    'terminatedByTpp',
    'partiallyAuthorised',
  ],
  {
    description:
      "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
    default: undefined,
  },
)

export const FrequencyPerDaySchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  example: 4,
  description:
    'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
})

export const LastActionDateSchema = t.Date({
  example: '2018-07-01',
  description:
    'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
})

export const RecurringIndicatorSchema = t.Boolean({
  example: false,
  description:
    '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
})

export const ValidUntilSchema = t.Date({
  example: '2020-12-31',
  description:
    'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
})

export const ConsentInformationResponse200JsonSchema = t.Object(
  {
    _links: t.Optional(LinksGetConsentSchema),
    access: AccountAccessSchema,
    consentStatus: ConsentStatusSchema,
    frequencyPerDay: FrequencyPerDaySchema,
    lastActionDate: LastActionDateSchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  },
  { description: 'Body of the JSON response for a successfull get consent request.' },
)

export const ConsentStatusResponse200Schema = t.Object(
  { consentStatus: ConsentStatusSchema, psuMessage: t.Optional(PsuMessageTextSchema) },
  { description: 'Body of the JSON response for a successful get status request for a consent.' },
)

export const ConsentsSchema = t.Object(
  {
    access: AccountAccessSchema,
    combinedServiceIndicator: t.Boolean({
      example: false,
      description:
        'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
    }),
    frequencyPerDay: FrequencyPerDaySchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  },
  { description: 'Content of the body of a consent request.\n' },
)

export const ScaMethodsSchema = t.Array(AuthenticationObjectSchema, {
  description:
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
})

export const ConsentsResponse201Schema = t.Object(
  {
    _links: LinksConsentsSchema,
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    consentId: ConsentIdSchema,
    consentStatus: ConsentStatusSchema,
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
  },
  { description: 'Body of the JSON response for a successful consent request.' },
)

export const FundsAvailableSchema = t.Boolean({
  description:
    'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
})

export const Mt940Schema = t.String({ description: 'Data MT940 format in a text structure.\n' })

export const Mt942Schema = t.String({ description: 'Data MT942 format in a text structure.\n' })

export const PanSchema = t.String({
  maxLength: 35,
  example: '5409050000000000',
  description: 'Primary Account Number according to ISO/IEC 7812.\n',
})

export const PaymentIdSchema = t.String({
  example: '1234-wertiq-983',
  description: 'Resource identification of the generated payment initiation resource.',
})

export const PaymentIdListSchema = t.Array(PaymentIdSchema, {
  minItems: 1,
  description: 'A list of paymentIds.',
})

export const TppMessage2XXSchema = t.Object({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  path: t.Optional(t.String()),
  text: t.Optional(TppMessageTextSchema),
})

export const TransactionFeeIndicatorSchema = t.Boolean({
  description:
    "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
})

export const PaymentInitationRequestResponse201Schema = t.Object(
  {
    _links: LinksPaymentInitiationSchema,
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    currencyConversionFee: t.Optional(AmountSchema),
    estimatedInterbankSettlementAmount: t.Optional(AmountSchema),
    estimatedTotalAmount: t.Optional(AmountSchema),
    paymentId: PaymentIdSchema,
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    tppMessages: t.Optional(t.Array(TppMessage2XXSchema)),
    transactionFeeIndicator: t.Optional(TransactionFeeIndicatorSchema),
    transactionFees: t.Optional(AmountSchema),
    transactionStatus: TransactionStatusSchema,
  },
  { description: 'Body of the response for a successful payment initiation request.' },
)

export const PaymentInitiationCancelResponse202Schema = t.Object(
  {
    _links: t.Optional(LinksPaymentInitiationCancelSchema),
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    transactionStatus: TransactionStatusSchema,
  },
  { description: 'Body of the response for a successful cancel payment request.' },
)

export const PaymentInitiationCrossBorderPain001Schema = t.String({
  description:
    'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
})

export const PaymentInitiationSctInstPain001Schema = t.String({
  description: 'A pain.001 structure corresponding to the SCT INST schema.\n',
})

export const PaymentInitiationSctPain001Schema = t.String({
  example:
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03"> <CstmrCdtTrfInitn> <GrpHdr> <MsgId>MIPI-123456789RI-123456789</MsgId> <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <InitgPty> <Nm>PaymentInitiator</Nm> <Id><OrgId><Othr><Id>DE10000000012</Id> <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id> </InitgPty> </GrpHdr> <PmtInf> <PmtInfId>BIPI-123456789RI-123456789</PmtInfId> <PmtMtd>TRF</PmtMtd> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf> <ReqdExctnDt>2017-02-15</ReqdExctnDt> <Dbtr><Nm>PSU Name</Nm></Dbtr> <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct> <ChrgBr>SLEV</ChrgBr> <CdtTrfTxInf> <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId> <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt> <Cdtr><Nm>Merchant123</Nm></Cdtr> <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct> <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf> </CdtTrfTxInf> </PmtInf> </CstmrCdtTrfInitn> </Document>',
  description:
    'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
})

export const PaymentInitiationStatusResponse200JsonSchema = t.Object(
  {
    fundsAvailable: t.Optional(FundsAvailableSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    transactionStatus: TransactionStatusSchema,
  },
  {
    description:
      'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
  },
)

export const PaymentInitiationStatusResponse200XmlSchema = t.String({
  description:
    'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
})

export const PaymentInitiationSwissSixPain001Schema = t.String({
  description: 'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
})

export const PaymentInitiationTarget2Pain001Schema = t.String({
  description:
    'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
})

export const PaymentInitiationWithStatusResponseSchema = t.Object(
  {
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: t.Optional(AddressSchema),
    creditorAgent: t.Optional(CreditorAgent7CHSchema),
    creditorName: CreditorNameSchema,
    debtorAccount: AccountReference16CHSchema,
    endToEndIdentification: t.Optional(t.String({ maxLength: 35 })),
    instructedAmount: AmountSchema,
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: t.Optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    requestedExecutionDate: t.Optional(t.Date()),
    requestedExecutionTime: t.Optional(t.Date()),
    transactionStatus: t.Optional(TransactionStatusSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
  },
  {
    description:
      'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
  },
)

export const PaymentInitiationJsonSchema = t.Object(
  {
    chargeBearer: t.Optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: t.Optional(AddressSchema),
    creditorAgent: t.Optional(CreditorAgent7CHSchema),
    creditorAgentName: t.Optional(CreditorAgentNameSchema),
    creditorId: t.Optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: t.Optional(CreditorNameAndAddressSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: t.Optional(DebtorAgent7CHSchema),
    debtorId: t.Optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endToEndIdentification: t.String({ maxLength: 35 }),
    equivalentAmount: t.Optional(AmountSchema),
    exchangeRateInformation: t.Optional(ExchangeRateInformation1Schema),
    instructedAmount: t.Optional(AmountSchema),
    intermediaryAgent: t.Optional(BicfiSchema),
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    requestedExecutionDate: t.Date(),
    serviceLevel: t.Optional(ExternalServiceLevel1CodeSchema),
    transactionCurrency: t.Optional(CurrencyCodeSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
  },
  {
    description:
      'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  },
)

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = t.Object(
  {
    dayOfExecution: t.Optional(DayOfExecutionSchema),
    endDate: t.Optional(EndDateSchema),
    executionRule: t.Optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    startDate: StartDateSchema,
  },
  {
    description:
      'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
  },
)

export const PeriodicPaymentInitiationMultipartBodySchema = t.Object(
  {
    json_standingorderType: t.Optional(
      PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
    ),
    xml_sct: t.Optional(
      t.Union([
        PaymentInitiationSctPain001Schema,
        PaymentInitiationSctInstPain001Schema,
        PaymentInitiationTarget2Pain001Schema,
        PaymentInitiationCrossBorderPain001Schema,
        PaymentInitiationSwissSixPain001Schema,
      ]),
    ),
  },
  {
    description:
      'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
  },
)

export const PeriodicPaymentInitiationWithStatusResponseSchema = t.Object(
  {
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: t.Optional(AddressSchema),
    creditorAgent: t.Optional(CreditorAgent7CHSchema),
    creditorName: CreditorNameSchema,
    dayOfExecution: t.Optional(DayOfExecutionSchema),
    debtorAccount: AccountReference16CHSchema,
    endDate: t.Optional(EndDateSchema),
    endToEndIdentification: t.Optional(t.String({ maxLength: 35 })),
    executionRule: t.Optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    instructedAmount: AmountSchema,
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: t.Optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    requestedExecutionDate: t.Optional(t.Date()),
    requestedExecutionTime: t.Optional(t.Date()),
    startDate: StartDateSchema,
    transactionStatus: t.Optional(TransactionStatusSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
  },
  {
    description:
      'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
  },
)

export const PeriodicPaymentInitiationJsonSchema = t.Object(
  {
    chargeBearer: t.Optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: t.Optional(AddressSchema),
    creditorAgent: t.Optional(CreditorAgent7CHSchema),
    creditorAgentName: t.Optional(CreditorAgentNameSchema),
    creditorId: t.Optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: t.Optional(CreditorNameAndAddressSchema),
    dayOfExecution: t.Optional(DayOfExecutionSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: t.Optional(DebtorAgent7CHSchema),
    debtorId: t.Optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endDate: t.Optional(EndDateSchema),
    endToEndIdentification: t.String({ maxLength: 35 }),
    equivalentAmount: t.Optional(AmountSchema),
    exchangeRateInformation: t.Optional(ExchangeRateInformation1Schema),
    executionRule: t.Optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    instructedAmount: t.Optional(AmountSchema),
    intermediaryAgent: t.Optional(BicfiSchema),
    purposeCode: t.Optional(PurposeCodeSchema),
    remittanceInformationStructured: t.Optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: t.Optional(RemittanceInformationUnstructuredSchema),
    serviceLevel: t.Optional(ExternalServiceLevel1CodeSchema),
    startDate: StartDateSchema,
    transactionCurrency: t.Optional(CurrencyCodeSchema),
    ultimateCreditor: t.Optional(UltimateCreditorSchema),
    ultimateDebtor: t.Optional(UltimateDebtorSchema),
  },
  {
    description:
      'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  },
)

export const PsuDataSchema = t.Object(
  {
    additionalEncryptedPassword: t.Optional(
      t.String({ description: 'Additional encrypted password.' }),
    ),
    additionalPassword: t.Optional(t.String({ description: 'Additional password in plaintext.' })),
    encryptedPassword: t.Optional(t.String({ description: 'Encrypted password.' })),
    password: t.Optional(t.String({ description: 'Password.' })),
  },
  { minProperties: 1, description: 'PSU Data for Update PSU authentication.' },
)

export const ReadAccountBalanceResponse200Schema = t.Object(
  { account: t.Optional(AccountReference16CHSchema), balances: BalanceListSchema },
  { description: 'Body of the response for a successful read balance for an account request.' },
)

export const ReadCardAccountBalanceResponse200Schema = t.Object(
  {
    balances: BalanceListSchema,
    cardAccount: t.Optional(AccountReference16CHSchema),
    debitAccounting: t.Optional(DebitAccountingSchema),
  },
  { description: 'Body of the response for a successful read balance for a card account request.' },
)

export const ScaAuthenticationDataSchema = t.String({
  description:
    'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
})

export const ScaStatusSchema = t.UnionEnum(
  [
    'received',
    'psuIdentified',
    'psuAuthenticated',
    'scaMethodSelected',
    'started',
    'unconfirmed',
    'finalised',
    'failed',
    'exempted',
  ],
  {
    example: 'psuAuthenticated',
    description:
      "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
    default: undefined,
  },
)

export const TrustedBeneficiaryFlagSchema = t.Boolean({
  example: false,
  description:
    'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
})

export const ScaStatusResponseSchema = t.Object(
  {
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaStatus: ScaStatusSchema,
    trustedBeneficiaryFlag: t.Optional(TrustedBeneficiaryFlagSchema),
  },
  { description: 'Body of the JSON response with SCA Status.' },
)

export const SelectPsuAuthenticationMethodSchema = t.Object(
  { authenticationMethodId: AuthenticationMethodIdSchema },
  { description: 'Content of the body of a Select PSU authentication method request\n' },
)

export const SelectPsuAuthenticationMethodResponseSchema = t.Object(
  {
    _links: t.Optional(LinksSelectPsuAuthenticationMethodSchema),
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    currencyConversionFees: t.Optional(AmountSchema),
    estimatedInterbankSettlementAmount: t.Optional(AmountSchema),
    estimatedTotalAmount: t.Optional(AmountSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: t.Optional(AmountSchema),
  },
  {
    description:
      'Body of the JSON response for a successful select PSU authentication method request.',
  },
)

export const SigningBasketSchema = t.Object(
  { consentIds: t.Optional(ConsentIdListSchema), paymentIds: t.Optional(PaymentIdListSchema) },
  {
    description:
      'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
  },
)

export const TransactionStatusSBSSchema = t.UnionEnum(
  ['ACSC', 'ACTC', 'PATC', 'RCVD', 'RJCT', 'CANC'],
  {
    example: 'RCVD',
    description:
      "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
    default: undefined,
  },
)

export const SigningBasketResponse200Schema = t.Object(
  {
    _links: t.Optional(LinksSigningBasketSchema),
    consents: t.Optional(ConsentIdListSchema),
    payments: t.Optional(PaymentIdListSchema),
    transactionStatus: TransactionStatusSBSSchema,
  },
  {
    description:
      "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
  },
)

export const SigningBasketResponse201Schema = t.Object(
  {
    _links: LinksSigningBasketSchema,
    basketId: BasketIdSchema,
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    tppMessages: t.Optional(t.Array(TppMessage2XXSchema)),
    transactionStatus: TransactionStatusSBSSchema,
  },
  { description: 'Body of the JSON response for a successful create signing basket request.' },
)

export const SigningBasketStatusResponse200Schema = t.Object({
  transactionStatus: TransactionStatusSBSSchema,
})

export const StartScaprocessResponseSchema = t.Object(
  {
    _links: LinksStartScaProcessSchema,
    authorisationId: AuthorisationIdSchema,
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
  },
  { description: 'Body of the JSON response for a Start SCA authorisation request.' },
)

export const TransactionAuthorisationSchema = t.Object(
  { scaAuthenticationData: ScaAuthenticationDataSchema },
  { description: 'Content of the body of a transaction authorisation request\n' },
)

export const TransactionDetailsBodySchema = t.Object(
  { transactionDetails: TransactionsSchema },
  { description: 'Transaction details.' },
)

export const TransactionsResponse200JsonSchema = t.Object(
  {
    _links: t.Optional(LinksDownloadSchema),
    account: t.Optional(AccountReference16CHSchema),
    balances: t.Optional(BalanceListSchema),
    transactions: t.Optional(AccountReportSchema),
  },
  {
    description:
      'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
  },
)

export const UpdatePsuAuthenticationSchema = t.Object(
  { psuData: PsuDataSchema },
  {
    description:
      'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
  },
)

export const UpdatePsuAuthenticationResponseSchema = t.Object(
  {
    _links: t.Optional(LinksUpdatePsuAuthenticationSchema),
    authorisationId: t.Optional(AuthorisationIdSchema),
    challengeData: t.Optional(ChallengeDataSchema),
    chosenScaMethod: t.Optional(AuthenticationObjectSchema),
    currencyConversionFees: t.Optional(AmountSchema),
    estimatedInterbankSettlementAmount: t.Optional(AmountSchema),
    estimatedTotalAmount: t.Optional(AmountSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: t.Optional(AmountSchema),
  },
  { description: 'Body of the JSON response for a successful update PSU authentication request.' },
)

export const UpdatePsuIdenticationResponseSchema = t.Object(
  {
    _links: LinksUpdatePsuIdentificationSchema,
    currencyConversionFees: t.Optional(AmountSchema),
    estimatedInterbankSettlementAmount: t.Optional(AmountSchema),
    estimatedTotalAmount: t.Optional(AmountSchema),
    psuMessage: t.Optional(PsuMessageTextSchema),
    scaMethods: t.Optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: t.Optional(AmountSchema),
  },
  { description: 'Body of the JSON response for a successful update PSU identification request.' },
)

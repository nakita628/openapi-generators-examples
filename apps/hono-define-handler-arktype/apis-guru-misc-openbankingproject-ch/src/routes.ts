import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CashAccountTypeSchema = type('string').describe(
  'ExternalCashAccountType1Code from ISO 20022.\n',
)

export type CashAccountType = typeof CashAccountTypeSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/[A-Z]{3}/)
  .describe('ISO 4217 Alpha 3 currency code.\n')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const IbanSchema = type('string')
  .and(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/)
  .describe('IBAN of an account.')

export type Iban = typeof IbanSchema.infer

export const OtherAccountIdentification1CHSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
  )

export type OtherAccountIdentification1CH = typeof OtherAccountIdentification1CHSchema.infer

export const AccountReference16CHSchema = type({
  'cashAccountType?': CashAccountTypeSchema,
  'currency?': CurrencyCodeSchema,
  'iban?': IbanSchema,
  'otherAccountIdentification?': OtherAccountIdentification1CHSchema,
}).describe(
  'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
)

export type AccountReference16CH = typeof AccountReference16CHSchema.infer

export const BicfiSchema = type('string')
  .and(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/)
  .describe('BICFI\n')

export type Bicfi = typeof BicfiSchema.infer

export const CreditorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identification of Creditors, e.g. a SEPA Creditor ID.')

export type CreditorId = typeof CreditorIdSchema.infer

export const CreditorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Creditor name.')

export type CreditorName = typeof CreditorNameSchema.infer

export const ReportExchangeRateSchema = type({
  'contractIdentification?': 'string',
  exchangeRate: 'string',
  quotationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  sourceCurrency: CurrencyCodeSchema,
  targetCurrency: CurrencyCodeSchema,
  unitCurrency: 'string',
}).describe('Exchange Rate.')

export type ReportExchangeRate = typeof ReportExchangeRateSchema.infer

export const ReportExchangeRateListSchema = type(ReportExchangeRateSchema)
  .array()
  .describe('Array of exchange rates.')

export type ReportExchangeRateList = typeof ReportExchangeRateListSchema.infer

export const DebtorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Debtor name.')

export type DebtorName = typeof DebtorNameSchema.infer

export const PurposeCodeSchema = type("'SALA' | 'PENS'").describe(
  'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
)

export type PurposeCode = typeof PurposeCodeSchema.infer

export const RemittanceInformationStructuredSchema = type({
  'SCORorQRRorIPI?': "'SCOR' | 'QRR' | 'IPI'",
  'additionalRemittanceInformation?': type('string').narrow(
    (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
  ),
  reference: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'referenceIssuer?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'referenceType?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe('Structured remittance information.\n')

export type RemittanceInformationStructured = typeof RemittanceInformationStructuredSchema.infer

export const RemittanceInformationStructuredArraySchema = type(
  RemittanceInformationStructuredSchema,
)
  .array()
  .describe('Array of structured remittance information.\n')

export type RemittanceInformationStructuredArray =
  typeof RemittanceInformationStructuredArraySchema.infer

export const RemittanceInformationUnstructuredSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Unstructured remittance information.\n')

export type RemittanceInformationUnstructured = typeof RemittanceInformationUnstructuredSchema.infer

export const RemittanceInformationUnstructuredArraySchema = type(
  RemittanceInformationUnstructuredSchema,
)
  .array()
  .describe('Array of unstructured remittance information.\n')

export type RemittanceInformationUnstructuredArray =
  typeof RemittanceInformationUnstructuredArraySchema.infer

export const AmountValueSchema = type('string')
  .and(/-?[0-9]{1,14}(\.[0-9]{1,3})?/)
  .describe(
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
  )

export type AmountValue = typeof AmountValueSchema.infer

export const AmountSchema = type({ amount: AmountValueSchema, currency: CurrencyCodeSchema })

export type Amount = typeof AmountSchema.infer

export const UltimateCreditorSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Ultimate creditor.')

export type UltimateCreditor = typeof UltimateCreditorSchema.infer

export const UltimateDebtorSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Ultimate debtor.')

export type UltimateDebtor = typeof UltimateDebtorSchema.infer

export const EntryDetailsElementSchema = type({
  'checkId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of a Cheque.'),
  'creditorAccount?': AccountReference16CHSchema,
  'creditorAgent?': BicfiSchema,
  'creditorId?': CreditorIdSchema,
  'creditorName?': CreditorNameSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'debtorAccount?': AccountReference16CHSchema,
  'debtorAgent?': BicfiSchema,
  'debtorName?': DebtorNameSchema,
  'endToEndId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique end to end identity.'),
  'mandateId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of Mandates, e.g. a SEPA Mandate ID.'),
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationStructuredArray?': RemittanceInformationStructuredArraySchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  transactionAmount: AmountSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
})

export type EntryDetailsElement = typeof EntryDetailsElementSchema.infer

export const HrefEntrySchema = type('string').describe('Link to a resource.')

export type HrefEntry = typeof HrefEntrySchema.infer

export const HrefTypeSchema = type({ 'href?': HrefEntrySchema }).describe('Link to a resource.')

export type HrefType = typeof HrefTypeSchema.infer

export const LinksAllSchema = type({
  'account?': HrefTypeSchema,
  'authoriseTransaction?': HrefTypeSchema,
  'balances?': HrefTypeSchema,
  'cardAccount?': HrefTypeSchema,
  'cardTransactions?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'download?': HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithProprietaryData?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
  'transactionDetails?': HrefTypeSchema,
  'transactions?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
  'updateEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateProprietaryData?': HrefTypeSchema,
  'updatePsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'account',
          'authoriseTransaction',
          'balances',
          'cardAccount',
          'cardTransactions',
          'confirmation',
          'download',
          'first',
          'last',
          'next',
          'previous',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'selectAuthenticationMethod',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithProprietaryData',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
          'transactionDetails',
          'transactions',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
          'updateEncryptedPsuAuthentication',
          'updateProprietaryData',
          'updatePsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe('A _link object with all availabel link types.\n')

export type LinksAll = typeof LinksAllSchema.infer

export const MessageCode400AISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'SESSIONS_NOT_SUPPORTED'",
).describe('Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400AIS = typeof MessageCode400AISSchema.infer

export const TppErrorDetailSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
  )

export type TppErrorDetail = typeof TppErrorDetailSchema.infer

export const TppErrorTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe(
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
  )

export type TppErrorTitle = typeof TppErrorTitleSchema.infer

export const Error400AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
)

export type Error400AIS = typeof Error400AISSchema.infer

export const TppMessageCategorySchema = type("'ERROR' | 'WARNING'").describe(
  'Category of the TPP message category.',
)

export type TppMessageCategory = typeof TppMessageCategorySchema.infer

export const TppMessageTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('Additional explaining text to the TPP.')

export type TppMessageText = typeof TppMessageTextSchema.infer

export const TppMessage400AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400AIS = typeof TppMessage400AISSchema.infer

export const Error400NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGAIS = typeof Error400NGAISSchema.infer

export const MessageCode400PIISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'CARD_INVALID' | 'NO_PIIS_ACTIVATION'",
).describe('Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400PIIS = typeof MessageCode400PIISSchema.infer

export const TppMessage400PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400PIIS = typeof TppMessage400PIISSchema.infer

export const Error400NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGPIIS = typeof Error400NGPIISSchema.infer

export const MessageCode400PISSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'PAYMENT_FAILED' | 'EXECUTION_DATE_INVALID'",
).describe('Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400PIS = typeof MessageCode400PISSchema.infer

export const TppMessage400PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400PIS = typeof TppMessage400PISSchema.infer

export const Error400NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGPIS = typeof Error400NGPISSchema.infer

export const MessageCode400SBSSchema = type(
  "'FORMAT_ERROR' | 'PARAMETER_NOT_CONSISTENT' | 'PARAMETER_NOT_SUPPORTED' | 'SERVICE_INVALID' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'RESOURCE_BLOCKED' | 'TIMESTAMP_INVALID' | 'PERIOD_INVALID' | 'SCA_METHOD_UNKNOWN' | 'SCA_INVALID' | 'CONSENT_UNKNOWN' | 'REFERENCE_MIX_INVALID'",
).describe('Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).')

export type MessageCode400SBS = typeof MessageCode400SBSSchema.infer

export const TppMessage400SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage400SBS = typeof TppMessage400SBSSchema.infer

export const Error400NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage400SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
)

export type Error400NGSBS = typeof Error400NGSBSSchema.infer

export const Error400PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
)

export type Error400PIIS = typeof Error400PIISSchema.infer

export const Error400PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
)

export type Error400PIS = typeof Error400PISSchema.infer

export const Error400SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode400SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode400SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
)

export type Error400SBS = typeof Error400SBSSchema.infer

export const MessageCode401AISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401AIS = typeof MessageCode401AISSchema.infer

export const Error401AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
)

export type Error401AIS = typeof Error401AISSchema.infer

export const TppMessage401AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401AIS = typeof TppMessage401AISSchema.infer

export const Error401NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGAIS = typeof Error401NGAISSchema.infer

export const MessageCode401PIISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401PIIS = typeof MessageCode401PIISSchema.infer

export const TppMessage401PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401PIIS = typeof TppMessage401PIISSchema.infer

export const Error401NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGPIIS = typeof Error401NGPIISSchema.infer

export const MessageCode401PISSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED' | 'REQUIRED_KID_MISSING'",
).describe('Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401PIS = typeof MessageCode401PISSchema.infer

export const TppMessage401PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401PIS = typeof TppMessage401PISSchema.infer

export const Error401NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGPIS = typeof Error401NGPISSchema.infer

export const MessageCode401SBSSchema = type(
  "'CERTIFICATE_INVALID' | 'ROLE_INVALID' | 'CERTIFICATE_EXPIRED' | 'CERTIFICATE_BLOCKED' | 'CERTIFICATE_REVOKE' | 'CERTIFICATE_MISSING' | 'SIGNATURE_INVALID' | 'SIGNATURE_MISSING' | 'CORPORATE_ID_INVALID' | 'PSU_CREDENTIALS_INVALID' | 'CONSENT_INVALID' | 'CONSENT_EXPIRED' | 'TOKEN_UNKNOWN' | 'TOKEN_INVALID' | 'TOKEN_EXPIRED'",
).describe('Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).')

export type MessageCode401SBS = typeof MessageCode401SBSSchema.infer

export const TppMessage401SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage401SBS = typeof TppMessage401SBSSchema.infer

export const Error401NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage401SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error401NGSBS = typeof Error401NGSBSSchema.infer

export const Error401PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
)

export type Error401PIIS = typeof Error401PIISSchema.infer

export const Error401PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
)

export type Error401PIS = typeof Error401PISSchema.infer

export const Error401SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode401SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode401SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
)

export type Error401SBS = typeof Error401SBSSchema.infer

export const MessageCode403AISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403AIS = typeof MessageCode403AISSchema.infer

export const Error403AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
)

export type Error403AIS = typeof Error403AISSchema.infer

export const TppMessage403AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403AIS = typeof TppMessage403AISSchema.infer

export const Error403NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGAIS = typeof Error403NGAISSchema.infer

export const MessageCode403PIISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403PIIS = typeof MessageCode403PIISSchema.infer

export const TppMessage403PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403PIIS = typeof TppMessage403PIISSchema.infer

export const Error403NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGPIIS = typeof Error403NGPIISSchema.infer

export const MessageCode403PISSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED' | 'PRODUCT_INVALID'",
).describe('Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403PIS = typeof MessageCode403PISSchema.infer

export const TppMessage403PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403PIS = typeof TppMessage403PISSchema.infer

export const Error403NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGPIS = typeof Error403NGPISSchema.infer

export const MessageCode403SBSSchema = type(
  "'CONSENT_UNKNOWN' | 'SERVICE_BLOCKED' | 'RESOURCE_UNKNOWN' | 'RESOURCE_EXPIRED'",
).describe('Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).')

export type MessageCode403SBS = typeof MessageCode403SBSSchema.infer

export const TppMessage403SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage403SBS = typeof TppMessage403SBSSchema.infer

export const Error403NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage403SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
)

export type Error403NGSBS = typeof Error403NGSBSSchema.infer

export const Error403PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
)

export type Error403PIIS = typeof Error403PIISSchema.infer

export const Error403PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
)

export type Error403PIS = typeof Error403PISSchema.infer

export const Error403SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode403SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode403SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
)

export type Error403SBS = typeof Error403SBSSchema.infer

export const MessageCode404AISSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404AIS = typeof MessageCode404AISSchema.infer

export const Error404AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
)

export type Error404AIS = typeof Error404AISSchema.infer

export const TppMessage404AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404AIS = typeof TppMessage404AISSchema.infer

export const Error404NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGAIS = typeof Error404NGAISSchema.infer

export const MessageCode404PIISSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404PIIS = typeof MessageCode404PIISSchema.infer

export const TppMessage404PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404PIIS = typeof TppMessage404PIISSchema.infer

export const Error404NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGPIIS = typeof Error404NGPIISSchema.infer

export const MessageCode404PISSchema = type("'RESOURCE_UNKNOWN' | 'PRODUCT_UNKNOWN'").describe(
  'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404PIS = typeof MessageCode404PISSchema.infer

export const TppMessage404PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404PIS = typeof TppMessage404PISSchema.infer

export const Error404NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGPIS = typeof Error404NGPISSchema.infer

export const MessageCode404SBSSchema = type("'RESOURCE_UNKNOWN'").describe(
  'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
)

export type MessageCode404SBS = typeof MessageCode404SBSSchema.infer

export const TppMessage404SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage404SBS = typeof TppMessage404SBSSchema.infer

export const Error404NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage404SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
)

export type Error404NGSBS = typeof Error404NGSBSSchema.infer

export const Error404PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
)

export type Error404PIIS = typeof Error404PIISSchema.infer

export const Error404PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
)

export type Error404PIS = typeof Error404PISSchema.infer

export const Error404SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode404SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode404SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
)

export type Error404SBS = typeof Error404SBSSchema.infer

export const MessageCode405AISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405AIS = typeof MessageCode405AISSchema.infer

export const Error405AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
)

export type Error405AIS = typeof Error405AISSchema.infer

export const TppMessage405AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405AIS = typeof TppMessage405AISSchema.infer

export const Error405NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGAIS = typeof Error405NGAISSchema.infer

export const MessageCode405PIISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PIIS = typeof MessageCode405PIISSchema.infer

export const TppMessage405PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PIIS = typeof TppMessage405PIISSchema.infer

export const Error405NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPIIS = typeof Error405NGPIISSchema.infer

export const MessageCode405PISSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PIS = typeof MessageCode405PISSchema.infer

export const TppMessage405PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PIS = typeof TppMessage405PISSchema.infer

export const Error405NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPIS = typeof Error405NGPISSchema.infer

export const MessageCode405PISCANCSchema = type(
  "'CANCELLATION_INVALID' | 'SERVICE_INVALID'",
).describe(
  'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405PISCANC = typeof MessageCode405PISCANCSchema.infer

export const TppMessage405PISCANCSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405PISCANC = typeof TppMessage405PISCANCSchema.infer

export const Error405NGPISCANCSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405PISCANCSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGPISCANC = typeof Error405NGPISCANCSchema.infer

export const MessageCode405SBSSchema = type("'SERVICE_INVALID'").describe(
  'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
)

export type MessageCode405SBS = typeof MessageCode405SBSSchema.infer

export const TppMessage405SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage405SBS = typeof TppMessage405SBSSchema.infer

export const Error405NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage405SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
)

export type Error405NGSBS = typeof Error405NGSBSSchema.infer

export const Error405PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
)

export type Error405PIIS = typeof Error405PIISSchema.infer

export const Error405PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
)

export type Error405PIS = typeof Error405PISSchema.infer

export const Error405PISCANCSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405PISCANCSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405PISCANCSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
)

export type Error405PISCANC = typeof Error405PISCANCSchema.infer

export const Error405SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode405SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode405SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
)

export type Error405SBS = typeof Error405SBSSchema.infer

export const MessageCode406AISSchema = type("'REQUESTED_FORMATS_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).',
)

export type MessageCode406AIS = typeof MessageCode406AISSchema.infer

export const Error406AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode406AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode406AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
)

export type Error406AIS = typeof Error406AISSchema.infer

export const TppMessage406AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage406AIS = typeof TppMessage406AISSchema.infer

export const Error406NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage406AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
)

export type Error406NGAIS = typeof Error406NGAISSchema.infer

export const MessageCode409AISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409AIS = typeof MessageCode409AISSchema.infer

export const Error409AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
)

export type Error409AIS = typeof Error409AISSchema.infer

export const TppMessage409AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409AIS = typeof TppMessage409AISSchema.infer

export const Error409NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGAIS = typeof Error409NGAISSchema.infer

export const MessageCode409PIISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409PIIS = typeof MessageCode409PIISSchema.infer

export const TppMessage409PIISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409PIIS = typeof TppMessage409PIISSchema.infer

export const Error409NGPIISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409PIISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGPIIS = typeof Error409NGPIISSchema.infer

export const MessageCode409PISSchema = type("'STATUS_INVALID'").describe(
  'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).',
)

export type MessageCode409PIS = typeof MessageCode409PISSchema.infer

export const TppMessage409PISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409PIS = typeof TppMessage409PISSchema.infer

export const Error409NGPISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409PISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGPIS = typeof Error409NGPISSchema.infer

export const MessageCode409SBSSchema = type(
  "'REFERENCE_STATUS_INVALID' | 'STATUS_INVALID'",
).describe('Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).')

export type MessageCode409SBS = typeof MessageCode409SBSSchema.infer

export const TppMessage409SBSSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage409SBS = typeof TppMessage409SBSSchema.infer

export const Error409NGSBSSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage409SBSSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
)

export type Error409NGSBS = typeof Error409NGSBSSchema.infer

export const Error409PIISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409PIISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409PIISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
)

export type Error409PIIS = typeof Error409PIISSchema.infer

export const Error409PISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409PISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409PISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
)

export type Error409PIS = typeof Error409PISSchema.infer

export const Error409SBSSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode409SBSSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode409SBSSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
)

export type Error409SBS = typeof Error409SBSSchema.infer

export const MessageCode429AISSchema = type("'ACCESS_EXCEEDED'").describe(
  'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).',
)

export type MessageCode429AIS = typeof MessageCode429AISSchema.infer

export const Error429AISSchema = type({
  '_links?': LinksAllSchema,
  'additionalErrors?': type(
    type({
      code: MessageCode429AISSchema,
      'detail?': TppErrorDetailSchema,
      'title?': TppErrorTitleSchema,
    }).describe(
      'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
    ),
  )
    .array()
    .describe(
      'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    ),
  code: MessageCode429AISSchema,
  'detail?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    ),
  type: type('string.url')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
    ),
}).describe(
  'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
)

export type Error429AIS = typeof Error429AISSchema.infer

export const TppMessage429AISSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage429AIS = typeof TppMessage429AISSchema.infer

export const Error429NGAISSchema = type({
  '_links?': LinksAllSchema,
  'tppMessages?': type(TppMessage429AISSchema).array(),
}).describe(
  'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
)

export type Error429NGAIS = typeof Error429NGAISSchema.infer

export const MessageCode2XXSchema = type("'WARNING'").describe(
  'Message codes for HTTP Error codes 2XX.',
)

export type MessageCode2XX = typeof MessageCode2XXSchema.infer

export const LinksAccountDetailsSchema = type({
  'balances?': HrefTypeSchema,
  'transactions?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['balances', 'transactions'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  )

export type LinksAccountDetails = typeof LinksAccountDetailsSchema.infer

export const LinksAccountReportSchema = type({
  account: HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
      HrefTypeSchema.allows(value),
  ),
)

export type LinksAccountReport = typeof LinksAccountReportSchema.infer

export const LinksAuthorisationConfirmationSchema = type({ 'scaStatus?': HrefTypeSchema })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['scaStatus'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  )

export type LinksAuthorisationConfirmation = typeof LinksAuthorisationConfirmationSchema.infer

export const LinksCardAccountReportSchema = type({
  'card?': HrefTypeSchema,
  'cardAccount?': HrefTypeSchema,
  'first?': HrefTypeSchema,
  'last?': HrefTypeSchema,
  'next?': HrefTypeSchema,
  'previous?': HrefTypeSchema,
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
      HrefTypeSchema.allows(value),
  ),
)

export type LinksCardAccountReport = typeof LinksCardAccountReportSchema.infer

export const LinksConsentsSchema = type({
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  )

export type LinksConsents = typeof LinksConsentsSchema.infer

export const LinksDownloadSchema = type({ download: HrefTypeSchema })
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['download'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  )

export type LinksDownload = typeof LinksDownloadSchema.infer

export const LinksGetConsentSchema = type({
  'account?': HrefTypeSchema,
  'card-account?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['account', 'card-account'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  )

export type LinksGetConsent = typeof LinksGetConsentSchema.infer

export const LinksPaymentInitiationSchema = type({
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'self',
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
          'startAuthorisationWithTransactionAuthorisation',
          'status',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
  )

export type LinksPaymentInitiation = typeof LinksPaymentInitiationSchema.infer

export const LinksPaymentInitiationCancelSchema = type({
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'startAuthorisation',
          'startAuthorisationWithAuthenticationMethodSelection',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'startAuthorisationWithPsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  )

export type LinksPaymentInitiationCancel = typeof LinksPaymentInitiationCancelSchema.infer

export const LinksSelectPsuAuthenticationMethodSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
  'updatePsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
          'updatePsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksSelectPsuAuthenticationMethod =
  typeof LinksSelectPsuAuthenticationMethodSchema.infer

export const LinksSigningBasketSchema = type({
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'self?': HrefTypeSchema,
  'startAuthorisation?': HrefTypeSchema,
  'startAuthorisationWithAuthenticationMethodSelection?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuIdentification?': HrefTypeSchema,
  'startAuthorisationWithTransactionAuthorisation?': HrefTypeSchema,
  'status?': HrefTypeSchema,
}).describe(
  "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
)

export type LinksSigningBasket = typeof LinksSigningBasketSchema.infer

export const LinksStartScaProcessSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'confirmation?': HrefTypeSchema,
  'scaOAuth?': HrefTypeSchema,
  'scaRedirect?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'startAuthorisationWithEncryptedPsuAuthentication?': HrefTypeSchema,
  'startAuthorisationWithPsuAuthentication?': HrefTypeSchema,
  'updatePsuIdentification?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'confirmation',
          'scaOAuth',
          'scaRedirect',
          'scaStatus',
          'selectAuthenticationMethod',
          'startAuthorisationWithEncryptedPsuAuthentication',
          'startAuthorisationWithPsuAuthentication',
          'updatePsuIdentification',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksStartScaProcess = typeof LinksStartScaProcessSchema.infer

export const LinksTransactionDetailsSchema = type({ transactionDetails: HrefTypeSchema }).narrow(
  (data) =>
    Object.entries(data).every(
      ([key, value]) => ['transactionDetails'].includes(key) || HrefTypeSchema.allows(value),
    ),
)

export type LinksTransactionDetails = typeof LinksTransactionDetailsSchema.infer

export const LinksUpdatePsuAuthenticationSchema = type({
  'authoriseTransaction?': HrefTypeSchema,
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
  'updateAdditionalEncryptedPsuAuthentication?': HrefTypeSchema,
  'updateAdditionalPsuAuthentication?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'authoriseTransaction',
          'scaStatus',
          'selectAuthenticationMethod',
          'updateAdditionalEncryptedPsuAuthentication',
          'updateAdditionalPsuAuthentication',
        ].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  )

export type LinksUpdatePsuAuthentication = typeof LinksUpdatePsuAuthenticationSchema.infer

export const LinksUpdatePsuIdentificationSchema = type({
  'scaStatus?': HrefTypeSchema,
  'selectAuthenticationMethod?': HrefTypeSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['scaStatus', 'selectAuthenticationMethod'].includes(key) || HrefTypeSchema.allows(value),
    ),
  )
  .describe(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  )

export type LinksUpdatePsuIdentification = typeof LinksUpdatePsuIdentificationSchema.infer

export const AdditionalInformationAccessSchema = type({
  'ownerName?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
    ),
  'trustedBeneficiaries?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
    ),
}).describe(
  'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
)

export type AdditionalInformationAccess = typeof AdditionalInformationAccessSchema.infer

export const AccountAccessSchema = type({
  'accounts?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    ),
  'additionalInformation?': AdditionalInformationAccessSchema,
  'allPsd2?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'availableAccounts?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'availableAccountsWithBalance?': type("'allAccounts' | 'allAccountsWithOwnerName'").describe(
    'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
  ),
  'balances?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    ),
  'restrictedTo?': type(CashAccountTypeSchema)
    .array()
    .describe(
      'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
    ),
  'transactions?': type(AccountReference16CHSchema)
    .array()
    .describe(
      'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
    ),
}).describe('Requested access services for a consent.\n')

export type AccountAccess = typeof AccountAccessSchema.infer

export const BalanceTypeSchema = type(
  "'closingBooked' | 'expected' | 'openingBooked' | 'interimAvailable' | 'interimBooked' | 'forwardAvailable' | 'nonInvoiced'",
).describe(
  'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
)

export type BalanceType = typeof BalanceTypeSchema.infer

export const BalanceSchema = type({
  balanceAmount: AmountSchema,
  balanceType: BalanceTypeSchema,
  'creditLimitIncluded?': type('boolean').describe(
    'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
  ),
  'lastChangeDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
  ),
  'lastCommittedTransaction?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
    ),
  'referenceDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Indicates the date of the balance.'),
}).describe('A single balance element.\n')

export type Balance = typeof BalanceSchema.infer

export const BalanceListSchema = type(BalanceSchema)
  .array()
  .describe(
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
  )

export type BalanceList = typeof BalanceListSchema.infer

export const BbanSchema = type('string')
  .and(/[a-zA-Z0-9]{1,30}/)
  .describe(
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
  )

export type Bban = typeof BbanSchema.infer

export const DisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of the account as defined by the PSU within online channels.\n')

export type DisplayName = typeof DisplayNameSchema.infer

export const MsisdnSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Mobile phone number.')

export type Msisdn = typeof MsisdnSchema.infer

export const OwnerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe(
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
  )

export type OwnerName = typeof OwnerNameSchema.infer

export const AccountStatusSchema = type("'enabled' | 'deleted' | 'blocked'").describe(
  'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
)

export type AccountStatus = typeof AccountStatusSchema.infer

export const AccountDetailsSchema = type({
  '_links?': LinksAccountDetailsSchema,
  'balances?': BalanceListSchema,
  'bban?': BbanSchema,
  'bic?': BicfiSchema,
  'cashAccountType?': CashAccountTypeSchema,
  currency: CurrencyCodeSchema,
  'details?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    ),
  'displayName?': DisplayNameSchema,
  'iban?': IbanSchema,
  'linkedAccounts?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
    ),
  'msisdn?': MsisdnSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
    ),
  'ownerName?': OwnerNameSchema,
  'product?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Product name of the bank for this account, proprietary definition.'),
  'resourceId?': type('string').describe(
    'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
  ),
  'status?': AccountStatusSchema,
  'usage?': type("'PRIV' | 'ORGA'").describe(
    'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
  ),
}).describe(
  'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
)

export type AccountDetails = typeof AccountDetailsSchema.infer

export const AccountIdSchema = type('string').describe(
  'This identification is denoting the addressed account, where the transaction has been performed.',
)

export type AccountId = typeof AccountIdSchema.infer

export const AccountListSchema = type({ accounts: type(AccountDetailsSchema).array() }).describe(
  'List of accounts with details.\n',
)

export type AccountList = typeof AccountListSchema.infer

export const AdditionalInformationSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe(
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
  )

export type AdditionalInformation = typeof AdditionalInformationSchema.infer

export const DayOfExecutionSchema = type
  .enumerated(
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
  )
  .describe(
    'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
  )

export type DayOfExecution = typeof DayOfExecutionSchema.infer

export const EndDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
)

export type EndDate = typeof EndDateSchema.infer

export const ExecutionRuleSchema = type("'following' | 'preceding'").describe(
  '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
)

export type ExecutionRule = typeof ExecutionRuleSchema.infer

export const FrequencyCodeSchema = type(
  "'Daily' | 'Weekly' | 'EveryTwoWeeks' | 'Monthly' | 'EveryTwoMonths' | 'Quarterly' | 'SemiAnnual' | 'Annual' | 'MonthlyVariable'",
).describe(
  'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
)

export type FrequencyCode = typeof FrequencyCodeSchema.infer

export const MonthsOfExecutionSchema = type(
  "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12'",
)
  .array()
  .describe(
    'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
  )

export type MonthsOfExecution = typeof MonthsOfExecutionSchema.infer

export const StartDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The first applicable day of execution starting from this date is the first payment.\n')

export type StartDate = typeof StartDateSchema.infer

export const StandingOrderDetailsSchema = type({
  'dayOfExecution?': DayOfExecutionSchema,
  'endDate?': EndDateSchema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  'limitAmount?': AmountSchema,
  'monthsOfExecution?': MonthsOfExecutionSchema,
  'multiplicator?': type('number.integer').describe(
    'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
  ),
  startDate: StartDateSchema,
  'withinAMonthFlag?': type('boolean').describe(
    'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
  ),
}).describe('Details of underlying standing orders.\n')

export type StandingOrderDetails = typeof StandingOrderDetailsSchema.infer

export const AdditionalInformationStructuredSchema = type({
  standingOrderDetails: StandingOrderDetailsSchema,
}).describe(
  'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
)

export type AdditionalInformationStructured = typeof AdditionalInformationStructuredSchema.infer

export const BankTransactionCodeSchema = type('string').describe(
  "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
)

export type BankTransactionCode = typeof BankTransactionCodeSchema.infer

export const BookingDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date when an entry is posted to an account on the ASPSPs books.\n')

export type BookingDate = typeof BookingDateSchema.infer

export const EntryDetailsSchema = type(EntryDetailsElementSchema)
  .array()
  .describe('Might be used by the ASPSP to transport details about transactions within a batch.\n')

export type EntryDetails = typeof EntryDetailsSchema.infer

export const EntryReferenceSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
  )

export type EntryReference = typeof EntryReferenceSchema.infer

export const ProprietaryBankTransactionCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
  )

export type ProprietaryBankTransactionCode = typeof ProprietaryBankTransactionCodeSchema.infer

export const RemittanceInformationStructuredMax140Schema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Structured remittance information Max\n')

export type RemittanceInformationStructuredMax140 =
  typeof RemittanceInformationStructuredMax140Schema.infer

export const TransactionIdSchema = type('string').describe(
  'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
)

export type TransactionId = typeof TransactionIdSchema.infer

export const TransactionsSchema = type({
  '_links?': LinksTransactionDetailsSchema,
  'additionalInformation?': AdditionalInformationSchema,
  'additionalInformationStructured?': AdditionalInformationStructuredSchema,
  'balanceAfterTransaction?': BalanceSchema,
  'bankTransactionCode?': BankTransactionCodeSchema,
  'batchIndicator?': type('boolean').describe(
    'If this indicator equals true, then the related entry is a batch entry.\n',
  ),
  'batchNumberOfTransactions?': type('number.integer').describe(
    'Shall be used if and only if the batchIndicator is contained and equals true.\n',
  ),
  'bookingDate?': BookingDateSchema,
  'checkId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of a Cheque.'),
  'creditorAccount?': AccountReference16CHSchema,
  'creditorAgent?': BicfiSchema,
  'creditorId?': CreditorIdSchema,
  'creditorName?': CreditorNameSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'debtorAccount?': AccountReference16CHSchema,
  'debtorAgent?': BicfiSchema,
  'debtorName?': DebtorNameSchema,
  'endToEndId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Unique end to end identity.'),
  'entryDetails?': EntryDetailsSchema,
  'entryReference?': EntryReferenceSchema,
  'mandateId?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Identification of Mandates, e.g. a SEPA Mandate ID.'),
  'proprietaryBankTransactionCode?': ProprietaryBankTransactionCodeSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredMax140Schema,
  'remittanceInformationStructuredArray?': RemittanceInformationStructuredArraySchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  transactionAmount: AmountSchema,
  'transactionId?': TransactionIdSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
  'valueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Date at which assets become available to the account owner in case of a credit.'),
}).describe('Transaction details.')

export type Transactions = typeof TransactionsSchema.infer

export const TransactionListSchema = type(TransactionsSchema)
  .array()
  .describe('Array of transaction details.')

export type TransactionList = typeof TransactionListSchema.infer

export const AccountReportSchema = type({
  _links: LinksAccountReportSchema,
  'booked?': TransactionListSchema,
  'information?': TransactionListSchema,
  'pending?': TransactionListSchema,
}).describe(
  'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
)

export type AccountReport = typeof AccountReportSchema.infer

export const CountryCodeSchema = type('string')
  .and(/[A-Z]{2}/)
  .describe('ISO 3166 ALPHA2 country code.')

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressSchema = type({
  'buildingNumber?': 'string',
  country: CountryCodeSchema,
  'postCode?': 'string',
  'streetName?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'townName?': 'string',
})

export type Address = typeof AddressSchema.infer

export const AuthenticationMethodIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
  )

export type AuthenticationMethodId = typeof AuthenticationMethodIdSchema.infer

export const AuthenticationTypeSchema = type(
  "'SMS_OTP' | 'CHIP_OTP' | 'PHOTO_OTP' | 'PUSH_OTP' | 'SMTP_OTP'",
).describe(
  "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
)

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const AuthenticationObjectSchema = type({
  authenticationMethodId: AuthenticationMethodIdSchema,
  authenticationType: AuthenticationTypeSchema,
  'authenticationVersion?': type('string').describe(
    'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
  ),
  'explanation?': type('string').describe(
    'Detailed information about the SCA method for the PSU.\n',
  ),
  'name?': type('string').describe(
    'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
  ),
}).describe('Authentication object.\n')

export type AuthenticationObject = typeof AuthenticationObjectSchema.infer

export const AuthorisationConfirmationSchema = type({
  confirmationCode: type('string').describe(
    'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
  ),
}).describe('Content of the body of an authorisation confirmation request\n')

export type AuthorisationConfirmation = typeof AuthorisationConfirmationSchema.infer

export const PsuMessageTextSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('Text to be displayed to the PSU.')

export type PsuMessageText = typeof PsuMessageTextSchema.infer

export const ScaStatusAuthorisationConfirmationSchema = type("'finalised' | 'failed'").describe(
  "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
)

export type ScaStatusAuthorisationConfirmation =
  typeof ScaStatusAuthorisationConfirmationSchema.infer

export const AuthorisationConfirmationResponseSchema = type({
  _links: LinksAuthorisationConfirmationSchema,
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusAuthorisationConfirmationSchema,
}).describe('Body of the JSON response for an authorisation confirmation request.')

export type AuthorisationConfirmationResponse = typeof AuthorisationConfirmationResponseSchema.infer

export const AuthorisationIdSchema = type('string').describe(
  'Resource identification of the related SCA.',
)

export type AuthorisationId = typeof AuthorisationIdSchema.infer

export const AuthorisationsListSchema = type(AuthorisationIdSchema)
  .array()
  .describe('An array of all authorisationIds.')

export type AuthorisationsList = typeof AuthorisationsListSchema.infer

export const AuthorisationsSchema = type({ authorisationIds: AuthorisationsListSchema }).describe(
  'An array of all authorisationIds.',
)

export type Authorisations = typeof AuthorisationsSchema.infer

export const AuthorizationSchema = type('string').describe(
  'Authorization by OAuth2 based Protocol.\n',
)

export type Authorization = typeof AuthorizationSchema.infer

export const BasketIdSchema = type('string').describe(
  'Resource identification of the generated signing basket resource.',
)

export type BasketId = typeof BasketIdSchema.infer

export const BatchBookingPreferredSchema = type('boolean').describe(
  "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
)

export type BatchBookingPreferred = typeof BatchBookingPreferredSchema.infer

export const ChargeBearerSchema = type("'DEBT' | 'CRED' | 'SHAR' | 'SLEV'").describe(
  'Charge Bearer. ChargeBearerType1Code from ISO20022.',
)

export type ChargeBearer = typeof ChargeBearerSchema.infer

export const PostalAddress6CHSchema = type({
  'addressLine1?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'addressLine2?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'buildingNumber?': type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  'country?': CountryCodeSchema,
  'postCode?': type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  'streetName?': type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  'townName?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
)

export type PostalAddress6CH = typeof PostalAddress6CHSchema.infer

export const InstitutionalIdentification2Schema = type({
  clearingSystemIdCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters')),
  clearingSystemMemberId: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
)

export type InstitutionalIdentification2 = typeof InstitutionalIdentification2Schema.infer

export const CreditorAgent7CHSchema = type({
  'address?': PostalAddress6CHSchema,
  'bic?': BicfiSchema,
  'iid?': InstitutionalIdentification2Schema,
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
}).describe(
  'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
)

export type CreditorAgent7CH = typeof CreditorAgent7CHSchema.infer

export const CreditorAgentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Creditor agent name.')

export type CreditorAgentName = typeof CreditorAgentNameSchema.infer

export const CreditorNameAndAddressSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Creditor Name and Address in a free text field.')

export type CreditorNameAndAddress = typeof CreditorNameAndAddressSchema.infer

export const DebtorIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Debtor Id.')

export type DebtorId = typeof DebtorIdSchema.infer

export const ExchangeRateInformation1Schema = type({
  'contractIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'exchangeRate?': 'string',
  'rateType?': "'SPOT' | 'SALE' | 'AGRD'",
}).describe('as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1')

export type ExchangeRateInformation1 = typeof ExchangeRateInformation1Schema.infer

export const ExternalServiceLevel1CodeSchema = type("'SEPA' | 'PRPT' | 'SDVA' | 'URGP'").describe(
  'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
)

export type ExternalServiceLevel1Code = typeof ExternalServiceLevel1CodeSchema.infer

export const PaymentInitiationBulkElementJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PaymentInitiationBulkElementJson = typeof PaymentInitiationBulkElementJsonSchema.infer

export const TransactionStatusSchema = type(
  "'ACCC' | 'ACCP' | 'ACSC' | 'ACSP' | 'ACTC' | 'ACWC' | 'ACWP' | 'RCVD' | 'PDNG' | 'RJCT' | 'CANC' | 'ACFC' | 'PATC' | 'PART'",
).describe(
  "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
)

export type TransactionStatus = typeof TransactionStatusSchema.infer

export const BulkPaymentInitiationWithStatusResponseSchema = type({
  'acceptorTransactionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'batchBookingPreferred?': BatchBookingPreferredSchema,
  debtorAccount: AccountReference16CHSchema,
  'paymentInformationId?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  payments: type(PaymentInitiationBulkElementJsonSchema)
    .array()
    .describe(
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    ),
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transactionStatus?': TransactionStatusSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
)

export type BulkPaymentInitiationWithStatusResponse =
  typeof BulkPaymentInitiationWithStatusResponseSchema.infer

export const DebtorAgent7CHSchema = type({
  'bic?': BicfiSchema,
  'iid?': InstitutionalIdentification2Schema,
}).describe(
  'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
)

export type DebtorAgent7CH = typeof DebtorAgent7CHSchema.infer

export const BulkPaymentInitiationJsonSchema = type({
  'batchBookingPreferred?': BatchBookingPreferredSchema,
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: DebtorAgent7CHSchema,
  payments: type(PaymentInitiationBulkElementJsonSchema)
    .array()
    .describe(
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
    ),
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
)

export type BulkPaymentInitiationJson = typeof BulkPaymentInitiationJsonSchema.infer

export const Camt052Schema = type('string').describe('camt.052 XML message.\n')

export type Camt052 = typeof Camt052Schema.infer

export const Camt053Schema = type('string').describe('camt.053 XML message.\n')

export type Camt053 = typeof Camt053Schema.infer

export const Camt054Schema = type('string').describe('camt.054 XML message.\n')

export type Camt054 = typeof Camt054Schema.infer

export const CardAcceptorPhoneSchema = type('string')
  .and(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/)
  .describe(
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
  )

export type CardAcceptorPhone = typeof CardAcceptorPhoneSchema.infer

export const DebitAccountingSchema = type('boolean').describe(
  'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
)

export type DebitAccounting = typeof DebitAccountingSchema.infer

export const MaskedPanSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Masked Primary Account Number.\n')

export type MaskedPan = typeof MaskedPanSchema.infer

export const CardAccountDetailsSchema = type({
  '_links?': LinksAccountDetailsSchema,
  'balances?': BalanceListSchema,
  'creditLimit?': AmountSchema,
  currency: CurrencyCodeSchema,
  'debitAccounting?': DebitAccountingSchema,
  'details?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    ),
  'displayName?': DisplayNameSchema,
  maskedPan: MaskedPanSchema,
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe(
      'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
    ),
  'ownerName?': OwnerNameSchema,
  'product?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Product Name of the Bank for this account, proprietary definition.\n'),
  'resourceId?': type('string').describe(
    'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
  ),
  'status?': AccountStatusSchema,
  'usage?': type("'PRIV' | 'ORGA'").describe(
    'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
  ),
}).describe('Card account details.\n')

export type CardAccountDetails = typeof CardAccountDetailsSchema.infer

export const CardAccountListSchema = type({
  cardAccounts: type(CardAccountDetailsSchema).array(),
}).describe('List of card accounts with details.\n')

export type CardAccountList = typeof CardAccountListSchema.infer

export const CardTransactionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Unique end to end identity.')

export type CardTransactionId = typeof CardTransactionIdSchema.infer

export const MerchantCategoryCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe('Merchant category code.')

export type MerchantCategoryCode = typeof MerchantCategoryCodeSchema.infer

export const TerminalIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identification of the Terminal, where the card has been used.')

export type TerminalId = typeof TerminalIdSchema.infer

export const TransactionDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the actual card transaction.')

export type TransactionDate = typeof TransactionDateSchema.infer

export const CardTransactionSchema = type({
  'acceptorTransactionDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the actual card transaction within the acceptance system'),
  'bookingDate?': BookingDateSchema,
  'cardAcceptorAddress?': AddressSchema,
  'cardAcceptorId?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'cardAcceptorPhone?': CardAcceptorPhoneSchema,
  'cardTransactionId?': CardTransactionIdSchema,
  'currencyExchange?': ReportExchangeRateListSchema,
  'invoiced?': 'boolean',
  'markupFee?': AmountSchema,
  'markupFeePercentage?': 'string',
  'maskedPAN?': MaskedPanSchema,
  'merchantCategoryCode?': MerchantCategoryCodeSchema,
  'originalAmount?': AmountSchema,
  'proprietaryBankTransactionCode?': ProprietaryBankTransactionCodeSchema,
  'terminalId?': TerminalIdSchema,
  transactionAmount: AmountSchema,
  'transactionDate?': TransactionDateSchema,
  'transactionDetails?': type('string').narrow(
    (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
  ),
}).describe('Card transaction information.')

export type CardTransaction = typeof CardTransactionSchema.infer

export const CardTransactionListSchema = type(CardTransactionSchema)
  .array()
  .describe('Array of transaction details.')

export type CardTransactionList = typeof CardTransactionListSchema.infer

export const CardAccountReportSchema = type({
  _links: LinksCardAccountReportSchema,
  booked: CardTransactionListSchema,
  'pending?': CardTransactionListSchema,
}).describe(
  'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
)

export type CardAccountReport = typeof CardAccountReportSchema.infer

export const CardAccountsTransactionsResponse200Schema = type({
  '_links?': LinksDownloadSchema,
  'balances?': BalanceListSchema,
  'cardAccount?': AccountReference16CHSchema,
  'cardTransactions?': CardAccountReportSchema,
  'debitAccounting?': DebitAccountingSchema,
}).describe(
  'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
)

export type CardAccountsTransactionsResponse200 =
  typeof CardAccountsTransactionsResponse200Schema.infer

export const ChallengeDataSchema = type({
  'additionalInformation?': type('string').describe(
    'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
  ),
  'data?': type('string[]').describe('A collection of strings as challenge data.'),
  'image?': type('string').describe(
    'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
  ),
  'imageLink?': type('string').describe(
    'A link where the ASPSP will provides the challenge image for the TPP.',
  ),
  'otpFormat?': type("'characters' | 'integer'").describe(
    'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
  ),
  'otpMaxLength?': type('number.integer').describe(
    'The maximal length for the OTP to be typed in by the PSU.',
  ),
}).describe(
  "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
)

export type ChallengeData = typeof ChallengeDataSchema.infer

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethod = typeof ChosenScaMethodSchema.infer

export const CombinedServiceIndicatorSchema = type('boolean').describe(
  'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
)

export type CombinedServiceIndicator = typeof CombinedServiceIndicatorSchema.infer

export const ConfirmationOfFundsSchema = type({
  account: AccountReference16CHSchema,
  'cardNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Card Number of the card issued by the PIISP.\nShould be delivered if available.\n'),
  instructedAmount: AmountSchema,
  'payee?': type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('Name payee.'),
}).describe(
  'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
)

export type ConfirmationOfFunds = typeof ConfirmationOfFundsSchema.infer

export const ConsentIdSchema = type('string').describe(
  'ID of the corresponding consent object as returned by an account information consent request.\n',
)

export type ConsentId = typeof ConsentIdSchema.infer

export const ConsentIdListSchema = type(type(ConsentIdSchema).array())
  .and(type('unknown[] >= 1'))
  .describe('A list of consentIds.')

export type ConsentIdList = typeof ConsentIdListSchema.infer

export const ConsentStatusSchema = type(
  "'received' | 'rejected' | 'valid' | 'revokedByPsu' | 'expired' | 'terminatedByTpp' | 'partiallyAuthorised'",
).describe(
  "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
)

export type ConsentStatus = typeof ConsentStatusSchema.infer

export const FrequencyPerDaySchema = type('number.integer >= 1').describe(
  'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
)

export type FrequencyPerDay = typeof FrequencyPerDaySchema.infer

export const LastActionDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
)

export type LastActionDate = typeof LastActionDateSchema.infer

export const RecurringIndicatorSchema = type('boolean').describe(
  '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
)

export type RecurringIndicator = typeof RecurringIndicatorSchema.infer

export const ValidUntilSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
)

export type ValidUntil = typeof ValidUntilSchema.infer

export const ConsentInformationResponse200JsonSchema = type({
  '_links?': LinksGetConsentSchema,
  access: AccountAccessSchema,
  consentStatus: ConsentStatusSchema,
  frequencyPerDay: FrequencyPerDaySchema,
  lastActionDate: LastActionDateSchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).describe('Body of the JSON response for a successfull get consent request.')

export type ConsentInformationResponse200Json = typeof ConsentInformationResponse200JsonSchema.infer

export const ConsentStatusResponse200Schema = type({
  consentStatus: ConsentStatusSchema,
  'psuMessage?': PsuMessageTextSchema,
}).describe('Body of the JSON response for a successful get status request for a consent.')

export type ConsentStatusResponse200 = typeof ConsentStatusResponse200Schema.infer

export const ConsentsSchema = type({
  access: AccountAccessSchema,
  combinedServiceIndicator: type('boolean').describe(
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
  ),
  frequencyPerDay: FrequencyPerDaySchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).describe('Content of the body of a consent request.\n')

export type Consents = typeof ConsentsSchema.infer

export const ScaMethodsSchema = type(AuthenticationObjectSchema)
  .array()
  .describe(
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
  )

export type ScaMethods = typeof ScaMethodsSchema.infer

export const ConsentsResponse201Schema = type({
  _links: LinksConsentsSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  consentId: ConsentIdSchema,
  consentStatus: ConsentStatusSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
}).describe('Body of the JSON response for a successful consent request.')

export type ConsentsResponse201 = typeof ConsentsResponse201Schema.infer

export const FundsAvailableSchema = type('boolean').describe(
  'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
)

export type FundsAvailable = typeof FundsAvailableSchema.infer

export const Mt940Schema = type('string').describe('Data MT940 format in a text structure.\n')

export type Mt940 = typeof Mt940Schema.infer

export const Mt942Schema = type('string').describe('Data MT942 format in a text structure.\n')

export type Mt942 = typeof Mt942Schema.infer

export const PanSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Primary Account Number according to ISO/IEC 7812.\n')

export type Pan = typeof PanSchema.infer

export const PaymentIdSchema = type('string').describe(
  'Resource identification of the generated payment initiation resource.',
)

export type PaymentId = typeof PaymentIdSchema.infer

export const PaymentIdListSchema = type(type(PaymentIdSchema).array())
  .and(type('unknown[] >= 1'))
  .describe('A list of paymentIds.')

export type PaymentIdList = typeof PaymentIdListSchema.infer

export const TppMessage2XXSchema = type({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  'path?': 'string',
  'text?': TppMessageTextSchema,
})

export type TppMessage2XX = typeof TppMessage2XXSchema.infer

export const TransactionFeeIndicatorSchema = type('boolean').describe(
  "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
)

export type TransactionFeeIndicator = typeof TransactionFeeIndicatorSchema.infer

export const PaymentInitationRequestResponse201Schema = type({
  _links: LinksPaymentInitiationSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFee?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  paymentId: PaymentIdSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  'tppMessages?': type(TppMessage2XXSchema).array(),
  'transactionFeeIndicator?': TransactionFeeIndicatorSchema,
  'transactionFees?': AmountSchema,
  transactionStatus: TransactionStatusSchema,
}).describe('Body of the response for a successful payment initiation request.')

export type PaymentInitationRequestResponse201 =
  typeof PaymentInitationRequestResponse201Schema.infer

export const PaymentInitiationCancelResponse202Schema = type({
  '_links?': LinksPaymentInitiationCancelSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'scaMethods?': ScaMethodsSchema,
  transactionStatus: TransactionStatusSchema,
}).describe('Body of the response for a successful cancel payment request.')

export type PaymentInitiationCancelResponse202 =
  typeof PaymentInitiationCancelResponse202Schema.infer

export const PaymentInitiationCrossBorderPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
)

export type PaymentInitiationCrossBorderPain001 =
  typeof PaymentInitiationCrossBorderPain001Schema.infer

export const PaymentInitiationSctInstPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the SCT INST schema.\n',
)

export type PaymentInitiationSctInstPain001 = typeof PaymentInitiationSctInstPain001Schema.infer

export const PaymentInitiationSctPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
)

export type PaymentInitiationSctPain001 = typeof PaymentInitiationSctPain001Schema.infer

export const PaymentInitiationStatusResponse200JsonSchema = type({
  'fundsAvailable?': FundsAvailableSchema,
  'psuMessage?': PsuMessageTextSchema,
  transactionStatus: TransactionStatusSchema,
}).describe(
  'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
)

export type PaymentInitiationStatusResponse200Json =
  typeof PaymentInitiationStatusResponse200JsonSchema.infer

export const PaymentInitiationStatusResponse200XmlSchema = type('string').describe(
  'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
)

export type PaymentInitiationStatusResponse200Xml =
  typeof PaymentInitiationStatusResponse200XmlSchema.infer

export const PaymentInitiationSwissSixPain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
)

export type PaymentInitiationSwissSixPain001 = typeof PaymentInitiationSwissSixPain001Schema.infer

export const PaymentInitiationTarget2Pain001Schema = type('string').describe(
  'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
)

export type PaymentInitiationTarget2Pain001 = typeof PaymentInitiationTarget2Pain001Schema.infer

export const PaymentInitiationWithStatusResponseSchema = type({
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  creditorName: CreditorNameSchema,
  debtorAccount: AccountReference16CHSchema,
  'endToEndIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  instructedAmount: AmountSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'transactionStatus?': TransactionStatusSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
)

export type PaymentInitiationWithStatusResponse =
  typeof PaymentInitiationWithStatusResponseSchema.infer

export const PaymentInitiationJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  debtorAccount: AccountReference16CHSchema,
  'debtorAgent?': DebtorAgent7CHSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  requestedExecutionDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PaymentInitiationJson = typeof PaymentInitiationJsonSchema.infer

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = type({
  'dayOfExecution?': DayOfExecutionSchema,
  'endDate?': EndDateSchema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  startDate: StartDateSchema,
}).describe(
  'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
)

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJson =
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema.infer

export const PeriodicPaymentInitiationMultipartBodySchema = type({
  'json_standingorderType?': PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
  'xml_sct?': type(
    type(
      type(type(PaymentInitiationSctPain001Schema).or(PaymentInitiationSctInstPain001Schema)).or(
        PaymentInitiationTarget2Pain001Schema,
      ),
    ).or(PaymentInitiationCrossBorderPain001Schema),
  ).or(PaymentInitiationSwissSixPain001Schema),
}).describe(
  'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
)

export type PeriodicPaymentInitiationMultipartBody =
  typeof PeriodicPaymentInitiationMultipartBodySchema.infer

export const PeriodicPaymentInitiationWithStatusResponseSchema = type({
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  creditorName: CreditorNameSchema,
  'dayOfExecution?': DayOfExecutionSchema,
  debtorAccount: AccountReference16CHSchema,
  'endDate?': EndDateSchema,
  'endToEndIdentification?': type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  instructedAmount: AmountSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'remittanceInformationUnstructuredArray?': RemittanceInformationUnstructuredArraySchema,
  'requestedExecutionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'requestedExecutionTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  startDate: StartDateSchema,
  'transactionStatus?': TransactionStatusSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
)

export type PeriodicPaymentInitiationWithStatusResponse =
  typeof PeriodicPaymentInitiationWithStatusResponseSchema.infer

export const PeriodicPaymentInitiationJsonSchema = type({
  'chargeBearer?': ChargeBearerSchema,
  creditorAccount: AccountReference16CHSchema,
  'creditorAddress?': AddressSchema,
  'creditorAgent?': CreditorAgent7CHSchema,
  'creditorAgentName?': CreditorAgentNameSchema,
  'creditorId?': CreditorIdSchema,
  creditorName: CreditorNameSchema,
  'creditorNameAndAddress?': CreditorNameAndAddressSchema,
  'dayOfExecution?': DayOfExecutionSchema,
  debtorAccount: AccountReference16CHSchema,
  'debtorAgent?': DebtorAgent7CHSchema,
  'debtorId?': DebtorIdSchema,
  debtorName: DebtorNameSchema,
  'endDate?': EndDateSchema,
  endToEndIdentification: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
  'equivalentAmount?': AmountSchema,
  'exchangeRateInformation?': ExchangeRateInformation1Schema,
  'executionRule?': ExecutionRuleSchema,
  frequency: FrequencyCodeSchema,
  'instructedAmount?': AmountSchema,
  'intermediaryAgent?': BicfiSchema,
  'purposeCode?': PurposeCodeSchema,
  'remittanceInformationStructured?': RemittanceInformationStructuredSchema,
  'remittanceInformationUnstructured?': RemittanceInformationUnstructuredSchema,
  'serviceLevel?': ExternalServiceLevel1CodeSchema,
  startDate: StartDateSchema,
  'transactionCurrency?': CurrencyCodeSchema,
  'ultimateCreditor?': UltimateCreditorSchema,
  'ultimateDebtor?': UltimateDebtorSchema,
}).describe(
  'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
)

export type PeriodicPaymentInitiationJson = typeof PeriodicPaymentInitiationJsonSchema.infer

export const PsuDataSchema = type({
  'additionalEncryptedPassword?': type('string').describe('Additional encrypted password.'),
  'additionalPassword?': type('string').describe('Additional password in plaintext.'),
  'encryptedPassword?': type('string').describe('Encrypted password.'),
  'password?': type('string').describe('Password.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('PSU Data for Update PSU authentication.')

export type PsuData = typeof PsuDataSchema.infer

export const ReadAccountBalanceResponse200Schema = type({
  'account?': AccountReference16CHSchema,
  balances: BalanceListSchema,
}).describe('Body of the response for a successful read balance for an account request.')

export type ReadAccountBalanceResponse200 = typeof ReadAccountBalanceResponse200Schema.infer

export const ReadCardAccountBalanceResponse200Schema = type({
  balances: BalanceListSchema,
  'cardAccount?': AccountReference16CHSchema,
  'debitAccounting?': DebitAccountingSchema,
}).describe('Body of the response for a successful read balance for a card account request.')

export type ReadCardAccountBalanceResponse200 = typeof ReadCardAccountBalanceResponse200Schema.infer

export const ScaAuthenticationDataSchema = type('string').describe(
  'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
)

export type ScaAuthenticationData = typeof ScaAuthenticationDataSchema.infer

export const ScaStatusSchema = type(
  "'received' | 'psuIdentified' | 'psuAuthenticated' | 'scaMethodSelected' | 'started' | 'unconfirmed' | 'finalised' | 'failed' | 'exempted'",
).describe(
  "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
)

export type ScaStatus = typeof ScaStatusSchema.infer

export const TrustedBeneficiaryFlagSchema = type('boolean').describe(
  'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
)

export type TrustedBeneficiaryFlag = typeof TrustedBeneficiaryFlagSchema.infer

export const ScaStatusResponseSchema = type({
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusSchema,
  'trustedBeneficiaryFlag?': TrustedBeneficiaryFlagSchema,
}).describe('Body of the JSON response with SCA Status.')

export type ScaStatusResponse = typeof ScaStatusResponseSchema.infer

export const SelectPsuAuthenticationMethodSchema = type({
  authenticationMethodId: AuthenticationMethodIdSchema,
}).describe('Content of the body of a Select PSU authentication method request\n')

export type SelectPsuAuthenticationMethod = typeof SelectPsuAuthenticationMethodSchema.infer

export const SelectPsuAuthenticationMethodResponseSchema = type({
  '_links?': LinksSelectPsuAuthenticationMethodSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful select PSU authentication method request.')

export type SelectPsuAuthenticationMethodResponse =
  typeof SelectPsuAuthenticationMethodResponseSchema.infer

export const SigningBasketSchema = type({
  'consentIds?': ConsentIdListSchema,
  'paymentIds?': PaymentIdListSchema,
}).describe(
  'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
)

export type SigningBasket = typeof SigningBasketSchema.infer

export const TransactionStatusSBSSchema = type(
  "'ACSC' | 'ACTC' | 'PATC' | 'RCVD' | 'RJCT' | 'CANC'",
).describe(
  "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
)

export type TransactionStatusSBS = typeof TransactionStatusSBSSchema.infer

export const SigningBasketResponse200Schema = type({
  '_links?': LinksSigningBasketSchema,
  'consents?': ConsentIdListSchema,
  'payments?': PaymentIdListSchema,
  transactionStatus: TransactionStatusSBSSchema,
}).describe(
  "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
)

export type SigningBasketResponse200 = typeof SigningBasketResponse200Schema.infer

export const SigningBasketResponse201Schema = type({
  _links: LinksSigningBasketSchema,
  basketId: BasketIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  'tppMessages?': type(TppMessage2XXSchema).array(),
  transactionStatus: TransactionStatusSBSSchema,
}).describe('Body of the JSON response for a successful create signing basket request.')

export type SigningBasketResponse201 = typeof SigningBasketResponse201Schema.infer

export const SigningBasketStatusResponse200Schema = type({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200 = typeof SigningBasketStatusResponse200Schema.infer

export const StartScaprocessResponseSchema = type({
  _links: LinksStartScaProcessSchema,
  authorisationId: AuthorisationIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
}).describe('Body of the JSON response for a Start SCA authorisation request.')

export type StartScaprocessResponse = typeof StartScaprocessResponseSchema.infer

export const TransactionAuthorisationSchema = type({
  scaAuthenticationData: ScaAuthenticationDataSchema,
}).describe('Content of the body of a transaction authorisation request\n')

export type TransactionAuthorisation = typeof TransactionAuthorisationSchema.infer

export const TransactionDetailsBodySchema = type({
  transactionDetails: TransactionsSchema,
}).describe('Transaction details.')

export type TransactionDetailsBody = typeof TransactionDetailsBodySchema.infer

export const TransactionsResponse200JsonSchema = type({
  '_links?': LinksDownloadSchema,
  'account?': AccountReference16CHSchema,
  'balances?': BalanceListSchema,
  'transactions?': AccountReportSchema,
}).describe(
  'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
)

export type TransactionsResponse200Json = typeof TransactionsResponse200JsonSchema.infer

export const UpdatePsuAuthenticationSchema = type({ psuData: PsuDataSchema }).describe(
  'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
)

export type UpdatePsuAuthentication = typeof UpdatePsuAuthenticationSchema.infer

export const UpdatePsuAuthenticationResponseSchema = type({
  '_links?': LinksUpdatePsuAuthenticationSchema,
  'authorisationId?': AuthorisationIdSchema,
  'challengeData?': ChallengeDataSchema,
  'chosenScaMethod?': AuthenticationObjectSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful update PSU authentication request.')

export type UpdatePsuAuthenticationResponse = typeof UpdatePsuAuthenticationResponseSchema.infer

export const UpdatePsuIdenticationResponseSchema = type({
  _links: LinksUpdatePsuIdentificationSchema,
  'currencyConversionFees?': AmountSchema,
  'estimatedInterbankSettlementAmount?': AmountSchema,
  'estimatedTotalAmount?': AmountSchema,
  'psuMessage?': PsuMessageTextSchema,
  'scaMethods?': ScaMethodsSchema,
  scaStatus: ScaStatusSchema,
  'transactionFees?': AmountSchema,
}).describe('Body of the JSON response for a successful update PSU identification request.')

export type UpdatePsuIdenticationResponse = typeof UpdatePsuIdenticationResponseSchema.infer

export const AuthorizationParamsSchema = AuthorizationSchema
export const DigestParamsSchema = type('string')
export const PSUAcceptParamsSchema = type('string')
export const PSUAcceptCharsetParamsSchema = type('string')
export const PSUAcceptEncodingParamsSchema = type('string')
export const PSUAcceptLanguageParamsSchema = type('string')
export const PSUCorporateIDParamsSchema = type('string')
export const PSUCorporateIDTypeParamsSchema = type('string')
export const PSUDeviceIDParamsSchema = type('string')
export const PSUGeoLocationParamsSchema = type('string').and(
  /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
)
export const PSUHttpMethodParamsSchema = type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'")
export const PSUIDParamsSchema = type('string')
export const PSUIDTypeParamsSchema = type('string')
export const PSUIPAddressConditionalForAisParamsSchema = type('string.ip.v4')
export const PSUIPAddressMandatoryParamsSchema = type('string.ip.v4')
export const PSUIPAddressOptionalParamsSchema = type('string.ip.v4')
export const PSUIPPortParamsSchema = type('string')
export const PSUUserAgentParamsSchema = type('string')
export const SignatureParamsSchema = type('string')
export const TPPBrandLoggingInformationParamsSchema = type('string')
export const TPPExplicitAuthorisationPreferredParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TPPNokRedirectURIParamsSchema = type('string.url')
export const TPPNotificationContentPreferredParamsSchema = type('string')
export const TPPNotificationURIParamsSchema = type('string')
export const TPPRedirectPreferredParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TPPRedirectURIParamsSchema = type('string.url')
export const TPPRejectionNoFundsPreferredParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TPPSignatureCertificateParamsSchema = type('string')
export const XRequestIDParamsSchema = type('string')
export const AccountIdParamsSchema = AccountIdSchema
export const AuthorisationIdParamsSchema = AuthorisationIdSchema
export const BasketIdPATHParamsSchema = BasketIdSchema
export const BookingStatusParamsSchema = type("'information' | 'booked' | 'pending' | 'both'")
export const ConsentIdHEADERMandatoryParamsSchema = ConsentIdSchema
export const ConsentIdHEADEROptionalParamsSchema = ConsentIdSchema
export const ConsentIdPATHParamsSchema = ConsentIdSchema
export const DateFromParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const DateToParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const DeltaListParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const EntryReferenceFromParamsSchema = type('string')
export const PaymentIdParamsSchema = PaymentIdSchema
export const PaymentProductParamsSchema = type(
  "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
)
export const PaymentServiceParamsSchema = type("'payments' | 'bulk-payments' | 'periodic-payments'")
export const TransactionIdParamsSchema = TransactionIdSchema
export const WithBalanceQueryParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))

export const ASPSPMultipleConsentSupportHeaderSchema = type('boolean')
export const ASPSPNotificationContentHeaderSchema = type('string')
export const ASPSPNotificationSupportHeaderSchema = type('boolean')
export const ASPSPSCAApproachHeaderSchema = type("'EMBEDDED' | 'DECOUPLED' | 'REDIRECT'")
export const LocationHeaderSchema = type('string')
export const XRequestIDHeaderSchema = type('string')

export const BearerAuthOAuthSecurityScheme = {
  description:
    'Bearer Token. \n\nIs contained only, if an OAuth2 based authentication was performed in a pre-step or \nan OAuth2 based SCA was performed in a preceding AIS service in the same session.\n',
  scheme: 'bearer',
  type: 'http',
}

export const ConfirmationOfFundsRequestBody = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/confirmationOfFundsExample' } },
      schema: ConfirmationOfFundsSchema,
    },
  },
  description: 'Request body for a confirmation of funds request.\n',
  required: true,
}
export const ConsentsRequestBody = {
  content: {
    'application/json': {
      examples: {
        'Consent Request on Account List or without Indication of dedicated Accounts': {
          $ref: '#/components/examples/consentsExample_without_Accounts',
        },
        'Consent Request on Dedicated Accounts': {
          $ref: '#/components/examples/consentsExample_DedicatedAccounts',
        },
        'Consent on Account List of Available Accounts': {
          $ref: '#/components/examples/consentsExample_AccountList',
        },
      },
      schema: ConsentsSchema,
    },
  },
  description: 'Request body for a consents request.\n',
}
export const PaymentInitiationRequestBody = {
  content: {
    'application/json': {
      examples: {
        "Example 10: 'payments' - 'paymentInitiation_swiss-cross-border-credit-transfers_json_1'": {
          $ref: '#/components/examples/paymentInitiation_swiss-cross-border-credit-transfers_json_1',
        },
        "Example 11: 'payments' - 'paymentInitiation_swiss-cross-border-credit-transfers_json_2'": {
          $ref: '#/components/examples/paymentInitiation_swiss-cross-border-credit-transfers_json_2',
        },
        "Example 12 (generic NextGenPSD2): 'periodic-payments' - 'sepa-credit-transfers'": {
          $ref: '#/components/examples/paymentInitiationSctBody_periodic-payments_json',
        },
        "Example 13 (generic NextGenPSD2): 'bulk-payments' - 'sepa-credit-transfers'": {
          $ref: '#/components/examples/paymentInitiationSctBody_bulk-payments_json',
        },
        "Example 1: 'payments' - 'paymentInitiation_domestic-swiss-credit-transfers-isr_json_1'": {
          $ref: '#/components/examples/paymentInitiation_domestic-swiss-credit-transfers-isr_json_1',
        },
        "Example 2: 'payments' - 'paymentInitiation_domestic-swiss-credit-transfers-isr_json_2'": {
          $ref: '#/components/examples/paymentInitiation_domestic-swiss-credit-transfers-isr_json_2',
        },
        "Example 3: 'payments' - 'paymentInitiation_domestic-swiss-credit-transfers_json_1'": {
          $ref: '#/components/examples/paymentInitiation_domestic-swiss-credit-transfers_json_1',
        },
        "Example 4: 'payments' - 'paymentInitiation_domestic-swiss-credit-transfers_json_2'": {
          $ref: '#/components/examples/paymentInitiation_domestic-swiss-credit-transfers_json_2',
        },
        "Example 5: 'payments' - 'paymentInitiation_domestic-swiss-credit-transfers-qr_json_1'": {
          $ref: '#/components/examples/paymentInitiation_domestic-swiss-credit-transfers-qr_json_1',
        },
        "Example 6: 'payments' - 'paymentInitiation_domestic-swiss-foreign-credit-transfers_json_1'":
          {
            $ref: '#/components/examples/paymentInitiation_domestic-swiss-foreign-credit-transfers_json_1',
          },
        "Example 7: 'payments' - 'paymentInitiation_domestic-swiss-foreign-credit-transfers_json_2'":
          {
            $ref: '#/components/examples/paymentInitiation_domestic-swiss-foreign-credit-transfers_json_2',
          },
        "Example 8: 'payments' - 'paymentInitiation_swiss-sepa-credit-transfers_json_1'": {
          $ref: '#/components/examples/paymentInitiation_swiss-sepa-credit-transfers_json_1',
        },
        "Example 9: 'payments' - 'paymentInitiation_swiss-sepa-credit-transfers_json_2'": {
          $ref: '#/components/examples/paymentInitiation_swiss-sepa-credit-transfers_json_2',
        },
      },
      schema: type(type(PaymentInitiationJsonSchema).or(PeriodicPaymentInitiationJsonSchema)).or(
        BulkPaymentInitiationJsonSchema,
      ),
    },
    'application/xml': {
      examples: {
        "Example 1: 'payments' - 'pain.001-sepa-credit-transfers'": {
          $ref: '#/components/examples/pain.001.001_SCT_singleTransaction',
        },
      },
      schema: type(
        type(
          type(
            type(PaymentInitiationSctPain001Schema).or(PaymentInitiationSctInstPain001Schema),
          ).or(PaymentInitiationTarget2Pain001Schema),
        ).or(PaymentInitiationCrossBorderPain001Schema),
      ).or(PaymentInitiationSwissSixPain001Schema),
    },
    'multipart/form-data': { schema: PeriodicPaymentInitiationMultipartBodySchema },
  },
  description:
    'JSON request body for a payment inition request message.\n\nThere are the following payment-products supported:\n  * "domestic-swiss-credit-transfers-isr"\n  * "domestic-swiss-credit-transfers"\n  * "domestic-swiss-credit-transfers-qr"\n  * "domestic-swiss-foreign-credit-transfers"\n  * "swiss-sepa-credit-transfers" with JSON-Body\n  * "swiss-cross-border-credit-transfers" with JSON-Body\n  * "pain.001-sepa-credit-transfers" with XML pain.001.001.03 body for SCT scheme\n    Only country specific schemes are currently available\n  * "pain.001-cross-border-credit-transfers" with pain.001 body.\n    Only country specific schemes are currently available\n  * "pain.001-swiss-six-credit-transfers"\n\nThere are the following payment-services supported:\n  * "payments"\n  * "periodic-payments"\n  * "bulk-paments"\n\nAll optional, conditional and predefined but not yet used fields are defined.\n',
  required: true,
}
export const SigningBasketRequestBody = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/signingBasketExample' } },
      schema: SigningBasketSchema,
    },
  },
  description: 'Request body for a confirmation of an establishing signing basket request.\n',
}

export const BADREQUEST400AISResponse = {
  content: {
    'application/json': { schema: Error400NGAISSchema },
    'application/problem+json': { schema: Error400AISSchema },
  },
  description: 'Bad Request',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const BADREQUEST400PIISResponse = {
  content: {
    'application/json': { schema: Error400NGAISSchema },
    'application/problem+json': { schema: Error400AISSchema },
  },
  description: 'Bad Request',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const BADREQUEST400PISResponse = {
  content: {
    'application/json': { schema: Error400NGPISSchema },
    'application/problem+json': { schema: Error400PISSchema },
  },
  description: 'Bad Request',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const BADREQUEST400SBSResponse = {
  content: {
    'application/json': { schema: Error400NGSBSSchema },
    'application/problem+json': { schema: Error400SBSSchema },
  },
  description: 'Bad Request',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CONFLICT409AISResponse = {
  content: {
    'application/json': { schema: Error409NGAISSchema },
    'application/problem+json': { schema: Error409AISSchema },
  },
  description: 'Conflict',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CONFLICT409PIISResponse = {
  content: {
    'application/json': { schema: Error409NGPIISSchema },
    'application/problem+json': { schema: Error409PIISSchema },
  },
  description: 'Conflict',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CONFLICT409PISResponse = {
  content: {
    'application/json': { schema: Error409NGPISSchema },
    'application/problem+json': { schema: Error409PISSchema },
  },
  description: 'Conflict',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CONFLICT409SBSResponse = {
  content: {
    'application/json': { schema: Error409NGSBSSchema },
    'application/problem+json': { schema: Error409SBSSchema },
  },
  description: 'Conflict',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CREATED201ConsentsResponse = {
  content: {
    'application/json': {
      examples: {
        'Response in case of a redirect': {
          $ref: '#/components/examples/consentResponseExample1a_Redirect',
        },
        'Response in case of a redirect with a dedicated start of the authorisation process': {
          $ref: '#/components/examples/consentResponseExample1b_Redirect',
        },
        'Response in case of the OAuth2 approach with an implicit generated authorisation resource':
          { $ref: '#/components/examples/consentResponseExample2_OAuth2' },
        'Response in case of the decoupled approach': {
          $ref: '#/components/examples/consentResponseExample3_Decoupled',
        },
        'Response in case of the embedded approach': {
          $ref: '#/components/examples/consentResponseExample4_Embedded',
        },
      },
      schema: ConsentsResponse201Schema,
    },
  },
  description: 'Created',
  headers: {
    'ASPSP-Notification-Content': { $ref: '#/components/headers/ASPSP-Notification-Content' },
    'ASPSP-Notification-Support': { $ref: '#/components/headers/ASPSP-Notification-Support' },
    'ASPSP-SCA-Approach': { $ref: '#/components/headers/ASPSP-SCA-Approach' },
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CREATED201PaymentInitiationResponse = {
  content: {
    'application/json': {
      examples: {
        'Response in case of a redirect where an explicit authorisation start is needed': {
          $ref: '#/components/examples/paymentInitiationExample_json__RedirectExplicitAuthorisation',
        },
        'Response in case of a redirect with an implicitly created authorisation sub-resource': {
          $ref: '#/components/examples/paymentInitiationExample_json_Redirect',
        },
        'Response in case of an OAuth2 SCA approach approach with implicitly creating an authorisation sub-resource':
          { $ref: '#/components/examples/paymentInitiationExample_json_OAuth2' },
        'Response in case of the decoupled approach with explicit start of authorisation needed (will be done with the update PSU identification function)':
          { $ref: '#/components/examples/paymentInitiationExample_json_Decoupled' },
        'Response in case of the embedded approach with explicit start of authorisation': {
          $ref: '#/components/examples/paymentInitiationExample_json_Embedded',
        },
      },
      schema: PaymentInitationRequestResponse201Schema,
    },
  },
  description: 'CREATED',
  headers: {
    'ASPSP-Notification-Content': { $ref: '#/components/headers/ASPSP-Notification-Content' },
    'ASPSP-Notification-Support': { $ref: '#/components/headers/ASPSP-Notification-Support' },
    'ASPSP-SCA-Approach': { $ref: '#/components/headers/ASPSP-SCA-Approach' },
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CREATED201SigningBasketResponse = {
  content: {
    'application/json': {
      examples: {
        'Response (always with explicit authorization start)': {
          $ref: '#/components/examples/createSigningBasketResponseExample1',
        },
      },
      schema: SigningBasketResponse201Schema,
    },
  },
  description: 'Created',
  headers: {
    'ASPSP-Notification-Content': { $ref: '#/components/headers/ASPSP-Notification-Content' },
    'ASPSP-Notification-Support': { $ref: '#/components/headers/ASPSP-Notification-Support' },
    'ASPSP-SCA-Approach': { $ref: '#/components/headers/ASPSP-SCA-Approach' },
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const CREATED201StartScaProcessResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1: payments - Decoupled Approach': {
          $ref: '#/components/examples/startScaProcessResponseExample1',
        },
      },
      schema: StartScaprocessResponseSchema,
    },
  },
  description: 'Created',
  headers: {
    'ASPSP-SCA-Approach': { $ref: '#/components/headers/ASPSP-SCA-Approach' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const FORBIDDEN403AISResponse = {
  content: {
    'application/json': { schema: Error403NGAISSchema },
    'application/problem+json': { schema: Error403AISSchema },
  },
  description: 'Forbidden',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const FORBIDDEN403PIISResponse = {
  content: {
    'application/json': { schema: Error403NGPIISSchema },
    'application/problem+json': { schema: Error403PIISSchema },
  },
  description: 'Forbidden',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const FORBIDDEN403PISResponse = {
  content: {
    'application/json': { schema: Error403NGPISSchema },
    'application/problem+json': { schema: Error403PISSchema },
  },
  description: 'Forbidden',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const FORBIDDEN403SBSResponse = {
  content: {
    'application/json': { schema: Error403NGSBSSchema },
    'application/problem+json': { schema: Error403SBSSchema },
  },
  description: 'Forbidden',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const INTERNALSERVERERROR500AISResponse = {
  description: 'Internal Server Error',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const INTERNALSERVERERROR500PIISResponse = {
  description: 'Internal Server Error',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const INTERNALSERVERERROR500PISResponse = {
  description: 'Internal Server Error',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const INTERNALSERVERERROR500SBSResponse = {
  description: 'Internal Server Error',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const METHODNOTALLOWED405AISResponse = {
  content: {
    'application/json': { schema: Error405NGAISSchema },
    'application/problem+json': { schema: Error405AISSchema },
  },
  description: 'Method Not Allowed',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const METHODNOTALLOWED405PIISResponse = {
  content: {
    'application/json': { schema: Error405NGPIISSchema },
    'application/problem+json': { schema: Error405PIISSchema },
  },
  description: 'Method Not Allowed',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const METHODNOTALLOWED405PISResponse = {
  content: {
    'application/json': { schema: Error405NGPISSchema },
    'application/problem+json': { schema: Error405PISSchema },
  },
  description: 'Method Not Allowed',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const METHODNOTALLOWED405PISCANCResponse = {
  content: {
    'application/json': { schema: Error405NGPISCANCSchema },
    'application/problem+json': { schema: Error405PISCANCSchema },
  },
  description: 'Method Not Allowed',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const METHODNOTALLOWED405SBSResponse = {
  content: {
    'application/json': { schema: Error405NGSBSSchema },
    'application/problem+json': { schema: Error405SBSSchema },
  },
  description: 'Method Not Allowed',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTACCEPTABLE406AISResponse = {
  content: {
    'application/json': { schema: Error406NGAISSchema },
    'application/problem+json': { schema: Error406AISSchema },
  },
  description: 'Not Acceptable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTACCEPTABLE406PIISResponse = {
  description: 'Not Acceptable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTACCEPTABLE406PISResponse = {
  description: 'Not Acceptable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTACCEPTABLE406SBSResponse = {
  description: 'Not Acceptable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTFOUND404AISResponse = {
  content: {
    'application/json': { schema: Error404NGAISSchema },
    'application/problem+json': { schema: Error404AISSchema },
  },
  description: 'Not found',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTFOUND404PIISResponse = {
  content: {
    'application/json': { schema: Error404NGPIISSchema },
    'application/problem+json': { schema: Error404PIISSchema },
  },
  description: 'Not found',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTFOUND404PISResponse = {
  content: {
    'application/json': { schema: Error404NGPISSchema },
    'application/problem+json': { schema: Error404PISSchema },
  },
  description: 'Not found',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOTFOUND404SBSResponse = {
  content: {
    'application/json': { schema: Error404NGSBSSchema },
    'application/problem+json': { schema: Error404SBSSchema },
  },
  description: 'Not found',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const NOCONTENT204ConsentsResponse = {
  description: 'No Content',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const NOCONTENT204PaymentInitiationCancelResponse = {
  description: 'No Content',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const NOCONTENT204SigningBasketResponse = {
  description: 'No Content',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200AccountDetailsResponse = {
  content: {
    'application/json': {
      examples: {
        'Multicurrency Account': {
          $ref: '#/components/examples/accountDetailsMulticurrencyAccount',
        },
        'Regular Account': { $ref: '#/components/examples/accountDetailsRegularAccount' },
      },
      schema: type({ account: AccountDetailsSchema }),
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200AccountListResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': { $ref: '#/components/examples/accountListExample1' },
        'Example 2': { $ref: '#/components/examples/accountListExample2' },
        'Example 3': { $ref: '#/components/examples/accountListExample3' },
      },
      schema: AccountListSchema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200AccountsTransactionsResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1': { $ref: '#/components/examples/transactionsExample1_RegularAccount_json' },
        'Example 2': { $ref: '#/components/examples/transactionsExample2_Download_json' },
        'Example 3': {
          $ref: '#/components/examples/transactionsExample3_MulticurrencyAccount_json',
        },
        'Swiss Example': {
          $ref: '#/components/examples/transactionsExampleCH_MulticurrencyAccount_json',
        },
      },
      schema: TransactionsResponse200JsonSchema,
    },
    'application/xml': {
      examples: { 'Example camt.053': { $ref: '#/components/examples/camt.053_simple_xml' } },
      schema: type(type(Camt052Schema).or(Camt053Schema))
        .or(Camt054Schema)
        .describe(
          'Body of the XML response for a successful read transaction list request.\nThe body has the structure of a either a camt.052 or camt.053 message.\nThe camt.052 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request. In addition the ASPSP might offer camt.054x structure e.g. in a corporate setting.',
        ),
    },
    'text/plain': {
      schema: type(Mt940Schema)
        .or(Mt942Schema)
        .describe(
          'Body of the Text response for a successful read transaction list request.\nThe body has the structure of a MT94x message.\nThe response body consists of an MT940 or MT942 format in a text structure. The MT942 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request.',
        ),
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200AuthorisationsResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/authorisationListExample' } },
      schema: AuthorisationsSchema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200BalancesResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1: Regular Account': {
          $ref: '#/components/examples/balancesExample1_RegularAccount',
        },
        'Example 2: Multicurrency Account': {
          $ref: '#/components/examples/balancesExample2_MulticurrencyAcount',
        },
        'Example 3:': { $ref: '#/components/examples/balancesExample3_RegularAccount' },
      },
      schema: ReadAccountBalanceResponse200Schema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200CardAccountBalancesResponse = {
  content: {
    'application/json': {
      examples: { 'Example:': { $ref: '#/components/examples/balancesExample_CardAccount' } },
      schema: ReadCardAccountBalanceResponse200Schema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200CardAccountDetailsResponse = {
  content: {
    'application/json': {
      examples: { 'Card Account': { $ref: '#/components/examples/cardAccountDetailsExample' } },
      schema: type({ cardAccount: CardAccountDetailsSchema }),
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200CardAccountListResponse = {
  content: {
    'application/json': {
      examples: { 'Example 1': { $ref: '#/components/examples/cardAccountListExample1' } },
      schema: CardAccountListSchema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200CardAccountsTransactionsResponse = {
  content: { 'application/json': { schema: CardAccountsTransactionsResponse200Schema } },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200ConfirmationOfFundsResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/confirmationOfFundsResponseExample' } },
      schema: type({ fundsAvailable: FundsAvailableSchema }).describe(
        'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
      ),
    },
  },
  description: 'OK',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const OK200ConsentInformationResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/consentsInformationResponseExample' } },
      schema: ConsentInformationResponse200JsonSchema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200ConsentStatusResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/consentStatusResponseExample1' } },
      schema: ConsentStatusResponse200Schema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200GetSigningBasketResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/getSigningBasketResponseExample1' } },
      schema: SigningBasketResponse200Schema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200PaymentInitiationInformationResponse = {
  content: {
    'application/json': {
      schema: type(
        type(PaymentInitiationWithStatusResponseSchema).or(
          PeriodicPaymentInitiationWithStatusResponseSchema,
        ),
      ).or(BulkPaymentInitiationWithStatusResponseSchema),
    },
    'application/xml': {
      examples: {
        "Example 1: 'payments' - 'pain.001-sepa-credit-transfers'": {
          $ref: '#/components/examples/pain.001.001_SCT_singleTransaction',
        },
      },
      schema: type(
        type(
          type(
            type(PaymentInitiationSctPain001Schema).or(PaymentInitiationSctInstPain001Schema),
          ).or(PaymentInitiationTarget2Pain001Schema),
        ).or(PaymentInitiationCrossBorderPain001Schema),
      ).or(PaymentInitiationSwissSixPain001Schema),
    },
    'multipart/form-data': { schema: PeriodicPaymentInitiationMultipartBodySchema },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200PaymentInitiationStatusResponse = {
  content: {
    'application/json': {
      examples: {
        extended: { $ref: '#/components/examples/paymentInitiationStatusResponse_json_Extended' },
        simple: { $ref: '#/components/examples/paymentInitiationStatusResponse_json_Simple' },
      },
      schema: PaymentInitiationStatusResponse200JsonSchema,
    },
    'application/xml': {
      examples: {
        'Payment Initiation Status Response Body XML for SCT': {
          $ref: '#/components/examples/pain.002.001_SCT_singleTransaction',
        },
      },
      schema: PaymentInitiationStatusResponse200XmlSchema,
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200ScaStatusResponse = {
  content: { 'application/json': { schema: ScaStatusResponseSchema } },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200SigningBasketStatusResponse = {
  content: { 'application/json': { schema: SigningBasketStatusResponse200Schema } },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200TransactionDetailsResponse = {
  content: {
    'application/json': {
      examples: {
        'Example 1: Regular Account': { $ref: '#/components/examples/transactionDetailsExample' },
      },
      schema: type({ transactionsDetails: TransactionDetailsBodySchema }),
    },
  },
  description: 'OK',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const OK200UpdatePsuDataResponse = {
  content: {
    'application/json': {
      examples: {
        'Authorisation confirmation': {
          $ref: '#/components/examples/authorisationConfirmationResponseExample',
        },
        'Select PSU authentication - payment initiation method (Embedded Approach)': {
          $ref: '#/components/examples/selectPsuAuthenticationMethodResponseExample_Embedded_payments',
        },
        'Transaction authorisation (Embedded Approach)': {
          $ref: '#/components/examples/transactionAuthorisationResponseExample',
        },
        'Update PSU authentication - payment pnitiation (Embedded Approach)': {
          $ref: '#/components/examples/updatePsuAuthenticationResponseExample_Embedded_payments',
        },
        'Update PSU identification - payment pnitiation (Decoupled Approach)': {
          $ref: '#/components/examples/updatePsuIdentificationResponseExample_Decoupled_payments',
        },
      },
      schema: type(
        type(
          type(
            type(UpdatePsuIdenticationResponseSchema).or(UpdatePsuAuthenticationResponseSchema),
          ).or(SelectPsuAuthenticationMethodResponseSchema),
        ).or(ScaStatusResponseSchema),
      ).or(AuthorisationConfirmationResponseSchema),
    },
  },
  description: 'OK',
  headers: {
    'ASPSP-SCA-Approach': { $ref: '#/components/headers/ASPSP-SCA-Approach' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const RECEIVED202PaymentInitiationCancelResponse = {
  content: {
    'application/json': {
      examples: { Example: { $ref: '#/components/examples/paymentInitiationCancelResponse-202' } },
      schema: PaymentInitiationCancelResponse202Schema,
    },
  },
  description: 'Received',
  headers: { 'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' } },
}
export const REQUESTTIMEOUT408AISResponse = {
  description: 'Request Timeout',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const REQUESTTIMEOUT408PIISResponse = {
  description: 'Request Timeout',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const REQUESTTIMEOUT408PISResponse = {
  description: 'Request Timeout',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const REQUESTTIMEOUT408SBSResponse = {
  description: 'Request Timeout',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const SERVICEUNAVAILABLE503AISResponse = {
  description: 'Service Unavailable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const SERVICEUNAVAILABLE503PIISResponse = {
  description: 'Service Unavailable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const SERVICEUNAVAILABLE503PISResponse = {
  description: 'Service Unavailable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const SERVICEUNAVAILABLE503SBSResponse = {
  description: 'Service Unavailable',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const TOOMANYREQUESTS429AISResponse = {
  content: {
    'application/json': { schema: Error429NGAISSchema },
    'application/problem+json': { schema: Error429AISSchema },
  },
  description: 'Too Many Requests',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const TOOMANYREQUESTS429PIISResponse = {
  description: 'Too Many Requests',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const TOOMANYREQUESTS429PISResponse = {
  description: 'Too Many Requests',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const TOOMANYREQUESTS429SBSResponse = {
  description: 'Too Many Requests',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNAUTHORIZED401AISResponse = {
  content: {
    'application/json': { schema: Error401NGAISSchema },
    'application/problem+json': { schema: Error401AISSchema },
  },
  description: 'Unauthorized',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNAUTHORIZED401PIISResponse = {
  content: {
    'application/json': { schema: Error401NGPIISSchema },
    'application/problem+json': { schema: Error401PIISSchema },
  },
  description: 'Unauthorized',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNAUTHORIZED401PISResponse = {
  content: {
    'application/json': { schema: Error401NGPISSchema },
    'application/problem+json': { schema: Error401PISSchema },
  },
  description: 'Unauthorized',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNAUTHORIZED401SBSResponse = {
  content: {
    'application/json': { schema: Error401NGSBSSchema },
    'application/problem+json': { schema: Error401SBSSchema },
  },
  description: 'Unauthorized',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNSUPPORTEDMEDIATYPE415AISResponse = {
  description: 'Unsupported Media Type',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNSUPPORTEDMEDIATYPE415PIISResponse = {
  description: 'Unsupported Media Type',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNSUPPORTEDMEDIATYPE415PISResponse = {
  description: 'Unsupported Media Type',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}
export const UNSUPPORTEDMEDIATYPE415SBSResponse = {
  description: 'Unsupported Media Type',
  headers: {
    Location: { $ref: '#/components/headers/Location' },
    'X-Request-ID': { $ref: '#/components/headers/X-Request-ID' },
  },
}

export const AccountDetailsMulticurrencyAccountExample = {
  description: 'Account details for a multicurrency account.',
  value: {
    account: {
      _links: {
        balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
        transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
      },
      cashAccountType: 'CACC',
      currency: 'XXX',
      iban: 'FR7612345987650123456789014',
      name: 'Aggregation Account',
      ownerName: 'Heike Mustermann',
      product: 'Multicurrency Account',
      resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
    },
  },
}
export const AccountDetailsRegularAccountExample = {
  description: 'Account details for a regular Account.',
  value: {
    account: {
      _links: {
        balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
        transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
      },
      cashAccountType: 'CACC',
      currency: 'EUR',
      iban: 'FR7612345987650123456789014',
      name: 'Main Account',
      ownerName: 'Heike Mustermann',
      product: 'Girokonto',
      resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
    },
  },
}
export const AccountListExample1Example = {
  description:
    'Response in case of an example, where the consent has been given on two different IBANs.',
  summary: 'Account list Example 1',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456789',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
}
export const AccountListExample2Example = {
  description:
    'Response in case of an example where consent on transactions and balances has been given to a multicurrency account which has two sub-accounts with currencies EUR and USD, and where the ASPSP is giving the data access only on sub-account level.\n',
  summary: 'Account list Example 2',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456788',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
}
export const AccountListExample3Example = {
  description:
    'Account list response in case of an example where consent on balances and transactions has been given to \na multicurrency account which has two sub-accounts with currencies EUR and USD and where the ASPSP is giving \nthe data access on aggregation level and on sub-account level.\n',
  summary: 'Account list Example 3',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e333/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e333/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'XXX',
        iban: 'DE2310010010123456788',
        name: 'Aggregation Account',
        product: 'Multi currency account',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456788',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
}
export const AuthorisationConfirmationExampleRedirectExample = {
  description: 'Authorisation confirmation request body for the redirect approach.',
  value: { confirmationCode: '2256ffgh' },
}
export const AuthorisationConfirmationResponseExampleExample = {
  description: 'Response of an authorisation confirmation request.',
  value: {
    _links: { status: { href: '/v1/payments/sepa-credit-transfers/qwer3456tzui7890/status' } },
    scaStatus: 'finalised',
  },
}
export const AuthorisationListExampleExample = { value: { authorisationIds: ['123auth456'] } }
export const BalancesExample1RegularAccountExample = {
  description: 'Response for a read balance request in case of a regular account.',
  value: {
    account: { iban: 'FR7612345987650123456789014' },
    balances: [
      {
        balanceAmount: { amount: '500.00', currency: 'EUR' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '900.00', currency: 'EUR' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-25T15:30:35.035Z',
      },
    ],
  },
}
export const BalancesExample2MulticurrencyAcountExample = {
  description:
    'Response in case of a multicurrency account with one account in EUR,\none in USD, where the ASPSP has delivered a link to the balance endpoint relative to the aggregated\nmulticurrency account (aggregation level).\n',
  value: {
    balances: [
      {
        balanceAmount: { amount: '500.00', currency: 'EUR' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '900.00', currency: 'EUR' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-25T15:30:35.035Z',
      },
      {
        balanceAmount: { amount: '350.00', currency: 'USD' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '350.00', currency: 'USD' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-24T14:30:21Z',
      },
    ],
  },
}
export const BalancesExample3RegularAccountExample = {
  description:
    'Response in case of a regular account where the corresponding balances in the online channel is reported independently from account statements with fixed dates, i.e. always displaying running balance for current time.',
  value: {
    balances: [
      { balanceAmount: { amount: '1000.00', currency: 'EUR' }, balanceType: 'interimBooked' },
      { balanceAmount: { amount: '300.00', currency: 'EUR' }, balanceType: 'interimAvailable' },
      {
        balanceAmount: { amount: '5300.00', currency: 'EUR' },
        balanceType: 'interimAvailable',
        creditLimitIncluded: true,
      },
    ],
  },
}
export const BalancesExampleCardAccountExample = {
  description: 'Response in case of card account balance request.\n',
  value: {
    balances: [
      { debitAccounting: true },
      { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
      { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
    ],
    cardAccount: { maskedPan: '525412******3241' },
  },
}
export const BbanExampleIsrCH01Example = { value: '01-43884-8' }
export const Camt053SimpleXmlExample = {
  description: 'A camt.053 message',
  value:
    '<?xml version="1.0" encoding="UTF-8"?> <Document xsi:schemaLocation="urn:iso:std:iso:20022:tech:xsd:camt.053.001.04 camt.053.001.04.xsd" xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.04" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n  <BkToCstmrStmt>\n    <GrpHdr>\n      <MsgId>MSGID-C053.01.00.10-110725163809-01</MsgId>\n      <CreDtTm>2017-07-25T19:30:47</CreDtTm>\n      <MsgPgntn>\n        <PgNb>1</PgNb>\n        <LastPgInd>true</LastPgInd>\n      </MsgPgntn>\n    </GrpHdr>\n    <Stmt>\n      <Id>STMID-C053.01.00.10-110725163809-01</Id>\n      <ElctrncSeqNb>147</ElctrncSeqNb>\n      <CreDtTm>2017-07-25T19:30:47</CreDtTm>\n      <Acct>\n        <Id>\n          <IBAN>CH9581320000001998736</IBAN>\n        </Id>\n      </Acct>\n      <Bal>\n        <Tp>\n          <CdOrPrtry>\n            <Cd>OPBD</Cd>\n          </CdOrPrtry>\n        </Tp>\n        <Amt Ccy="CHF">2501.50</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Dt>\n          <Dt>2017-07-24</Dt>\n        </Dt>\n      </Bal>\n      <Bal>\n        <Tp>\n          <CdOrPrtry>\n            <Cd>CLBD</Cd>\n          </CdOrPrtry>\n        </Tp>\n        <Amt Ccy="CHF">2397.2</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Dt>\n          <Dt>2017-07-25</Dt>\n        </Dt>\n      </Bal>\n      <Ntry>\n        <NtryRef>010001628</NtryRef>\n        <Amt Ccy="CHF">145.70</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Sts>BOOK</Sts>\n        <BookgDt>\n          <Dt>2017-07-25</Dt>\n        </BookgDt>\n        <ValDt>\n          <Dt>2017-07-25</Dt>\n        </ValDt>\n        <AcctSvcrRef>P001.01.00.01-110718163809</AcctSvcrRef>\n        <BkTxCd>\n          <Domn>\n            <Cd>PMNT</Cd>\n            <Fmly>\n              <Cd>RCDT</Cd>\n              <SubFmlyCd>VCOM</SubFmlyCd>\n            </Fmly>\n          </Domn>\n        </BkTxCd>\n        <NtryDtls>\n          <Btch>\n            <NbOfTxs>2</NbOfTxs>\n          </Btch>\n          <TxDtls>\n            <Refs>\n              <AcctSvcrRef>P001.01.00.01-110718163809-01</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">100</Amt>\n            <CdtDbtInd>CRDT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>RCDT</Cd>\n                  <SubFmlyCd>VCOM</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n            <RmtInf>\n              <Strd>\n                <CdtrRefInf>\n                  <Tp>\n                    <CdOrPrtry>\n                      <Prtry>ISR Reference</Prtry>\n                    </CdOrPrtry>\n                  </Tp>\n                  <Ref>123456789012345678901234567</Ref>\n                </CdtrRefInf>\n              </Strd>\n            </RmtInf>\n          </TxDtls>\n          <TxDtls>\n            <Refs>\n              <AcctSvcrRef>P001.01.00.01-110718163809-02</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">45.70</Amt>\n            <CdtDbtInd>CRDT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>RCDT</Cd>\n                  <SubFmlyCd>VCOM</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n            <RmtInf>\n              <Strd>\n                <CdtrRefInf>\n                  <Tp>\n                    <CdOrPrtry>\n                      <Prtry>ISR Reference</Prtry>\n                    </CdOrPrtry>\n                  </Tp>\n                  <Ref>123456000012345678901234567</Ref>\n                </CdtrRefInf>\n              </Strd>\n            </RmtInf>\n          </TxDtls>\n        </NtryDtls>\n      </Ntry>\n      <Ntry>\n        <Amt Ccy="CHF">250.00</Amt>\n        <CdtDbtInd>DBIT</CdtDbtInd>\n        <Sts>BOOK</Sts>\n        <BookgDt>\n          <Dt>2017-07-25</Dt>\n        </BookgDt>\n        <ValDt>\n          <Dt>2017-07-25</Dt>\n        </ValDt>\n        <AcctSvcrRef>P001.01.00.02-110718163809</AcctSvcrRef>\n        <BkTxCd>\n          <Domn>\n            <Cd>PMNT</Cd>\n            <Fmly>\n              <Cd>ICDT</Cd>\n              <SubFmlyCd>AUTT</SubFmlyCd>\n            </Fmly>\n          </Domn>\n        </BkTxCd>\n        <NtryDtls>\n          <TxDtls>\n            <Refs>\n            <AcctSvcrRef>P001.01.00.02-110718163809-01</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">250.00</Amt>\n            <CdtDbtInd>DBIT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>ICDT</Cd>\n                  <SubFmlyCd>AUTT</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n          </TxDtls>\n        </NtryDtls>\n      </Ntry>\n    </Stmt>\n  </BkToCstmrStmt>\n</Document>\n',
}
export const CardAccountDetailsExampleExample = {
  description: 'Card account details example.\n',
  summary: 'Card account details example 1',
  value: {
    cardAccount: {
      _links: {
        transactions: {
          href: '/v1/card-accounts/3d9a81b3-a47d-4130-8765-a9c0ff861b99/transactions',
        },
      },
      balances: [
        { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
        { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
      ],
      creditLimit: { amount: '15000', currency: 'EUR' },
      currency: 'EUR',
      debitAccounting: true,
      maskedPan: '525412******3241',
      name: 'Main',
      ownerName: 'Heike Mustermann',
      product: 'Basic Credit',
      resourceId: '3d9a81b3-a47d-4130-8765-a9c0ff861b99',
      status: 'enabled',
    },
  },
}
export const CardAccountListExample1Example = {
  description: 'Card account list example.\n',
  summary: 'Card account list example 1',
  value: {
    cardAccounts: [
      {
        _links: {
          transactions: {
            href: '/v1/card-accounts/3d9a81b3-a47d-4130-8765-a9c0ff861b99/transactions',
          },
        },
        balances: [
          { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
          { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
        ],
        creditLimit: { amount: '15000', currency: 'EUR' },
        currency: 'EUR',
        maskedPan: '525412******3241',
        name: 'Main',
        product: 'Basic Credit',
        resourceId: '3d9a81b3-a47d-4130-8765-a9c0ff861b99',
        status: 'enabled',
      },
    ],
  },
}
export const ConfirmationOfFundsExampleExample = {
  description: 'Request body for a confirmation of funds.',
  value: {
    account: { iban: 'DE23100120020123456789' },
    cardNumber: '12345678901234',
    instructedAmount: { amount: '123', currency: 'EUR' },
  },
}
export const ConfirmationOfFundsResponseExampleExample = {
  description: 'Response for a confirmation of funds request.',
  value: { fundsAvailable: 'true' },
}
export const ConsentResponseExample1aRedirectExample = {
  description: 'Consent request response in case of a redirect.',
  value: {
    _links: {
      scaRedirect: { href: 'https://www.testbank.com/authentication/1234-wertiq-983' },
      scaStatus: { href: 'v1/consents/1234-wertiq-983/authorisations/123auth567' },
      status: { href: '/v1/consents/1234-wertiq-983/status' },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
}
export const ConsentResponseExample1bRedirectExample = {
  description:
    'Consent request response in case of a redirect with a dedicated start of the authorisation process.',
  value: {
    _links: { startAuthorisation: { href: 'v1/consents/1234-wertiq-983/authorisations' } },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
}
export const ConsentResponseExample2OAuth2Example = {
  description:
    'Response in case of the OAuth2 approach with an implicit generated authorisation resource.',
  value: {
    _links: {
      scaOAuth: { href: 'https://www.testbank.com/oauth/.well-known/oauth-authorization-server' },
      scaStatus: { href: 'v1/consents/1234-wertiq-983/authorisations/123auth567' },
      self: { href: '/v1/consents/1234-wertiq-983' },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
}
export const ConsentResponseExample3DecoupledExample = {
  description: 'Response in case of the decoupled approach.',
  value: {
    _links: {
      startAuthorisationWithPsuIdentification: {
        href: '/v1/consents/1234-wertiq-983/authorisations',
      },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
}
export const ConsentResponseExample4EmbeddedExample = {
  description: 'Response in case of the embedded approach.',
  value: {
    _links: {
      startAuthorisationWithPsuAuthentication: {
        href: '/v1/consents/1234-wertiq-983/authorisations',
      },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
}
export const ConsentStatusResponseExample1Example = {
  description: 'Response for a consent status request.',
  value: { consentStatus: 'valid' },
}
export const ConsentsExampleAccountListExample = {
  description: 'Consent on account list of available accounts.',
  value: {
    access: { availableAccounts: 'allAccounts' },
    frequencyPerDay: 1,
    recurringIndicator: 'false',
    validUntil: '2017-08-06',
  },
}
export const ConsentsExampleDedicatedAccountsExample = {
  description: 'Consent request on dedicated accounts.',
  value: {
    access: {
      balances: [
        { iban: 'DE40100100103307118608' },
        { currency: 'USD', iban: 'DE02100100109307118603' },
        { iban: 'DE67100100101306118605' },
      ],
      transactions: [{ iban: 'DE40100100103307118608' }, { maskedPan: '123456xxxxxx1234' }],
    },
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
}
export const ConsentsExampleWithoutAccountsExample = {
  description: 'Consent request on account list or without indication of accounts.',
  value: {
    access: { balances: [], transactions: [] },
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
}
export const ConsentsInformationResponseExampleExample = {
  description: 'Consent request on account list or without indication of accounts.',
  value: {
    _links: { account: { href: '/v1/accounts' } },
    access: {
      balances: [{ iban: 'DE2310010010123456789' }],
      transactions: [{ iban: 'DE2310010010123456789' }, { pan: '123456xxxxxx3457' }],
    },
    consentStatus: 'valid',
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
}
export const CreateSigningBasketResponseExample1Example = {
  description: 'Response (always with explicit authorisation start).',
  value: {
    _links: {
      self: { href: '/v1/signing-baskets/1234-basket-567' },
      startAuthorisation: { href: '/v1/signing-baskets/1234-basket-567/authorisations' },
      status: { href: '/v1/signing-baskets/1234-basket-567/status' },
    },
    basketId: '1234-basket-567',
    transactionStatus: 'RCVD',
  },
}
export const GetSigningBasketResponseExample1Example = {
  value: { payments: ['1234pay567', '1234pay568', '1234pay888'], transactionStatus: 'ACTC' },
}
export const IbanExampleCH01Example = { value: 'CH02100100109307118603' }
export const IbanExampleDe01Example = { value: 'DE02100100109307118603' }
export const IbanExampleDe02Example = { value: 'DE23100120020123456789' }
export const IbanExampleDe03Example = { value: 'DE40100100103307118608' }
export const IbanExampleDe04Example = { value: 'DE67100100101306118605' }
export const IbanExampleDe05Example = { value: 'DE87200500001234567890' }
export const IbanExampleFr01Example = { value: 'FR7612345987650123456789014' }
export const IbanExampleNl01Example = { value: 'NL76RABO0359400371' }
export const IbanExampleSe01Example = { value: 'SE9412309876543211234567' }
export const MaskedPanExampleExample = { value: '123456xxxxxx1234' }
export const Pain001001SCTSingleTransactionExample = {
  description: 'A pain.001.001.03 message in case of SCT',
  value:
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03">\n  <CstmrCdtTrfInitn>\n    <GrpHdr>\n      <MsgId>MIPI-123456789RI-123456789</MsgId>\n      <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm>\n      <NbOfTxs>1</NbOfTxs>\n      <CtrlSum>123</CtrlSum>\n      <InitgPty>\n        <Nm>PaymentInitiator</Nm>\n        <Id><OrgId><Othr><Id>DE10000000012</Id>\n          <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id>\n      </InitgPty>\n    </GrpHdr>\n    <PmtInf>\n      <PmtInfId>BIPI-123456789RI-123456789</PmtInfId>\n      <PmtMtd>TRF</PmtMtd>\n      <NbOfTxs>1</NbOfTxs>\n      <CtrlSum>123</CtrlSum>\n      <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf>\n      <ReqdExctnDt>2017-02-15</ReqdExctnDt>\n      <Dbtr><Nm>PSU Name</Nm></Dbtr>\n      <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct>\n      <ChrgBr>SLEV</ChrgBr>\n      <CdtTrfTxInf>\n        <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId>\n        <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt>\n        <Cdtr><Nm>Merchant123</Nm></Cdtr>\n        <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct>\n        <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf>\n      </CdtTrfTxInf>\n    </PmtInf>\n  </CstmrCdtTrfInitn>\n</Document>\n',
}
export const Pain002001SCTSingleTransactionExample = {
  description: 'A pain.002.001.03 message in case of SCT',
  value:
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.002.001.03">\n  <CstmrPmtStsRpt>\n    <GrpHdr>\n      <MsgId>4572457256725689726906</MsgId>\n      <CreDtTm>2017-02-14T20:24:56.021Z</CreDtTm>\n      <DbtrAgt><FinInstnId><BIC>ABCDDEFF</BIC></FinInstnId></DbtrAgt>\n      <CdtrAgt><FinInstnId><BIC>DCBADEFF</BIC></FinInstnId></CdtrAgt>\n    </GrpHdr>\n    <OrgnlGrpInfAndSts>\n      <OrgnlMsgId>MIPI-123456789RI-123456789</OrgnlMsgId>\n      <OrgnlMsgNmId>pain.001.001.03</OrgnlMsgNmId>\n      <OrgnlCreDtTm>2017-02-14T20:23:34.000Z</OrgnlCreDtTm>\n      <OrgnlNbOfTxs>1</OrgnlNbOfTxs>\n      <OrgnlCtrlSum>123</OrgnlCtrlSum>\n      <GrpSts>ACCT</GrpSts>\n    </OrgnlGrpInfAndSts>\n    <OrgnlPmtInfAndSts>\n      <OrgnlPmtInfId>BIPI-123456789RI-123456789</OrgnlPmtInfId>\n      <OrgnlNbOfTxs>1</OrgnlNbOfTxs>\n      <OrgnlCtrlSum>123</OrgnlCtrlSum>\n      <PmtInfSts>ACCT</PmtInfSts>\n    </OrgnlPmtInfAndSts>\n  </CstmrPmtStsRpt>\n</Document>\n',
}
export const PaymentInitiationCancelResponse202Example = {
  value: {
    _links: {
      self: { href: '/v1/payments/123456scheduled789' },
      startAuthorisation: { href: '/v1/payments/123456scheduled789/cancellation-authorisations' },
      status: { href: '/v1/payments/123456scheduled789/status' },
    },
    transactionStatus: 'ACTC',
  },
}
export const PaymentInitiationExampleJsonDecoupledExample = {
  description:
    'Response in case of the decoupled approach with explicit start of authorisation needed',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthorisationWithPsuIdentification: {
        href: '/v1/payments/1234-wertiq-983/authorisations',
      },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
}
export const PaymentInitiationExampleJsonEmbeddedExample = {
  description: 'Response in case of the embedded approach with explicit start of authorisation',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthenticationWithPsuAuthentication: {
        href: '/v1/payments/1234-wertiq-983/authorisations',
      },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
}
export const PaymentInitiationExampleJsonOAuth2Example = {
  description:
    'Response in case of an OAuth2 SCA approach approach with implicitly creating an authorisation sub-resource',
  value: {
    _links: {
      scaOAuth: { href: 'https://www.testbank.com/oauth/.well-known/oauth-authorization-server' },
      scaStatus: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
      self: { href: '/v1/payments/1234-wertiq-983' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
}
export const PaymentInitiationExampleJsonRedirectExample = {
  description:
    'Response in case of a redirect with an implicitly created authorisation sub-resource',
  value: {
    _links: {
      scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
      scaStatus: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
      self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
}
export const PaymentInitiationExampleJsonRedirectExplicitAuthorisationExample = {
  description: 'Response in case of a redirect with an explicit authorisation start',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthorisation: { href: '/v1/payments1234-wertiq-983/authorisations' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
}
export const PaymentInitiationSctBodyBulkPaymentsJsonExample = {
  value: {
    batchBookingPreferred: 'true',
    debtorAccount: { iban: 'DE40100100103307118608' },
    paymentInformationId: 'my-bulk-identification-1234',
    payments: [
      {
        creditorAccount: { iban: 'DE02100100109307118603' },
        creditorName: 'Merchant123',
        'instructedAmount"': { amount: '123.50', currency: 'EUR' },
        remittanceInformationUnstructured: 'Ref Number Merchant 1',
      },
      {
        creditorAccount: { iban: 'FR7612345987650123456789014' },
        creditorName: 'Merchant456',
        'instructedAmount"': { amount: '34.10', currency: 'EUR' },
        remittanceInformationUnstructured: 'Ref Number Merchant 2',
      },
    ],
    requestedExecutionDate: '2018-08-01',
  },
}
export const PaymentInitiationSctBodyPaymentsJsonExample = {
  value: {
    creditorAccount: { iban: 'DE02100100109307118603' },
    creditorName: 'Merchant123',
    debtorAccount: { iban: 'DE40100100103307118608' },
    instructedAmount: { amount: '123.50', currency: 'EUR' },
    remittanceInformationUnstructured: 'Ref Number Merchant',
  },
}
export const PaymentInitiationSctBodyPeriodicPaymentsJsonExample = {
  value: {
    creditorAccount: { iban: 'DE23100120020123456789' },
    creditorName: 'Merchant123',
    dayOfExecution: '01',
    debtorAccount: { iban: 'DE40100100103307118608' },
    executionRule: 'preceding',
    frequency: 'Monthly',
    instructedAmount: { amount: '123', currency: 'EUR' },
    remittanceInformationUnstructured: 'Ref Number Abonnement',
    startDate: '2018-03-01',
  },
}
export const PaymentInitiationStatusResponseJsonExtendedExample = {
  value: '{\n  "transactionStatus": "ACCP",\n  "scaStatus": "received"\n}\n',
}
export const PaymentInitiationStatusResponseJsonSimpleExample = {
  value: { transactionStatus: 'ACCP' },
}
export const PaymentInitiationDomesticSwissCreditTransfersIsrJson1Example = {
  value: {
    creditorAccount: { otherAccountIdentification: '010391391' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Isrone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '1000.00', currency: 'CHF' },
    remittanceInformationStructured: '210000000003139471430009017',
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissCreditTransfersIsrJson2Example = {
  value: {
    creditorAccount: { otherAccountIdentification: '010391391' },
    creditorAddress: {
      buildingNumber: '1',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Isrtwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '1000.00', currency: 'EUR' },
    remittanceInformationStructured: '210000000003139471430009017',
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissCreditTransfersQrJson1Example = {
  value: {
    creditorAccount: { iban: 'CH3630005200123456789' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH900025425440020003X' },
    debtorAgent: { bic: 'UBSWCHZH90A' },
    debtorName: 'Example Qrone',
    endToEndIdentification: '8ff86bf0908a4b5f99a582220bbe0033',
    instructedAmount: { amount: '100.00', currency: 'CHF' },
    remittanceInformationStructured: {
      SCORorQRRorIPI: 'QRR',
      reference: '000000000000000000000000011',
    },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissCreditTransfersJson1Example = {
  value: {
    creditorAccount: { iban: 'CH450021721745521840J' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel',
    },
    creditorAgent: { bic: 'UBSWCHZH82P' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Swissone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'CHF' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissCreditTransfersJson2Example = {
  value: {
    creditorAccount: { iban: 'CH5309000000800053446' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'POFICHBEXXX' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Swisstwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissForeignCreditTransfersJson1Example = {
  value: {
    creditorAccount: { iban: 'CH450021721745521840J' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'UBSWCHZH82P' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Swissforeignone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationDomesticSwissForeignCreditTransfersJson2Example = {
  value: {
    creditorAccount: { iban: 'CH5309000000800053446' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'POFICHBEXXX' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Swissforeigntwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationSwissCrossBorderCreditTransfersJson1Example = {
  value: {
    chargeBearer: 'SHAR',
    creditorAccount: { otherAccountIdentification: '474-8512-007' },
    creditorAddress: { addressLine1: 'Timesquare', addressLine2: '10036 New York', country: 'US' },
    creditorAgent: {
      address: { country: 'US', postCode: '10036', streetName: 'Timesquare', townName: 'New York' },
      name: 'US Bank',
    },
    creditorName: 'Max Mueller',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Crossborderone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '6000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationSwissCrossBorderCreditTransfersJson2Example = {
  value: {
    chargeBearer: 'SHAR',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorAgent: { bic: 'DEUTDEDB690' },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Crossbordertwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '6000.00', currency: 'GBP' },
    requestedExecutionDate: '2019-10-22',
  },
}
export const PaymentInitiationSwissSepaCreditTransfersJson1Example = {
  value: {
    chargeBearer: 'SLEV',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Sepaone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
    serviceLevel: 'SEPA',
  },
}
export const PaymentInitiationSwissSepaCreditTransfersJson2Example = {
  value: {
    chargeBearer: 'SLEV',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorAgent: { bic: 'DEUTDEDB690' },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH6309000000250097798' },
    debtorAgent: { bic: 'POFICHBEXXX' },
    debtorName: 'Example Sepatwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
    serviceLevel: 'SEPA',
  },
}
export const SelectPsuAuthenticationMethodExampleEmbeddedExample = {
  description: 'Select PSU authentication method request body for the embedded approach.',
  value: { authenticationMethodId: 'myAuthenticationID' },
}
export const SelectPsuAuthenticationMethodResponseExampleEmbeddedPaymentsExample = {
  description:
    'Response of a select PSU authentication method payment initiation request for the embedded approach',
  value: {
    _links: {
      authoriseTransaction: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
    },
    challengeData: { otpFormat: 'integer', otpMaxLength: '6' },
    chosenScaMethod: {
      authenticationMethodId: 'myAuthenticationID',
      authenticationType: 'SMS_OTP',
    },
    scaStatus: 'scaMethodSelected',
  },
}
export const SigningBasketExampleExample = {
  description: 'JSON Body of a signing basket request',
  value: { paymentIds: ['123qwert456789', '12345qwert7899'] },
}
export const StartScaProcessResponseExample1Example = {
  value: {
    _links: { scaStatus: { href: '/v1/payments/qwer3456tzui7890/authorisations/123auth456' } },
    authorisationId: '123auth456',
    psuMessage: 'Please use your BankApp for transaction Authorisation.',
    scaStatus: 'received',
  },
}
export const TransactionAuthorisationExampleEmbeddedExample = {
  description: 'Transaction authorisation request body for the embedded approach.',
  value: { scaAuthenticationData: '123456' },
}
export const TransactionAuthorisationResponseExampleExample = {
  description: 'Response of a Transaction Authorisation request for the embedded approach.',
  value: { scaStatus: 'finalised' },
}
export const TransactionDetailsExampleExample = {
  description: 'Example for transaction details.',
  value: {
    transactionsDetails: {
      bankTransactionCode: 'PMNT-RDDT-ESDD',
      bookingDate: '2017-10-25',
      creditorAccount: { iban: 'DE67100100101306118605' },
      creditorName: 'John Miles',
      mandateId: 'Mandate-2018-04-20-1234',
      remittanceInformationUnstructured: 'Example 1',
      transactionAmount: { amount: '-256.67', currency: 'EUR' },
      transactionId: '1234567',
      valueDate: '2017-10-26',
    },
  },
}
export const TransactionsExample1RegularAccountJsonExample = {
  description: 'Response in JSON format for an access on a regular account.',
  value: {
    account: { iban: 'DE2310010010123456788' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
}
export const TransactionsExample2DownloadJsonExample = {
  description: 'Response in case of huge data amount as a download.',
  value: {
    _links: {
      download: { href: 'www.test-api.com/xs2a/v1/accounts/12345678999/transactions/download/' },
    },
  },
}
export const TransactionsExample3MulticurrencyAccountJsonExample = {
  description:
    'Response in JSON format for an access on a multicurrency account on aggregation level',
  value: {
    account: { iban: 'DE40100100103307118608' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '-256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'SE9412309876543211234567' },
          debtorName: 'Pepe Martin',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '100', currency: 'USD' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 4',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234570',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
}
export const TransactionsExampleCHMulticurrencyAccountJsonExample = {
  description: 'Response in JSON format for an access on a swiss account on aggregation level',
  value: {
    account: { iban: 'CH2808397020020195606' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          debtorAccount: { bban: '01-43884-8' },
          debtorName: 'Ricardo Schweiz',
          instructedAmount: { amount: '123.50', currency: 'CHF' },
          remittanceInformationStructured: '15 00011 23456 78901 23456 78901',
          transactionId: '1234573',
        },
        {
          bookingDate: '2019-05-29',
          debtorAccount: { iban: 'CH9109000000400018554' },
          debtorName: 'GlC<ckskette',
          remittanceInformationUnstructured: 'FC<r Ferien im Oberland.',
          transactionAmount: { amount: '123.45', currency: 'CHF' },
          transactionId: '1234571',
          valueDate: '2019-05-30',
        },
        {
          bookingDate: '2019-05-29',
          debtorAccount: { iban: 'CH8209000000100150006' },
          debtorName: 'Stiftung Denk an mich',
          remittanceInformationUnstructured: 'FC<r Yemen.',
          transactionAmount: { amount: '234.55', currency: 'CHF' },
          transactionId: '1234572',
          valueDate: '2019-05-30',
        },
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '-256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'SE9412309876543211234567' },
          debtorName: 'Pepe Martin',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '100', currency: 'USD' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 4',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234570',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
}
export const UpdatePsuAuthenticationExampleEmbeddedExample = {
  description: 'Update PSU authentication request body for the embedded approach.',
  value: { psuData: { password: 'start12' } },
}
export const UpdatePsuAuthenticationResponseExampleEmbeddedPaymentsExample = {
  description:
    'Response of an update PSU authentication for a consent request for the embedded approach.',
  value: {
    _links: {
      authoriseTransaction: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
    },
    scaStatus: 'psuAuthenticated',
  },
}
export const UpdatePsuIdentificationResponseExampleDecoupledPaymentsExample = {
  description:
    'Response of an update PSU identification for a payment initiation request for the decoupled approach.',
  value: {
    _links: { scaStatus: { href: '/v1/payments/qwer3456tzui7890/authorisations/123auth456' } },
    psuMessage: 'Please use your BankApp for transaction Authorisation.',
    scatransactionStatus: 'psuIdentified',
  },
}
export const UuidExampleExample = { value: '99391c7e-ad88-49ec-a2ad-99ddcb1f7721' }

export const getV1AccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'consent-id': ConsentIdSchema,
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': AccountListSchema['~standard'] },
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ 'account-id': AccountIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'consent-id': ConsentIdSchema,
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': type({ account: AccountDetailsSchema })['~standard'] },
})

export const getV1AccountsAccountIdBalancesHandler = defineHandler({
  param: { '~standard': type({ 'account-id': AccountIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'consent-id': ConsentIdSchema,
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': ReadAccountBalanceResponse200Schema['~standard'] },
})

export const getV1AccountsAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ 'account-id': AccountIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'dateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'entryReferenceFrom?': 'string',
      bookingStatus: "'information' | 'booked' | 'pending' | 'both'",
      'deltaList?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'consent-id': ConsentIdSchema,
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': TransactionsResponse200JsonSchema['~standard'] },
})

export const getV1AccountsAccountIdTransactionsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'consent-id': ConsentIdSchema,
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: {
    '~standard': type({ transactionsDetails: TransactionDetailsBodySchema })['~standard'],
  },
})

export const postV1ConsentsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-explicit-authorisation-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-brand-logging-information?': 'string',
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'psu-ip-port?': 'string',
      'psu-ip-address': 'string.ip.v4',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: { '~standard': ConsentsSchema['~standard'] },
  response: { '~standard': ConsentsResponse201Schema['~standard'] },
})

export const getV1ConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: ConsentIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': ConsentInformationResponse200JsonSchema['~standard'] },
})

export const deleteV1ConsentsConsentIdHandler = defineHandler({
  param: { '~standard': type({ consentId: ConsentIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
})

export const getV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: { '~standard': type({ consentId: ConsentIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': AuthorisationsSchema['~standard'] },
})

export const postV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: { '~standard': type({ consentId: ConsentIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
        SelectPsuAuthenticationMethodSchema,
      ),
    ).or(TransactionAuthorisationSchema)['~standard'],
  },
  response: { '~standard': StartScaprocessResponseSchema['~standard'] },
})

export const getV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: {
    '~standard': type({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': ScaStatusResponseSchema['~standard'] },
})

export const putV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: {
    '~standard': type({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ).or(AuthorisationConfirmationSchema)['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(UpdatePsuIdenticationResponseSchema).or(UpdatePsuAuthenticationResponseSchema),
        ).or(SelectPsuAuthenticationMethodResponseSchema),
      ).or(ScaStatusResponseSchema),
    ).or(AuthorisationConfirmationResponseSchema)['~standard'],
  },
})

export const getV1ConsentsConsentIdStatusHandler = defineHandler({
  param: { '~standard': type({ consentId: ConsentIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': ConsentStatusResponse200Schema['~standard'] },
})

export const postV1FundsConfirmationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'authorization?': AuthorizationSchema,
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfirmationOfFundsSchema['~standard'] },
  response: {
    '~standard': type({ fundsAvailable: FundsAvailableSchema }).describe(
      'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
    )['~standard'],
  },
})

export const postV1SigningBasketsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'consent-id?': ConsentIdSchema,
      'psu-ip-address': 'string.ip.v4',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-explicit-authorisation-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: { '~standard': SigningBasketSchema['~standard'] },
  response: { '~standard': SigningBasketResponse201Schema['~standard'] },
})

export const getV1SigningBasketsBasketIdHandler = defineHandler({
  param: { '~standard': type({ basketId: BasketIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': SigningBasketResponse200Schema['~standard'] },
})

export const deleteV1SigningBasketsBasketIdHandler = defineHandler({
  param: { '~standard': type({ basketId: BasketIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
})

export const getV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: { '~standard': type({ basketId: BasketIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': AuthorisationsSchema['~standard'] },
})

export const postV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: { '~standard': type({ basketId: BasketIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
        SelectPsuAuthenticationMethodSchema,
      ),
    ).or(TransactionAuthorisationSchema)['~standard'],
  },
  response: { '~standard': StartScaprocessResponseSchema['~standard'] },
})

export const getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: {
    '~standard': type({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': ScaStatusResponseSchema['~standard'] },
})

export const putV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: {
    '~standard': type({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema),
    ).or(AuthorisationConfirmationSchema)['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(UpdatePsuIdenticationResponseSchema).or(UpdatePsuAuthenticationResponseSchema),
        ).or(SelectPsuAuthenticationMethodResponseSchema),
      ).or(ScaStatusResponseSchema),
    ).or(AuthorisationConfirmationResponseSchema)['~standard'],
  },
})

export const getV1SigningBasketsBasketIdStatusHandler = defineHandler({
  param: { '~standard': type({ basketId: BasketIdSchema })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': SigningBasketStatusResponse200Schema['~standard'] },
})

export const postV1PaymentServicePaymentProductHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'consent-id?': ConsentIdSchema,
      'psu-ip-address': 'string.ip.v4',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-explicit-authorisation-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-rejection-nofunds-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-brand-logging-information?': 'string',
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  form: { '~standard': PeriodicPaymentInitiationMultipartBodySchema['~standard'] },
  json: {
    '~standard': type(type(PaymentInitiationJsonSchema).or(PeriodicPaymentInitiationJsonSchema)).or(
      BulkPaymentInitiationJsonSchema,
    )['~standard'],
  },
  response: { '~standard': PaymentInitationRequestResponse201Schema['~standard'] },
})

export const getV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      paymentId: PaymentIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(PaymentInitiationWithStatusResponseSchema).or(
        PeriodicPaymentInitiationWithStatusResponseSchema,
      ),
    ).or(BulkPaymentInitiationWithStatusResponseSchema)['~standard'],
  },
})

export const deleteV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      paymentId: PaymentIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-redirect-uri?': 'string.url',
      'tpp-explicit-authorisation-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': PaymentInitiationCancelResponse202Schema['~standard'] },
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      paymentId: PaymentIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': AuthorisationsSchema['~standard'] },
})

export const postV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      paymentId: PaymentIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'psu-id?': 'string',
      'psu-id-type?': 'string',
      'psu-corporate-id?': 'string',
      'psu-corporate-id-type?': 'string',
      'tpp-redirect-preferred?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tpp-redirect-uri?': 'string.url',
      'tpp-nok-redirect-uri?': 'string.url',
      'tpp-notification-uri?': 'string',
      'tpp-notification-content-preferred?': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
        SelectPsuAuthenticationMethodSchema,
      ),
    ).or(TransactionAuthorisationSchema)['~standard'],
  },
  response: { '~standard': StartScaprocessResponseSchema['~standard'] },
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    response: { '~standard': ScaStatusResponseSchema['~standard'] },
  })

export const putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    json: {
      '~standard': type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema)['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type(
            type(UpdatePsuIdenticationResponseSchema).or(UpdatePsuAuthenticationResponseSchema),
          ).or(SelectPsuAuthenticationMethodResponseSchema),
        ).or(ScaStatusResponseSchema),
      ).or(AuthorisationConfirmationResponseSchema)['~standard'],
    },
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    response: { '~standard': AuthorisationsSchema['~standard'] },
  })

export const postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'tpp-redirect-preferred?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tpp-redirect-uri?': 'string.url',
        'tpp-nok-redirect-uri?': 'string.url',
        'tpp-notification-uri?': 'string',
        'tpp-notification-content-preferred?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    json: {
      '~standard': type(
        type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
          SelectPsuAuthenticationMethodSchema,
        ),
      ).or(TransactionAuthorisationSchema)['~standard'],
    },
    response: { '~standard': StartScaprocessResponseSchema['~standard'] },
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    response: { '~standard': ScaStatusResponseSchema['~standard'] },
  })

export const putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
        'payment-product':
          "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-request-id': 'string',
        'digest?': 'string',
        'signature?': 'string',
        'tpp-signature-certificate?': 'string',
        'psu-id?': 'string',
        'psu-id-type?': 'string',
        'psu-corporate-id?': 'string',
        'psu-corporate-id-type?': 'string',
        'psu-ip-address?': 'string.ip.v4',
        'psu-ip-port?': 'string',
        'psu-accept?': 'string',
        'psu-accept-charset?': 'string',
        'psu-accept-encoding?': 'string',
        'psu-accept-language?': 'string',
        'psu-user-agent?': 'string',
        'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'psu-device-id?': 'string',
        'psu-geo-location?': type('string').and(
          /GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/,
        ),
      })['~standard'],
    },
    json: {
      '~standard': type(
        type(
          type(type('unknown').or(UpdatePsuAuthenticationSchema)).or(
            SelectPsuAuthenticationMethodSchema,
          ),
        ).or(TransactionAuthorisationSchema),
      ).or(AuthorisationConfirmationSchema)['~standard'],
    },
    response: {
      '~standard': type(
        type(
          type(
            type(UpdatePsuIdenticationResponseSchema).or(UpdatePsuAuthenticationResponseSchema),
          ).or(SelectPsuAuthenticationMethodResponseSchema),
        ).or(ScaStatusResponseSchema),
      ).or(AuthorisationConfirmationResponseSchema)['~standard'],
    },
  })

export const getV1PaymentServicePaymentProductPaymentIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      'payment-service': "'payments' | 'bulk-payments' | 'periodic-payments'",
      'payment-product':
        "'domestic-swiss-credit-transfers-isr' | 'domestic-swiss-credit-transfers' | 'domestic-swiss-credit-transfers-qr' | 'domestic-swiss-foreign-credit-transfers' | 'swiss-sepa-credit-transfers' | 'swiss-cross-border-credit-transfers' | 'pain.001-sepa-credit-transfers' | 'pain.001-cross-border-credit-transfers' | 'pain.001-swiss-six-credit-transfers'",
      paymentId: PaymentIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id': 'string',
      'digest?': 'string',
      'signature?': 'string',
      'tpp-signature-certificate?': 'string',
      'psu-ip-address?': 'string.ip.v4',
      'psu-ip-port?': 'string',
      'psu-accept?': 'string',
      'psu-accept-charset?': 'string',
      'psu-accept-encoding?': 'string',
      'psu-accept-language?': 'string',
      'psu-user-agent?': 'string',
      'psu-http-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
      'psu-device-id?': 'string',
      'psu-geo-location?': type('string').and(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
    })['~standard'],
  },
  response: { '~standard': PaymentInitiationStatusResponse200JsonSchema['~standard'] },
})

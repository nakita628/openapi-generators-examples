import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CashAccountTypeSchema = Schema.String.annotate({
  description: 'ExternalCashAccountType1Code from ISO 20022.\n',
})

export type CashAccountType = Schema.Schema.Type<typeof CashAccountTypeSchema>

export const CurrencyCodeSchema = Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
  description: 'ISO 4217 Alpha 3 currency code.\n',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const IbanSchema = Schema.String.check(
  Schema.isPattern(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/),
).annotate({
  description: 'IBAN of an account.',
  jsonSchemaExamples: ['FR7612345987650123456789014'],
})

export type Iban = Schema.Schema.Type<typeof IbanSchema>

export const OtherAccountIdentification1CHSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({
  description:
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
  jsonSchemaExamples: ['90-100100-0'],
})

export type OtherAccountIdentification1CH = Schema.Schema.Type<
  typeof OtherAccountIdentification1CHSchema
>

export const AccountReference16CHSchema = Schema.Struct({
  cashAccountType: Schema.optionalKey(CashAccountTypeSchema),
  currency: Schema.optionalKey(CurrencyCodeSchema),
  iban: Schema.optionalKey(IbanSchema),
  otherAccountIdentification: Schema.optionalKey(OtherAccountIdentification1CHSchema),
}).annotate({
  description:
    'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
})

export type AccountReference16CH = Schema.Schema.Type<typeof AccountReference16CHSchema>

export const BicfiSchema = Schema.String.check(
  Schema.isPattern(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/),
).annotate({ description: 'BICFI\n', jsonSchemaExamples: ['AAAADEBBXXX'] })

export type Bicfi = Schema.Schema.Type<typeof BicfiSchema>

export const CreditorIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Identification of Creditors, e.g. a SEPA Creditor ID.',
  jsonSchemaExamples: ['Creditor Id 5678'],
})

export type CreditorId = Schema.Schema.Type<typeof CreditorIdSchema>

export const CreditorNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Creditor name.', jsonSchemaExamples: ['Creditor Name'] })

export type CreditorName = Schema.Schema.Type<typeof CreditorNameSchema>

export const ReportExchangeRateSchema = Schema.Struct({
  contractIdentification: Schema.optionalKey(Schema.String),
  exchangeRate: Schema.String,
  quotationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  sourceCurrency: CurrencyCodeSchema,
  targetCurrency: CurrencyCodeSchema,
  unitCurrency: Schema.String,
}).annotate({ description: 'Exchange Rate.' })

export type ReportExchangeRate = Schema.Schema.Type<typeof ReportExchangeRateSchema>

export const ReportExchangeRateListSchema = Schema.Array(ReportExchangeRateSchema).annotate({
  description: 'Array of exchange rates.',
})

export type ReportExchangeRateList = Schema.Schema.Type<typeof ReportExchangeRateListSchema>

export const DebtorNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Debtor name.', jsonSchemaExamples: ['Debtor Name'] })

export type DebtorName = Schema.Schema.Type<typeof DebtorNameSchema>

export const PurposeCodeSchema = Schema.Literals(['SALA', 'PENS']).annotate({
  description:
    'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
})

export type PurposeCode = Schema.Schema.Type<typeof PurposeCodeSchema>

export const RemittanceInformationStructuredSchema = Schema.Struct({
  SCORorQRRorIPI: Schema.optionalKey(
    Schema.Literals(['SCOR', 'QRR', 'IPI']).annotate({ jsonSchemaExamples: ['SCOR'] }),
  ),
  additionalRemittanceInformation: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
  reference: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['15 00011 23456 78901 23456 78901'] }),
  referenceIssuer: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  referenceType: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({ description: 'Structured remittance information.\n' })

export type RemittanceInformationStructured = Schema.Schema.Type<
  typeof RemittanceInformationStructuredSchema
>

export const RemittanceInformationStructuredArraySchema = Schema.Array(
  RemittanceInformationStructuredSchema,
).annotate({ description: 'Array of structured remittance information.\n' })

export type RemittanceInformationStructuredArray = Schema.Schema.Type<
  typeof RemittanceInformationStructuredArraySchema
>

export const RemittanceInformationUnstructuredSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Unstructured remittance information.\n',
  jsonSchemaExamples: ['Ref Number Merchant'],
})

export type RemittanceInformationUnstructured = Schema.Schema.Type<
  typeof RemittanceInformationUnstructuredSchema
>

export const RemittanceInformationUnstructuredArraySchema = Schema.Array(
  RemittanceInformationUnstructuredSchema,
).annotate({
  description: 'Array of unstructured remittance information.\n',
  jsonSchemaExamples: [['Ref Number Merchant', 'Some Other Text']],
})

export type RemittanceInformationUnstructuredArray = Schema.Schema.Type<
  typeof RemittanceInformationUnstructuredArraySchema
>

export const AmountValueSchema = Schema.String.check(
  Schema.isPattern(/-?[0-9]{1,14}(\.[0-9]{1,3})?/),
).annotate({
  description:
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
  jsonSchemaExamples: ['5877.78'],
})

export type AmountValue = Schema.Schema.Type<typeof AmountValueSchema>

export const AmountSchema = Schema.Struct({
  amount: AmountValueSchema,
  currency: CurrencyCodeSchema,
}).annotate({ jsonSchemaExamples: [{ amount: '123', currency: 'EUR' }] })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const UltimateCreditorSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Ultimate creditor.', jsonSchemaExamples: ['Ultimate Creditor'] })

export type UltimateCreditor = Schema.Schema.Type<typeof UltimateCreditorSchema>

export const UltimateDebtorSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Ultimate debtor.', jsonSchemaExamples: ['Ultimate Debtor'] })

export type UltimateDebtor = Schema.Schema.Type<typeof UltimateDebtorSchema>

export const EntryDetailsElementSchema = Schema.Struct({
  checkId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of a Cheque.' }),
  ),
  creditorAccount: Schema.optionalKey(AccountReference16CHSchema),
  creditorAgent: Schema.optionalKey(BicfiSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: Schema.optionalKey(CreditorNameSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  debtorAccount: Schema.optionalKey(AccountReference16CHSchema),
  debtorAgent: Schema.optionalKey(BicfiSchema),
  debtorName: Schema.optionalKey(DebtorNameSchema),
  endToEndId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Unique end to end identity.' }),
  ),
  mandateId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' }),
  ),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationStructuredArray: Schema.optionalKey(
    RemittanceInformationStructuredArraySchema,
  ),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  transactionAmount: AmountSchema,
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
})

export type EntryDetailsElement = Schema.Schema.Type<typeof EntryDetailsElementSchema>

export const HrefEntrySchema = Schema.String.annotate({
  description: 'Link to a resource.',
  jsonSchemaExamples: ['/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983'],
})

export type HrefEntry = Schema.Schema.Type<typeof HrefEntrySchema>

export const HrefTypeSchema = Schema.Struct({ href: Schema.optionalKey(HrefEntrySchema) }).annotate(
  { description: 'Link to a resource.' },
)

export type HrefType = Schema.Schema.Type<typeof HrefTypeSchema>

export const LinksAllSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(HrefTypeSchema),
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    balances: Schema.optionalKey(HrefTypeSchema),
    cardAccount: Schema.optionalKey(HrefTypeSchema),
    cardTransactions: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    download: Schema.optionalKey(HrefTypeSchema),
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithProprietaryData: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
    transactionDetails: Schema.optionalKey(HrefTypeSchema),
    transactions: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateProprietaryData: Schema.optionalKey(HrefTypeSchema),
    updatePsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({ description: 'A _link object with all availabel link types.\n' })

export type LinksAll = Schema.Schema.Type<typeof LinksAllSchema>

export const MessageCode400AISSchema = Schema.Literals([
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
]).annotate({ description: 'Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400AIS = Schema.Schema.Type<typeof MessageCode400AISSchema>

export const TppErrorDetailSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
})

export type TppErrorDetail = Schema.Schema.Type<typeof TppErrorDetailSchema>

export const TppErrorTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({
  description:
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
})

export type TppErrorTitle = Schema.Schema.Type<typeof TppErrorTitleSchema>

export const Error400AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
})

export type Error400AIS = Schema.Schema.Type<typeof Error400AISSchema>

export const TppMessageCategorySchema = Schema.Literals(['ERROR', 'WARNING']).annotate({
  description: 'Category of the TPP message category.',
})

export type TppMessageCategory = Schema.Schema.Type<typeof TppMessageCategorySchema>

export const TppMessageTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({ description: 'Additional explaining text to the TPP.' })

export type TppMessageText = Schema.Schema.Type<typeof TppMessageTextSchema>

export const TppMessage400AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400AIS = Schema.Schema.Type<typeof TppMessage400AISSchema>

export const Error400NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGAIS = Schema.Schema.Type<typeof Error400NGAISSchema>

export const MessageCode400PIISSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).',
})

export type MessageCode400PIIS = Schema.Schema.Type<typeof MessageCode400PIISSchema>

export const TppMessage400PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400PIIS = Schema.Schema.Type<typeof TppMessage400PIISSchema>

export const Error400NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGPIIS = Schema.Schema.Type<typeof Error400NGPIISSchema>

export const MessageCode400PISSchema = Schema.Literals([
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
]).annotate({ description: 'Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).' })

export type MessageCode400PIS = Schema.Schema.Type<typeof MessageCode400PISSchema>

export const TppMessage400PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400PIS = Schema.Schema.Type<typeof TppMessage400PISSchema>

export const Error400NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGPIS = Schema.Schema.Type<typeof Error400NGPISSchema>

export const MessageCode400SBSSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).',
})

export type MessageCode400SBS = Schema.Schema.Type<typeof MessageCode400SBSSchema>

export const TppMessage400SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage400SBS = Schema.Schema.Type<typeof TppMessage400SBSSchema>

export const Error400NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage400SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
})

export type Error400NGSBS = Schema.Schema.Type<typeof Error400NGSBSSchema>

export const Error400PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
})

export type Error400PIIS = Schema.Schema.Type<typeof Error400PIISSchema>

export const Error400PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
})

export type Error400PIS = Schema.Schema.Type<typeof Error400PISSchema>

export const Error400SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode400SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode400SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
})

export type Error400SBS = Schema.Schema.Type<typeof Error400SBSSchema>

export const MessageCode401AISSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401AIS = Schema.Schema.Type<typeof MessageCode401AISSchema>

export const Error401AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
})

export type Error401AIS = Schema.Schema.Type<typeof Error401AISSchema>

export const TppMessage401AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401AIS = Schema.Schema.Type<typeof TppMessage401AISSchema>

export const Error401NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGAIS = Schema.Schema.Type<typeof Error401NGAISSchema>

export const MessageCode401PIISSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401PIIS = Schema.Schema.Type<typeof MessageCode401PIISSchema>

export const TppMessage401PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401PIIS = Schema.Schema.Type<typeof TppMessage401PIISSchema>

export const Error401NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGPIIS = Schema.Schema.Type<typeof Error401NGPIISSchema>

export const MessageCode401PISSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401PIS = Schema.Schema.Type<typeof MessageCode401PISSchema>

export const TppMessage401PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401PIS = Schema.Schema.Type<typeof TppMessage401PISSchema>

export const Error401NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGPIS = Schema.Schema.Type<typeof Error401NGPISSchema>

export const MessageCode401SBSSchema = Schema.Literals([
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
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).',
})

export type MessageCode401SBS = Schema.Schema.Type<typeof MessageCode401SBSSchema>

export const TppMessage401SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage401SBS = Schema.Schema.Type<typeof TppMessage401SBSSchema>

export const Error401NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage401SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error401NGSBS = Schema.Schema.Type<typeof Error401NGSBSSchema>

export const Error401PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
})

export type Error401PIIS = Schema.Schema.Type<typeof Error401PIISSchema>

export const Error401PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
})

export type Error401PIS = Schema.Schema.Type<typeof Error401PISSchema>

export const Error401SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode401SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode401SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
})

export type Error401SBS = Schema.Schema.Type<typeof Error401SBSSchema>

export const MessageCode403AISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({ description: 'Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403AIS = Schema.Schema.Type<typeof MessageCode403AISSchema>

export const Error403AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
})

export type Error403AIS = Schema.Schema.Type<typeof Error403AISSchema>

export const TppMessage403AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403AIS = Schema.Schema.Type<typeof TppMessage403AISSchema>

export const Error403NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGAIS = Schema.Schema.Type<typeof Error403NGAISSchema>

export const MessageCode403PIISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({ description: 'Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).' })

export type MessageCode403PIIS = Schema.Schema.Type<typeof MessageCode403PIISSchema>

export const TppMessage403PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403PIIS = Schema.Schema.Type<typeof TppMessage403PIISSchema>

export const Error403NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGPIIS = Schema.Schema.Type<typeof Error403NGPIISSchema>

export const MessageCode403PISSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
  'PRODUCT_INVALID',
]).annotate({
  description: 'Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).',
})

export type MessageCode403PIS = Schema.Schema.Type<typeof MessageCode403PISSchema>

export const TppMessage403PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403PIS = Schema.Schema.Type<typeof TppMessage403PISSchema>

export const Error403NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGPIS = Schema.Schema.Type<typeof Error403NGPISSchema>

export const MessageCode403SBSSchema = Schema.Literals([
  'CONSENT_UNKNOWN',
  'SERVICE_BLOCKED',
  'RESOURCE_UNKNOWN',
  'RESOURCE_EXPIRED',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).',
})

export type MessageCode403SBS = Schema.Schema.Type<typeof MessageCode403SBSSchema>

export const TppMessage403SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage403SBS = Schema.Schema.Type<typeof TppMessage403SBSSchema>

export const Error403NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage403SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
})

export type Error403NGSBS = Schema.Schema.Type<typeof Error403NGSBSSchema>

export const Error403PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
})

export type Error403PIIS = Schema.Schema.Type<typeof Error403PIISSchema>

export const Error403PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
})

export type Error403PIS = Schema.Schema.Type<typeof Error403PISSchema>

export const Error403SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode403SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode403SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
})

export type Error403SBS = Schema.Schema.Type<typeof Error403SBSSchema>

export const MessageCode404AISSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404AIS = Schema.Schema.Type<typeof MessageCode404AISSchema>

export const Error404AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
})

export type Error404AIS = Schema.Schema.Type<typeof Error404AISSchema>

export const TppMessage404AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404AIS = Schema.Schema.Type<typeof TppMessage404AISSchema>

export const Error404NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGAIS = Schema.Schema.Type<typeof Error404NGAISSchema>

export const MessageCode404PIISSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404PIIS = Schema.Schema.Type<typeof MessageCode404PIISSchema>

export const TppMessage404PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404PIIS = Schema.Schema.Type<typeof TppMessage404PIISSchema>

export const Error404NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGPIIS = Schema.Schema.Type<typeof Error404NGPIISSchema>

export const MessageCode404PISSchema = Schema.Literals([
  'RESOURCE_UNKNOWN',
  'PRODUCT_UNKNOWN',
]).annotate({ description: 'Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).' })

export type MessageCode404PIS = Schema.Schema.Type<typeof MessageCode404PISSchema>

export const TppMessage404PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404PIS = Schema.Schema.Type<typeof TppMessage404PISSchema>

export const Error404NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGPIS = Schema.Schema.Type<typeof Error404NGPISSchema>

export const MessageCode404SBSSchema = Schema.Literal('RESOURCE_UNKNOWN').annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).',
})

export type MessageCode404SBS = Schema.Schema.Type<typeof MessageCode404SBSSchema>

export const TppMessage404SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage404SBS = Schema.Schema.Type<typeof TppMessage404SBSSchema>

export const Error404NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage404SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
})

export type Error404NGSBS = Schema.Schema.Type<typeof Error404NGSBSSchema>

export const Error404PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
})

export type Error404PIIS = Schema.Schema.Type<typeof Error404PIISSchema>

export const Error404PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
})

export type Error404PIS = Schema.Schema.Type<typeof Error404PISSchema>

export const Error404SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode404SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode404SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
})

export type Error404SBS = Schema.Schema.Type<typeof Error404SBSSchema>

export const MessageCode405AISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405AIS = Schema.Schema.Type<typeof MessageCode405AISSchema>

export const Error405AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
})

export type Error405AIS = Schema.Schema.Type<typeof Error405AISSchema>

export const TppMessage405AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405AIS = Schema.Schema.Type<typeof TppMessage405AISSchema>

export const Error405NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGAIS = Schema.Schema.Type<typeof Error405NGAISSchema>

export const MessageCode405PIISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PIIS = Schema.Schema.Type<typeof MessageCode405PIISSchema>

export const TppMessage405PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PIIS = Schema.Schema.Type<typeof TppMessage405PIISSchema>

export const Error405NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPIIS = Schema.Schema.Type<typeof Error405NGPIISSchema>

export const MessageCode405PISSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description:
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PIS = Schema.Schema.Type<typeof MessageCode405PISSchema>

export const TppMessage405PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PIS = Schema.Schema.Type<typeof TppMessage405PISSchema>

export const Error405NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPIS = Schema.Schema.Type<typeof Error405NGPISSchema>

export const MessageCode405PISCANCSchema = Schema.Literals([
  'CANCELLATION_INVALID',
  'SERVICE_INVALID',
]).annotate({
  description:
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405PISCANC = Schema.Schema.Type<typeof MessageCode405PISCANCSchema>

export const TppMessage405PISCANCSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405PISCANC = Schema.Schema.Type<typeof TppMessage405PISCANCSchema>

export const Error405NGPISCANCSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405PISCANCSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGPISCANC = Schema.Schema.Type<typeof Error405NGPISCANCSchema>

export const MessageCode405SBSSchema = Schema.Literal('SERVICE_INVALID').annotate({
  description: 'Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).',
})

export type MessageCode405SBS = Schema.Schema.Type<typeof MessageCode405SBSSchema>

export const TppMessage405SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage405SBS = Schema.Schema.Type<typeof TppMessage405SBSSchema>

export const Error405NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage405SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
})

export type Error405NGSBS = Schema.Schema.Type<typeof Error405NGSBSSchema>

export const Error405PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
})

export type Error405PIIS = Schema.Schema.Type<typeof Error405PIISSchema>

export const Error405PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
})

export type Error405PIS = Schema.Schema.Type<typeof Error405PISSchema>

export const Error405PISCANCSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405PISCANCSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405PISCANCSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
})

export type Error405PISCANC = Schema.Schema.Type<typeof Error405PISCANCSchema>

export const Error405SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode405SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode405SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
})

export type Error405SBS = Schema.Schema.Type<typeof Error405SBSSchema>

export const MessageCode406AISSchema = Schema.Literal('REQUESTED_FORMATS_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).',
})

export type MessageCode406AIS = Schema.Schema.Type<typeof MessageCode406AISSchema>

export const Error406AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode406AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode406AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
})

export type Error406AIS = Schema.Schema.Type<typeof Error406AISSchema>

export const TppMessage406AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage406AIS = Schema.Schema.Type<typeof TppMessage406AISSchema>

export const Error406NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage406AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
})

export type Error406NGAIS = Schema.Schema.Type<typeof Error406NGAISSchema>

export const MessageCode409AISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for AIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409AIS = Schema.Schema.Type<typeof MessageCode409AISSchema>

export const Error409AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
})

export type Error409AIS = Schema.Schema.Type<typeof Error409AISSchema>

export const TppMessage409AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409AIS = Schema.Schema.Type<typeof TppMessage409AISSchema>

export const Error409NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGAIS = Schema.Schema.Type<typeof Error409NGAISSchema>

export const MessageCode409PIISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409PIIS = Schema.Schema.Type<typeof MessageCode409PIISSchema>

export const TppMessage409PIISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409PIIS = Schema.Schema.Type<typeof TppMessage409PIISSchema>

export const Error409NGPIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409PIISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGPIIS = Schema.Schema.Type<typeof Error409NGPIISSchema>

export const MessageCode409PISSchema = Schema.Literal('STATUS_INVALID').annotate({
  description: 'Message codes defined for PIS for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409PIS = Schema.Schema.Type<typeof MessageCode409PISSchema>

export const TppMessage409PISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409PIS = Schema.Schema.Type<typeof TppMessage409PISSchema>

export const Error409NGPISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409PISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGPIS = Schema.Schema.Type<typeof Error409NGPISSchema>

export const MessageCode409SBSSchema = Schema.Literals([
  'REFERENCE_STATUS_INVALID',
  'STATUS_INVALID',
]).annotate({
  description: 'Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).',
})

export type MessageCode409SBS = Schema.Schema.Type<typeof MessageCode409SBSSchema>

export const TppMessage409SBSSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage409SBS = Schema.Schema.Type<typeof TppMessage409SBSSchema>

export const Error409NGSBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage409SBSSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'STATUS_INVALID',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error409NGSBS = Schema.Schema.Type<typeof Error409NGSBSSchema>

export const Error409PIISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409PIISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409PIISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
})

export type Error409PIIS = Schema.Schema.Type<typeof Error409PIISSchema>

export const Error409PISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409PISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409PISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
})

export type Error409PIS = Schema.Schema.Type<typeof Error409PISSchema>

export const Error409SBSSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode409SBSSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode409SBSSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
})

export type Error409SBS = Schema.Schema.Type<typeof Error409SBSSchema>

export const MessageCode429AISSchema = Schema.Literal('ACCESS_EXCEEDED').annotate({
  description: 'Message codes for HTTP Error code 429 (TOO MANY REQUESTS).',
})

export type MessageCode429AIS = Schema.Schema.Type<typeof MessageCode429AISSchema>

export const Error429AISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  additionalErrors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: MessageCode429AISSchema,
        detail: Schema.optionalKey(TppErrorDetailSchema),
        title: Schema.optionalKey(TppErrorTitleSchema),
      }).annotate({
        description:
          'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
      }),
    ).annotate({
      description:
        'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
    }),
  ),
  code: MessageCode429AISSchema,
  detail: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
    }),
  ),
  type: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description:
      'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
  }),
}).annotate({
  description:
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
})

export type Error429AIS = Schema.Schema.Type<typeof Error429AISSchema>

export const TppMessage429AISSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage429AIS = Schema.Schema.Type<typeof TppMessage429AISSchema>

export const Error429NGAISSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAllSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage429AISSchema)),
}).annotate({
  description:
    'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
  jsonSchemaExamples: [
    [
      {
        category: 'ERROR',
        code: 'ACCESS_EXCEEDED',
        text: 'additional text information of the ASPSP up to 500 characters',
      },
    ],
  ],
})

export type Error429NGAIS = Schema.Schema.Type<typeof Error429NGAISSchema>

export const MessageCode2XXSchema = Schema.Literal('WARNING').annotate({
  description: 'Message codes for HTTP Error codes 2XX.',
})

export type MessageCode2XX = Schema.Schema.Type<typeof MessageCode2XXSchema>

export const LinksAccountDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    balances: Schema.optionalKey(HrefTypeSchema),
    transactions: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['balances', 'transactions'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  })

export type LinksAccountDetails = Schema.Schema.Type<typeof LinksAccountDetailsSchema>

export const LinksAccountReportSchema = Schema.StructWithRest(
  Schema.Struct({
    account: HrefTypeSchema,
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
        Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksAccountReport = Schema.Schema.Type<typeof LinksAccountReportSchema>

export const LinksAuthorisationConfirmationSchema = Schema.StructWithRest(
  Schema.Struct({ scaStatus: Schema.optionalKey(HrefTypeSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['scaStatus'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  })

export type LinksAuthorisationConfirmation = Schema.Schema.Type<
  typeof LinksAuthorisationConfirmationSchema
>

export const LinksCardAccountReportSchema = Schema.StructWithRest(
  Schema.Struct({
    card: Schema.optionalKey(HrefTypeSchema),
    cardAccount: Schema.optionalKey(HrefTypeSchema),
    first: Schema.optionalKey(HrefTypeSchema),
    last: Schema.optionalKey(HrefTypeSchema),
    next: Schema.optionalKey(HrefTypeSchema),
    previous: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
        Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksCardAccountReport = Schema.Schema.Type<typeof LinksCardAccountReportSchema>

export const LinksConsentsSchema = Schema.StructWithRest(
  Schema.Struct({
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  })

export type LinksConsents = Schema.Schema.Type<typeof LinksConsentsSchema>

export const LinksDownloadSchema = Schema.StructWithRest(
  Schema.Struct({ download: HrefTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['download'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  })

export type LinksDownload = Schema.Schema.Type<typeof LinksDownloadSchema>

export const LinksGetConsentSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(HrefTypeSchema),
    'card-account': Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['account', 'card-account'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  })

export type LinksGetConsent = Schema.Schema.Type<typeof LinksGetConsentSchema>

export const LinksPaymentInitiationSchema = Schema.StructWithRest(
  Schema.Struct({
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    self: Schema.optionalKey(HrefTypeSchema),
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
    status: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
    jsonSchemaExamples: [
      {
        scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
        self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      },
    ],
  })

export type LinksPaymentInitiation = Schema.Schema.Type<typeof LinksPaymentInitiationSchema>

export const LinksPaymentInitiationCancelSchema = Schema.StructWithRest(
  Schema.Struct({
    startAuthorisation: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'startAuthorisation',
            'startAuthorisationWithAuthenticationMethodSelection',
            'startAuthorisationWithEncryptedPsuAuthentication',
            'startAuthorisationWithPsuAuthentication',
            'startAuthorisationWithPsuIdentification',
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  })

export type LinksPaymentInitiationCancel = Schema.Schema.Type<
  typeof LinksPaymentInitiationCancelSchema
>

export const LinksSelectPsuAuthenticationMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksSelectPsuAuthenticationMethod = Schema.Schema.Type<
  typeof LinksSelectPsuAuthenticationMethodSchema
>

export const LinksSigningBasketSchema = Schema.Struct({
  scaOAuth: Schema.optionalKey(HrefTypeSchema),
  scaRedirect: Schema.optionalKey(HrefTypeSchema),
  scaStatus: Schema.optionalKey(HrefTypeSchema),
  self: Schema.optionalKey(HrefTypeSchema),
  startAuthorisation: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithAuthenticationMethodSelection: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithPsuIdentification: Schema.optionalKey(HrefTypeSchema),
  startAuthorisationWithTransactionAuthorisation: Schema.optionalKey(HrefTypeSchema),
  status: Schema.optionalKey(HrefTypeSchema),
}).annotate({
  description:
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
})

export type LinksSigningBasket = Schema.Schema.Type<typeof LinksSigningBasketSchema>

export const LinksStartScaProcessSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    confirmation: Schema.optionalKey(HrefTypeSchema),
    scaOAuth: Schema.optionalKey(HrefTypeSchema),
    scaRedirect: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    startAuthorisationWithPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updatePsuIdentification: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksStartScaProcess = Schema.Schema.Type<typeof LinksStartScaProcessSchema>

export const LinksTransactionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({ transactionDetails: HrefTypeSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['transactionDetails'].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
    ),
  ),
)

export type LinksTransactionDetails = Schema.Schema.Type<typeof LinksTransactionDetailsSchema>

export const LinksUpdatePsuAuthenticationSchema = Schema.StructWithRest(
  Schema.Struct({
    authoriseTransaction: Schema.optionalKey(HrefTypeSchema),
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalEncryptedPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
    updateAdditionalPsuAuthentication: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'authoriseTransaction',
            'scaStatus',
            'selectAuthenticationMethod',
            'updateAdditionalEncryptedPsuAuthentication',
            'updateAdditionalPsuAuthentication',
          ].includes(key) || Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  })

export type LinksUpdatePsuAuthentication = Schema.Schema.Type<
  typeof LinksUpdatePsuAuthenticationSchema
>

export const LinksUpdatePsuIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    scaStatus: Schema.optionalKey(HrefTypeSchema),
    selectAuthenticationMethod: Schema.optionalKey(HrefTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['scaStatus', 'selectAuthenticationMethod'].includes(key) ||
          Schema.is(Schema.toEncoded(HrefTypeSchema))(value),
      ),
    ),
  )
  .annotate({
    description:
      "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  })

export type LinksUpdatePsuIdentification = Schema.Schema.Type<
  typeof LinksUpdatePsuIdentificationSchema
>

export const AdditionalInformationAccessSchema = Schema.Struct({
  ownerName: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
    }),
  ),
  trustedBeneficiaries: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
    }),
  ),
}).annotate({
  description:
    'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
})

export type AdditionalInformationAccess = Schema.Schema.Type<
  typeof AdditionalInformationAccessSchema
>

export const AccountAccessSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    }),
  ),
  additionalInformation: Schema.optionalKey(AdditionalInformationAccessSchema),
  allPsd2: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  availableAccounts: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  availableAccountsWithBalance: Schema.optionalKey(
    Schema.Literals(['allAccounts', 'allAccountsWithOwnerName']).annotate({
      description:
        'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
    }),
  ),
  balances: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
    }),
  ),
  restrictedTo: Schema.optionalKey(
    Schema.Array(CashAccountTypeSchema).annotate({
      description:
        'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(AccountReference16CHSchema).annotate({
      description:
        'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
    }),
  ),
}).annotate({ description: 'Requested access services for a consent.\n' })

export type AccountAccess = Schema.Schema.Type<typeof AccountAccessSchema>

export const BalanceTypeSchema = Schema.Literals([
  'closingBooked',
  'expected',
  'openingBooked',
  'interimAvailable',
  'interimBooked',
  'forwardAvailable',
  'nonInvoiced',
]).annotate({
  description:
    'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
})

export type BalanceType = Schema.Schema.Type<typeof BalanceTypeSchema>

export const BalanceSchema = Schema.Struct({
  balanceAmount: AmountSchema,
  balanceType: BalanceTypeSchema,
  creditLimitIncluded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  lastChangeDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
    }),
  ),
  lastCommittedTransaction: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
    }),
  ),
  referenceDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Indicates the date of the balance.' }),
  ),
}).annotate({ description: 'A single balance element.\n' })

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const BalanceListSchema = Schema.Array(BalanceSchema).annotate({
  description:
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
})

export type BalanceList = Schema.Schema.Type<typeof BalanceListSchema>

export const BbanSchema = Schema.String.check(Schema.isPattern(/[a-zA-Z0-9]{1,30}/)).annotate({
  description:
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
  jsonSchemaExamples: ['BARC12345612345678'],
})

export type Bban = Schema.Schema.Type<typeof BbanSchema>

export const DisplayNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 70, {
    expected: 'a string of at most 70 characters',
  }),
).annotate({ description: 'Name of the account as defined by the PSU within online channels.\n' })

export type DisplayName = Schema.Schema.Type<typeof DisplayNameSchema>

export const MsisdnSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Mobile phone number.', jsonSchemaExamples: ['+49 170 1234567'] })

export type Msisdn = Schema.Schema.Type<typeof MsisdnSchema>

export const OwnerNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description:
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
  jsonSchemaExamples: ['John Doe'],
})

export type OwnerName = Schema.Schema.Type<typeof OwnerNameSchema>

export const AccountStatusSchema = Schema.Literals(['enabled', 'deleted', 'blocked']).annotate({
  description:
    'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const AccountDetailsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAccountDetailsSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  bban: Schema.optionalKey(BbanSchema),
  bic: Schema.optionalKey(BicfiSchema),
  cashAccountType: Schema.optionalKey(CashAccountTypeSchema),
  currency: CurrencyCodeSchema,
  details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    }),
  ),
  displayName: Schema.optionalKey(DisplayNameSchema),
  iban: Schema.optionalKey(IbanSchema),
  linkedAccounts: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
    }),
  ),
  msisdn: Schema.optionalKey(MsisdnSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
    }),
  ),
  ownerName: Schema.optionalKey(OwnerNameSchema),
  product: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Product name of the bank for this account, proprietary definition.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
    }),
  ),
  status: Schema.optionalKey(AccountStatusSchema),
  usage: Schema.optionalKey(
    Schema.Literals(['PRIV', 'ORGA']).annotate({
      description:
        'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
    }),
  ),
}).annotate({
  description:
    'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
})

export type AccountDetails = Schema.Schema.Type<typeof AccountDetailsSchema>

export const AccountIdSchema = Schema.String.annotate({
  description:
    'This identification is denoting the addressed account, where the transaction has been performed.',
  jsonSchemaExamples: ['qwer3456tzui7890'],
})

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const AccountListSchema = Schema.Struct({
  accounts: Schema.Array(AccountDetailsSchema),
}).annotate({ description: 'List of accounts with details.\n' })

export type AccountList = Schema.Schema.Type<typeof AccountListSchema>

export const AdditionalInformationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
  jsonSchemaExamples: ['Some additional transaction related information.'],
})

export type AdditionalInformation = Schema.Schema.Type<typeof AdditionalInformationSchema>

export const DayOfExecutionSchema = Schema.Literals([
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
]).annotate({
  description:
    'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
})

export type DayOfExecution = Schema.Schema.Type<typeof DayOfExecutionSchema>

export const EndDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
})

export type EndDate = Schema.Schema.Type<typeof EndDateSchema>

export const ExecutionRuleSchema = Schema.Literals(['following', 'preceding']).annotate({
  description:
    '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
})

export type ExecutionRule = Schema.Schema.Type<typeof ExecutionRuleSchema>

export const FrequencyCodeSchema = Schema.Literals([
  'Daily',
  'Weekly',
  'EveryTwoWeeks',
  'Monthly',
  'EveryTwoMonths',
  'Quarterly',
  'SemiAnnual',
  'Annual',
  'MonthlyVariable',
]).annotate({
  description:
    'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
})

export type FrequencyCode = Schema.Schema.Type<typeof FrequencyCodeSchema>

export const MonthsOfExecutionSchema = Schema.Array(
  Schema.Literals(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']),
).annotate({
  description:
    'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
})

export type MonthsOfExecution = Schema.Schema.Type<typeof MonthsOfExecutionSchema>

export const StartDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'The first applicable day of execution starting from this date is the first payment.\n',
})

export type StartDate = Schema.Schema.Type<typeof StartDateSchema>

export const StandingOrderDetailsSchema = Schema.Struct({
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  endDate: Schema.optionalKey(EndDateSchema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  limitAmount: Schema.optionalKey(AmountSchema),
  monthsOfExecution: Schema.optionalKey(MonthsOfExecutionSchema),
  multiplicator: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
    }),
  ),
  startDate: StartDateSchema,
  withinAMonthFlag: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
    }),
  ),
}).annotate({ description: 'Details of underlying standing orders.\n' })

export type StandingOrderDetails = Schema.Schema.Type<typeof StandingOrderDetailsSchema>

export const AdditionalInformationStructuredSchema = Schema.Struct({
  standingOrderDetails: StandingOrderDetailsSchema,
}).annotate({
  description:
    'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
})

export type AdditionalInformationStructured = Schema.Schema.Type<
  typeof AdditionalInformationStructuredSchema
>

export const BankTransactionCodeSchema = Schema.String.annotate({
  description:
    "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
  jsonSchemaExamples: ['PMNT-RDDT-ESDD'],
})

export type BankTransactionCode = Schema.Schema.Type<typeof BankTransactionCodeSchema>

export const BookingDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date when an entry is posted to an account on the ASPSPs books.\n' })

export type BookingDate = Schema.Schema.Type<typeof BookingDateSchema>

export const EntryDetailsSchema = Schema.Array(EntryDetailsElementSchema).annotate({
  description:
    'Might be used by the ASPSP to transport details about transactions within a batch.\n',
})

export type EntryDetails = Schema.Schema.Type<typeof EntryDetailsSchema>

export const EntryReferenceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
})

export type EntryReference = Schema.Schema.Type<typeof EntryReferenceSchema>

export const ProprietaryBankTransactionCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
})

export type ProprietaryBankTransactionCode = Schema.Schema.Type<
  typeof ProprietaryBankTransactionCodeSchema
>

export const RemittanceInformationStructuredMax140Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({ description: 'Structured remittance information Max\n' })

export type RemittanceInformationStructuredMax140 = Schema.Schema.Type<
  typeof RemittanceInformationStructuredMax140Schema
>

export const TransactionIdSchema = Schema.String.annotate({
  description:
    'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
  jsonSchemaExamples: ['3dc3d5b3-7023-4848-9853-f5400a64e80f'],
})

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const TransactionsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksTransactionDetailsSchema),
  additionalInformation: Schema.optionalKey(AdditionalInformationSchema),
  additionalInformationStructured: Schema.optionalKey(AdditionalInformationStructuredSchema),
  balanceAfterTransaction: Schema.optionalKey(BalanceSchema),
  bankTransactionCode: Schema.optionalKey(BankTransactionCodeSchema),
  batchIndicator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this indicator equals true, then the related entry is a batch entry.\n',
    }),
  ),
  batchNumberOfTransactions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Shall be used if and only if the batchIndicator is contained and equals true.\n',
    }),
  ),
  bookingDate: Schema.optionalKey(BookingDateSchema),
  checkId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of a Cheque.' }),
  ),
  creditorAccount: Schema.optionalKey(AccountReference16CHSchema),
  creditorAgent: Schema.optionalKey(BicfiSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: Schema.optionalKey(CreditorNameSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  debtorAccount: Schema.optionalKey(AccountReference16CHSchema),
  debtorAgent: Schema.optionalKey(BicfiSchema),
  debtorName: Schema.optionalKey(DebtorNameSchema),
  endToEndId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Unique end to end identity.' }),
  ),
  entryDetails: Schema.optionalKey(EntryDetailsSchema),
  entryReference: Schema.optionalKey(EntryReferenceSchema),
  mandateId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Identification of Mandates, e.g. a SEPA Mandate ID.' }),
  ),
  proprietaryBankTransactionCode: Schema.optionalKey(ProprietaryBankTransactionCodeSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredMax140Schema),
  remittanceInformationStructuredArray: Schema.optionalKey(
    RemittanceInformationStructuredArraySchema,
  ),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  transactionAmount: AmountSchema,
  transactionId: Schema.optionalKey(TransactionIdSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
  valueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The Date at which assets become available to the account owner in case of a credit.',
    }),
  ),
}).annotate({ description: 'Transaction details.' })

export type Transactions = Schema.Schema.Type<typeof TransactionsSchema>

export const TransactionListSchema = Schema.Array(TransactionsSchema).annotate({
  description: 'Array of transaction details.',
})

export type TransactionList = Schema.Schema.Type<typeof TransactionListSchema>

export const AccountReportSchema = Schema.Struct({
  _links: LinksAccountReportSchema,
  booked: Schema.optionalKey(TransactionListSchema),
  information: Schema.optionalKey(TransactionListSchema),
  pending: Schema.optionalKey(TransactionListSchema),
}).annotate({
  description:
    'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
})

export type AccountReport = Schema.Schema.Type<typeof AccountReportSchema>

export const CountryCodeSchema = Schema.String.check(Schema.isPattern(/[A-Z]{2}/)).annotate({
  description: 'ISO 3166 ALPHA2 country code.',
  jsonSchemaExamples: ['SE'],
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressSchema = Schema.Struct({
  buildingNumber: Schema.optionalKey(Schema.String),
  country: CountryCodeSchema,
  postCode: Schema.optionalKey(Schema.String),
  streetName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  townName: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      buildingnNumber: '89',
      country: 'FR',
      postCode: '75000',
      streetName: 'rue blue',
      townName: 'Paris',
    },
  ],
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AuthenticationMethodIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description:
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
  jsonSchemaExamples: ['myAuthenticationID'],
})

export type AuthenticationMethodId = Schema.Schema.Type<typeof AuthenticationMethodIdSchema>

export const AuthenticationTypeSchema = Schema.Literals([
  'SMS_OTP',
  'CHIP_OTP',
  'PHOTO_OTP',
  'PUSH_OTP',
  'SMTP_OTP',
]).annotate({
  description:
    "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
})

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const AuthenticationObjectSchema = Schema.Struct({
  authenticationMethodId: AuthenticationMethodIdSchema,
  authenticationType: AuthenticationTypeSchema,
  authenticationVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Detailed information about the SCA method for the PSU.\n',
      jsonSchemaExamples: ['Detailed information about the SCA method for the PSU.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
      jsonSchemaExamples: ['SMS OTP on phone +49160 xxxxx 28'],
    }),
  ),
}).annotate({ description: 'Authentication object.\n' })

export type AuthenticationObject = Schema.Schema.Type<typeof AuthenticationObjectSchema>

export const AuthorisationConfirmationSchema = Schema.Struct({
  confirmationCode: Schema.String.annotate({
    description: 'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
  }),
}).annotate({ description: 'Content of the body of an authorisation confirmation request\n' })

export type AuthorisationConfirmation = Schema.Schema.Type<typeof AuthorisationConfirmationSchema>

export const PsuMessageTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({ description: 'Text to be displayed to the PSU.' })

export type PsuMessageText = Schema.Schema.Type<typeof PsuMessageTextSchema>

export const ScaStatusAuthorisationConfirmationSchema = Schema.Literals([
  'finalised',
  'failed',
]).annotate({
  description:
    "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
})

export type ScaStatusAuthorisationConfirmation = Schema.Schema.Type<
  typeof ScaStatusAuthorisationConfirmationSchema
>

export const AuthorisationConfirmationResponseSchema = Schema.Struct({
  _links: LinksAuthorisationConfirmationSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusAuthorisationConfirmationSchema,
}).annotate({ description: 'Body of the JSON response for an authorisation confirmation request.' })

export type AuthorisationConfirmationResponse = Schema.Schema.Type<
  typeof AuthorisationConfirmationResponseSchema
>

export const AuthorisationIdSchema = Schema.String.annotate({
  description: 'Resource identification of the related SCA.',
  jsonSchemaExamples: ['123auth456'],
})

export type AuthorisationId = Schema.Schema.Type<typeof AuthorisationIdSchema>

export const AuthorisationsListSchema = Schema.Array(AuthorisationIdSchema).annotate({
  description: 'An array of all authorisationIds.',
})

export type AuthorisationsList = Schema.Schema.Type<typeof AuthorisationsListSchema>

export const AuthorisationsSchema = Schema.Struct({
  authorisationIds: AuthorisationsListSchema,
}).annotate({ description: 'An array of all authorisationIds.' })

export type Authorisations = Schema.Schema.Type<typeof AuthorisationsSchema>

export const AuthorizationSchema = Schema.String.annotate({
  description: 'Authorization by OAuth2 based Protocol.\n',
})

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const BasketIdSchema = Schema.String.annotate({
  description: 'Resource identification of the generated signing basket resource.',
  jsonSchemaExamples: ['1234-basket-567'],
})

export type BasketId = Schema.Schema.Type<typeof BasketIdSchema>

export const BatchBookingPreferredSchema = Schema.Boolean.annotate({
  description:
    "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
  jsonSchemaExamples: [false],
})

export type BatchBookingPreferred = Schema.Schema.Type<typeof BatchBookingPreferredSchema>

export const ChargeBearerSchema = Schema.Literals(['DEBT', 'CRED', 'SHAR', 'SLEV']).annotate({
  description: 'Charge Bearer. ChargeBearerType1Code from ISO20022.',
})

export type ChargeBearer = Schema.Schema.Type<typeof ChargeBearerSchema>

export const PostalAddress6CHSchema = Schema.Struct({
  addressLine1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  addressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  buildingNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  country: Schema.optionalKey(CountryCodeSchema),
  postCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  streetName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  townName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({
  description:
    'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
})

export type PostalAddress6CH = Schema.Schema.Type<typeof PostalAddress6CHSchema>

export const InstitutionalIdentification2Schema = Schema.Struct({
  clearingSystemIdCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5, {
      expected: 'a string of at most 5 characters',
    }),
  ),
  clearingSystemMemberId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
}).annotate({
  description:
    'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
})

export type InstitutionalIdentification2 = Schema.Schema.Type<
  typeof InstitutionalIdentification2Schema
>

export const CreditorAgent7CHSchema = Schema.Struct({
  address: Schema.optionalKey(PostalAddress6CHSchema),
  bic: Schema.optionalKey(BicfiSchema),
  iid: Schema.optionalKey(InstitutionalIdentification2Schema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
}).annotate({
  description:
    'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
})

export type CreditorAgent7CH = Schema.Schema.Type<typeof CreditorAgent7CHSchema>

export const CreditorAgentNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Creditor agent name.', jsonSchemaExamples: ['Creditor Id 1234'] })

export type CreditorAgentName = Schema.Schema.Type<typeof CreditorAgentNameSchema>

export const CreditorNameAndAddressSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 140, {
    expected: 'a string of at most 140 characters',
  }),
).annotate({
  description: 'Creditor Name and Address in a free text field.',
  jsonSchemaExamples: ['Max Masters, Main Street 1, 12345 City, Example Country'],
})

export type CreditorNameAndAddress = Schema.Schema.Type<typeof CreditorNameAndAddressSchema>

export const DebtorIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Debtor Id.', jsonSchemaExamples: ['Debtor Id 1234'] })

export type DebtorId = Schema.Schema.Type<typeof DebtorIdSchema>

export const ExchangeRateInformation1Schema = Schema.Struct({
  contractIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  exchangeRate: Schema.optionalKey(Schema.String),
  rateType: Schema.optionalKey(Schema.Literals(['SPOT', 'SALE', 'AGRD'])),
}).annotate({ description: 'as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1' })

export type ExchangeRateInformation1 = Schema.Schema.Type<typeof ExchangeRateInformation1Schema>

export const ExternalServiceLevel1CodeSchema = Schema.Literals([
  'SEPA',
  'PRPT',
  'SDVA',
  'URGP',
]).annotate({
  description:
    'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
})

export type ExternalServiceLevel1Code = Schema.Schema.Type<typeof ExternalServiceLevel1CodeSchema>

export const PaymentInitiationBulkElementJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PaymentInitiationBulkElementJson = Schema.Schema.Type<
  typeof PaymentInitiationBulkElementJsonSchema
>

export const TransactionStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
  jsonSchemaExamples: ['ACCP'],
})

export type TransactionStatus = Schema.Schema.Type<typeof TransactionStatusSchema>

export const BulkPaymentInitiationWithStatusResponseSchema = Schema.Struct({
  acceptorTransactionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  batchBookingPreferred: Schema.optionalKey(BatchBookingPreferredSchema),
  debtorAccount: AccountReference16CHSchema,
  paymentInformationId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  payments: Schema.Array(PaymentInitiationBulkElementJsonSchema).annotate({
    description:
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
  }),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
})

export type BulkPaymentInitiationWithStatusResponse = Schema.Schema.Type<
  typeof BulkPaymentInitiationWithStatusResponseSchema
>

export const DebtorAgent7CHSchema = Schema.Struct({
  bic: Schema.optionalKey(BicfiSchema),
  iid: Schema.optionalKey(InstitutionalIdentification2Schema),
}).annotate({
  description:
    'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
})

export type DebtorAgent7CH = Schema.Schema.Type<typeof DebtorAgent7CHSchema>

export const BulkPaymentInitiationJsonSchema = Schema.Struct({
  batchBookingPreferred: Schema.optionalKey(BatchBookingPreferredSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: DebtorAgent7CHSchema,
  payments: Schema.Array(PaymentInitiationBulkElementJsonSchema).annotate({
    description:
      'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
  }),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
})

export type BulkPaymentInitiationJson = Schema.Schema.Type<typeof BulkPaymentInitiationJsonSchema>

export const Camt052Schema = Schema.String.annotate({ description: 'camt.052 XML message.\n' })

export type Camt052 = Schema.Schema.Type<typeof Camt052Schema>

export const Camt053Schema = Schema.String.annotate({
  description: 'camt.053 XML message.\n',
  jsonSchemaExamples: [{ $ref: '#/components/examples/camt.053_simple_xml' }],
})

export type Camt053 = Schema.Schema.Type<typeof Camt053Schema>

export const Camt054Schema = Schema.String.annotate({ description: 'camt.054 XML message.\n' })

export type Camt054 = Schema.Schema.Type<typeof Camt054Schema>

export const CardAcceptorPhoneSchema = Schema.String.check(
  Schema.isPattern(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/),
).annotate({
  description:
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
})

export type CardAcceptorPhone = Schema.Schema.Type<typeof CardAcceptorPhoneSchema>

export const DebitAccountingSchema = Schema.Boolean.annotate({
  description:
    'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
})

export type DebitAccounting = Schema.Schema.Type<typeof DebitAccountingSchema>

export const MaskedPanSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Masked Primary Account Number.\n',
  jsonSchemaExamples: ['123456xxxxxx1234'],
})

export type MaskedPan = Schema.Schema.Type<typeof MaskedPanSchema>

export const CardAccountDetailsSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksAccountDetailsSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  creditLimit: Schema.optionalKey(AmountSchema),
  currency: CurrencyCodeSchema,
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
  details: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
    }),
  ),
  displayName: Schema.optionalKey(DisplayNameSchema),
  maskedPan: MaskedPanSchema,
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description:
        'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
    }),
  ),
  ownerName: Schema.optionalKey(OwnerNameSchema),
  product: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description: 'Product Name of the Bank for this account, proprietary definition.\n',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
    }),
  ),
  status: Schema.optionalKey(AccountStatusSchema),
  usage: Schema.optionalKey(
    Schema.Literals(['PRIV', 'ORGA']).annotate({
      description:
        'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
    }),
  ),
}).annotate({ description: 'Card account details.\n' })

export type CardAccountDetails = Schema.Schema.Type<typeof CardAccountDetailsSchema>

export const CardAccountListSchema = Schema.Struct({
  cardAccounts: Schema.Array(CardAccountDetailsSchema),
}).annotate({ description: 'List of card accounts with details.\n' })

export type CardAccountList = Schema.Schema.Type<typeof CardAccountListSchema>

export const CardTransactionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Unique end to end identity.' })

export type CardTransactionId = Schema.Schema.Type<typeof CardTransactionIdSchema>

export const MerchantCategoryCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: 'Merchant category code.' })

export type MerchantCategoryCode = Schema.Schema.Type<typeof MerchantCategoryCodeSchema>

export const TerminalIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({ description: 'Identification of the Terminal, where the card has been used.' })

export type TerminalId = Schema.Schema.Type<typeof TerminalIdSchema>

export const TransactionDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'Date of the actual card transaction.' })

export type TransactionDate = Schema.Schema.Type<typeof TransactionDateSchema>

export const CardTransactionSchema = Schema.Struct({
  acceptorTransactionDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of the actual card transaction within the acceptance system',
    }),
  ),
  bookingDate: Schema.optionalKey(BookingDateSchema),
  cardAcceptorAddress: Schema.optionalKey(AddressSchema),
  cardAcceptorId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  cardAcceptorPhone: Schema.optionalKey(CardAcceptorPhoneSchema),
  cardTransactionId: Schema.optionalKey(CardTransactionIdSchema),
  currencyExchange: Schema.optionalKey(ReportExchangeRateListSchema),
  invoiced: Schema.optionalKey(Schema.Boolean),
  markupFee: Schema.optionalKey(AmountSchema),
  markupFeePercentage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.3'] })),
  maskedPAN: Schema.optionalKey(MaskedPanSchema),
  merchantCategoryCode: Schema.optionalKey(MerchantCategoryCodeSchema),
  originalAmount: Schema.optionalKey(AmountSchema),
  proprietaryBankTransactionCode: Schema.optionalKey(ProprietaryBankTransactionCodeSchema),
  terminalId: Schema.optionalKey(TerminalIdSchema),
  transactionAmount: AmountSchema,
  transactionDate: Schema.optionalKey(TransactionDateSchema),
  transactionDetails: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ),
  ),
}).annotate({ description: 'Card transaction information.' })

export type CardTransaction = Schema.Schema.Type<typeof CardTransactionSchema>

export const CardTransactionListSchema = Schema.Array(CardTransactionSchema).annotate({
  description: 'Array of transaction details.',
})

export type CardTransactionList = Schema.Schema.Type<typeof CardTransactionListSchema>

export const CardAccountReportSchema = Schema.Struct({
  _links: LinksCardAccountReportSchema,
  booked: CardTransactionListSchema,
  pending: Schema.optionalKey(CardTransactionListSchema),
}).annotate({
  description:
    'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
})

export type CardAccountReport = Schema.Schema.Type<typeof CardAccountReportSchema>

export const CardAccountsTransactionsResponse200Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksDownloadSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  cardAccount: Schema.optionalKey(AccountReference16CHSchema),
  cardTransactions: Schema.optionalKey(CardAccountReportSchema),
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
})

export type CardAccountsTransactionsResponse200 = Schema.Schema.Type<
  typeof CardAccountsTransactionsResponse200Schema
>

export const ChallengeDataSchema = Schema.Struct({
  additionalInformation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A collection of strings as challenge data.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
    }),
  ),
  imageLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link where the ASPSP will provides the challenge image for the TPP.',
    }),
  ),
  otpFormat: Schema.optionalKey(
    Schema.Literals(['characters', 'integer']).annotate({
      description:
        'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
    }),
  ),
  otpMaxLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximal length for the OTP to be typed in by the PSU.',
    }),
  ),
}).annotate({
  description:
    "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
})

export type ChallengeData = Schema.Schema.Type<typeof ChallengeDataSchema>

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethod = Schema.Schema.Type<typeof ChosenScaMethodSchema>

export const CombinedServiceIndicatorSchema = Schema.Boolean.annotate({
  description:
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
  jsonSchemaExamples: [false],
})

export type CombinedServiceIndicator = Schema.Schema.Type<typeof CombinedServiceIndicatorSchema>

export const ConfirmationOfFundsSchema = Schema.Struct({
  account: AccountReference16CHSchema,
  cardNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'Card Number of the card issued by the PIISP.\nShould be delivered if available.\n',
    }),
  ),
  instructedAmount: AmountSchema,
  payee: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({ description: 'Name payee.' }),
  ),
}).annotate({
  description:
    'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
})

export type ConfirmationOfFunds = Schema.Schema.Type<typeof ConfirmationOfFundsSchema>

export const ConsentIdSchema = Schema.String.annotate({
  description:
    'ID of the corresponding consent object as returned by an account information consent request.\n',
})

export type ConsentId = Schema.Schema.Type<typeof ConsentIdSchema>

export const ConsentIdListSchema = Schema.Array(ConsentIdSchema)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of consentIds.' })

export type ConsentIdList = Schema.Schema.Type<typeof ConsentIdListSchema>

export const ConsentStatusSchema = Schema.Literals([
  'received',
  'rejected',
  'valid',
  'revokedByPsu',
  'expired',
  'terminatedByTpp',
  'partiallyAuthorised',
]).annotate({
  description:
    "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
})

export type ConsentStatus = Schema.Schema.Type<typeof ConsentStatusSchema>

export const FrequencyPerDaySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description:
    'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
  jsonSchemaExamples: [4],
})

export type FrequencyPerDay = Schema.Schema.Type<typeof FrequencyPerDaySchema>

export const LastActionDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
  jsonSchemaExamples: ['2018-07-01'],
})

export type LastActionDate = Schema.Schema.Type<typeof LastActionDateSchema>

export const RecurringIndicatorSchema = Schema.Boolean.annotate({
  description:
    '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
  jsonSchemaExamples: [false],
})

export type RecurringIndicator = Schema.Schema.Type<typeof RecurringIndicatorSchema>

export const ValidUntilSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
  jsonSchemaExamples: ['2020-12-31'],
})

export type ValidUntil = Schema.Schema.Type<typeof ValidUntilSchema>

export const ConsentInformationResponse200JsonSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksGetConsentSchema),
  access: AccountAccessSchema,
  consentStatus: ConsentStatusSchema,
  frequencyPerDay: FrequencyPerDaySchema,
  lastActionDate: LastActionDateSchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).annotate({ description: 'Body of the JSON response for a successfull get consent request.' })

export type ConsentInformationResponse200Json = Schema.Schema.Type<
  typeof ConsentInformationResponse200JsonSchema
>

export const ConsentStatusResponse200Schema = Schema.Struct({
  consentStatus: ConsentStatusSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
}).annotate({
  description: 'Body of the JSON response for a successful get status request for a consent.',
})

export type ConsentStatusResponse200 = Schema.Schema.Type<typeof ConsentStatusResponse200Schema>

export const ConsentsSchema = Schema.Struct({
  access: AccountAccessSchema,
  combinedServiceIndicator: Schema.Boolean.annotate({
    description:
      'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
    jsonSchemaExamples: [false],
  }),
  frequencyPerDay: FrequencyPerDaySchema,
  recurringIndicator: RecurringIndicatorSchema,
  validUntil: ValidUntilSchema,
}).annotate({ description: 'Content of the body of a consent request.\n' })

export type Consents = Schema.Schema.Type<typeof ConsentsSchema>

export const ScaMethodsSchema = Schema.Array(AuthenticationObjectSchema).annotate({
  description:
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
})

export type ScaMethods = Schema.Schema.Type<typeof ScaMethodsSchema>

export const ConsentsResponse201Schema = Schema.Struct({
  _links: LinksConsentsSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  consentId: ConsentIdSchema,
  consentStatus: ConsentStatusSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
}).annotate({ description: 'Body of the JSON response for a successful consent request.' })

export type ConsentsResponse201 = Schema.Schema.Type<typeof ConsentsResponse201Schema>

export const FundsAvailableSchema = Schema.Boolean.annotate({
  description:
    'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
})

export type FundsAvailable = Schema.Schema.Type<typeof FundsAvailableSchema>

export const Mt940Schema = Schema.String.annotate({
  description: 'Data MT940 format in a text structure.\n',
})

export type Mt940 = Schema.Schema.Type<typeof Mt940Schema>

export const Mt942Schema = Schema.String.annotate({
  description: 'Data MT942 format in a text structure.\n',
})

export type Mt942 = Schema.Schema.Type<typeof Mt942Schema>

export const PanSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 35, {
    expected: 'a string of at most 35 characters',
  }),
).annotate({
  description: 'Primary Account Number according to ISO/IEC 7812.\n',
  jsonSchemaExamples: ['5409050000000000'],
})

export type Pan = Schema.Schema.Type<typeof PanSchema>

export const PaymentIdSchema = Schema.String.annotate({
  description: 'Resource identification of the generated payment initiation resource.',
  jsonSchemaExamples: ['1234-wertiq-983'],
})

export type PaymentId = Schema.Schema.Type<typeof PaymentIdSchema>

export const PaymentIdListSchema = Schema.Array(PaymentIdSchema)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of paymentIds.' })

export type PaymentIdList = Schema.Schema.Type<typeof PaymentIdListSchema>

export const TppMessage2XXSchema = Schema.Struct({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  path: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(TppMessageTextSchema),
})

export type TppMessage2XX = Schema.Schema.Type<typeof TppMessage2XXSchema>

export const TransactionFeeIndicatorSchema = Schema.Boolean.annotate({
  description:
    "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
})

export type TransactionFeeIndicator = Schema.Schema.Type<typeof TransactionFeeIndicatorSchema>

export const PaymentInitationRequestResponse201Schema = Schema.Struct({
  _links: LinksPaymentInitiationSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFee: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  paymentId: PaymentIdSchema,
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage2XXSchema)),
  transactionFeeIndicator: Schema.optionalKey(TransactionFeeIndicatorSchema),
  transactionFees: Schema.optionalKey(AmountSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({ description: 'Body of the response for a successful payment initiation request.' })

export type PaymentInitationRequestResponse201 = Schema.Schema.Type<
  typeof PaymentInitationRequestResponse201Schema
>

export const PaymentInitiationCancelResponse202Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksPaymentInitiationCancelSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({ description: 'Body of the response for a successful cancel payment request.' })

export type PaymentInitiationCancelResponse202 = Schema.Schema.Type<
  typeof PaymentInitiationCancelResponse202Schema
>

export const PaymentInitiationCrossBorderPain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
})

export type PaymentInitiationCrossBorderPain001 = Schema.Schema.Type<
  typeof PaymentInitiationCrossBorderPain001Schema
>

export const PaymentInitiationSctInstPain001Schema = Schema.String.annotate({
  description: 'A pain.001 structure corresponding to the SCT INST schema.\n',
})

export type PaymentInitiationSctInstPain001 = Schema.Schema.Type<
  typeof PaymentInitiationSctInstPain001Schema
>

export const PaymentInitiationSctPain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
  jsonSchemaExamples: [
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03"> <CstmrCdtTrfInitn> <GrpHdr> <MsgId>MIPI-123456789RI-123456789</MsgId> <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <InitgPty> <Nm>PaymentInitiator</Nm> <Id><OrgId><Othr><Id>DE10000000012</Id> <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id> </InitgPty> </GrpHdr> <PmtInf> <PmtInfId>BIPI-123456789RI-123456789</PmtInfId> <PmtMtd>TRF</PmtMtd> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf> <ReqdExctnDt>2017-02-15</ReqdExctnDt> <Dbtr><Nm>PSU Name</Nm></Dbtr> <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct> <ChrgBr>SLEV</ChrgBr> <CdtTrfTxInf> <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId> <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt> <Cdtr><Nm>Merchant123</Nm></Cdtr> <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct> <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf> </CdtTrfTxInf> </PmtInf> </CstmrCdtTrfInitn> </Document>',
  ],
})

export type PaymentInitiationSctPain001 = Schema.Schema.Type<
  typeof PaymentInitiationSctPain001Schema
>

export const PaymentInitiationStatusResponse200JsonSchema = Schema.Struct({
  fundsAvailable: Schema.optionalKey(FundsAvailableSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  transactionStatus: TransactionStatusSchema,
}).annotate({
  description:
    'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
})

export type PaymentInitiationStatusResponse200Json = Schema.Schema.Type<
  typeof PaymentInitiationStatusResponse200JsonSchema
>

export const PaymentInitiationStatusResponse200XmlSchema = Schema.String.annotate({
  description:
    'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
})

export type PaymentInitiationStatusResponse200Xml = Schema.Schema.Type<
  typeof PaymentInitiationStatusResponse200XmlSchema
>

export const PaymentInitiationSwissSixPain001Schema = Schema.String.annotate({
  description: 'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
})

export type PaymentInitiationSwissSixPain001 = Schema.Schema.Type<
  typeof PaymentInitiationSwissSixPain001Schema
>

export const PaymentInitiationTarget2Pain001Schema = Schema.String.annotate({
  description:
    'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
})

export type PaymentInitiationTarget2Pain001 = Schema.Schema.Type<
  typeof PaymentInitiationTarget2Pain001Schema
>

export const PaymentInitiationWithStatusResponseSchema = Schema.Struct({
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorName: CreditorNameSchema,
  debtorAccount: AccountReference16CHSchema,
  endToEndIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  instructedAmount: AmountSchema,
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
})

export type PaymentInitiationWithStatusResponse = Schema.Schema.Type<
  typeof PaymentInitiationWithStatusResponseSchema
>

export const PaymentInitiationJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: Schema.optionalKey(DebtorAgent7CHSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  requestedExecutionDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PaymentInitiationJson = Schema.Schema.Type<typeof PaymentInitiationJsonSchema>

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = Schema.Struct({
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  endDate: Schema.optionalKey(EndDateSchema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  startDate: StartDateSchema,
}).annotate({
  description:
    'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
})

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJson = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema
>

export const PeriodicPaymentInitiationMultipartBodySchema = Schema.Struct({
  json_standingorderType: Schema.optionalKey(
    PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
  ),
  xml_sct: Schema.optionalKey(
    Schema.Union([
      PaymentInitiationSctPain001Schema,
      PaymentInitiationSctInstPain001Schema,
      PaymentInitiationTarget2Pain001Schema,
      PaymentInitiationCrossBorderPain001Schema,
      PaymentInitiationSwissSixPain001Schema,
    ]),
  ),
}).annotate({
  description:
    'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
})

export type PeriodicPaymentInitiationMultipartBody = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationMultipartBodySchema
>

export const PeriodicPaymentInitiationWithStatusResponseSchema = Schema.Struct({
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorName: CreditorNameSchema,
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  debtorAccount: AccountReference16CHSchema,
  endDate: Schema.optionalKey(EndDateSchema),
  endToEndIdentification: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ),
  ),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  instructedAmount: AmountSchema,
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: Schema.optionalKey(
    RemittanceInformationUnstructuredArraySchema,
  ),
  requestedExecutionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  requestedExecutionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  startDate: StartDateSchema,
  transactionStatus: Schema.optionalKey(TransactionStatusSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
})

export type PeriodicPaymentInitiationWithStatusResponse = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationWithStatusResponseSchema
>

export const PeriodicPaymentInitiationJsonSchema = Schema.Struct({
  chargeBearer: Schema.optionalKey(ChargeBearerSchema),
  creditorAccount: AccountReference16CHSchema,
  creditorAddress: Schema.optionalKey(AddressSchema),
  creditorAgent: Schema.optionalKey(CreditorAgent7CHSchema),
  creditorAgentName: Schema.optionalKey(CreditorAgentNameSchema),
  creditorId: Schema.optionalKey(CreditorIdSchema),
  creditorName: CreditorNameSchema,
  creditorNameAndAddress: Schema.optionalKey(CreditorNameAndAddressSchema),
  dayOfExecution: Schema.optionalKey(DayOfExecutionSchema),
  debtorAccount: AccountReference16CHSchema,
  debtorAgent: Schema.optionalKey(DebtorAgent7CHSchema),
  debtorId: Schema.optionalKey(DebtorIdSchema),
  debtorName: DebtorNameSchema,
  endDate: Schema.optionalKey(EndDateSchema),
  endToEndIdentification: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ),
  equivalentAmount: Schema.optionalKey(AmountSchema),
  exchangeRateInformation: Schema.optionalKey(ExchangeRateInformation1Schema),
  executionRule: Schema.optionalKey(ExecutionRuleSchema),
  frequency: FrequencyCodeSchema,
  instructedAmount: Schema.optionalKey(AmountSchema),
  intermediaryAgent: Schema.optionalKey(BicfiSchema),
  purposeCode: Schema.optionalKey(PurposeCodeSchema),
  remittanceInformationStructured: Schema.optionalKey(RemittanceInformationStructuredSchema),
  remittanceInformationUnstructured: Schema.optionalKey(RemittanceInformationUnstructuredSchema),
  serviceLevel: Schema.optionalKey(ExternalServiceLevel1CodeSchema),
  startDate: StartDateSchema,
  transactionCurrency: Schema.optionalKey(CurrencyCodeSchema),
  ultimateCreditor: Schema.optionalKey(UltimateCreditorSchema),
  ultimateDebtor: Schema.optionalKey(UltimateDebtorSchema),
}).annotate({
  description:
    'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
})

export type PeriodicPaymentInitiationJson = Schema.Schema.Type<
  typeof PeriodicPaymentInitiationJsonSchema
>

export const PsuDataSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalEncryptedPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional encrypted password.' }),
    ),
    additionalPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional password in plaintext.' }),
    ),
    encryptedPassword: Schema.optionalKey(
      Schema.String.annotate({ description: 'Encrypted password.' }),
    ),
    password: Schema.optionalKey(Schema.String.annotate({ description: 'Password.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ description: 'PSU Data for Update PSU authentication.' })

export type PsuData = Schema.Schema.Type<typeof PsuDataSchema>

export const ReadAccountBalanceResponse200Schema = Schema.Struct({
  account: Schema.optionalKey(AccountReference16CHSchema),
  balances: BalanceListSchema,
}).annotate({
  description: 'Body of the response for a successful read balance for an account request.',
})

export type ReadAccountBalanceResponse200 = Schema.Schema.Type<
  typeof ReadAccountBalanceResponse200Schema
>

export const ReadCardAccountBalanceResponse200Schema = Schema.Struct({
  balances: BalanceListSchema,
  cardAccount: Schema.optionalKey(AccountReference16CHSchema),
  debitAccounting: Schema.optionalKey(DebitAccountingSchema),
}).annotate({
  description: 'Body of the response for a successful read balance for a card account request.',
})

export type ReadCardAccountBalanceResponse200 = Schema.Schema.Type<
  typeof ReadCardAccountBalanceResponse200Schema
>

export const ScaAuthenticationDataSchema = Schema.String.annotate({
  description:
    'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
})

export type ScaAuthenticationData = Schema.Schema.Type<typeof ScaAuthenticationDataSchema>

export const ScaStatusSchema = Schema.Literals([
  'received',
  'psuIdentified',
  'psuAuthenticated',
  'scaMethodSelected',
  'started',
  'unconfirmed',
  'finalised',
  'failed',
  'exempted',
]).annotate({
  description:
    "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
  jsonSchemaExamples: ['psuAuthenticated'],
})

export type ScaStatus = Schema.Schema.Type<typeof ScaStatusSchema>

export const TrustedBeneficiaryFlagSchema = Schema.Boolean.annotate({
  description:
    'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
  jsonSchemaExamples: [false],
})

export type TrustedBeneficiaryFlag = Schema.Schema.Type<typeof TrustedBeneficiaryFlagSchema>

export const ScaStatusResponseSchema = Schema.Struct({
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusSchema,
  trustedBeneficiaryFlag: Schema.optionalKey(TrustedBeneficiaryFlagSchema),
}).annotate({ description: 'Body of the JSON response with SCA Status.' })

export type ScaStatusResponse = Schema.Schema.Type<typeof ScaStatusResponseSchema>

export const SelectPsuAuthenticationMethodSchema = Schema.Struct({
  authenticationMethodId: AuthenticationMethodIdSchema,
}).annotate({ description: 'Content of the body of a Select PSU authentication method request\n' })

export type SelectPsuAuthenticationMethod = Schema.Schema.Type<
  typeof SelectPsuAuthenticationMethodSchema
>

export const SelectPsuAuthenticationMethodResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksSelectPsuAuthenticationMethodSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful select PSU authentication method request.',
})

export type SelectPsuAuthenticationMethodResponse = Schema.Schema.Type<
  typeof SelectPsuAuthenticationMethodResponseSchema
>

export const SigningBasketSchema = Schema.Struct({
  consentIds: Schema.optionalKey(ConsentIdListSchema),
  paymentIds: Schema.optionalKey(PaymentIdListSchema),
}).annotate({
  description:
    'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
})

export type SigningBasket = Schema.Schema.Type<typeof SigningBasketSchema>

export const TransactionStatusSBSSchema = Schema.Literals([
  'ACSC',
  'ACTC',
  'PATC',
  'RCVD',
  'RJCT',
  'CANC',
]).annotate({
  description:
    "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
  jsonSchemaExamples: ['RCVD'],
})

export type TransactionStatusSBS = Schema.Schema.Type<typeof TransactionStatusSBSSchema>

export const SigningBasketResponse200Schema = Schema.Struct({
  _links: Schema.optionalKey(LinksSigningBasketSchema),
  consents: Schema.optionalKey(ConsentIdListSchema),
  payments: Schema.optionalKey(PaymentIdListSchema),
  transactionStatus: TransactionStatusSBSSchema,
}).annotate({
  description:
    "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
})

export type SigningBasketResponse200 = Schema.Schema.Type<typeof SigningBasketResponse200Schema>

export const SigningBasketResponse201Schema = Schema.Struct({
  _links: LinksSigningBasketSchema,
  basketId: BasketIdSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  tppMessages: Schema.optionalKey(Schema.Array(TppMessage2XXSchema)),
  transactionStatus: TransactionStatusSBSSchema,
}).annotate({
  description: 'Body of the JSON response for a successful create signing basket request.',
})

export type SigningBasketResponse201 = Schema.Schema.Type<typeof SigningBasketResponse201Schema>

export const SigningBasketStatusResponse200Schema = Schema.Struct({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200 = Schema.Schema.Type<
  typeof SigningBasketStatusResponse200Schema
>

export const StartScaprocessResponseSchema = Schema.Struct({
  _links: LinksStartScaProcessSchema,
  authorisationId: AuthorisationIdSchema,
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
}).annotate({ description: 'Body of the JSON response for a Start SCA authorisation request.' })

export type StartScaprocessResponse = Schema.Schema.Type<typeof StartScaprocessResponseSchema>

export const TransactionAuthorisationSchema = Schema.Struct({
  scaAuthenticationData: ScaAuthenticationDataSchema,
}).annotate({ description: 'Content of the body of a transaction authorisation request\n' })

export type TransactionAuthorisation = Schema.Schema.Type<typeof TransactionAuthorisationSchema>

export const TransactionDetailsBodySchema = Schema.Struct({
  transactionDetails: TransactionsSchema,
}).annotate({ description: 'Transaction details.' })

export type TransactionDetailsBody = Schema.Schema.Type<typeof TransactionDetailsBodySchema>

export const TransactionsResponse200JsonSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksDownloadSchema),
  account: Schema.optionalKey(AccountReference16CHSchema),
  balances: Schema.optionalKey(BalanceListSchema),
  transactions: Schema.optionalKey(AccountReportSchema),
}).annotate({
  description:
    'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
})

export type TransactionsResponse200Json = Schema.Schema.Type<
  typeof TransactionsResponse200JsonSchema
>

export const UpdatePsuAuthenticationSchema = Schema.Struct({ psuData: PsuDataSchema }).annotate({
  description:
    'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
})

export type UpdatePsuAuthentication = Schema.Schema.Type<typeof UpdatePsuAuthenticationSchema>

export const UpdatePsuAuthenticationResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksUpdatePsuAuthenticationSchema),
  authorisationId: Schema.optionalKey(AuthorisationIdSchema),
  challengeData: Schema.optionalKey(ChallengeDataSchema),
  chosenScaMethod: Schema.optionalKey(AuthenticationObjectSchema),
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description: 'Body of the JSON response for a successful update PSU authentication request.',
})

export type UpdatePsuAuthenticationResponse = Schema.Schema.Type<
  typeof UpdatePsuAuthenticationResponseSchema
>

export const UpdatePsuIdenticationResponseSchema = Schema.Struct({
  _links: LinksUpdatePsuIdentificationSchema,
  currencyConversionFees: Schema.optionalKey(AmountSchema),
  estimatedInterbankSettlementAmount: Schema.optionalKey(AmountSchema),
  estimatedTotalAmount: Schema.optionalKey(AmountSchema),
  psuMessage: Schema.optionalKey(PsuMessageTextSchema),
  scaMethods: Schema.optionalKey(ScaMethodsSchema),
  scaStatus: ScaStatusSchema,
  transactionFees: Schema.optionalKey(AmountSchema),
}).annotate({
  description: 'Body of the JSON response for a successful update PSU identification request.',
})

export type UpdatePsuIdenticationResponse = Schema.Schema.Type<
  typeof UpdatePsuIdenticationResponseSchema
>

export const AuthorizationParamsSchema = AuthorizationSchema
export const DigestParamsSchema = Schema.String
export const PSUAcceptParamsSchema = Schema.String
export const PSUAcceptCharsetParamsSchema = Schema.String
export const PSUAcceptEncodingParamsSchema = Schema.String
export const PSUAcceptLanguageParamsSchema = Schema.String
export const PSUCorporateIDParamsSchema = Schema.String
export const PSUCorporateIDTypeParamsSchema = Schema.String
export const PSUDeviceIDParamsSchema = Schema.String
export const PSUGeoLocationParamsSchema = Schema.String.check(
  Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
)
export const PSUHttpMethodParamsSchema = Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
export const PSUIDParamsSchema = Schema.String
export const PSUIDTypeParamsSchema = Schema.String
export const PSUIPAddressConditionalForAisParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ),
)
export const PSUIPAddressMandatoryParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ),
)
export const PSUIPAddressOptionalParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  ),
)
export const PSUIPPortParamsSchema = Schema.String
export const PSUUserAgentParamsSchema = Schema.String
export const SignatureParamsSchema = Schema.String
export const TPPBrandLoggingInformationParamsSchema = Schema.String
export const TPPExplicitAuthorisationPreferredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const TPPNokRedirectURIParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)
export const TPPNotificationContentPreferredParamsSchema = Schema.String
export const TPPNotificationURIParamsSchema = Schema.String
export const TPPRedirectPreferredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const TPPRedirectURIParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)
export const TPPRejectionNoFundsPreferredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const TPPSignatureCertificateParamsSchema = Schema.String
export const XRequestIDParamsSchema = Schema.String
export const AccountIdParamsSchema = AccountIdSchema
export const AuthorisationIdParamsSchema = AuthorisationIdSchema
export const BasketIdPATHParamsSchema = BasketIdSchema
export const BookingStatusParamsSchema = Schema.Literals([
  'information',
  'booked',
  'pending',
  'both',
])
export const ConsentIdHEADERMandatoryParamsSchema = ConsentIdSchema
export const ConsentIdHEADEROptionalParamsSchema = ConsentIdSchema
export const ConsentIdPATHParamsSchema = ConsentIdSchema
export const DateFromParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const DateToParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const DeltaListParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const EntryReferenceFromParamsSchema = Schema.String
export const PaymentIdParamsSchema = PaymentIdSchema
export const PaymentProductParamsSchema = Schema.Literals([
  'domestic-swiss-credit-transfers-isr',
  'domestic-swiss-credit-transfers',
  'domestic-swiss-credit-transfers-qr',
  'domestic-swiss-foreign-credit-transfers',
  'swiss-sepa-credit-transfers',
  'swiss-cross-border-credit-transfers',
  'pain.001-sepa-credit-transfers',
  'pain.001-cross-border-credit-transfers',
  'pain.001-swiss-six-credit-transfers',
])
export const PaymentServiceParamsSchema = Schema.Literals([
  'payments',
  'bulk-payments',
  'periodic-payments',
])
export const TransactionIdParamsSchema = TransactionIdSchema
export const WithBalanceQueryParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)

export const ASPSPMultipleConsentSupportHeaderSchema = Schema.Boolean
export const ASPSPNotificationContentHeaderSchema = Schema.String
export const ASPSPNotificationSupportHeaderSchema = Schema.Boolean
export const ASPSPSCAApproachHeaderSchema = Schema.Literals([
  'EMBEDDED',
  'DECOUPLED',
  'REDIRECT',
]).annotate({ jsonSchemaExamples: ['EMBEDDED'] })
export const LocationHeaderSchema = Schema.String
export const XRequestIDHeaderSchema = Schema.String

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
      schema: Schema.Union([
        PaymentInitiationJsonSchema,
        PeriodicPaymentInitiationJsonSchema,
        BulkPaymentInitiationJsonSchema,
      ]),
    },
    'application/xml': {
      examples: {
        "Example 1: 'payments' - 'pain.001-sepa-credit-transfers'": {
          $ref: '#/components/examples/pain.001.001_SCT_singleTransaction',
        },
      },
      schema: Schema.Union([
        PaymentInitiationSctPain001Schema,
        PaymentInitiationSctInstPain001Schema,
        PaymentInitiationTarget2Pain001Schema,
        PaymentInitiationCrossBorderPain001Schema,
        PaymentInitiationSwissSixPain001Schema,
      ]),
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
      schema: Schema.Struct({ account: AccountDetailsSchema }),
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
      schema: Schema.Union([Camt052Schema, Camt053Schema, Camt054Schema]).annotate({
        description:
          'Body of the XML response for a successful read transaction list request.\nThe body has the structure of a either a camt.052 or camt.053 message.\nThe camt.052 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request. In addition the ASPSP might offer camt.054x structure e.g. in a corporate setting.',
      }),
    },
    'text/plain': {
      schema: Schema.Union([Mt940Schema, Mt942Schema]).annotate({
        description:
          'Body of the Text response for a successful read transaction list request.\nThe body has the structure of a MT94x message.\nThe response body consists of an MT940 or MT942 format in a text structure. The MT942 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request.',
      }),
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
      schema: Schema.Struct({ cardAccount: CardAccountDetailsSchema }),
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
      schema: Schema.Struct({ fundsAvailable: FundsAvailableSchema }).annotate({
        description:
          'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
      }),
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
      schema: Schema.Union([
        PaymentInitiationWithStatusResponseSchema,
        PeriodicPaymentInitiationWithStatusResponseSchema,
        BulkPaymentInitiationWithStatusResponseSchema,
      ]),
    },
    'application/xml': {
      examples: {
        "Example 1: 'payments' - 'pain.001-sepa-credit-transfers'": {
          $ref: '#/components/examples/pain.001.001_SCT_singleTransaction',
        },
      },
      schema: Schema.Union([
        PaymentInitiationSctPain001Schema,
        PaymentInitiationSctInstPain001Schema,
        PaymentInitiationTarget2Pain001Schema,
        PaymentInitiationCrossBorderPain001Schema,
        PaymentInitiationSwissSixPain001Schema,
      ]),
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
      schema: Schema.Struct({ transactionsDetails: TransactionDetailsBodySchema }),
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
      schema: Schema.Union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withBalance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'consent-id': ConsentIdSchema,
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountListSchema),
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      withBalance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'consent-id': ConsentIdSchema,
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountDetailsSchema })),
})

export const getV1AccountsAccountIdBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'consent-id': ConsentIdSchema,
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadAccountBalanceResponse200Schema),
})

export const getV1AccountsAccountIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'account-id': AccountIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      entryReferenceFrom: Schema.optionalKey(Schema.String),
      bookingStatus: Schema.Literals(['information', 'booked', 'pending', 'both']),
      deltaList: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      withBalance: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'consent-id': ConsentIdSchema,
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransactionsResponse200JsonSchema),
})

export const getV1AccountsAccountIdTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'consent-id': ConsentIdSchema,
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ transactionsDetails: TransactionDetailsBodySchema }),
  ),
})

export const postV1ConsentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-explicit-authorisation-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-brand-logging-information': Schema.optionalKey(Schema.String),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConsentsSchema),
  response: Schema.toStandardSchemaV1(ConsentsResponse201Schema),
})

export const getV1ConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsentInformationResponse200JsonSchema),
})

export const deleteV1ConsentsConsentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
})

export const getV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthorisationsSchema),
})

export const postV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown,
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(StartScaprocessResponseSchema),
})

export const getV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScaStatusResponseSchema),
})

export const putV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown,
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
      AuthorisationConfirmationSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  ),
})

export const getV1ConsentsConsentIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ consentId: ConsentIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConsentStatusResponse200Schema),
})

export const postV1FundsConfirmationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      authorization: Schema.optionalKey(AuthorizationSchema),
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfirmationOfFundsSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ fundsAvailable: FundsAvailableSchema }).annotate({
      description:
        'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
    }),
  ),
})

export const postV1SigningBasketsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'consent-id': Schema.optionalKey(ConsentIdSchema),
      'psu-ip-address': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-explicit-authorisation-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SigningBasketSchema),
  response: Schema.toStandardSchemaV1(SigningBasketResponse201Schema),
})

export const getV1SigningBasketsBasketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SigningBasketResponse200Schema),
})

export const deleteV1SigningBasketsBasketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
})

export const getV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthorisationsSchema),
})

export const postV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown,
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(StartScaprocessResponseSchema),
})

export const getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScaStatusResponseSchema),
})

export const putV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown,
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
      AuthorisationConfirmationSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  ),
})

export const getV1SigningBasketsBasketIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ basketId: BasketIdSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SigningBasketStatusResponse200Schema),
})

export const postV1PaymentServicePaymentProductHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'consent-id': Schema.optionalKey(ConsentIdSchema),
      'psu-ip-address': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-explicit-authorisation-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-rejection-nofunds-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-brand-logging-information': Schema.optionalKey(Schema.String),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(PeriodicPaymentInitiationMultipartBodySchema),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      PaymentInitiationJsonSchema,
      PeriodicPaymentInitiationJsonSchema,
      BulkPaymentInitiationJsonSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(PaymentInitationRequestResponse201Schema),
})

export const getV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      PaymentInitiationWithStatusResponseSchema,
      PeriodicPaymentInitiationWithStatusResponseSchema,
      BulkPaymentInitiationWithStatusResponseSchema,
    ]),
  ),
})

export const deleteV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-explicit-authorisation-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentInitiationCancelResponse202Schema),
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthorisationsSchema),
})

export const postV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      'psu-id': Schema.optionalKey(Schema.String),
      'psu-id-type': Schema.optionalKey(Schema.String),
      'psu-corporate-id': Schema.optionalKey(Schema.String),
      'psu-corporate-id-type': Schema.optionalKey(Schema.String),
      'tpp-redirect-preferred': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'tpp-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-nok-redirect-uri': Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      'tpp-notification-uri': Schema.optionalKey(Schema.String),
      'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Unknown,
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(StartScaprocessResponseSchema),
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ScaStatusResponseSchema),
  })

export const putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-id': Schema.optionalKey(Schema.String),
        'psu-id-type': Schema.optionalKey(Schema.String),
        'psu-corporate-id': Schema.optionalKey(Schema.String),
        'psu-corporate-id-type': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Unknown,
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    ),
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(AuthorisationsSchema),
  })

export const postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-id': Schema.optionalKey(Schema.String),
        'psu-id-type': Schema.optionalKey(Schema.String),
        'psu-corporate-id': Schema.optionalKey(Schema.String),
        'psu-corporate-id-type': Schema.optionalKey(Schema.String),
        'tpp-redirect-preferred': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'tpp-redirect-uri': Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        'tpp-nok-redirect-uri': Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        'tpp-notification-uri': Schema.optionalKey(Schema.String),
        'tpp-notification-content-preferred': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Unknown,
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
      ]),
    ),
    response: Schema.toStandardSchemaV1(StartScaprocessResponseSchema),
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ScaStatusResponseSchema),
  })

export const putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
        'payment-product': Schema.Literals([
          'domestic-swiss-credit-transfers-isr',
          'domestic-swiss-credit-transfers',
          'domestic-swiss-credit-transfers-qr',
          'domestic-swiss-foreign-credit-transfers',
          'swiss-sepa-credit-transfers',
          'swiss-cross-border-credit-transfers',
          'pain.001-sepa-credit-transfers',
          'pain.001-cross-border-credit-transfers',
          'pain.001-swiss-six-credit-transfers',
        ]),
        paymentId: PaymentIdSchema,
        authorisationId: AuthorisationIdSchema,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.String,
        digest: Schema.optionalKey(Schema.String),
        signature: Schema.optionalKey(Schema.String),
        'tpp-signature-certificate': Schema.optionalKey(Schema.String),
        'psu-id': Schema.optionalKey(Schema.String),
        'psu-id-type': Schema.optionalKey(Schema.String),
        'psu-corporate-id': Schema.optionalKey(Schema.String),
        'psu-corporate-id-type': Schema.optionalKey(Schema.String),
        'psu-ip-address': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ),
        'psu-ip-port': Schema.optionalKey(Schema.String),
        'psu-accept': Schema.optionalKey(Schema.String),
        'psu-accept-charset': Schema.optionalKey(Schema.String),
        'psu-accept-encoding': Schema.optionalKey(Schema.String),
        'psu-accept-language': Schema.optionalKey(Schema.String),
        'psu-user-agent': Schema.optionalKey(Schema.String),
        'psu-http-method': Schema.optionalKey(
          Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
        ),
        'psu-device-id': Schema.optionalKey(Schema.String),
        'psu-geo-location': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(
      Schema.Union([
        Schema.Unknown,
        UpdatePsuAuthenticationSchema,
        SelectPsuAuthenticationMethodSchema,
        TransactionAuthorisationSchema,
        AuthorisationConfirmationSchema,
      ]),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Union([
        UpdatePsuIdenticationResponseSchema,
        UpdatePsuAuthenticationResponseSchema,
        SelectPsuAuthenticationMethodResponseSchema,
        ScaStatusResponseSchema,
        AuthorisationConfirmationResponseSchema,
      ]),
    ),
  })

export const getV1PaymentServicePaymentProductPaymentIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'payment-service': Schema.Literals(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': Schema.Literals([
        'domestic-swiss-credit-transfers-isr',
        'domestic-swiss-credit-transfers',
        'domestic-swiss-credit-transfers-qr',
        'domestic-swiss-foreign-credit-transfers',
        'swiss-sepa-credit-transfers',
        'swiss-cross-border-credit-transfers',
        'pain.001-sepa-credit-transfers',
        'pain.001-cross-border-credit-transfers',
        'pain.001-swiss-six-credit-transfers',
      ]),
      paymentId: PaymentIdSchema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.String,
      digest: Schema.optionalKey(Schema.String),
      signature: Schema.optionalKey(Schema.String),
      'tpp-signature-certificate': Schema.optionalKey(Schema.String),
      'psu-ip-address': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ),
      ),
      'psu-ip-port': Schema.optionalKey(Schema.String),
      'psu-accept': Schema.optionalKey(Schema.String),
      'psu-accept-charset': Schema.optionalKey(Schema.String),
      'psu-accept-encoding': Schema.optionalKey(Schema.String),
      'psu-accept-language': Schema.optionalKey(Schema.String),
      'psu-user-agent': Schema.optionalKey(Schema.String),
      'psu-http-method': Schema.optionalKey(
        Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
      ),
      'psu-device-id': Schema.optionalKey(Schema.String),
      'psu-geo-location': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentInitiationStatusResponse200JsonSchema),
})

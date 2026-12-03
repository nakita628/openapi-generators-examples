import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CashAccountTypeSchema = v.pipe(
  v.string(),
  v.description('ExternalCashAccountType1Code from ISO 20022.\n'),
)

export type CashAccountType = v.InferOutput<typeof CashAccountTypeSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
  v.description('ISO 4217 Alpha 3 currency code.\n'),
  v.metadata({ examples: ['EUR'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const IbanSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z]{2,2}[0-9]{2,2}[a-zA-Z0-9]{1,30}/)),
  v.description('IBAN of an account.'),
  v.metadata({ examples: ['FR7612345987650123456789014'] }),
)

export type Iban = v.InferOutput<typeof IbanSchema>

export const OtherAccountIdentification1CHSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(34)),
  v.description(
    'Other payment account Identifier.\nadapted from ISO pain.001.001.03.ch.02 GenericAccountIdentification1-CH\n',
  ),
  v.metadata({ examples: ['90-100100-0'] }),
)

export type OtherAccountIdentification1CH = v.InferOutput<
  typeof OtherAccountIdentification1CHSchema
>

export const AccountReference16CHSchema = v.pipe(
  v.partial(
    v.object({
      cashAccountType: CashAccountTypeSchema,
      currency: CurrencyCodeSchema,
      iban: IbanSchema,
      otherAccountIdentification: OtherAccountIdentification1CHSchema,
    }),
  ),
  v.description(
    'Reference to an account by either\n  * IBAN, of a payment accounts, or\n  * otherAccountIdentification, for payment accounts if there is no IBAN\nadapted from ISO pain.001.001.03.ch.02 CashAccount16-CH_IdTpCcy\n',
  ),
)

export type AccountReference16CH = v.InferOutput<typeof AccountReference16CHSchema>

export const BicfiSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z]{6,6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3,3}){0,1}/)),
  v.description('BICFI\n'),
  v.metadata({ examples: ['AAAADEBBXXX'] }),
)

export type Bicfi = v.InferOutput<typeof BicfiSchema>

export const CreditorIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Identification of Creditors, e.g. a SEPA Creditor ID.'),
  v.metadata({ examples: ['Creditor Id 5678'] }),
)

export type CreditorId = v.InferOutput<typeof CreditorIdSchema>

export const CreditorNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description('Creditor name.'),
  v.metadata({ examples: ['Creditor Name'] }),
)

export type CreditorName = v.InferOutput<typeof CreditorNameSchema>

export const ReportExchangeRateSchema = v.pipe(
  v.object({
    contractIdentification: v.optional(v.string()),
    exchangeRate: v.string(),
    quotationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    sourceCurrency: CurrencyCodeSchema,
    targetCurrency: CurrencyCodeSchema,
    unitCurrency: v.string(),
  }),
  v.description('Exchange Rate.'),
)

export type ReportExchangeRate = v.InferOutput<typeof ReportExchangeRateSchema>

export const ReportExchangeRateListSchema = v.pipe(
  v.array(ReportExchangeRateSchema),
  v.description('Array of exchange rates.'),
)

export type ReportExchangeRateList = v.InferOutput<typeof ReportExchangeRateListSchema>

export const DebtorNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description('Debtor name.'),
  v.metadata({ examples: ['Debtor Name'] }),
)

export type DebtorName = v.InferOutput<typeof DebtorNameSchema>

export const PurposeCodeSchema = v.pipe(
  v.picklist(['SALA', 'PENS']),
  v.description(
    'ExternalPurpose1Code from ISO 20022.\n\nValues from ISO 20022 External Code List ExternalCodeSets_1Q2018 June 2018.\n',
  ),
)

export type PurposeCode = v.InferOutput<typeof PurposeCodeSchema>

export const RemittanceInformationStructuredSchema = v.pipe(
  v.object({
    SCORorQRRorIPI: v.optional(
      v.pipe(v.picklist(['SCOR', 'QRR', 'IPI']), v.metadata({ examples: ['SCOR'] })),
    ),
    additionalRemittanceInformation: v.optional(v.pipe(v.string(), v.maxCodePoints(140))),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(35)),
      v.metadata({ examples: ['15 00011 23456 78901 23456 78901'] }),
    ),
    referenceIssuer: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
    referenceType: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
  }),
  v.description('Structured remittance information.\n'),
)

export type RemittanceInformationStructured = v.InferOutput<
  typeof RemittanceInformationStructuredSchema
>

export const RemittanceInformationStructuredArraySchema = v.pipe(
  v.array(RemittanceInformationStructuredSchema),
  v.description('Array of structured remittance information.\n'),
)

export type RemittanceInformationStructuredArray = v.InferOutput<
  typeof RemittanceInformationStructuredArraySchema
>

export const RemittanceInformationUnstructuredSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(140)),
  v.description('Unstructured remittance information.\n'),
  v.metadata({ examples: ['Ref Number Merchant'] }),
)

export type RemittanceInformationUnstructured = v.InferOutput<
  typeof RemittanceInformationUnstructuredSchema
>

export const RemittanceInformationUnstructuredArraySchema = v.pipe(
  v.array(RemittanceInformationUnstructuredSchema),
  v.description('Array of unstructured remittance information.\n'),
  v.metadata({ examples: [['Ref Number Merchant', 'Some Other Text']] }),
)

export type RemittanceInformationUnstructuredArray = v.InferOutput<
  typeof RemittanceInformationUnstructuredArraySchema
>

export const AmountValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/-?[0-9]{1,14}(\.[0-9]{1,3})?/)),
  v.description(
    'The amount given with fractional digits, where fractions must be compliant to the currency definition.\nUp to 14 significant figures. Negative amounts are signed by minus.\nThe decimal separator is a dot.\n\n**Example:**\nValid representations for EUR with up to two decimals are:\n\n  * 1056\n  * 5768.2\n  * -1.50\n  * 5877.78\n',
  ),
  v.metadata({ examples: ['5877.78'] }),
)

export type AmountValue = v.InferOutput<typeof AmountValueSchema>

export const AmountSchema = v.pipe(
  v.object({ amount: AmountValueSchema, currency: CurrencyCodeSchema }),
  v.metadata({ examples: [{ amount: '123', currency: 'EUR' }] }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const UltimateCreditorSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description('Ultimate creditor.'),
  v.metadata({ examples: ['Ultimate Creditor'] }),
)

export type UltimateCreditor = v.InferOutput<typeof UltimateCreditorSchema>

export const UltimateDebtorSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description('Ultimate debtor.'),
  v.metadata({ examples: ['Ultimate Debtor'] }),
)

export type UltimateDebtor = v.InferOutput<typeof UltimateDebtorSchema>

export const EntryDetailsElementSchema = v.object({
  checkId: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Identification of a Cheque.')),
  ),
  creditorAccount: v.optional(AccountReference16CHSchema),
  creditorAgent: v.optional(BicfiSchema),
  creditorId: v.optional(CreditorIdSchema),
  creditorName: v.optional(CreditorNameSchema),
  currencyExchange: v.optional(ReportExchangeRateListSchema),
  debtorAccount: v.optional(AccountReference16CHSchema),
  debtorAgent: v.optional(BicfiSchema),
  debtorName: v.optional(DebtorNameSchema),
  endToEndId: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Unique end to end identity.')),
  ),
  mandateId: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(35)),
      v.description('Identification of Mandates, e.g. a SEPA Mandate ID.'),
    ),
  ),
  purposeCode: v.optional(PurposeCodeSchema),
  remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
  remittanceInformationStructuredArray: v.optional(RemittanceInformationStructuredArraySchema),
  remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
  remittanceInformationUnstructuredArray: v.optional(RemittanceInformationUnstructuredArraySchema),
  transactionAmount: AmountSchema,
  ultimateCreditor: v.optional(UltimateCreditorSchema),
  ultimateDebtor: v.optional(UltimateDebtorSchema),
})

export type EntryDetailsElement = v.InferOutput<typeof EntryDetailsElementSchema>

export const HrefEntrySchema = v.pipe(
  v.string(),
  v.description('Link to a resource.'),
  v.metadata({ examples: ['/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983'] }),
)

export type HrefEntry = v.InferOutput<typeof HrefEntrySchema>

export const HrefTypeSchema = v.pipe(
  v.partial(v.object({ href: HrefEntrySchema })),
  v.description('Link to a resource.'),
)

export type HrefType = v.InferOutput<typeof HrefTypeSchema>

export const LinksAllSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        account: HrefTypeSchema,
        authoriseTransaction: HrefTypeSchema,
        balances: HrefTypeSchema,
        cardAccount: HrefTypeSchema,
        cardTransactions: HrefTypeSchema,
        confirmation: HrefTypeSchema,
        download: HrefTypeSchema,
        first: HrefTypeSchema,
        last: HrefTypeSchema,
        next: HrefTypeSchema,
        previous: HrefTypeSchema,
        scaOAuth: HrefTypeSchema,
        scaRedirect: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        selectAuthenticationMethod: HrefTypeSchema,
        self: HrefTypeSchema,
        startAuthorisation: HrefTypeSchema,
        startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema,
        startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithProprietaryData: HrefTypeSchema,
        startAuthorisationWithPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuIdentification: HrefTypeSchema,
        startAuthorisationWithTransactionAuthorisation: HrefTypeSchema,
        status: HrefTypeSchema,
        transactionDetails: HrefTypeSchema,
        transactions: HrefTypeSchema,
        updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema,
        updateAdditionalPsuAuthentication: HrefTypeSchema,
        updateEncryptedPsuAuthentication: HrefTypeSchema,
        updateProprietaryData: HrefTypeSchema,
        updatePsuAuthentication: HrefTypeSchema,
        updatePsuIdentification: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description('A _link object with all availabel link types.\n'),
)

export type LinksAll = v.InferOutput<typeof LinksAllSchema>

export const MessageCode400AISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for AIS for HTTP Error code 400 (BAD_REQUEST).'),
)

export type MessageCode400AIS = v.InferOutput<typeof MessageCode400AISSchema>

export const TppErrorDetailSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.description(
    'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
  ),
)

export type TppErrorDetail = v.InferOutput<typeof TppErrorDetailSchema>

export const TppErrorTitleSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description(
    'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
  ),
)

export type TppErrorTitle = v.InferOutput<typeof TppErrorTitleSchema>

export const Error400AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode400AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode400AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for AIS.\n',
  ),
)

export type Error400AIS = v.InferOutput<typeof Error400AISSchema>

export const TppMessageCategorySchema = v.pipe(
  v.picklist(['ERROR', 'WARNING']),
  v.description('Category of the TPP message category.'),
)

export type TppMessageCategory = v.InferOutput<typeof TppMessageCategorySchema>

export const TppMessageTextSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.description('Additional explaining text to the TPP.'),
)

export type TppMessageText = v.InferOutput<typeof TppMessageTextSchema>

export const TppMessage400AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode400AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage400AIS = v.InferOutput<typeof TppMessage400AISSchema>

export const Error400NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage400AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  ),
)

export type Error400NGAIS = v.InferOutput<typeof Error400NGAISSchema>

export const MessageCode400PIISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for PIIS for HTTP Error code 400 (BAD_REQUEST).'),
)

export type MessageCode400PIIS = v.InferOutput<typeof MessageCode400PIISSchema>

export const TppMessage400PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode400PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage400PIIS = v.InferOutput<typeof TppMessage400PIISSchema>

export const Error400NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage400PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  ),
)

export type Error400NGPIIS = v.InferOutput<typeof Error400NGPIISSchema>

export const MessageCode400PISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for PIS for HTTP Error code 400 (BAD_REQUEST).'),
)

export type MessageCode400PIS = v.InferOutput<typeof MessageCode400PISSchema>

export const TppMessage400PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode400PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage400PIS = v.InferOutput<typeof TppMessage400PISSchema>

export const Error400NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage400PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  ),
)

export type Error400NGPIS = v.InferOutput<typeof Error400NGPISSchema>

export const MessageCode400SBSSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for signing baskets for HTTP Error code 400 (BAD_REQUEST).'),
)

export type MessageCode400SBS = v.InferOutput<typeof MessageCode400SBSSchema>

export const TppMessage400SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode400SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage400SBS = v.InferOutput<typeof TppMessage400SBSSchema>

export const Error400NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage400SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 400.\n',
  ),
)

export type Error400NGSBS = v.InferOutput<typeof Error400NGSBSSchema>

export const Error400PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode400PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode400PIISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIIS.\n',
  ),
)

export type Error400PIIS = v.InferOutput<typeof Error400PIISSchema>

export const Error400PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode400PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode400PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for PIS.\n',
  ),
)

export type Error400PIS = v.InferOutput<typeof Error400PISSchema>

export const Error400SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode400SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode400SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 400 for signing baskets.\n',
  ),
)

export type Error400SBS = v.InferOutput<typeof Error400SBSSchema>

export const MessageCode401AISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for AIS for HTTP Error code 401 (UNAUTHORIZED).'),
)

export type MessageCode401AIS = v.InferOutput<typeof MessageCode401AISSchema>

export const Error401AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode401AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode401AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for AIS.\n',
  ),
)

export type Error401AIS = v.InferOutput<typeof Error401AISSchema>

export const TppMessage401AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode401AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage401AIS = v.InferOutput<typeof TppMessage401AISSchema>

export const Error401NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage401AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error401NGAIS = v.InferOutput<typeof Error401NGAISSchema>

export const MessageCode401PIISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for PIIS for HTTP Error code 401 (UNAUTHORIZED).'),
)

export type MessageCode401PIIS = v.InferOutput<typeof MessageCode401PIISSchema>

export const TppMessage401PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode401PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage401PIIS = v.InferOutput<typeof TppMessage401PIISSchema>

export const Error401NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage401PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error401NGPIIS = v.InferOutput<typeof Error401NGPIISSchema>

export const MessageCode401PISSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Message codes defined for PIS for HTTP Error code 401 (UNAUTHORIZED).'),
)

export type MessageCode401PIS = v.InferOutput<typeof MessageCode401PISSchema>

export const TppMessage401PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode401PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage401PIS = v.InferOutput<typeof TppMessage401PISSchema>

export const Error401NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage401PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error401NGPIS = v.InferOutput<typeof Error401NGPISSchema>

export const MessageCode401SBSSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Message codes defined for signing baskets for HTTP Error code 401 (UNAUTHORIZED).',
  ),
)

export type MessageCode401SBS = v.InferOutput<typeof MessageCode401SBSSchema>

export const TppMessage401SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode401SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage401SBS = v.InferOutput<typeof TppMessage401SBSSchema>

export const Error401NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage401SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error401NGSBS = v.InferOutput<typeof Error401NGSBSSchema>

export const Error401PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode401PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode401PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIIS.\n',
  ),
)

export type Error401PIIS = v.InferOutput<typeof Error401PIISSchema>

export const Error401PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode401PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode401PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for PIS.\n',
  ),
)

export type Error401PIS = v.InferOutput<typeof Error401PISSchema>

export const Error401SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode401SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode401SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 401 for signing baskets.\n',
  ),
)

export type Error401SBS = v.InferOutput<typeof Error401SBSSchema>

export const MessageCode403AISSchema = v.pipe(
  v.picklist(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED']),
  v.description('Message codes defined for AIS for HTTP Error code 403 (FORBIDDEN).'),
)

export type MessageCode403AIS = v.InferOutput<typeof MessageCode403AISSchema>

export const Error403AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode403AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode403AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for AIS.\n',
  ),
)

export type Error403AIS = v.InferOutput<typeof Error403AISSchema>

export const TppMessage403AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode403AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage403AIS = v.InferOutput<typeof TppMessage403AISSchema>

export const Error403NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage403AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  ),
)

export type Error403NGAIS = v.InferOutput<typeof Error403NGAISSchema>

export const MessageCode403PIISSchema = v.pipe(
  v.picklist(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED']),
  v.description('Message codes defined for PIIS for HTTP Error code 403 (FORBIDDEN).'),
)

export type MessageCode403PIIS = v.InferOutput<typeof MessageCode403PIISSchema>

export const TppMessage403PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode403PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage403PIIS = v.InferOutput<typeof TppMessage403PIISSchema>

export const Error403NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage403PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  ),
)

export type Error403NGPIIS = v.InferOutput<typeof Error403NGPIISSchema>

export const MessageCode403PISSchema = v.pipe(
  v.picklist([
    'CONSENT_UNKNOWN',
    'SERVICE_BLOCKED',
    'RESOURCE_UNKNOWN',
    'RESOURCE_EXPIRED',
    'PRODUCT_INVALID',
  ]),
  v.description(
    'Message codes defined defined for PIS for PIS for HTTP Error code 403 (FORBIDDEN).',
  ),
)

export type MessageCode403PIS = v.InferOutput<typeof MessageCode403PISSchema>

export const TppMessage403PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode403PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage403PIS = v.InferOutput<typeof TppMessage403PISSchema>

export const Error403NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage403PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  ),
)

export type Error403NGPIS = v.InferOutput<typeof Error403NGPISSchema>

export const MessageCode403SBSSchema = v.pipe(
  v.picklist(['CONSENT_UNKNOWN', 'SERVICE_BLOCKED', 'RESOURCE_UNKNOWN', 'RESOURCE_EXPIRED']),
  v.description('Message codes defined for signing baskets for HTTP Error code 403 (FORBIDDEN).'),
)

export type MessageCode403SBS = v.InferOutput<typeof MessageCode403SBSSchema>

export const TppMessage403SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode403SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage403SBS = v.InferOutput<typeof TppMessage403SBSSchema>

export const Error403NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage403SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 403.\n',
  ),
)

export type Error403NGSBS = v.InferOutput<typeof Error403NGSBSSchema>

export const Error403PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode403PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode403PIISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIIS.\n',
  ),
)

export type Error403PIIS = v.InferOutput<typeof Error403PIISSchema>

export const Error403PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode403PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode403PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for PIS.\n',
  ),
)

export type Error403PIS = v.InferOutput<typeof Error403PISSchema>

export const Error403SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode403SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode403SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 403 for signing baskets.\n',
  ),
)

export type Error403SBS = v.InferOutput<typeof Error403SBSSchema>

export const MessageCode404AISSchema = v.pipe(
  v.literal('RESOURCE_UNKNOWN'),
  v.description('Message codes defined for AIS for HTTP Error code 404 (NOT FOUND).'),
)

export type MessageCode404AIS = v.InferOutput<typeof MessageCode404AISSchema>

export const Error404AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode404AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode404AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for AIS.\n',
  ),
)

export type Error404AIS = v.InferOutput<typeof Error404AISSchema>

export const TppMessage404AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode404AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage404AIS = v.InferOutput<typeof TppMessage404AISSchema>

export const Error404NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage404AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  ),
)

export type Error404NGAIS = v.InferOutput<typeof Error404NGAISSchema>

export const MessageCode404PIISSchema = v.pipe(
  v.literal('RESOURCE_UNKNOWN'),
  v.description('Message codes defined for PIIS for HTTP Error code 404 (NOT FOUND).'),
)

export type MessageCode404PIIS = v.InferOutput<typeof MessageCode404PIISSchema>

export const TppMessage404PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode404PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage404PIIS = v.InferOutput<typeof TppMessage404PIISSchema>

export const Error404NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage404PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  ),
)

export type Error404NGPIIS = v.InferOutput<typeof Error404NGPIISSchema>

export const MessageCode404PISSchema = v.pipe(
  v.picklist(['RESOURCE_UNKNOWN', 'PRODUCT_UNKNOWN']),
  v.description('Message codes defined for PIS for HTTP Error code 404 (NOT FOUND).'),
)

export type MessageCode404PIS = v.InferOutput<typeof MessageCode404PISSchema>

export const TppMessage404PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode404PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage404PIS = v.InferOutput<typeof TppMessage404PISSchema>

export const Error404NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage404PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  ),
)

export type Error404NGPIS = v.InferOutput<typeof Error404NGPISSchema>

export const MessageCode404SBSSchema = v.pipe(
  v.literal('RESOURCE_UNKNOWN'),
  v.description('Message codes defined for signing baskets for HTTP Error code 404 (NOT FOUND).'),
)

export type MessageCode404SBS = v.InferOutput<typeof MessageCode404SBSSchema>

export const TppMessage404SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode404SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage404SBS = v.InferOutput<typeof TppMessage404SBSSchema>

export const Error404NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage404SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 404.\n',
  ),
)

export type Error404NGSBS = v.InferOutput<typeof Error404NGSBSSchema>

export const Error404PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode404PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode404PIISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIIS.\n',
  ),
)

export type Error404PIIS = v.InferOutput<typeof Error404PIISSchema>

export const Error404PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode404PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode404PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for PIS.\n',
  ),
)

export type Error404PIS = v.InferOutput<typeof Error404PISSchema>

export const Error404SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode404SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode404SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 404 for signing baskets.\n',
  ),
)

export type Error404SBS = v.InferOutput<typeof Error404SBSSchema>

export const MessageCode405AISSchema = v.pipe(
  v.literal('SERVICE_INVALID'),
  v.description('Message codes defined for AIS for HTTP Error code 405 (METHOD NOT ALLOWED).'),
)

export type MessageCode405AIS = v.InferOutput<typeof MessageCode405AISSchema>

export const Error405AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode405AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode405AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for AIS.\n',
  ),
)

export type Error405AIS = v.InferOutput<typeof Error405AISSchema>

export const TppMessage405AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode405AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage405AIS = v.InferOutput<typeof TppMessage405AISSchema>

export const Error405NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage405AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error405NGAIS = v.InferOutput<typeof Error405NGAISSchema>

export const MessageCode405PIISSchema = v.pipe(
  v.literal('SERVICE_INVALID'),
  v.description('Message codes defined for PIIS for HTTP Error code 405 (METHOD NOT ALLOWED).'),
)

export type MessageCode405PIIS = v.InferOutput<typeof MessageCode405PIISSchema>

export const TppMessage405PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage405PIIS = v.InferOutput<typeof TppMessage405PIISSchema>

export const Error405NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage405PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error405NGPIIS = v.InferOutput<typeof Error405NGPIISSchema>

export const MessageCode405PISSchema = v.pipe(
  v.literal('SERVICE_INVALID'),
  v.description(
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  ),
)

export type MessageCode405PIS = v.InferOutput<typeof MessageCode405PISSchema>

export const TppMessage405PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage405PIS = v.InferOutput<typeof TppMessage405PISSchema>

export const Error405NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage405PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error405NGPIS = v.InferOutput<typeof Error405NGPISSchema>

export const MessageCode405PISCANCSchema = v.pipe(
  v.picklist(['CANCELLATION_INVALID', 'SERVICE_INVALID']),
  v.description(
    'Message codes defined for payment cancelations PIS for HTTP Error code 405 (METHOD NOT ALLOWED).',
  ),
)

export type MessageCode405PISCANC = v.InferOutput<typeof MessageCode405PISCANCSchema>

export const TppMessage405PISCANCSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode405PISCANCSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage405PISCANC = v.InferOutput<typeof TppMessage405PISCANCSchema>

export const Error405NGPISCANCSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage405PISCANCSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error405NGPISCANC = v.InferOutput<typeof Error405NGPISCANCSchema>

export const MessageCode405SBSSchema = v.pipe(
  v.literal('SERVICE_INVALID'),
  v.description('Message codes defined for SBS for HTTP Error code 405 (METHOD NOT ALLOWED).'),
)

export type MessageCode405SBS = v.InferOutput<typeof MessageCode405SBSSchema>

export const TppMessage405SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode405SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage405SBS = v.InferOutput<typeof TppMessage405SBSSchema>

export const Error405NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage405SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 401.\n',
  ),
)

export type Error405NGSBS = v.InferOutput<typeof Error405NGSBSSchema>

export const Error405PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode405PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode405PIISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIIS.\n',
  ),
)

export type Error405PIIS = v.InferOutput<typeof Error405PIISSchema>

export const Error405PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode405PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode405PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for PIS.\n',
  ),
)

export type Error405PIS = v.InferOutput<typeof Error405PISSchema>

export const Error405PISCANCSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode405PISCANCSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode405PISCANCSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for a pament cancelation (PIS).\n',
  ),
)

export type Error405PISCANC = v.InferOutput<typeof Error405PISCANCSchema>

export const Error405SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode405SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode405SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 405 for signing baskets.\n',
  ),
)

export type Error405SBS = v.InferOutput<typeof Error405SBSSchema>

export const MessageCode406AISSchema = v.pipe(
  v.literal('REQUESTED_FORMATS_INVALID'),
  v.description('Message codes defined for AIS for HTTP Error code 406 (NOT ACCEPTABLE).'),
)

export type MessageCode406AIS = v.InferOutput<typeof MessageCode406AISSchema>

export const Error406AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode406AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode406AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 406 for AIS.\n',
  ),
)

export type Error406AIS = v.InferOutput<typeof Error406AISSchema>

export const TppMessage406AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode406AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage406AIS = v.InferOutput<typeof TppMessage406AISSchema>

export const Error406NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage406AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 406.\n',
  ),
)

export type Error406NGAIS = v.InferOutput<typeof Error406NGAISSchema>

export const MessageCode409AISSchema = v.pipe(
  v.literal('STATUS_INVALID'),
  v.description('Message codes defined for AIS for HTTP Error code 409 (CONFLICT).'),
)

export type MessageCode409AIS = v.InferOutput<typeof MessageCode409AISSchema>

export const Error409AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode409AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode409AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for AIS.\n',
  ),
)

export type Error409AIS = v.InferOutput<typeof Error409AISSchema>

export const TppMessage409AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode409AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage409AIS = v.InferOutput<typeof TppMessage409AISSchema>

export const Error409NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage409AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  ),
  v.metadata({
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  }),
)

export type Error409NGAIS = v.InferOutput<typeof Error409NGAISSchema>

export const MessageCode409PIISSchema = v.pipe(
  v.literal('STATUS_INVALID'),
  v.description('Message codes defined for PIIS for HTTP Error code 409 (CONFLICT).'),
)

export type MessageCode409PIIS = v.InferOutput<typeof MessageCode409PIISSchema>

export const TppMessage409PIISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode409PIISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage409PIIS = v.InferOutput<typeof TppMessage409PIISSchema>

export const Error409NGPIISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage409PIISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  ),
  v.metadata({
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  }),
)

export type Error409NGPIIS = v.InferOutput<typeof Error409NGPIISSchema>

export const MessageCode409PISSchema = v.pipe(
  v.literal('STATUS_INVALID'),
  v.description('Message codes defined for PIS for HTTP Error code 409 (CONFLICT).'),
)

export type MessageCode409PIS = v.InferOutput<typeof MessageCode409PISSchema>

export const TppMessage409PISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode409PISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage409PIS = v.InferOutput<typeof TppMessage409PISSchema>

export const Error409NGPISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage409PISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  ),
  v.metadata({
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  }),
)

export type Error409NGPIS = v.InferOutput<typeof Error409NGPISSchema>

export const MessageCode409SBSSchema = v.pipe(
  v.picklist(['REFERENCE_STATUS_INVALID', 'STATUS_INVALID']),
  v.description('Message codes defined for signing baskets for HTTP Error code 409 (CONFLICT).'),
)

export type MessageCode409SBS = v.InferOutput<typeof MessageCode409SBSSchema>

export const TppMessage409SBSSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode409SBSSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage409SBS = v.InferOutput<typeof TppMessage409SBSSchema>

export const Error409NGSBSSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage409SBSSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 409.\n',
  ),
  v.metadata({
    examples: [
      [
        {
          category: 'ERROR',
          code: 'STATUS_INVALID',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  }),
)

export type Error409NGSBS = v.InferOutput<typeof Error409NGSBSSchema>

export const Error409PIISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode409PIISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode409PIISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIIS.\n',
  ),
)

export type Error409PIIS = v.InferOutput<typeof Error409PIISSchema>

export const Error409PISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode409PISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode409PISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for PIS.\n',
  ),
)

export type Error409PIS = v.InferOutput<typeof Error409PISSchema>

export const Error409SBSSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode409SBSSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807].',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode409SBSSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 409 for signing baskets.\n',
  ),
)

export type Error409SBS = v.InferOutput<typeof Error409SBSSchema>

export const MessageCode429AISSchema = v.pipe(
  v.literal('ACCESS_EXCEEDED'),
  v.description('Message codes for HTTP Error code 429 (TOO MANY REQUESTS).'),
)

export type MessageCode429AIS = v.InferOutput<typeof MessageCode429AISSchema>

export const Error429AISSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAllSchema),
    additionalErrors: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              code: MessageCode429AISSchema,
              detail: v.optional(TppErrorDetailSchema),
              title: v.optional(TppErrorTitleSchema),
            }),
            v.description(
              'This is a data element to support the declaration of additional errors in the context of [RFC7807]\nin case of a HTTP error code 429 for.\n',
            ),
          ),
        ),
        v.description(
          'Array of Error Information Blocks.\n\nMight be used if more than one error is to be communicated\n',
        ),
      ),
    ),
    code: MessageCode429AISSchema,
    detail: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Detailed human readable text specific to this instance of the error.\nXPath might be used to point to the issue generating the error in addition.\nRemark for Future: In future, a dedicated field might be introduced for the XPath.\n',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Short human readable description of error type.\nCould be in local language.\nTo be provided by ASPSPs.\n',
        ),
      ),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(70)),
      v.description(
        'A URI reference [RFC3986] that identifies the problem type.\nRemark For Future: These URI will be provided by NextGen in future.\n',
      ),
    ),
  }),
  v.description(
    'Standardised definition of reporting error information according to [RFC7807]\nin case of a HTTP error code 429 for AIS.\n',
  ),
)

export type Error429AIS = v.InferOutput<typeof Error429AISSchema>

export const TppMessage429AISSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode429AISSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage429AIS = v.InferOutput<typeof TppMessage429AISSchema>

export const Error429NGAISSchema = v.pipe(
  v.partial(v.object({ _links: LinksAllSchema, tppMessages: v.array(TppMessage429AISSchema) })),
  v.description(
    'NextGen specific definition of reporting error information in case of a HTTP error code 429.\n',
  ),
  v.metadata({
    examples: [
      [
        {
          category: 'ERROR',
          code: 'ACCESS_EXCEEDED',
          text: 'additional text information of the ASPSP up to 500 characters',
        },
      ],
    ],
  }),
)

export type Error429NGAIS = v.InferOutput<typeof Error429NGAISSchema>

export const MessageCode2XXSchema = v.pipe(
  v.literal('WARNING'),
  v.description('Message codes for HTTP Error codes 2XX.'),
)

export type MessageCode2XX = v.InferOutput<typeof MessageCode2XXSchema>

export const LinksAccountDetailsSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ balances: HrefTypeSchema, transactions: HrefTypeSchema })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['balances', 'transactions'].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    'Links to the account, which can be directly used for retrieving account information from this dedicated account.\n\nLinks to "balances" and/or "transactions"\n\nThese links are only supported, when the corresponding consent has been already granted.\n',
  ),
)

export type LinksAccountDetails = v.InferOutput<typeof LinksAccountDetailsSchema>

export const LinksAccountReportSchema = v.pipe(
  v.looseObject({
    account: HrefTypeSchema,
    first: v.optional(HrefTypeSchema),
    last: v.optional(HrefTypeSchema),
    next: v.optional(HrefTypeSchema),
    previous: v.optional(HrefTypeSchema),
  }),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['account', 'first', 'last', 'next', 'previous'].includes(key) ||
        v.safeParse(HrefTypeSchema, value).success,
    ),
  ),
)

export type LinksAccountReport = v.InferOutput<typeof LinksAccountReportSchema>

export const LinksAuthorisationConfirmationSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ scaStatus: HrefTypeSchema })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['scaStatus'].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP \ndefined extensions):\n\n- 'scaStatus': The link to retrieve the status of the corresponding transaction resource.\n",
  ),
)

export type LinksAuthorisationConfirmation = v.InferOutput<
  typeof LinksAuthorisationConfirmationSchema
>

export const LinksCardAccountReportSchema = v.pipe(
  v.partial(
    v.looseObject({
      card: HrefTypeSchema,
      cardAccount: HrefTypeSchema,
      first: HrefTypeSchema,
      last: HrefTypeSchema,
      next: HrefTypeSchema,
      previous: HrefTypeSchema,
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['card', 'cardAccount', 'first', 'last', 'next', 'previous'].includes(key) ||
        v.safeParse(HrefTypeSchema, value).success,
    ),
  ),
)

export type LinksCardAccountReport = v.InferOutput<typeof LinksCardAccountReportSchema>

export const LinksConsentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        confirmation: HrefTypeSchema,
        scaOAuth: HrefTypeSchema,
        scaRedirect: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        self: HrefTypeSchema,
        startAuthorisation: HrefTypeSchema,
        startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema,
        startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuIdentification: HrefTypeSchema,
        startAuthorisationWithTransactionAuthorisation: HrefTypeSchema,
        status: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response (which might be extended by single ASPSPs as indicated in its XS2A\ndocumentation):\n  * 'scaRedirect': \n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the \n    PSU browser.\n  * 'scaOAuth': \n    In case of an OAuth2 based Redirect Approach, the ASPSP is transmitting the link where the configuration \n    of the OAuth2 Server is defined. \n    The configuration follows the OAuth 2.0 Authorisation Server Metadata specification. \n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n  * 'startAuthorisation': \n    In case, where an explicit start of the transaction authorisation is needed, \n    but no more data needs to be updated (no authentication method to be selected, \n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while selecting the authentication method. This link is contained under exactly the same conditions \n    as the data element 'scaMethods' \n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource has to be generated \n    while authorising the transaction e.g. by uploading an OTP received by SMS.\n  * 'self': \n    The link to the Establish Account Information Consent resource created by this request. \n    This link can be used to retrieve the resource data. \n  * 'status': \n    The link to retrieve the status of the account information consent.\n  * 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource. \n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  ),
)

export type LinksConsents = v.InferOutput<typeof LinksConsentsSchema>

export const LinksDownloadSchema = v.pipe(
  v.pipe(
    v.looseObject({ download: HrefTypeSchema }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['download'].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    'A list of hyperlinks to be recognised by the TPP.\n\nType of links admitted in this response:\n  - "download": a link to a resource, where the transaction report might be downloaded from in\n  case where transaction reports have a huge size.\n\nRemark: This feature shall only be used where camt-data is requested which has a huge size.\n',
  ),
)

export type LinksDownload = v.InferOutput<typeof LinksDownloadSchema>

export const LinksGetConsentSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ account: HrefTypeSchema, 'card-account': HrefTypeSchema })),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['account', 'card-account'].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    'A list of hyperlinks to be recognised by the TPP.\n\nLinks of type "account" and/or "cardAccount", depending on the nature of the consent.\n',
  ),
)

export type LinksGetConsent = v.InferOutput<typeof LinksGetConsentSchema>

export const LinksPaymentInitiationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        confirmation: HrefTypeSchema,
        scaOAuth: HrefTypeSchema,
        scaRedirect: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        self: HrefTypeSchema,
        startAuthorisation: HrefTypeSchema,
        startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema,
        startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuIdentification: HrefTypeSchema,
        startAuthorisationWithTransactionAuthorisation: HrefTypeSchema,
        status: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP.\nThe actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when\nprocessing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n* 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to redirect the PSU browser.\n* 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation\n  Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server. \n* 'startAuthorisation': \n  In case, where an explicit start of the transaction authorisation is needed, but no more data needs to be updated \n  (no authentication method to be selected, no PSU identification nor PSU authentication data to be uploaded).\n* 'startAuthorisationWithPsuIdentification':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU identification data.\n* 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n* 'startAuthorisationWithAuthenticationMethodSelection':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  selecting the authentication method.\n  This link is contained under exactly the same conditions as the data element \"scaMethods\"\n* 'startAuthorisationWithTransactionAuthorisation':\n  The link to the authorisation end-point, where the authorisation sub-resource has to be generated while\n  authorising the transaction e.g. by uploading an OTP received by SMS.\n* 'self':\n  The link to the payment initiation resource created by this request.\n  This link can be used to retrieve the resource data.\n* 'status':\n  The link to retrieve the transaction status of the payment initiation.\n* 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n  This link is only contained, if an authorisation sub-resource has been already created.\n",
  ),
  v.metadata({
    examples: [
      {
        scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
        self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      },
    ],
  }),
)

export type LinksPaymentInitiation = v.InferOutput<typeof LinksPaymentInitiationSchema>

export const LinksPaymentInitiationCancelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        startAuthorisation: HrefTypeSchema,
        startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema,
        startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuIdentification: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'startAuthorisation',
            'startAuthorisationWithAuthenticationMethodSelection',
            'startAuthorisationWithEncryptedPsuAuthentication',
            'startAuthorisationWithPsuAuthentication',
            'startAuthorisationWithPsuIdentification',
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the\ndynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined extensions):\n\n  * 'startAuthorisation':\n    In case, where just the authorisation process of the cancellation needs to be started,\n    but no additional data needs to be updated for time being (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification': \n    In case where a PSU identification needs to be updated when starting the cancellation authorisation:\n    The link to the cancellation-authorisations end-point, where the cancellation sub-resource has to be \n    generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    In case of a yet to be created authorisation sub-resource: The link to the cancalation authorisation end-point,\n    where the authorisation sub-resource has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the cancellation-authorisation sub-resource has to be\n    generated while selecting the authentication method. This link is contained under exactly the same\n    conditions as the data element 'scaMethods'\n",
  ),
)

export type LinksPaymentInitiationCancel = v.InferOutput<typeof LinksPaymentInitiationCancelSchema>

export const LinksSelectPsuAuthenticationMethodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        authoriseTransaction: HrefTypeSchema,
        confirmation: HrefTypeSchema,
        scaOAuth: HrefTypeSchema,
        scaRedirect: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema,
        updateAdditionalPsuAuthentication: HrefTypeSchema,
        updatePsuAuthentication: HrefTypeSchema,
        updatePsuIdentification: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in\nthe response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\n**Remark:** This method can be applied before or after PSU identification.\nThis leads to many possible hyperlink responses.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the\n  configuration of the Authorisation Server can be retrieved.\n  The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'updatePsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n  - 'updateEncryptedPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication encrypted data needs to be uploaded.\n- 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n- 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  ),
)

export type LinksSelectPsuAuthenticationMethod = v.InferOutput<
  typeof LinksSelectPsuAuthenticationMethodSchema
>

export const LinksSigningBasketSchema = v.pipe(
  v.partial(
    v.object({
      scaOAuth: HrefTypeSchema,
      scaRedirect: HrefTypeSchema,
      scaStatus: HrefTypeSchema,
      self: HrefTypeSchema,
      startAuthorisation: HrefTypeSchema,
      startAuthorisationWithAuthenticationMethodSelection: HrefTypeSchema,
      startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
      startAuthorisationWithPsuAuthentication: HrefTypeSchema,
      startAuthorisationWithPsuIdentification: HrefTypeSchema,
      startAuthorisationWithTransactionAuthorisation: HrefTypeSchema,
      status: HrefTypeSchema,
    }),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\nRemark: All links can be relative or full links, to be decided by the ASPSP.\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n  * 'scaRedirect':\n    In case of an SCA Redirect Approach, the ASPSP is transmitting the link to\n    which to redirect the PSU browser.\n  * 'scaOAuth':\n    In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of\n    the Authorisation Server can be retrieved. The configuration follows the\n    OAuth 2.0 Authorisation Server Metadata specification.\n  * 'startAuthorisation':\n    In case, where an explicit start of the transaction authorisation is needed,\n    but no more data needs to be updated (no authentication method to be selected,\n    no PSU identification nor PSU authentication data to be uploaded).\n  * 'startAuthorisationWithPsuIdentification':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU identification data.\n  * 'startAuthorisationWithPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while uploading the PSU authentication data.\n  * 'startAuthorisationWithEncryptedPsuAuthentication':\n    The link to the authorisation end-point, where the authorisation sub-resource has\n    to be generated while uploading the encrypted PSU authentication data.\n  * 'startAuthorisationWithAuthenticationMethodSelection':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while selecting the authentication method.\n    This link is contained under exactly the same conditions as the data element 'scaMethods'\n  * 'startAuthorisationWithTransactionAuthorisation':\n    The link to the authorisation end-point, where the authorisation sub-resource\n    has to be generated while authorising the transaction e.g. by uploading an\n    OTP received by SMS.\n  * 'self':\n    The link to the payment initiation resource created by this request.\n    This link can be used to retrieve the resource data.\n  * 'status':\n    The link to retrieve the transaction status of the payment initiation.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n    This link is only contained, if an authorisation sub-resource has been already created.\n",
  ),
)

export type LinksSigningBasket = v.InferOutput<typeof LinksSigningBasketSchema>

export const LinksStartScaProcessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        authoriseTransaction: HrefTypeSchema,
        confirmation: HrefTypeSchema,
        scaOAuth: HrefTypeSchema,
        scaRedirect: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        selectAuthenticationMethod: HrefTypeSchema,
        startAuthorisationWithEncryptedPsuAuthentication: HrefTypeSchema,
        startAuthorisationWithPsuAuthentication: HrefTypeSchema,
        updatePsuIdentification: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the\nresponse depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP defined\nextensions):\n\n- 'scaRedirect':\n  In case of an SCA Redirect Approach, the ASPSP is transmitting the link to which to\n  redirect the PSU browser.\n- 'scaOAuth':\n  In case of a SCA OAuth2 Approach, the ASPSP is transmitting the URI where the configuration of the Authorisation Server can be retrieved. The configuration follows the OAuth 2.0 Authorisation Server Metadata specification.\n* 'confirmation': \n  Might be added by the ASPSP if either the \"scaRedirect\" or \"scaOAuth\" hyperlink is returned \n  in the same response message. \n  This hyperlink defines the URL to the resource which needs to be updated with \n    * a confirmation code as retrieved after the plain redirect authentication process with the ASPSP authentication server or\n    * an access token as retrieved by submitting an authorization code after the integrated OAuth based authentication process with the ASPSP authentication server.\n- 'updatePsuIdentification': \n  The link to the authorisation or cancellation authorisation sub-resource, \n  where PSU identification data needs to be uploaded.\n- 'startAuthorisationWithPsuAuthentication':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where PSU authentication data needs to be uploaded.\n- 'startAuthorisationWithEncryptedPsuAuthentication':\n    Same as startAuthorisactionWithPsuAuthentication where the authentication data need to be encrypted on\n    application layer in uploading.\n- 'selectAuthenticationMethod':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the selected authentication method needs to be uploaded.\n  This link is contained under exactly the same conditions as the data element 'scaMethods'.\n- 'authoriseTransaction':\n  The link to the authorisation or cancellation authorisation sub-resource,\n  where the authorisation data has to be uploaded, e.g. the TOP received by SMS.\n- 'scaStatus':\n  The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  ),
)

export type LinksStartScaProcess = v.InferOutput<typeof LinksStartScaProcessSchema>

export const LinksTransactionDetailsSchema = v.pipe(
  v.looseObject({ transactionDetails: HrefTypeSchema }),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['transactionDetails'].includes(key) || v.safeParse(HrefTypeSchema, value).success,
    ),
  ),
)

export type LinksTransactionDetails = v.InferOutput<typeof LinksTransactionDetailsSchema>

export const LinksUpdatePsuAuthenticationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        authoriseTransaction: HrefTypeSchema,
        scaStatus: HrefTypeSchema,
        selectAuthenticationMethod: HrefTypeSchema,
        updateAdditionalEncryptedPsuAuthentication: HrefTypeSchema,
        updateAdditionalPsuAuthentication: HrefTypeSchema,
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'authoriseTransaction',
            'scaStatus',
            'selectAuthenticationMethod',
            'updateAdditionalEncryptedPsuAuthentication',
            'updateAdditionalPsuAuthentication',
          ].includes(key) || v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. Might be contained, if several authentication methods\nare available for the PSU.\nType of links admitted in this response:\n  * 'updateAdditionalPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional PSU password.\n    This link is only contained in rare cases,\n    where such additional passwords are needed for PSU authentications.\n  * 'updateAdditionalEncryptedPsuAuthentication':\n    The link to the payment initiation or account information resource,\n    which needs to be updated by an additional encrypted PSU password.\n    This link is only contained in rare cases, where such additional passwords are needed for PSU authentications.\n  * 'selectAuthenticationMethod':\n    This is a link to a resource, where the TPP can select the applicable second factor authentication\n    methods for the PSU, if there were several available authentication methods.\n    This link is only contained, if the PSU is already identified or authenticated with the first relevant\n    factor or alternatively an access token, if SCA is required and if the PSU has a choice between different\n    authentication methods.\n    If this link is contained, then there is also the data element 'scaMethods' contained in the response body.\n  * 'authoriseTransaction': \n    The link to the resource, where the \"Transaction authorisation request\" is sent to. \n    This is the link to the resource which will authorise the transaction by checking the SCA authentication \n    data within the Embedded SCA approach.\n  * 'scaStatus':\n    The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n",
  ),
)

export type LinksUpdatePsuAuthentication = v.InferOutput<typeof LinksUpdatePsuAuthenticationSchema>

export const LinksUpdatePsuIdentificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({ scaStatus: HrefTypeSchema, selectAuthenticationMethod: HrefTypeSchema }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['scaStatus', 'selectAuthenticationMethod'].includes(key) ||
          v.safeParse(HrefTypeSchema, value).success,
      ),
    ),
  ),
  v.description(
    "A list of hyperlinks to be recognised by the TPP. The actual hyperlinks used in the response depend on the dynamical decisions of the ASPSP when processing the request.\n\n**Remark:** All links can be relative or full links, to be decided by the ASPSP.\n\nType of links admitted in this response, (further links might be added for ASPSP\ndefined extensions):\n\n- 'scaStatus': The link to retrieve the scaStatus of the corresponding authorisation sub-resource.\n- 'selectAuthenticationMethod': This is a link to a resource, where the TPP can select the applicable second factor authentication methods for the PSU, if there are several available authentication methods and if the PSU is already sufficiently authenticated.. If this link is contained, then there is also the data element \"scaMethods\" contained in the response body.\n",
  ),
)

export type LinksUpdatePsuIdentification = v.InferOutput<typeof LinksUpdatePsuIdentificationSchema>

export const AdditionalInformationAccessSchema = v.pipe(
  v.partial(
    v.object({
      ownerName: v.pipe(
        v.array(AccountReference16CHSchema),
        v.description(
          'Is asking for account owner name of the accounts referenced within. \nIf the array is empty in the request, the TPP is asking for the account \nowner name of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, balances or transactions shall be empty, if used.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the ownerName consent can be accepted by providing the accounts on which the ownerName will \nbe delivered. \nThis array can be empty.\n',
        ),
      ),
      trustedBeneficiaries: v.pipe(
        v.array(AccountReference16CHSchema),
        v.description(
          'Optional if supported by API provider.\nIs asking for the trusted beneficiaries related to the accounts referenced within and related to the PSU.\nIf the array is empty in the request, the TPP is asking for the lists of trusted beneficiaries of all accessible accounts. \nThis may be restricted in a PSU/ASPSP authorization dialogue by the PSU if also the account lists addressed \nby the tags “accounts”, “balances” or “transactions” are empty.\nThe ASPSP will indicate in the consent resource after a successful authorisation, \nwhether the trustedBeneficiaries consent can be accepted by providing the accounts on which the list of trusted beneficiaries will be delivered. \nThis array can be empty.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Optional if supported by API provider.\n\nIs asking for additional information as added within this structured object.\nThe usage of this data element requires at least one of the entries "accounts", \n"transactions" or "balances" also to be contained in the object. \nIf detailed accounts are referenced, it is required in addition that any account addressed within \nthe additionalInformation attribute is also addressed by at least one of the attributes "accounts", \n"transactions" or "balances".\n',
  ),
)

export type AdditionalInformationAccess = v.InferOutput<typeof AdditionalInformationAccessSchema>

export const AccountAccessSchema = v.pipe(
  v.partial(
    v.object({
      accounts: v.pipe(
        v.array(AccountReference16CHSchema),
        v.description(
          'Is asking for detailed account information. \n\nIf the array is empty in a request, the TPP is asking for an accessible account list. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for balances, additionalInformation sub attributes or transactions shall be empty, if used.\n',
        ),
      ),
      additionalInformation: AdditionalInformationAccessSchema,
      allPsd2: v.pipe(
        v.picklist(['allAccounts', 'allAccountsWithOwnerName']),
        v.description(
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        ),
      ),
      availableAccounts: v.pipe(
        v.picklist(['allAccounts', 'allAccountsWithOwnerName']),
        v.description(
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        ),
      ),
      availableAccountsWithBalance: v.pipe(
        v.picklist(['allAccounts', 'allAccountsWithOwnerName']),
        v.description(
          'Optional if supported by API provider.\n\nThe values "allAccounts" and "allAccountsWithOwnerName" are admitted. \nThe support of the "allAccountsWithOwnerName" value by the ASPSP is optional.\n',
        ),
      ),
      balances: v.pipe(
        v.array(AccountReference16CHSchema),
        v.description(
          'Is asking for balances of the addressed accounts.\n\nIf the array is empty in the request, the TPP is asking for the balances of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or transactions shall be empty, if used.\n',
        ),
      ),
      restrictedTo: v.pipe(
        v.array(CashAccountTypeSchema),
        v.description(
          'If the TPP requests access to accounts via availableAccounts (List of available accounts), global \nor bank driven consents, the TPP may include this element to restrict access to the referred \naccount types. Absence of the element is interpreted as "no restriction" (therefore access to \naccounts of all types is requested). The element may only occur, if each of the elements \n  - accounts \n  - balances \n  - transactions \nis either not present or contains an empty array. \n',
        ),
      ),
      transactions: v.pipe(
        v.array(AccountReference16CHSchema),
        v.description(
          'Is asking for transactions of the addressed accounts. \n\nIf the array is empty in the request, the TPP is asking for the transactions of all accessible account lists. \nThis may be restricted in a PSU/ASPSP authorization dialogue. \nIf the array is empty, also the arrays for accounts, additionalInformation sub attributes or balances shall be empty, if used.\n',
        ),
      ),
    }),
  ),
  v.description('Requested access services for a consent.\n'),
)

export type AccountAccess = v.InferOutput<typeof AccountAccessSchema>

export const BalanceTypeSchema = v.pipe(
  v.picklist([
    'closingBooked',
    'expected',
    'openingBooked',
    'interimAvailable',
    'interimBooked',
    'forwardAvailable',
    'nonInvoiced',
  ]),
  v.description(
    'The following balance types are defined:\n  - "closingBooked":\n    Balance of the account at the end of the pre-agreed account reporting period.\n    It is the sum of the opening booked balance at the beginning of the period and all entries booked\n    to the account during the pre-agreed account reporting period.\n\n    For card-accounts, this is composed of\n\n      - invoiced, but not yet paid entries\n\n  - "expected":\n    Balance composed of booked entries and pending items known at the time of calculation,\n    which projects the end of day balance if everything is booked on the account and no other entry is posted.\n    \n    For card accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries and\n      - pending items (not yet booked)\n    \n    For card-accounts:\n\n    "money to spend with the value of a pre-approved credit limit on the card account"\n\n  - "openingBooked":\n    Book balance of the account at the beginning of the account reporting period.\n    It always equals the closing book balance from the previous report.\n  - "interimAvailable":\n    Available balance calculated in the course of the account ?servicer?s business day,\n    at the time specified, and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation\n    time/period specified.\n    \n    For card-accounts, this is composed of:\n      - invoiced, but not yet paid entries\n      - not yet invoiced but already booked entries\n  - "interimBooked":\n    Balance calculated in the course of the account servicer\'s business day, at the time specified,\n    and subject to further changes during the business day.\n    The interim balance is calculated on the basis of booked credit and debit items during the calculation time/period\n    specified.\n  - "forwardAvailable":\n    Forward available balance of money that is at the disposal of the account owner on the date specified.\n  - "nonInvoiced":\n    Only for card accounts, to be checked yet.\n',
  ),
)

export type BalanceType = v.InferOutput<typeof BalanceTypeSchema>

export const BalanceSchema = v.pipe(
  v.object({
    balanceAmount: AmountSchema,
    balanceType: BalanceTypeSchema,
    creditLimitIncluded: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A flag indicating if the credit limit of the corresponding account\nis included in the calculation of the balance, where applicable.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    lastChangeDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'This data element might be used to indicate e.g. with the expected or booked balance that no action is known\non the account, which is not yet booked.\n',
        ),
      ),
    ),
    lastCommittedTransaction: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description(
          '"entryReference" of the last commited transaction to support the TPP in identifying whether all\nPSU transactions are already known.\n',
        ),
      ),
    ),
    referenceDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Indicates the date of the balance.'),
      ),
    ),
  }),
  v.description('A single balance element.\n'),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const BalanceListSchema = v.pipe(
  v.array(BalanceSchema),
  v.description(
    'A list of balances regarding this account, e.g. the current balance, the last booked balance.\nThe list might be restricted to the current balance.\n',
  ),
)

export type BalanceList = v.InferOutput<typeof BalanceListSchema>

export const BbanSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]{1,30}/)),
  v.description(
    'Basic Bank Account Number (BBAN) Identifier.\n\nThis data element can be used in the body of the consent request.\n  Message for retrieving account access consent from this account. This\n  data elements is used for payment accounts which have no IBAN.\n  ISO20022: Basic Bank Account Number (BBAN). \n  \n  Identifier used nationally by financial institutions, i.e., in individual countries, \n  generally as part of a National Account Numbering Scheme(s), \n  which uniquely identifies the account of a customer.\n',
  ),
  v.metadata({ examples: ['BARC12345612345678'] }),
)

export type Bban = v.InferOutput<typeof BbanSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(70)),
  v.description('Name of the account as defined by the PSU within online channels.\n'),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const MsisdnSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Mobile phone number.'),
  v.metadata({ examples: ['+49 170 1234567'] }),
)

export type Msisdn = v.InferOutput<typeof MsisdnSchema>

export const OwnerNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(140)),
  v.description(
    'Name of the legal account owner. \nIf there is more than one owner, then e.g. two names might be noted here.\n\nFor a corporate account, the corporate name is used for this attribute.\nEven if supported by the ASPSP, the provision of this field might depend on the fact whether an explicit consent to this specific additional account information has been given by the PSU.\n',
  ),
  v.metadata({ examples: ['John Doe'] }),
)

export type OwnerName = v.InferOutput<typeof OwnerNameSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['enabled', 'deleted', 'blocked']),
  v.description(
    'Account status. The value is one of the following:\n  - "enabled": account is available\n  - "deleted": account is terminated\n  - "blocked": account is blocked e.g. for legal reasons\nIf this field is not used, than the account is available in the sense of this specification.\n',
  ),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountDetailsSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAccountDetailsSchema),
    balances: v.optional(BalanceListSchema),
    bban: v.optional(BbanSchema),
    bic: v.optional(BicfiSchema),
    cashAccountType: v.optional(CashAccountTypeSchema),
    currency: CurrencyCodeSchema,
    details: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
        ),
      ),
    ),
    displayName: v.optional(DisplayNameSchema),
    iban: v.optional(IbanSchema),
    linkedAccounts: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Case of a set of pending card transactions, the APSP will provide the relevant cash account the card is set up on.',
        ),
      ),
    ),
    msisdn: v.optional(MsisdnSchema),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Name of the account, as assigned by the ASPSP, in agreement with the account owner in order to provide an additional means of identification of the account.',
        ),
      ),
    ),
    ownerName: v.optional(OwnerNameSchema),
    product: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description('Product name of the bank for this account, proprietary definition.'),
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This shall be filled, if addressable resource are created by the ASPSP on the /accounts or /card-accounts endpoint.',
        ),
      ),
    ),
    status: v.optional(AccountStatusSchema),
    usage: v.optional(
      v.pipe(
        v.picklist(['PRIV', 'ORGA']),
        v.description(
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
        ),
      ),
    ),
  }),
  v.description(
    'The ASPSP shall give at least one of the account reference identifiers:\n  - iban\n  - bban\n  - pan\n  - maskedPan\n  - msisdn\nIf the account is a multicurrency account currency code in "currency" is set to "XXX".\n',
  ),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const AccountIdSchema = v.pipe(
  v.string(),
  v.description(
    'This identification is denoting the addressed account, where the transaction has been performed.',
  ),
  v.metadata({ examples: ['qwer3456tzui7890'] }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const AccountListSchema = v.pipe(
  v.object({ accounts: v.array(AccountDetailsSchema) }),
  v.description('List of accounts with details.\n'),
)

export type AccountList = v.InferOutput<typeof AccountListSchema>

export const AdditionalInformationSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.description(
    'Might be used by the ASPSP to transport additional transaction related information to the PSU\n',
  ),
  v.metadata({ examples: ['Some additional transaction related information.'] }),
)

export type AdditionalInformation = v.InferOutput<typeof AdditionalInformationSchema>

export const DayOfExecutionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Day of execution as string.\n\nThis string consists of up two characters.\nLeading zeroes are not allowed.\n\n31 is ultimo of the month.\n',
  ),
)

export type DayOfExecution = v.InferOutput<typeof DayOfExecutionSchema>

export const EndDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'The last applicable day of execution.\nIf not given, it is an infinite standing order.\n',
  ),
)

export type EndDate = v.InferOutput<typeof EndDateSchema>

export const ExecutionRuleSchema = v.pipe(
  v.picklist(['following', 'preceding']),
  v.description(
    '"following" or "preceding" supported as values.\nThis data attribute defines the behaviour when recurring payment dates falls on a weekend or bank holiday.\nThe payment is then executed either the "preceding" or "following" working day.\nASPSP might reject the request due to the communicated value, if rules in Online-Banking are not supporting\nthis execution rule.\n',
  ),
)

export type ExecutionRule = v.InferOutput<typeof ExecutionRuleSchema>

export const FrequencyCodeSchema = v.pipe(
  v.picklist([
    'Daily',
    'Weekly',
    'EveryTwoWeeks',
    'Monthly',
    'EveryTwoMonths',
    'Quarterly',
    'SemiAnnual',
    'Annual',
    'MonthlyVariable',
  ]),
  v.description(
    'The following codes from the "EventFrequency7Code" of ISO 20022 are supported:\n- "Daily"\n- "Weekly"\n- "EveryTwoWeeks"\n- "Monthly"\n- "EveryTwoMonths"\n- "Quarterly"\n- "SemiAnnual"\n- "Annual"\n- "MonthlyVariable"\n',
  ),
)

export type FrequencyCode = v.InferOutput<typeof FrequencyCodeSchema>

export const MonthsOfExecutionSchema = v.pipe(
  v.array(v.picklist(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'])),
  v.description(
    'The format is following the regular expression \\d{1,2}. \nThe array is restricted to 11 entries. \nThe values contained in the array entries shall all be different and the maximum value of one entry is 12.\nThis attribute is contained if and only if the frequency equals "MonthlyVariable".\nExample: An execution on January, April and October each year is addressed by ["1", "4", "10"].\n',
  ),
)

export type MonthsOfExecution = v.InferOutput<typeof MonthsOfExecutionSchema>

export const StartDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'The first applicable day of execution starting from this date is the first payment.\n',
  ),
)

export type StartDate = v.InferOutput<typeof StartDateSchema>

export const StandingOrderDetailsSchema = v.pipe(
  v.object({
    dayOfExecution: v.optional(DayOfExecutionSchema),
    endDate: v.optional(EndDateSchema),
    executionRule: v.optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    limitAmount: v.optional(AmountSchema),
    monthsOfExecution: v.optional(MonthsOfExecutionSchema),
    multiplicator: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'This is multiplying the given frequency resulting the exact frequency,\ne.g. Frequency=weekly and multiplicator=3 means every 3 weeks.\nRemark: This attribute is rarely supported in the market.\n',
        ),
      ),
    ),
    startDate: StartDateSchema,
    withinAMonthFlag: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This element is only used in case of frequency equals "Monthly".\n\nIf this element equals false it has no effect.\nIf this element equals true, then the execution rule is overruled if the day of execution would fall into a different month using the execution rule.\n\nExample: executionRule equals "preceding", dayOfExecution equals "02" and the second of a month is a Sunday. \nIn this case, the transaction date would be on the last day of the month before.\n This would be overruled if withinAMonthFlag equals true and the payment is processed on Monday the third of the Month.\nRemark: This attribute is rarely supported in the market.\n',
        ),
      ),
    ),
  }),
  v.description('Details of underlying standing orders.\n'),
)

export type StandingOrderDetails = v.InferOutput<typeof StandingOrderDetailsSchema>

export const AdditionalInformationStructuredSchema = v.pipe(
  v.object({ standingOrderDetails: StandingOrderDetailsSchema }),
  v.description(
    'Is used if and only if the bookingStatus entry equals "information". \nEvery active standing order related to the dedicated payment account result into one entry.\n',
  ),
)

export type AdditionalInformationStructured = v.InferOutput<
  typeof AdditionalInformationStructuredSchema
>

export const BankTransactionCodeSchema = v.pipe(
  v.string(),
  v.description(
    "Bank transaction code as used by the ASPSP and using the sub elements of this structured code defined by ISO 20022.\n\nThis code type is concatenating the three ISO20022 Codes\n  * Domain Code,\n  * Family Code, and\n  * SubFamiliy Code\nby hyphens, resulting in 'DomainCode'-'FamilyCode'-'SubFamilyCode'.\n",
  ),
  v.metadata({ examples: ['PMNT-RDDT-ESDD'] }),
)

export type BankTransactionCode = v.InferOutput<typeof BankTransactionCodeSchema>

export const BookingDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('The date when an entry is posted to an account on the ASPSPs books.\n'),
)

export type BookingDate = v.InferOutput<typeof BookingDateSchema>

export const EntryDetailsSchema = v.pipe(
  v.array(EntryDetailsElementSchema),
  v.description(
    'Might be used by the ASPSP to transport details about transactions within a batch.\n',
  ),
)

export type EntryDetails = v.InferOutput<typeof EntryDetailsSchema>

export const EntryReferenceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description(
    'Is the identification of the transaction as used e.g. for reference for deltafunction on application level.\nThe same identification as for example used within camt.05x messages.\n',
  ),
)

export type EntryReference = v.InferOutput<typeof EntryReferenceSchema>

export const ProprietaryBankTransactionCodeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description(
    'Proprietary bank transaction code as used within a community or within an ASPSP e.g.\nfor MT94x based transaction reports.\n',
  ),
)

export type ProprietaryBankTransactionCode = v.InferOutput<
  typeof ProprietaryBankTransactionCodeSchema
>

export const RemittanceInformationStructuredMax140Schema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(140)),
  v.description('Structured remittance information Max\n'),
)

export type RemittanceInformationStructuredMax140 = v.InferOutput<
  typeof RemittanceInformationStructuredMax140Schema
>

export const TransactionIdSchema = v.pipe(
  v.string(),
  v.description(
    'This identification is given by the attribute transactionId of the corresponding entry of a transaction list.\n',
  ),
  v.metadata({ examples: ['3dc3d5b3-7023-4848-9853-f5400a64e80f'] }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionsSchema = v.pipe(
  v.object({
    _links: v.optional(LinksTransactionDetailsSchema),
    additionalInformation: v.optional(AdditionalInformationSchema),
    additionalInformationStructured: v.optional(AdditionalInformationStructuredSchema),
    balanceAfterTransaction: v.optional(BalanceSchema),
    bankTransactionCode: v.optional(BankTransactionCodeSchema),
    batchIndicator: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If this indicator equals true, then the related entry is a batch entry.\n'),
      ),
    ),
    batchNumberOfTransactions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Shall be used if and only if the batchIndicator is contained and equals true.\n',
        ),
      ),
    ),
    bookingDate: v.optional(BookingDateSchema),
    checkId: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Identification of a Cheque.')),
    ),
    creditorAccount: v.optional(AccountReference16CHSchema),
    creditorAgent: v.optional(BicfiSchema),
    creditorId: v.optional(CreditorIdSchema),
    creditorName: v.optional(CreditorNameSchema),
    currencyExchange: v.optional(ReportExchangeRateListSchema),
    debtorAccount: v.optional(AccountReference16CHSchema),
    debtorAgent: v.optional(BicfiSchema),
    debtorName: v.optional(DebtorNameSchema),
    endToEndId: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Unique end to end identity.')),
    ),
    entryDetails: v.optional(EntryDetailsSchema),
    entryReference: v.optional(EntryReferenceSchema),
    mandateId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description('Identification of Mandates, e.g. a SEPA Mandate ID.'),
      ),
    ),
    proprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeSchema),
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredMax140Schema),
    remittanceInformationStructuredArray: v.optional(RemittanceInformationStructuredArraySchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: v.optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    transactionAmount: AmountSchema,
    transactionId: v.optional(TransactionIdSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
    valueDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The Date at which assets become available to the account owner in case of a credit.',
        ),
      ),
    ),
  }),
  v.description('Transaction details.'),
)

export type Transactions = v.InferOutput<typeof TransactionsSchema>

export const TransactionListSchema = v.pipe(
  v.array(TransactionsSchema),
  v.description('Array of transaction details.'),
)

export type TransactionList = v.InferOutput<typeof TransactionListSchema>

export const AccountReportSchema = v.pipe(
  v.object({
    _links: LinksAccountReportSchema,
    booked: v.optional(TransactionListSchema),
    information: v.optional(TransactionListSchema),
    pending: v.optional(TransactionListSchema),
  }),
  v.description(
    'JSON based account report.\nThis account report contains transactions resulting from the query parameters.\n\n\'booked\' shall be contained if bookingStatus parameter is set to "booked" or "both".\n\n\'pending\' is not contained if the bookingStatus parameter is set to "booked" or "information".\n\n\'information\' Only contained if the bookingStatus is set to "information" and if supported by ASPSP.\n',
  ),
)

export type AccountReport = v.InferOutput<typeof AccountReportSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
  v.description('ISO 3166 ALPHA2 country code.'),
  v.metadata({ examples: ['SE'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressSchema = v.pipe(
  v.object({
    buildingNumber: v.optional(v.string()),
    country: CountryCodeSchema,
    postCode: v.optional(v.string()),
    streetName: v.optional(v.pipe(v.string(), v.maxCodePoints(70))),
    townName: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      {
        buildingnNumber: '89',
        country: 'FR',
        postCode: '75000',
        streetName: 'rue blue',
        townName: 'Paris',
      },
    ],
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AuthenticationMethodIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description(
    'An identification provided by the ASPSP for the later identification of the authentication method selection.\n',
  ),
  v.metadata({ examples: ['myAuthenticationID'] }),
)

export type AuthenticationMethodId = v.InferOutput<typeof AuthenticationMethodIdSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['SMS_OTP', 'CHIP_OTP', 'PHOTO_OTP', 'PUSH_OTP', 'SMTP_OTP']),
  v.description(
    "Type of the authentication method.\n\nMore authentication types might be added during implementation projects and documented in the ASPSP documentation.\n\n  - 'SMS_OTP': An SCA method, where an OTP linked to the transaction to be authorised is sent to the PSU through a SMS channel.\n  - 'CHIP_OTP': An SCA method, where an OTP is generated by a chip card, e.g. a TOP derived from an EMV cryptogram. \n    To contact the card, the PSU normally needs a (handheld) device. \n    With this device, the PSU either reads the challenging data through a visual interface like flickering or \n    the PSU types in the challenge through the device key pad. \n    The device then derives an OTP from the challenge data and displays the OTP to the PSU.\n  - 'PHOTO_OTP': An SCA method, where the challenge is a QR code or similar encoded visual data\n    which can be read in by a consumer device or specific mobile app.\n    The device resp. the specific app than derives an OTP from the visual challenge data and displays\n    the OTP to the PSU.\n  - 'PUSH_OTP': An OTP is pushed to a dedicated authentication APP and displayed to the PSU.\n  - 'SMTP_OTP': An OTP is sent via email to the PSU.\n",
  ),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const AuthenticationObjectSchema = v.pipe(
  v.object({
    authenticationMethodId: AuthenticationMethodIdSchema,
    authenticationType: AuthenticationTypeSchema,
    authenticationVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Depending on the "authenticationType".\nThis version can be used by differentiating authentication tools used within performing OTP generation in the same authentication type.\nThis version can be referred to in the ASPSP?s documentation.\n',
        ),
      ),
    ),
    explanation: v.optional(
      v.pipe(
        v.string(),
        v.description('Detailed information about the SCA method for the PSU.\n'),
        v.metadata({ examples: ['Detailed information about the SCA method for the PSU.'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the name of the authentication method defined by the PSU in the Online Banking frontend of the ASPSP.\nAlternatively this could be a description provided by the ASPSP like "SMS OTP on phone +49160 xxxxx 28".\nThis name shall be used by the TPP when presenting a list of authentication methods to the PSU, if available.\n',
        ),
        v.metadata({ examples: ['SMS OTP on phone +49160 xxxxx 28'] }),
      ),
    ),
  }),
  v.description('Authentication object.\n'),
)

export type AuthenticationObject = v.InferOutput<typeof AuthenticationObjectSchema>

export const AuthorisationConfirmationSchema = v.pipe(
  v.object({
    confirmationCode: v.pipe(
      v.string(),
      v.description(
        'Confirmation Code as retrieved by the TPP from the redirect based SCA process.',
      ),
    ),
  }),
  v.description('Content of the body of an authorisation confirmation request\n'),
)

export type AuthorisationConfirmation = v.InferOutput<typeof AuthorisationConfirmationSchema>

export const PsuMessageTextSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(500)),
  v.description('Text to be displayed to the PSU.'),
)

export type PsuMessageText = v.InferOutput<typeof PsuMessageTextSchema>

export const ScaStatusAuthorisationConfirmationSchema = v.pipe(
  v.picklist(['finalised', 'failed']),
  v.description(
    "This data element is containing information about the status of the SCA method in an authorisation confirmation response. \n\nThe following codes are defined for this data type.\n\n  * 'finalised': if the transaction authorisation and confirmation was successfule.\n  * 'failed': if the transaction authorisation or confirmation was not successful.\n",
  ),
)

export type ScaStatusAuthorisationConfirmation = v.InferOutput<
  typeof ScaStatusAuthorisationConfirmationSchema
>

export const AuthorisationConfirmationResponseSchema = v.pipe(
  v.object({
    _links: LinksAuthorisationConfirmationSchema,
    psuMessage: v.optional(PsuMessageTextSchema),
    scaStatus: ScaStatusAuthorisationConfirmationSchema,
  }),
  v.description('Body of the JSON response for an authorisation confirmation request.'),
)

export type AuthorisationConfirmationResponse = v.InferOutput<
  typeof AuthorisationConfirmationResponseSchema
>

export const AuthorisationIdSchema = v.pipe(
  v.string(),
  v.description('Resource identification of the related SCA.'),
  v.metadata({ examples: ['123auth456'] }),
)

export type AuthorisationId = v.InferOutput<typeof AuthorisationIdSchema>

export const AuthorisationsListSchema = v.pipe(
  v.array(AuthorisationIdSchema),
  v.description('An array of all authorisationIds.'),
)

export type AuthorisationsList = v.InferOutput<typeof AuthorisationsListSchema>

export const AuthorisationsSchema = v.pipe(
  v.object({ authorisationIds: AuthorisationsListSchema }),
  v.description('An array of all authorisationIds.'),
)

export type Authorisations = v.InferOutput<typeof AuthorisationsSchema>

export const AuthorizationSchema = v.pipe(
  v.string(),
  v.description('Authorization by OAuth2 based Protocol.\n'),
)

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const BasketIdSchema = v.pipe(
  v.string(),
  v.description('Resource identification of the generated signing basket resource.'),
  v.metadata({ examples: ['1234-basket-567'] }),
)

export type BasketId = v.InferOutput<typeof BasketIdSchema>

export const BatchBookingPreferredSchema = v.pipe(
  v.boolean(),
  v.description(
    "If this element equals 'true', the PSU prefers only one booking entry.\nIf this element equals 'false', the PSU prefers individual booking of all contained individual transactions.\n\nThe ASPSP will follow this preference according to contracts agreed on with the PSU.\n",
  ),
  v.metadata({ examples: [false] }),
)

export type BatchBookingPreferred = v.InferOutput<typeof BatchBookingPreferredSchema>

export const ChargeBearerSchema = v.pipe(
  v.picklist(['DEBT', 'CRED', 'SHAR', 'SLEV']),
  v.description('Charge Bearer. ChargeBearerType1Code from ISO20022.'),
)

export type ChargeBearer = v.InferOutput<typeof ChargeBearerSchema>

export const PostalAddress6CHSchema = v.pipe(
  v.partial(
    v.object({
      addressLine1: v.pipe(v.string(), v.maxCodePoints(70)),
      addressLine2: v.pipe(v.string(), v.maxCodePoints(70)),
      buildingNumber: v.pipe(v.string(), v.maxCodePoints(16)),
      country: CountryCodeSchema,
      postCode: v.pipe(v.string(), v.maxCodePoints(16)),
      streetName: v.pipe(v.string(), v.maxCodePoints(70)),
      townName: v.pipe(v.string(), v.maxCodePoints(35)),
    }),
  ),
  v.description(
    'as in ISO pain.001.001.03.ch.02 PostalAddress6\nIf possible structured. Simultaneous use of the structured elements <StrtNm>/ <BldgNb>/<PstCd>/<TwnNm> and the unstructured element <AdrLine> is not permitted.\nas in ISO pain.001.001.03.ch.02 PostalAddress6-CH\n',
  ),
)

export type PostalAddress6CH = v.InferOutput<typeof PostalAddress6CHSchema>

export const InstitutionalIdentification2Schema = v.pipe(
  v.object({
    clearingSystemIdCode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
    clearingSystemMemberId: v.pipe(v.string(), v.maxCodePoints(35)),
  }),
  v.description(
    'Institiutional identification of a bank (Clearing System Member ID)\nadapted from ISO pain.001.001.03.ch.02 ClearingSystemMemberIdentification2\n',
  ),
)

export type InstitutionalIdentification2 = v.InferOutput<typeof InstitutionalIdentification2Schema>

export const CreditorAgent7CHSchema = v.pipe(
  v.partial(
    v.object({
      address: PostalAddress6CHSchema,
      bic: BicfiSchema,
      iid: InstitutionalIdentification2Schema,
      name: v.pipe(v.string(), v.maxCodePoints(35)),
    }),
  ),
  v.description(
    'Reference to an creditorAgent by either\n  * BIC, of the creditor bank, or\n  * IID, of the creditor bank, or\n  * IID and optional name and address of the creditor bank or\n  * Name and address of the creditor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH\n',
  ),
)

export type CreditorAgent7CH = v.InferOutput<typeof CreditorAgent7CHSchema>

export const CreditorAgentNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Creditor agent name.'),
  v.metadata({ examples: ['Creditor Id 1234'] }),
)

export type CreditorAgentName = v.InferOutput<typeof CreditorAgentNameSchema>

export const CreditorNameAndAddressSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(140)),
  v.description('Creditor Name and Address in a free text field.'),
  v.metadata({ examples: ['Max Masters, Main Street 1, 12345 City, Example Country'] }),
)

export type CreditorNameAndAddress = v.InferOutput<typeof CreditorNameAndAddressSchema>

export const DebtorIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Debtor Id.'),
  v.metadata({ examples: ['Debtor Id 1234'] }),
)

export type DebtorId = v.InferOutput<typeof DebtorIdSchema>

export const ExchangeRateInformation1Schema = v.pipe(
  v.partial(
    v.object({
      contractIdentification: v.pipe(v.string(), v.maxCodePoints(35)),
      exchangeRate: v.string(),
      rateType: v.picklist(['SPOT', 'SALE', 'AGRD']),
    }),
  ),
  v.description('as in ISO pain.001.001.03.ch.02 ExchangeRateInformation1'),
)

export type ExchangeRateInformation1 = v.InferOutput<typeof ExchangeRateInformation1Schema>

export const ExternalServiceLevel1CodeSchema = v.pipe(
  v.picklist(['SEPA', 'PRPT', 'SDVA', 'URGP']),
  v.description(
    'Specifies the external service level code in the format of character string with a maximum length of 4 characters.',
  ),
)

export type ExternalServiceLevel1Code = v.InferOutput<typeof ExternalServiceLevel1CodeSchema>

export const PaymentInitiationBulkElementJsonSchema = v.pipe(
  v.object({
    chargeBearer: v.optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: v.optional(AddressSchema),
    creditorAgent: v.optional(CreditorAgent7CHSchema),
    creditorAgentName: v.optional(CreditorAgentNameSchema),
    creditorId: v.optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: v.optional(CreditorNameAndAddressSchema),
    debtorId: v.optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endToEndIdentification: v.pipe(v.string(), v.maxCodePoints(35)),
    equivalentAmount: v.optional(AmountSchema),
    exchangeRateInformation: v.optional(ExchangeRateInformation1Schema),
    instructedAmount: v.optional(AmountSchema),
    intermediaryAgent: v.optional(BicfiSchema),
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    serviceLevel: v.optional(ExternalServiceLevel1CodeSchema),
    transactionCurrency: v.optional(CurrencyCodeSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
  }),
  v.description(
    'Generic body for a bulk payment initation entry.\n\nThe bulk entry type is a type which follows the JSON formats for the supported products for single payments\nexcluding the data elements (if supported):\n  * debtorAccount\n  * requestedExecutionDate,\n  * requestedExecutionTime.\nThese data elements may not be contained in any bulk entry.\n\nThis data object can be used to represent valid bulk payment initiations entry for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  ),
)

export type PaymentInitiationBulkElementJson = v.InferOutput<
  typeof PaymentInitiationBulkElementJsonSchema
>

export const TransactionStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The transaction status is filled with codes of the ISO 20022 data table:\n- 'ACCC': 'AcceptedSettlementCompleted' -\n  Settlement on the creditor's account has been completed.\n- 'ACCP': 'AcceptedCustomerProfile' -\n  Preceding check of technical validation was successful.\n  Customer profile check was also successful.\n- 'ACSC': 'AcceptedSettlementCompleted' -\n  Settlement on the debtoro?=s account has been completed.\n\n  **Usage:** this can be used by the first agent to report to the debtor that the transaction has been completed.\n\n  **Warning:** this status is provided for transaction status reasons, not for financial information.\n  It can only be used after bilateral agreement.\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'ACWP': 'AcceptedWithoutPosting' -\n  Payment instruction included in the credit transfer is accepted without being posted to the creditor customero?=s account.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'PDNG': 'Pending' -\n  Payment initiation or individual transaction included in the payment initiation is pending.\n  Further checks and status update will be performed.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n- 'CANC': 'Cancelled'\n  Payment initiation has been cancelled before execution\n  Remark: This codeis accepted as new code by ISO20022.\n- 'ACFC': 'AcceptedFundsChecked' -\n  Preceding check of technical validation and customer profile was successful and an automatic funds check was positive .\n  Remark: This code is accepted as new code by ISO20022.\n- 'PATC': 'PartiallyAcceptedTechnical'\n  Correct The payment initiation needs multiple authentications, where some but not yet all have been performed. Syntactical and semantical validations are successful.\n  Remark: This code is accepted as new code by ISO20022.\n- 'PART': 'PartiallyAccepted' -\n  A number of transactions have been accepted, whereas another number of transactions have not yet achieved 'accepted' status.\n  Remark: This code may be used only in case of bulk payments. It is only used in a situation where all mandated authorisations have been applied, but some payments have been rejected.\n",
  ),
  v.metadata({ examples: ['ACCP'] }),
)

export type TransactionStatus = v.InferOutput<typeof TransactionStatusSchema>

export const BulkPaymentInitiationWithStatusResponseSchema = v.pipe(
  v.object({
    acceptorTransactionDateTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    batchBookingPreferred: v.optional(BatchBookingPreferredSchema),
    debtorAccount: AccountReference16CHSchema,
    paymentInformationId: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
    payments: v.pipe(
      v.array(PaymentInitiationBulkElementJsonSchema),
      v.description(
        'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
      ),
    ),
    requestedExecutionDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    transactionStatus: v.optional(TransactionStatusSchema),
  }),
  v.description(
    'Generic JSON response body consistion of the corresponding bulk payment initation JSON body together with an optional transaction status field.\n',
  ),
)

export type BulkPaymentInitiationWithStatusResponse = v.InferOutput<
  typeof BulkPaymentInitiationWithStatusResponseSchema
>

export const DebtorAgent7CHSchema = v.pipe(
  v.partial(v.object({ bic: BicfiSchema, iid: InstitutionalIdentification2Schema })),
  v.description(
    'Reference to an debtorAgent by either\n  * BIC, of the debtor bank, or\n  * IID, of the debtor bank\nadapted from ISO pain.001.001.03.ch.02 FinancialInstitutionIdentification7-CH_BicOrClrId\n',
  ),
)

export type DebtorAgent7CH = v.InferOutput<typeof DebtorAgent7CHSchema>

export const BulkPaymentInitiationJsonSchema = v.pipe(
  v.object({
    batchBookingPreferred: v.optional(BatchBookingPreferredSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: DebtorAgent7CHSchema,
    payments: v.pipe(
      v.array(PaymentInitiationBulkElementJsonSchema),
      v.description(
        'A list of generic JSON bodies payment initations for bulk payments via JSON.\n\nNote: Some fields from single payments do not occcur in a bulk payment element\n',
      ),
    ),
    requestedExecutionDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    requestedExecutionTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.description(
    'Generic Body for a bulk payment initation via JSON.\n\npaymentInformationId is contained in code but commented since it is n.a.\nand not all ASPSP are able to support this field now.\nIn a later version the field will be mandatory.\n',
  ),
)

export type BulkPaymentInitiationJson = v.InferOutput<typeof BulkPaymentInitiationJsonSchema>

export const Camt052Schema = v.pipe(v.string(), v.description('camt.052 XML message.\n'))

export type Camt052 = v.InferOutput<typeof Camt052Schema>

export const Camt053Schema = v.pipe(
  v.string(),
  v.description('camt.053 XML message.\n'),
  v.metadata({ examples: [{ $ref: '#/components/examples/camt.053_simple_xml' }] }),
)

export type Camt053 = v.InferOutput<typeof Camt053Schema>

export const Camt054Schema = v.pipe(v.string(), v.description('camt.054 XML message.\n'))

export type Camt054 = v.InferOutput<typeof Camt054Schema>

export const CardAcceptorPhoneSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\+[0-9]{1,3}\-[0-9()+\-]{1,30}/)),
  v.description(
    'Merchant phone number\nIt consists of a "+" followed by the country code (from 1 to 3 characters) then a "-" and finally, any\ncombination of numbers, "(", ")", "+" and "-" (up to 30 characters).\npattern according to ISO20022 \\+[0-9]{1,3}-[0-9()+\\-]{1,30}\n',
  ),
)

export type CardAcceptorPhone = v.InferOutput<typeof CardAcceptorPhoneSchema>

export const DebitAccountingSchema = v.pipe(
  v.boolean(),
  v.description(
    'If true, the amounts of debits on the reports are quoted positive with the related consequence for balances.\nIf false, the amount of debits on the reports are quoted negative.\n',
  ),
)

export type DebitAccounting = v.InferOutput<typeof DebitAccountingSchema>

export const MaskedPanSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Masked Primary Account Number.\n'),
  v.metadata({ examples: ['123456xxxxxx1234'] }),
)

export type MaskedPan = v.InferOutput<typeof MaskedPanSchema>

export const CardAccountDetailsSchema = v.pipe(
  v.object({
    _links: v.optional(LinksAccountDetailsSchema),
    balances: v.optional(BalanceListSchema),
    creditLimit: v.optional(AmountSchema),
    currency: CurrencyCodeSchema,
    debitAccounting: v.optional(DebitAccountingSchema),
    details: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description(
          'Specifications that might be provided by the ASPSP:\n  - characteristics of the account\n  - characteristics of the relevant card\n',
        ),
      ),
    ),
    displayName: v.optional(DisplayNameSchema),
    maskedPan: MaskedPanSchema,
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(70)),
        v.description(
          'Name of the account, as assigned by the ASPSP, \nin agreement with the account owner in order to provide an additional means of identification of the account.\n',
        ),
      ),
    ),
    ownerName: v.optional(OwnerNameSchema),
    product: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description('Product Name of the Bank for this account, proprietary definition.\n'),
      ),
    ),
    resourceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This is the data element to be used in the path when retrieving data from a dedicated account.\nThis shall be filled, if addressable resource are created by the ASPSP on the /card-accounts endpoint.\n',
        ),
      ),
    ),
    status: v.optional(AccountStatusSchema),
    usage: v.optional(
      v.pipe(
        v.picklist(['PRIV', 'ORGA']),
        v.description(
          'Specifies the usage of the account:\n  * PRIV: private personal account\n  * ORGA: professional account\n',
        ),
      ),
    ),
  }),
  v.description('Card account details.\n'),
)

export type CardAccountDetails = v.InferOutput<typeof CardAccountDetailsSchema>

export const CardAccountListSchema = v.pipe(
  v.object({ cardAccounts: v.array(CardAccountDetailsSchema) }),
  v.description('List of card accounts with details.\n'),
)

export type CardAccountList = v.InferOutput<typeof CardAccountListSchema>

export const CardTransactionIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Unique end to end identity.'),
)

export type CardTransactionId = v.InferOutput<typeof CardTransactionIdSchema>

export const MerchantCategoryCodeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(4)),
  v.description('Merchant category code.'),
)

export type MerchantCategoryCode = v.InferOutput<typeof MerchantCategoryCodeSchema>

export const TerminalIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Identification of the Terminal, where the card has been used.'),
)

export type TerminalId = v.InferOutput<typeof TerminalIdSchema>

export const TransactionDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the actual card transaction.'),
)

export type TransactionDate = v.InferOutput<typeof TransactionDateSchema>

export const CardTransactionSchema = v.pipe(
  v.object({
    acceptorTransactionDateTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of the actual card transaction within the acceptance system'),
      ),
    ),
    bookingDate: v.optional(BookingDateSchema),
    cardAcceptorAddress: v.optional(AddressSchema),
    cardAcceptorId: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
    cardAcceptorPhone: v.optional(CardAcceptorPhoneSchema),
    cardTransactionId: v.optional(CardTransactionIdSchema),
    currencyExchange: v.optional(ReportExchangeRateListSchema),
    invoiced: v.optional(v.boolean()),
    markupFee: v.optional(AmountSchema),
    markupFeePercentage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0.3'] }))),
    maskedPAN: v.optional(MaskedPanSchema),
    merchantCategoryCode: v.optional(MerchantCategoryCodeSchema),
    originalAmount: v.optional(AmountSchema),
    proprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeSchema),
    terminalId: v.optional(TerminalIdSchema),
    transactionAmount: AmountSchema,
    transactionDate: v.optional(TransactionDateSchema),
    transactionDetails: v.optional(v.pipe(v.string(), v.maxCodePoints(140))),
  }),
  v.description('Card transaction information.'),
)

export type CardTransaction = v.InferOutput<typeof CardTransactionSchema>

export const CardTransactionListSchema = v.pipe(
  v.array(CardTransactionSchema),
  v.description('Array of transaction details.'),
)

export type CardTransactionList = v.InferOutput<typeof CardTransactionListSchema>

export const CardAccountReportSchema = v.pipe(
  v.object({
    _links: LinksCardAccountReportSchema,
    booked: CardTransactionListSchema,
    pending: v.optional(CardTransactionListSchema),
  }),
  v.description(
    'JSON based card account report.\n\nThis card account report contains transactions resulting from the query parameters.\n',
  ),
)

export type CardAccountReport = v.InferOutput<typeof CardAccountReportSchema>

export const CardAccountsTransactionsResponse200Schema = v.pipe(
  v.partial(
    v.object({
      _links: LinksDownloadSchema,
      balances: BalanceListSchema,
      cardAccount: AccountReference16CHSchema,
      cardTransactions: CardAccountReportSchema,
      debitAccounting: DebitAccountingSchema,
    }),
  ),
  v.description(
    'Body of the JSON response for a successful read card account transaction list request.\nThis card account report contains transactions resulting from the query parameters.\n',
  ),
)

export type CardAccountsTransactionsResponse200 = v.InferOutput<
  typeof CardAccountsTransactionsResponse200Schema
>

export const ChallengeDataSchema = v.pipe(
  v.partial(
    v.object({
      additionalInformation: v.pipe(
        v.string(),
        v.description(
          'Additional explanation for the PSU to explain\ne.g. fallback mechanism for the chosen SCA method.\nThe TPP is obliged to show this to the PSU.\n',
        ),
      ),
      data: v.pipe(
        v.array(v.string()),
        v.description('A collection of strings as challenge data.'),
      ),
      image: v.pipe(
        v.string(),
        v.description(
          'PNG data (max. 512 kilobyte) to be displayed to the PSU,\nBase64 encoding, cp. [RFC4648].\nThis attribute is used only, when PHOTO_OTP or CHIP_OTP\nis the selected SCA method.\n',
        ),
      ),
      imageLink: v.pipe(
        v.string(),
        v.description('A link where the ASPSP will provides the challenge image for the TPP.'),
      ),
      otpFormat: v.pipe(
        v.picklist(['characters', 'integer']),
        v.description(
          'The format type of the OTP to be typed in. The admitted values are "characters" or "integer".',
        ),
      ),
      otpMaxLength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximal length for the OTP to be typed in by the PSU.'),
      ),
    }),
  ),
  v.description(
    "It is contained in addition to the data element 'chosenScaMethod' if challenge data is needed for SCA.\nIn rare cases this attribute is also used in the context of the 'startAuthorisationWithPsuAuthentication' link.\n",
  ),
)

export type ChallengeData = v.InferOutput<typeof ChallengeDataSchema>

export const ChosenScaMethodSchema = AuthenticationObjectSchema

export type ChosenScaMethod = v.InferOutput<typeof ChosenScaMethodSchema>

export const CombinedServiceIndicatorSchema = v.pipe(
  v.boolean(),
  v.description(
    'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
  ),
  v.metadata({ examples: [false] }),
)

export type CombinedServiceIndicator = v.InferOutput<typeof CombinedServiceIndicatorSchema>

export const ConfirmationOfFundsSchema = v.pipe(
  v.object({
    account: AccountReference16CHSchema,
    cardNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(35)),
        v.description(
          'Card Number of the card issued by the PIISP.\nShould be delivered if available.\n',
        ),
      ),
    ),
    instructedAmount: AmountSchema,
    payee: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(70)), v.description('Name payee.')),
    ),
  }),
  v.description(
    'JSON Request body for the "Confirmation of funds service".\n\n<table> \n<tr> \n  <td>cardNumber</td> \n  <td>String </td>\n  <td>Optional</td>\n  <td>Card Number of the card issued by the PIISP. Should be delivered if available.</td>\n</tr>\n<tr>\n  <td>account</td>\n  <td> Account Reference</td>\n  <td>Mandatory</td>\n  <td>PSU\'s account number.</td>\n</tr>\n<tr>\n  <td>payee</td>\n  <td>Max70Text</td>\n  <td>Optional</td>\n  <td>The merchant where the card is accepted as an information to the PSU.</td>\n</tr>\n<tr>\n  <td>instructedAmount</td>\n  <td>Amount</td>\n  <td>Mandatory</td>\n  <td>Transaction amount to be checked within the funds check mechanism.</td>\n</tr>\n</table>\n',
  ),
)

export type ConfirmationOfFunds = v.InferOutput<typeof ConfirmationOfFundsSchema>

export const ConsentIdSchema = v.pipe(
  v.string(),
  v.description(
    'ID of the corresponding consent object as returned by an account information consent request.\n',
  ),
)

export type ConsentId = v.InferOutput<typeof ConsentIdSchema>

export const ConsentIdListSchema = v.pipe(
  v.pipe(v.array(ConsentIdSchema), v.minLength(1)),
  v.description('A list of consentIds.'),
)

export type ConsentIdList = v.InferOutput<typeof ConsentIdListSchema>

export const ConsentStatusSchema = v.pipe(
  v.picklist([
    'received',
    'rejected',
    'valid',
    'revokedByPsu',
    'expired',
    'terminatedByTpp',
    'partiallyAuthorised',
  ]),
  v.description(
    "This is the overall lifecycle status of the consent.\n\nValid values are:\n  - 'received': The consent data have been received and are technically correct.\n    The data is not authorised yet.\n  - 'rejected': The consent data have been rejected e.g. since no successful authorisation has taken place.\n  - 'valid': The consent is accepted and valid for GET account data calls and others as specified in the consent object.\n  - 'revokedByPsu': The consent has been revoked by the PSU towards the ASPSP.\n  - 'expired': The consent expired.\n  - 'terminatedByTpp': The corresponding TPP has terminated the consent by applying the DELETE method to the consent resource.\n  - 'partiallyAuthorised': The consent is due to a multi-level authorisation, some but not all mandated authorisations have been performed yet.\n\nThe ASPSP might add further codes. These codes then shall be contained in the ASPSP's documentation of the XS2A interface \nand has to be added to this API definition as well.\n",
  ),
)

export type ConsentStatus = v.InferOutput<typeof ConsentStatusSchema>

export const FrequencyPerDaySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description(
    'This field indicates the requested maximum frequency for an access without PSU involvement per day.\nFor a one-off access, this attribute is set to "1".\n\nThe frequency needs to be greater equal to one.\n\nIf not otherwise agreed bilaterally between TPP and ASPSP, the frequency is less equal to 4.\n',
  ),
  v.metadata({ examples: [4] }),
)

export type FrequencyPerDay = v.InferOutput<typeof FrequencyPerDaySchema>

export const LastActionDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'This date is containing the date of the last action on the consent object either through\nthe XS2A interface or the PSU/ASPSP interface having an impact on the status.\n',
  ),
  v.metadata({ examples: ['2018-07-01'] }),
)

export type LastActionDate = v.InferOutput<typeof LastActionDateSchema>

export const RecurringIndicatorSchema = v.pipe(
  v.boolean(),
  v.description(
    '"true", if the consent is for recurring access to the account data.\n\n"false", if the consent is for one access to the account data.\n',
  ),
  v.metadata({ examples: [false] }),
)

export type RecurringIndicator = v.InferOutput<typeof RecurringIndicatorSchema>

export const ValidUntilSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'This parameter is defining a valid until date (including the mentioned date) for the requested consent. \nThe content is the local ASPSP date in ISO-Date format, e.g. 2017-10-30.\n\nFuture dates might get adjusted by ASPSP. \n\nIf a maximal available date is requested, a date in far future is to be used: "9999-12-31". \n\nIn both cases the consent object to be retrieved by the get consent request will contain the adjusted date.\n',
  ),
  v.metadata({ examples: ['2020-12-31'] }),
)

export type ValidUntil = v.InferOutput<typeof ValidUntilSchema>

export const ConsentInformationResponse200JsonSchema = v.pipe(
  v.object({
    _links: v.optional(LinksGetConsentSchema),
    access: AccountAccessSchema,
    consentStatus: ConsentStatusSchema,
    frequencyPerDay: FrequencyPerDaySchema,
    lastActionDate: LastActionDateSchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  }),
  v.description('Body of the JSON response for a successfull get consent request.'),
)

export type ConsentInformationResponse200Json = v.InferOutput<
  typeof ConsentInformationResponse200JsonSchema
>

export const ConsentStatusResponse200Schema = v.pipe(
  v.object({ consentStatus: ConsentStatusSchema, psuMessage: v.optional(PsuMessageTextSchema) }),
  v.description('Body of the JSON response for a successful get status request for a consent.'),
)

export type ConsentStatusResponse200 = v.InferOutput<typeof ConsentStatusResponse200Schema>

export const ConsentsSchema = v.pipe(
  v.object({
    access: AccountAccessSchema,
    combinedServiceIndicator: v.pipe(
      v.boolean(),
      v.description(
        'If "true" indicates that a payment initiation service will be addressed in the same "session".\n',
      ),
      v.metadata({ examples: [false] }),
    ),
    frequencyPerDay: FrequencyPerDaySchema,
    recurringIndicator: RecurringIndicatorSchema,
    validUntil: ValidUntilSchema,
  }),
  v.description('Content of the body of a consent request.\n'),
)

export type Consents = v.InferOutput<typeof ConsentsSchema>

export const ScaMethodsSchema = v.pipe(
  v.array(AuthenticationObjectSchema),
  v.description(
    "This data element might be contained, if SCA is required and if the PSU has a choice between different\nauthentication methods.\n\nDepending on the risk management of the ASPSP this choice might be offered before or after the PSU\nhas been identified with the first relevant factor, or if an access token is transported.\n\nIf this data element is contained, then there is also a hyperlink of type 'startAuthorisationWithAuthenticationMethodSelection'\ncontained in the response body.\n\nThese methods shall be presented towards the PSU for selection by the TPP.\n",
  ),
)

export type ScaMethods = v.InferOutput<typeof ScaMethodsSchema>

export const ConsentsResponse201Schema = v.pipe(
  v.object({
    _links: LinksConsentsSchema,
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    consentId: ConsentIdSchema,
    consentStatus: ConsentStatusSchema,
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
  }),
  v.description('Body of the JSON response for a successful consent request.'),
)

export type ConsentsResponse201 = v.InferOutput<typeof ConsentsResponse201Schema>

export const FundsAvailableSchema = v.pipe(
  v.boolean(),
  v.description(
    'Equals true if sufficient funds are available at the time of the request, false otherwise.\n\nThis datalemenet is allways contained in a confirmation of funds response.\n\nThis data element is contained in a payment status response, \nif supported by the ASPSP, if a funds check has been performed and \nif the transactionStatus is "ACTC", "ACWC" or "ACCP".\n',
  ),
)

export type FundsAvailable = v.InferOutput<typeof FundsAvailableSchema>

export const Mt940Schema = v.pipe(
  v.string(),
  v.description('Data MT940 format in a text structure.\n'),
)

export type Mt940 = v.InferOutput<typeof Mt940Schema>

export const Mt942Schema = v.pipe(
  v.string(),
  v.description('Data MT942 format in a text structure.\n'),
)

export type Mt942 = v.InferOutput<typeof Mt942Schema>

export const PanSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(35)),
  v.description('Primary Account Number according to ISO/IEC 7812.\n'),
  v.metadata({ examples: ['5409050000000000'] }),
)

export type Pan = v.InferOutput<typeof PanSchema>

export const PaymentIdSchema = v.pipe(
  v.string(),
  v.description('Resource identification of the generated payment initiation resource.'),
  v.metadata({ examples: ['1234-wertiq-983'] }),
)

export type PaymentId = v.InferOutput<typeof PaymentIdSchema>

export const PaymentIdListSchema = v.pipe(
  v.pipe(v.array(PaymentIdSchema), v.minLength(1)),
  v.description('A list of paymentIds.'),
)

export type PaymentIdList = v.InferOutput<typeof PaymentIdListSchema>

export const TppMessage2XXSchema = v.object({
  category: TppMessageCategorySchema,
  code: MessageCode2XXSchema,
  path: v.optional(v.string()),
  text: v.optional(TppMessageTextSchema),
})

export type TppMessage2XX = v.InferOutput<typeof TppMessage2XXSchema>

export const TransactionFeeIndicatorSchema = v.pipe(
  v.boolean(),
  v.description(
    "If equals 'true', the transaction will involve specific transaction cost as shown by the ASPSP in\ntheir public price list or as agreed between ASPSP and PSU.\nIf equals 'false', the transaction will not involve additional specific transaction costs to the PSU unless the fee amount is given specifically in the data elements transactionFees and/or currencyConversionFees.\nIf this data element is not used, there is no information about transaction fees unless the fee amount is given explicitly in the data element transactionFees and/or currencyConversionFees.\n",
  ),
)

export type TransactionFeeIndicator = v.InferOutput<typeof TransactionFeeIndicatorSchema>

export const PaymentInitationRequestResponse201Schema = v.pipe(
  v.object({
    _links: LinksPaymentInitiationSchema,
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    currencyConversionFee: v.optional(AmountSchema),
    estimatedInterbankSettlementAmount: v.optional(AmountSchema),
    estimatedTotalAmount: v.optional(AmountSchema),
    paymentId: PaymentIdSchema,
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    tppMessages: v.optional(v.array(TppMessage2XXSchema)),
    transactionFeeIndicator: v.optional(TransactionFeeIndicatorSchema),
    transactionFees: v.optional(AmountSchema),
    transactionStatus: TransactionStatusSchema,
  }),
  v.description('Body of the response for a successful payment initiation request.'),
)

export type PaymentInitationRequestResponse201 = v.InferOutput<
  typeof PaymentInitationRequestResponse201Schema
>

export const PaymentInitiationCancelResponse202Schema = v.pipe(
  v.object({
    _links: v.optional(LinksPaymentInitiationCancelSchema),
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    transactionStatus: TransactionStatusSchema,
  }),
  v.description('Body of the response for a successful cancel payment request.'),
)

export type PaymentInitiationCancelResponse202 = v.InferOutput<
  typeof PaymentInitiationCancelResponse202Schema
>

export const PaymentInitiationCrossBorderPain001Schema = v.pipe(
  v.string(),
  v.description(
    'A pain.001 structure corresponding to the cross-border schema.\n\nFor cross-border payments only community wide pain.001 schemes do exist.\n',
  ),
)

export type PaymentInitiationCrossBorderPain001 = v.InferOutput<
  typeof PaymentInitiationCrossBorderPain001Schema
>

export const PaymentInitiationSctInstPain001Schema = v.pipe(
  v.string(),
  v.description('A pain.001 structure corresponding to the SCT INST schema.\n'),
)

export type PaymentInitiationSctInstPain001 = v.InferOutput<
  typeof PaymentInitiationSctInstPain001Schema
>

export const PaymentInitiationSctPain001Schema = v.pipe(
  v.string(),
  v.description(
    'A pain.001 structure corresponding to the SCT schema\n\nurn:iso:std:iso:20022:tech:xsd:pain.001.001.03\n',
  ),
  v.metadata({
    examples: [
      '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03"> <CstmrCdtTrfInitn> <GrpHdr> <MsgId>MIPI-123456789RI-123456789</MsgId> <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <InitgPty> <Nm>PaymentInitiator</Nm> <Id><OrgId><Othr><Id>DE10000000012</Id> <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id> </InitgPty> </GrpHdr> <PmtInf> <PmtInfId>BIPI-123456789RI-123456789</PmtInfId> <PmtMtd>TRF</PmtMtd> <NbOfTxs>1</NbOfTxs> <CtrlSum>123</CtrlSum> <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf> <ReqdExctnDt>2017-02-15</ReqdExctnDt> <Dbtr><Nm>PSU Name</Nm></Dbtr> <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct> <ChrgBr>SLEV</ChrgBr> <CdtTrfTxInf> <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId> <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt> <Cdtr><Nm>Merchant123</Nm></Cdtr> <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct> <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf> </CdtTrfTxInf> </PmtInf> </CstmrCdtTrfInitn> </Document>',
    ],
  }),
)

export type PaymentInitiationSctPain001 = v.InferOutput<typeof PaymentInitiationSctPain001Schema>

export const PaymentInitiationStatusResponse200JsonSchema = v.pipe(
  v.object({
    fundsAvailable: v.optional(FundsAvailableSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    transactionStatus: TransactionStatusSchema,
  }),
  v.description(
    'Body of the response for a successful payment initiation status request in case of an JSON based endpoint.',
  ),
)

export type PaymentInitiationStatusResponse200Json = v.InferOutput<
  typeof PaymentInitiationStatusResponse200JsonSchema
>

export const PaymentInitiationStatusResponse200XmlSchema = v.pipe(
  v.string(),
  v.description(
    'Body of the response for a successful payment initiation status request in case of an XML based endpoint.\n\nThe status is returned as a pain.002 structure.\n\nurn:iso:std:iso:20022:tech:xsd:pain.002.001.03\n\nThe chosen XML schema of the status request is following the XML schema definitions of the original pain.001 schema.\n',
  ),
)

export type PaymentInitiationStatusResponse200Xml = v.InferOutput<
  typeof PaymentInitiationStatusResponse200XmlSchema
>

export const PaymentInitiationSwissSixPain001Schema = v.pipe(
  v.string(),
  v.description(
    'A pain.001 structure corresponding to the swiss schema pain.001.001.03.ch.02.xsd\n',
  ),
)

export type PaymentInitiationSwissSixPain001 = v.InferOutput<
  typeof PaymentInitiationSwissSixPain001Schema
>

export const PaymentInitiationTarget2Pain001Schema = v.pipe(
  v.string(),
  v.description(
    'A pain.001 structure corresponding to the target-2 schema.\n\nFor TARGET-2 payments only community wide pain.001 schemes do exist.\n',
  ),
)

export type PaymentInitiationTarget2Pain001 = v.InferOutput<
  typeof PaymentInitiationTarget2Pain001Schema
>

export const PaymentInitiationWithStatusResponseSchema = v.pipe(
  v.object({
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: v.optional(AddressSchema),
    creditorAgent: v.optional(CreditorAgent7CHSchema),
    creditorName: CreditorNameSchema,
    debtorAccount: AccountReference16CHSchema,
    endToEndIdentification: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
    instructedAmount: AmountSchema,
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: v.optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    requestedExecutionDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    requestedExecutionTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    transactionStatus: v.optional(TransactionStatusSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
  }),
  v.description(
    'Generic JSON response body consistion of the corresponding payment initation JSON body together with an optional transaction status field.\n',
  ),
)

export type PaymentInitiationWithStatusResponse = v.InferOutput<
  typeof PaymentInitiationWithStatusResponseSchema
>

export const PaymentInitiationJsonSchema = v.pipe(
  v.object({
    chargeBearer: v.optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: v.optional(AddressSchema),
    creditorAgent: v.optional(CreditorAgent7CHSchema),
    creditorAgentName: v.optional(CreditorAgentNameSchema),
    creditorId: v.optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: v.optional(CreditorNameAndAddressSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: v.optional(DebtorAgent7CHSchema),
    debtorId: v.optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endToEndIdentification: v.pipe(v.string(), v.maxCodePoints(35)),
    equivalentAmount: v.optional(AmountSchema),
    exchangeRateInformation: v.optional(ExchangeRateInformation1Schema),
    instructedAmount: v.optional(AmountSchema),
    intermediaryAgent: v.optional(BicfiSchema),
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    requestedExecutionDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    serviceLevel: v.optional(ExternalServiceLevel1CodeSchema),
    transactionCurrency: v.optional(CurrencyCodeSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
  }),
  v.description(
    'Generic Body for a payment initation via JSON.\n\nThis generic JSON body can be used to represent valid payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) transactionCurrency is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  ),
)

export type PaymentInitiationJson = v.InferOutput<typeof PaymentInitiationJsonSchema>

export const PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema = v.pipe(
  v.object({
    dayOfExecution: v.optional(DayOfExecutionSchema),
    endDate: v.optional(EndDateSchema),
    executionRule: v.optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    startDate: StartDateSchema,
  }),
  v.description(
    'The body part 2 of a periodic payment initation request containes the execution related informations\nof the periodic payment.\n',
  ),
)

export type PeriodicPaymentInitiationXmlPart2StandingorderTypeJson = v.InferOutput<
  typeof PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema
>

export const PeriodicPaymentInitiationMultipartBodySchema = v.pipe(
  v.partial(
    v.object({
      json_standingorderType: PeriodicPaymentInitiationXmlPart2StandingorderTypeJsonSchema,
      xml_sct: v.union([
        PaymentInitiationSctPain001Schema,
        PaymentInitiationSctInstPain001Schema,
        PaymentInitiationTarget2Pain001Schema,
        PaymentInitiationCrossBorderPain001Schema,
        PaymentInitiationSwissSixPain001Schema,
      ]),
    }),
  ),
  v.description(
    'The multipart message definition for the initiation of a periodic payment initiation \nwhere the information of the payment is contained in a pain.001 message (Part 1) and \nthe additional informations related to the periodic payment is an additional JSON message (Part 2).\n',
  ),
)

export type PeriodicPaymentInitiationMultipartBody = v.InferOutput<
  typeof PeriodicPaymentInitiationMultipartBodySchema
>

export const PeriodicPaymentInitiationWithStatusResponseSchema = v.pipe(
  v.object({
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: v.optional(AddressSchema),
    creditorAgent: v.optional(CreditorAgent7CHSchema),
    creditorName: CreditorNameSchema,
    dayOfExecution: v.optional(DayOfExecutionSchema),
    debtorAccount: AccountReference16CHSchema,
    endDate: v.optional(EndDateSchema),
    endToEndIdentification: v.optional(v.pipe(v.string(), v.maxCodePoints(35))),
    executionRule: v.optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    instructedAmount: AmountSchema,
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    remittanceInformationUnstructuredArray: v.optional(
      RemittanceInformationUnstructuredArraySchema,
    ),
    requestedExecutionDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    requestedExecutionTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    startDate: StartDateSchema,
    transactionStatus: v.optional(TransactionStatusSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
  }),
  v.description(
    'Generic JSON response body consistion of the corresponding periodic payment initation JSON body together with an optional transaction status field.\n',
  ),
)

export type PeriodicPaymentInitiationWithStatusResponse = v.InferOutput<
  typeof PeriodicPaymentInitiationWithStatusResponseSchema
>

export const PeriodicPaymentInitiationJsonSchema = v.pipe(
  v.object({
    chargeBearer: v.optional(ChargeBearerSchema),
    creditorAccount: AccountReference16CHSchema,
    creditorAddress: v.optional(AddressSchema),
    creditorAgent: v.optional(CreditorAgent7CHSchema),
    creditorAgentName: v.optional(CreditorAgentNameSchema),
    creditorId: v.optional(CreditorIdSchema),
    creditorName: CreditorNameSchema,
    creditorNameAndAddress: v.optional(CreditorNameAndAddressSchema),
    dayOfExecution: v.optional(DayOfExecutionSchema),
    debtorAccount: AccountReference16CHSchema,
    debtorAgent: v.optional(DebtorAgent7CHSchema),
    debtorId: v.optional(DebtorIdSchema),
    debtorName: DebtorNameSchema,
    endDate: v.optional(EndDateSchema),
    endToEndIdentification: v.pipe(v.string(), v.maxCodePoints(35)),
    equivalentAmount: v.optional(AmountSchema),
    exchangeRateInformation: v.optional(ExchangeRateInformation1Schema),
    executionRule: v.optional(ExecutionRuleSchema),
    frequency: FrequencyCodeSchema,
    instructedAmount: v.optional(AmountSchema),
    intermediaryAgent: v.optional(BicfiSchema),
    purposeCode: v.optional(PurposeCodeSchema),
    remittanceInformationStructured: v.optional(RemittanceInformationStructuredSchema),
    remittanceInformationUnstructured: v.optional(RemittanceInformationUnstructuredSchema),
    serviceLevel: v.optional(ExternalServiceLevel1CodeSchema),
    startDate: StartDateSchema,
    transactionCurrency: v.optional(CurrencyCodeSchema),
    ultimateCreditor: v.optional(UltimateCreditorSchema),
    ultimateDebtor: v.optional(UltimateDebtorSchema),
  }),
  v.description(
    'Generic Body for a periodic payment initation via JSON.\n\nThis generic JSON body can be used to represent valid periodic payment initiations for the following JSON based payment product,\nwhich where defined in the Implementation Guidelines:\n\n  * domestic-swiss-credit-transfers-isr\n  * domestic-swiss-credit-transfers\n  * domestic-swiss-credit-transfers-qr\n  * domestic-swiss-foreign-credit-transfers\n  * swiss-sepa-credit-transfers\n  * swiss-cross-border-credit-transfers\n\nFor the convenience of the implementer additional which are already predefinded in the Implementation Guidelines\nare included (but commented in source code), such that an ASPSP may add them easily.\n\nTake care: Since the format is intended to fit for all payment products\nthere are additional conditions which are NOT covered by this specification.\nPlease check the SIX Swiss Payment Standards implementation guidelines for details.\n\n\nThe following data element are depending on the actual payment product available (in source code):\n\n<table style="width:100%">\n<tr><td></td><td>Payment Type 1: ISR</td><td>Payment Type 3: IBAN/postal account and IID/BIC</td><td>Payment Type 3: QR-bill</td><td>Payment Type 4: Foreign currency</td><td>Payment Type 5: Foreign SEPA</td><td>Payment Type 6: Foreign</td></tr>\n<tr><td>CH Domestic Data Element</td><td>domestic-swiss-credit-transfers-isr</td><td>domestic-swiss-credit-transfers</td><td>domestic-swiss-credit-transfers-qr</td><td>domestic-swiss-foreign-credit-transfers</td><td>swiss-sepa-credit-transfers</td><td>swiss-cross-border-credit-transfers</td></tr>\n<tr><td>endToEndIdentification</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>instructionIdentification</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>debtorAccount (incl. type)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorAgent</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>debtorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>debtorId</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td><td>optional 3)</td></tr>\n<tr><td>ultimateDebtor</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>instructedAmount (incl. currency)</td><td>mandatory</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>equivalentAmount</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>transactionCurrency</td><td>n.a.</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td><td>dependent 1)</td></tr>\n<tr><td>exchangeRateInformation</td><td>n.a.</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td><td>optional 2)</td></tr>\n<tr><td>creditorAccount</td><td>mandatory</td><td>mandatory</td><td>mandatory 8)</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorAgent</td><td>n.a.</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td><td>dependent 4)</td></tr>\n<tr><td>creditorAgentName</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>dependent 5)</td><td>n.a.</td><td>dependent 5)</td></tr>\n<tr><td>creditorName</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>creditorId</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorAddress</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>creditorNameAndAddress</td><td>n.a.</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td><td>dependent</td></tr>\n<tr><td>ultimateCreditor</td><td>n.a.</td><td>optional</td><td>n.a. (for future use)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>chargeBearer</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>purposeCode</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>serviceLevel</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td><td>mandatory</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructured</td><td>n.a.</td><td>optional</td><td>n.a.</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationUnstructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>remittanceInformationStructured</td><td>mandatory</td><td>optional</td><td>mandatory 6)</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>remittanceInformationStructuredArray</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionDate</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>requestedExecutionTime</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>n.a.</td></tr>\n<tr><td>intermediaryAgent</td><td>n.a.</td><td>n.a.</td><td>n.a.</td><td>optional 2)</td><td>n.a.</td><td>optional 2)</td></tr>\n<tr><td>startDate</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>endDate</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>executionRule</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td><td>optional</td></tr>\n<tr><td>frequency</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td><td>mandatory</td></tr>\n<tr><td>dayOfExecution</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td><td>conditional</td></tr>\n</table>\n\nFootnotes from the table:\n1) This element may only be used by agreement with the instructed financial institution.\n2) The element may only be used in consultation with the financial institution commissioned.\n3) The element is currently ignored by financial institutions.\n4) Dependence on creditorAccount, see SIX Swiss Payments Standards implementation guidelines.\n5) Type 4(V3), 6(V2, V3): Must be present. Type 4(V2): May be present. Other species: May not be present.\n6) QR-reference, creditor reference or IPI reference\n7) currencyOfTransfer is a subfield of equivalentAmount and may only be used if equivalentAmount is used instead of instructedAmount.\n8) QR-IBAN (CH/LI) must be present.\n\nIMPORTANT: In this API definition the following holds:\n  *  All data elements mentioned above are defined, but some of them are commented,\n    i.e. they are only visible in the source code and can be used by uncommenting them.\n  * Data elements which are mandatory in the table above for all payment products\n    are set to be mandatory in this specification.\n  * Data elements which are indicated in the table above as n.a. for all payment products are commented in the source code.\n  * Data elements which are indicated to be option, conditional or mandatory for at least one payment product\n    in the table above are set to be optional in the s specification except the case where all are definde to be mandatory.\n  * Data element which are inticated to be n.a. can be used by the ASPS if needed.\n    In this case uncomment tthe the relatetd lines in the source code.\n  * If one uses this data types for some payment products he has to ensure that the used data type is\n    valid according to the underlying payment product, e.g. by some appropriate validations.\n',
  ),
)

export type PeriodicPaymentInitiationJson = v.InferOutput<
  typeof PeriodicPaymentInitiationJsonSchema
>

export const PsuDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        additionalEncryptedPassword: v.pipe(
          v.string(),
          v.description('Additional encrypted password.'),
        ),
        additionalPassword: v.pipe(v.string(), v.description('Additional password in plaintext.')),
        encryptedPassword: v.pipe(v.string(), v.description('Encrypted password.')),
        password: v.pipe(v.string(), v.description('Password.')),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description('PSU Data for Update PSU authentication.'),
)

export type PsuData = v.InferOutput<typeof PsuDataSchema>

export const ReadAccountBalanceResponse200Schema = v.pipe(
  v.object({ account: v.optional(AccountReference16CHSchema), balances: BalanceListSchema }),
  v.description('Body of the response for a successful read balance for an account request.'),
)

export type ReadAccountBalanceResponse200 = v.InferOutput<
  typeof ReadAccountBalanceResponse200Schema
>

export const ReadCardAccountBalanceResponse200Schema = v.pipe(
  v.object({
    balances: BalanceListSchema,
    cardAccount: v.optional(AccountReference16CHSchema),
    debitAccounting: v.optional(DebitAccountingSchema),
  }),
  v.description('Body of the response for a successful read balance for a card account request.'),
)

export type ReadCardAccountBalanceResponse200 = v.InferOutput<
  typeof ReadCardAccountBalanceResponse200Schema
>

export const ScaAuthenticationDataSchema = v.pipe(
  v.string(),
  v.description(
    'SCA authentication data, depending on the chosen authentication method.\nIf the data is binary, then it is base64 encoded.\n',
  ),
)

export type ScaAuthenticationData = v.InferOutput<typeof ScaAuthenticationDataSchema>

export const ScaStatusSchema = v.pipe(
  v.picklist([
    'received',
    'psuIdentified',
    'psuAuthenticated',
    'scaMethodSelected',
    'started',
    'unconfirmed',
    'finalised',
    'failed',
    'exempted',
  ]),
  v.description(
    "This data element is containing information about the status of the SCA method applied.\n\nThe following codes are defined for this data type.\n\n  * 'received':\n    An authorisation or cancellation-authorisation resource has been created successfully.\n  * 'psuIdentified':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified.\n  * 'psuAuthenticated':\n    The PSU related to the authorisation or cancellation-authorisation resource has been identified and authenticated e.g. by a password or by an access token.\n  * 'scaMethodSelected':\n    The PSU/TPP has selected the related SCA routine.\n    If the SCA method is chosen implicitly since only one SCA method is available,\n    then this is the first status to be reported instead of 'received'.\n  * 'unconfirmed':\n    SCA is technically successfully finalised by the PSU, but the authorisation resource needs a confirmation command by the TPP yet. \n  * 'started':\n    The addressed SCA routine has been started.\n  * 'finalised':\n    The SCA routine has been finalised successfully (including a potential confirmation command). \n    This is a final status of the authorisation resource.\n  * 'failed':\n    The SCA routine failed.\n    This is a final status of the authorisation resource.\n  * 'exempted':\n    SCA was exempted for the related transaction, the related authorisation is successful.\n    This is a final status of the authorisation resource.\n",
  ),
  v.metadata({ examples: ['psuAuthenticated'] }),
)

export type ScaStatus = v.InferOutput<typeof ScaStatusSchema>

export const TrustedBeneficiaryFlagSchema = v.pipe(
  v.boolean(),
  v.description(
    'Additional Service: Trusted Benificiaries\nWithin this data element, the ASPSP might optionally communicate towards the TPP whether the creditor was part of the related trusted beneficiary list. \nThis attribute is only contained in case of a final scaStatus.\n',
  ),
  v.metadata({ examples: [false] }),
)

export type TrustedBeneficiaryFlag = v.InferOutput<typeof TrustedBeneficiaryFlagSchema>

export const ScaStatusResponseSchema = v.pipe(
  v.object({
    psuMessage: v.optional(PsuMessageTextSchema),
    scaStatus: ScaStatusSchema,
    trustedBeneficiaryFlag: v.optional(TrustedBeneficiaryFlagSchema),
  }),
  v.description('Body of the JSON response with SCA Status.'),
)

export type ScaStatusResponse = v.InferOutput<typeof ScaStatusResponseSchema>

export const SelectPsuAuthenticationMethodSchema = v.pipe(
  v.object({ authenticationMethodId: AuthenticationMethodIdSchema }),
  v.description('Content of the body of a Select PSU authentication method request\n'),
)

export type SelectPsuAuthenticationMethod = v.InferOutput<
  typeof SelectPsuAuthenticationMethodSchema
>

export const SelectPsuAuthenticationMethodResponseSchema = v.pipe(
  v.object({
    _links: v.optional(LinksSelectPsuAuthenticationMethodSchema),
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    currencyConversionFees: v.optional(AmountSchema),
    estimatedInterbankSettlementAmount: v.optional(AmountSchema),
    estimatedTotalAmount: v.optional(AmountSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: v.optional(AmountSchema),
  }),
  v.description(
    'Body of the JSON response for a successful select PSU authentication method request.',
  ),
)

export type SelectPsuAuthenticationMethodResponse = v.InferOutput<
  typeof SelectPsuAuthenticationMethodResponseSchema
>

export const SigningBasketSchema = v.pipe(
  v.partial(v.object({ consentIds: ConsentIdListSchema, paymentIds: PaymentIdListSchema })),
  v.description(
    'JSON Body of a establish signing basket request.\nThe body shall contain at least one entry.\n',
  ),
)

export type SigningBasket = v.InferOutput<typeof SigningBasketSchema>

export const TransactionStatusSBSSchema = v.pipe(
  v.picklist(['ACSC', 'ACTC', 'PATC', 'RCVD', 'RJCT', 'CANC']),
  v.description(
    "The transaction status is filled with codes of the ISO 20022 data table.\nOnly the codes RCVD, PATC, ACTC, ACWC and RJCT are used:\n- 'ACSP': 'AcceptedSettlementInProcess' -\n  All preceding checks such as technical validation and customer profile were successful and therefore the payment initiation has been accepted for execution.\n- 'ACTC': 'AcceptedTechnicalValidation' -\n  Authentication and syntactical and semantical validation are successful.\n- 'ACWC': 'AcceptedWithChange' -\n  Instruction is accepted but a change will be made, such as date or remittance not sent.\n- 'RCVD': 'Received' -\n  Payment initiation has been received by the receiving agent.\n- 'RJCT': 'Rejected' -\n  Payment initiation or individual transaction included in the payment initiation has been rejected.\n",
  ),
  v.metadata({ examples: ['RCVD'] }),
)

export type TransactionStatusSBS = v.InferOutput<typeof TransactionStatusSBSSchema>

export const SigningBasketResponse200Schema = v.pipe(
  v.object({
    _links: v.optional(LinksSigningBasketSchema),
    consents: v.optional(ConsentIdListSchema),
    payments: v.optional(PaymentIdListSchema),
    transactionStatus: TransactionStatusSBSSchema,
  }),
  v.description(
    "Body of the JSON response for a successful get signing basket request.\n\n  * 'payments': payment initiations which shall be authorised through this signing basket.\n  * 'consents': consent objects which shall be authorised through this signing basket.\n  * 'transactionStatus': Only the codes RCVD, ACTC, RJCT are used.\n  * '_links': The ASPSP might integrate hyperlinks to indicate next (authorisation) steps to be taken.\n",
  ),
)

export type SigningBasketResponse200 = v.InferOutput<typeof SigningBasketResponse200Schema>

export const SigningBasketResponse201Schema = v.pipe(
  v.object({
    _links: LinksSigningBasketSchema,
    basketId: BasketIdSchema,
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    tppMessages: v.optional(v.array(TppMessage2XXSchema)),
    transactionStatus: TransactionStatusSBSSchema,
  }),
  v.description('Body of the JSON response for a successful create signing basket request.'),
)

export type SigningBasketResponse201 = v.InferOutput<typeof SigningBasketResponse201Schema>

export const SigningBasketStatusResponse200Schema = v.object({
  transactionStatus: TransactionStatusSBSSchema,
})

export type SigningBasketStatusResponse200 = v.InferOutput<
  typeof SigningBasketStatusResponse200Schema
>

export const StartScaprocessResponseSchema = v.pipe(
  v.object({
    _links: LinksStartScaProcessSchema,
    authorisationId: AuthorisationIdSchema,
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
  }),
  v.description('Body of the JSON response for a Start SCA authorisation request.'),
)

export type StartScaprocessResponse = v.InferOutput<typeof StartScaprocessResponseSchema>

export const TransactionAuthorisationSchema = v.pipe(
  v.object({ scaAuthenticationData: ScaAuthenticationDataSchema }),
  v.description('Content of the body of a transaction authorisation request\n'),
)

export type TransactionAuthorisation = v.InferOutput<typeof TransactionAuthorisationSchema>

export const TransactionDetailsBodySchema = v.pipe(
  v.object({ transactionDetails: TransactionsSchema }),
  v.description('Transaction details.'),
)

export type TransactionDetailsBody = v.InferOutput<typeof TransactionDetailsBodySchema>

export const TransactionsResponse200JsonSchema = v.pipe(
  v.partial(
    v.object({
      _links: LinksDownloadSchema,
      account: AccountReference16CHSchema,
      balances: BalanceListSchema,
      transactions: AccountReportSchema,
    }),
  ),
  v.description(
    'Body of the JSON response for a successful read transaction list request.\nThis account report contains transactions resulting from the query parameters.\n',
  ),
)

export type TransactionsResponse200Json = v.InferOutput<typeof TransactionsResponse200JsonSchema>

export const UpdatePsuAuthenticationSchema = v.pipe(
  v.object({ psuData: PsuDataSchema }),
  v.description(
    'Content of the body of a Update PSU authentication request\n\nPassword subfield is used.\n',
  ),
)

export type UpdatePsuAuthentication = v.InferOutput<typeof UpdatePsuAuthenticationSchema>

export const UpdatePsuAuthenticationResponseSchema = v.pipe(
  v.object({
    _links: v.optional(LinksUpdatePsuAuthenticationSchema),
    authorisationId: v.optional(AuthorisationIdSchema),
    challengeData: v.optional(ChallengeDataSchema),
    chosenScaMethod: v.optional(AuthenticationObjectSchema),
    currencyConversionFees: v.optional(AmountSchema),
    estimatedInterbankSettlementAmount: v.optional(AmountSchema),
    estimatedTotalAmount: v.optional(AmountSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: v.optional(AmountSchema),
  }),
  v.description('Body of the JSON response for a successful update PSU authentication request.'),
)

export type UpdatePsuAuthenticationResponse = v.InferOutput<
  typeof UpdatePsuAuthenticationResponseSchema
>

export const UpdatePsuIdenticationResponseSchema = v.pipe(
  v.object({
    _links: LinksUpdatePsuIdentificationSchema,
    currencyConversionFees: v.optional(AmountSchema),
    estimatedInterbankSettlementAmount: v.optional(AmountSchema),
    estimatedTotalAmount: v.optional(AmountSchema),
    psuMessage: v.optional(PsuMessageTextSchema),
    scaMethods: v.optional(ScaMethodsSchema),
    scaStatus: ScaStatusSchema,
    transactionFees: v.optional(AmountSchema),
  }),
  v.description('Body of the JSON response for a successful update PSU identification request.'),
)

export type UpdatePsuIdenticationResponse = v.InferOutput<
  typeof UpdatePsuIdenticationResponseSchema
>

export const AuthorizationParamsSchema = AuthorizationSchema
export const DigestParamsSchema = v.string()
export const PSUAcceptParamsSchema = v.string()
export const PSUAcceptCharsetParamsSchema = v.string()
export const PSUAcceptEncodingParamsSchema = v.string()
export const PSUAcceptLanguageParamsSchema = v.string()
export const PSUCorporateIDParamsSchema = v.string()
export const PSUCorporateIDTypeParamsSchema = v.string()
export const PSUDeviceIDParamsSchema = v.string()
export const PSUGeoLocationParamsSchema = v.pipe(
  v.string(),
  v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/),
)
export const PSUHttpMethodParamsSchema = v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
export const PSUIDParamsSchema = v.string()
export const PSUIDTypeParamsSchema = v.string()
export const PSUIPAddressConditionalForAisParamsSchema = v.pipe(v.string(), v.ipv4())
export const PSUIPAddressMandatoryParamsSchema = v.pipe(v.string(), v.ipv4())
export const PSUIPAddressOptionalParamsSchema = v.pipe(v.string(), v.ipv4())
export const PSUIPPortParamsSchema = v.string()
export const PSUUserAgentParamsSchema = v.string()
export const SignatureParamsSchema = v.string()
export const TPPBrandLoggingInformationParamsSchema = v.string()
export const TPPExplicitAuthorisationPreferredParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TPPNokRedirectURIParamsSchema = v.pipe(v.string(), v.url())
export const TPPNotificationContentPreferredParamsSchema = v.string()
export const TPPNotificationURIParamsSchema = v.string()
export const TPPRedirectPreferredParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TPPRedirectURIParamsSchema = v.pipe(v.string(), v.url())
export const TPPRejectionNoFundsPreferredParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const TPPSignatureCertificateParamsSchema = v.string()
export const XRequestIDParamsSchema = v.string()
export const AccountIdParamsSchema = AccountIdSchema
export const AuthorisationIdParamsSchema = AuthorisationIdSchema
export const BasketIdPATHParamsSchema = BasketIdSchema
export const BookingStatusParamsSchema = v.picklist(['information', 'booked', 'pending', 'both'])
export const ConsentIdHEADERMandatoryParamsSchema = ConsentIdSchema
export const ConsentIdHEADEROptionalParamsSchema = ConsentIdSchema
export const ConsentIdPATHParamsSchema = ConsentIdSchema
export const DateFromParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const DateToParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const DeltaListParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const EntryReferenceFromParamsSchema = v.string()
export const PaymentIdParamsSchema = PaymentIdSchema
export const PaymentProductParamsSchema = v.picklist([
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
export const PaymentServiceParamsSchema = v.picklist([
  'payments',
  'bulk-payments',
  'periodic-payments',
])
export const TransactionIdParamsSchema = TransactionIdSchema
export const WithBalanceQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)

export const ASPSPMultipleConsentSupportHeaderSchema = v.boolean()
export const ASPSPNotificationContentHeaderSchema = v.string()
export const ASPSPNotificationSupportHeaderSchema = v.boolean()
export const ASPSPSCAApproachHeaderSchema = v.pipe(
  v.picklist(['EMBEDDED', 'DECOUPLED', 'REDIRECT']),
  v.metadata({ examples: ['EMBEDDED'] }),
)
export const LocationHeaderSchema = v.string()
export const XRequestIDHeaderSchema = v.string()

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
      schema: v.union([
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
      schema: v.union([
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
      schema: v.object({ account: AccountDetailsSchema }),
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
      schema: v.pipe(
        v.union([Camt052Schema, Camt053Schema, Camt054Schema]),
        v.description(
          'Body of the XML response for a successful read transaction list request.\nThe body has the structure of a either a camt.052 or camt.053 message.\nThe camt.052 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request. In addition the ASPSP might offer camt.054x structure e.g. in a corporate setting.',
        ),
      ),
    },
    'text/plain': {
      schema: v.pipe(
        v.union([Mt940Schema, Mt942Schema]),
        v.description(
          'Body of the Text response for a successful read transaction list request.\nThe body has the structure of a MT94x message.\nThe response body consists of an MT940 or MT942 format in a text structure. The MT942 may include pending payments which are not yet finally booked. The ASPSP will decide on the format due to the chosen parameters, specifically on the chosen dates relative to the time of the request.',
        ),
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
      schema: v.object({ cardAccount: CardAccountDetailsSchema }),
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
      schema: v.pipe(
        v.object({ fundsAvailable: FundsAvailableSchema }),
        v.description(
          'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
        ),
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
      schema: v.union([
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
      schema: v.union([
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
      schema: v.object({ transactionsDetails: TransactionDetailsBodySchema }),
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
      schema: v.union([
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
  query: v.partial(
    v.object({
      withBalance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'consent-id': ConsentIdSchema,
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: AccountListSchema,
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: v.object({ 'account-id': AccountIdSchema }),
  query: v.partial(
    v.object({
      withBalance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'consent-id': ConsentIdSchema,
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: v.object({ account: AccountDetailsSchema }),
})

export const getV1AccountsAccountIdBalancesHandler = defineHandler({
  param: v.object({ 'account-id': AccountIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'consent-id': ConsentIdSchema,
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: ReadAccountBalanceResponse200Schema,
})

export const getV1AccountsAccountIdTransactionsHandler = defineHandler({
  param: v.object({ 'account-id': AccountIdSchema }),
  query: v.object({
    dateFrom: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    dateTo: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    entryReferenceFrom: v.optional(v.string()),
    bookingStatus: v.picklist(['information', 'booked', 'pending', 'both']),
    deltaList: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    withBalance: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'consent-id': ConsentIdSchema,
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: TransactionsResponse200JsonSchema,
})

export const getV1AccountsAccountIdTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ 'account-id': AccountIdSchema, transactionId: TransactionIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'consent-id': ConsentIdSchema,
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: v.object({ transactionsDetails: TransactionDetailsBodySchema }),
})

export const postV1ConsentsHandler = defineHandler({
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-explicit-authorisation-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-brand-logging-information': v.optional(v.string()),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    'psu-ip-port': v.optional(v.string()),
    'psu-ip-address': v.pipe(v.string(), v.ipv4()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: ConsentsSchema,
  response: ConsentsResponse201Schema,
})

export const getV1ConsentsConsentIdHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: ConsentInformationResponse200JsonSchema,
})

export const deleteV1ConsentsConsentIdHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
})

export const getV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: AuthorisationsSchema,
})

export const postV1ConsentsConsentIdAuthorisationsHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: v.union([
    v.any(),
    UpdatePsuAuthenticationSchema,
    SelectPsuAuthenticationMethodSchema,
    TransactionAuthorisationSchema,
  ]),
  response: StartScaprocessResponseSchema,
})

export const getV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: ScaStatusResponseSchema,
})

export const putV1ConsentsConsentIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema, authorisationId: AuthorisationIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: v.union([
    v.any(),
    UpdatePsuAuthenticationSchema,
    SelectPsuAuthenticationMethodSchema,
    TransactionAuthorisationSchema,
    AuthorisationConfirmationSchema,
  ]),
  response: v.union([
    UpdatePsuIdenticationResponseSchema,
    UpdatePsuAuthenticationResponseSchema,
    SelectPsuAuthenticationMethodResponseSchema,
    ScaStatusResponseSchema,
    AuthorisationConfirmationResponseSchema,
  ]),
})

export const getV1ConsentsConsentIdStatusHandler = defineHandler({
  param: v.object({ consentId: ConsentIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: ConsentStatusResponse200Schema,
})

export const postV1FundsConfirmationsHandler = defineHandler({
  header: v.object({
    'x-request-id': v.string(),
    authorization: v.optional(AuthorizationSchema),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
  }),
  json: ConfirmationOfFundsSchema,
  response: v.pipe(
    v.object({ fundsAvailable: FundsAvailableSchema }),
    v.description(
      'Equals "true" if sufficient funds are available at the time of the request,\n"false" otherwise.\n',
    ),
  ),
})

export const postV1SigningBasketsHandler = defineHandler({
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'consent-id': v.optional(ConsentIdSchema),
    'psu-ip-address': v.pipe(v.string(), v.ipv4()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-explicit-authorisation-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: SigningBasketSchema,
  response: SigningBasketResponse201Schema,
})

export const getV1SigningBasketsBasketIdHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: SigningBasketResponse200Schema,
})

export const deleteV1SigningBasketsBasketIdHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
})

export const getV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: AuthorisationsSchema,
})

export const postV1SigningBasketsBasketIdAuthorisationsHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: v.union([
    v.any(),
    UpdatePsuAuthenticationSchema,
    SelectPsuAuthenticationMethodSchema,
    TransactionAuthorisationSchema,
  ]),
  response: StartScaprocessResponseSchema,
})

export const getV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: ScaStatusResponseSchema,
})

export const putV1SigningBasketsBasketIdAuthorisationsAuthorisationIdHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema, authorisationId: AuthorisationIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: v.union([
    v.any(),
    UpdatePsuAuthenticationSchema,
    SelectPsuAuthenticationMethodSchema,
    TransactionAuthorisationSchema,
    AuthorisationConfirmationSchema,
  ]),
  response: v.union([
    UpdatePsuIdenticationResponseSchema,
    UpdatePsuAuthenticationResponseSchema,
    SelectPsuAuthenticationMethodResponseSchema,
    ScaStatusResponseSchema,
    AuthorisationConfirmationResponseSchema,
  ]),
})

export const getV1SigningBasketsBasketIdStatusHandler = defineHandler({
  param: v.object({ basketId: BasketIdSchema }),
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: SigningBasketStatusResponse200Schema,
})

export const postV1PaymentServicePaymentProductHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'consent-id': v.optional(ConsentIdSchema),
    'psu-ip-address': v.pipe(v.string(), v.ipv4()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-explicit-authorisation-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-rejection-nofunds-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-brand-logging-information': v.optional(v.string()),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  form: PeriodicPaymentInitiationMultipartBodySchema,
  json: v.union([
    PaymentInitiationJsonSchema,
    PeriodicPaymentInitiationJsonSchema,
    BulkPaymentInitiationJsonSchema,
  ]),
  response: PaymentInitationRequestResponse201Schema,
})

export const getV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: v.union([
    PaymentInitiationWithStatusResponseSchema,
    PeriodicPaymentInitiationWithStatusResponseSchema,
    BulkPaymentInitiationWithStatusResponseSchema,
  ]),
})

export const deleteV1PaymentServicePaymentProductPaymentIdHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-explicit-authorisation-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: PaymentInitiationCancelResponse202Schema,
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: AuthorisationsSchema,
})

export const postV1PaymentServicePaymentProductPaymentIdAuthorisationsHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    'psu-id': v.optional(v.string()),
    'psu-id-type': v.optional(v.string()),
    'psu-corporate-id': v.optional(v.string()),
    'psu-corporate-id-type': v.optional(v.string()),
    'tpp-redirect-preferred': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
    'tpp-notification-uri': v.optional(v.string()),
    'tpp-notification-content-preferred': v.optional(v.string()),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  json: v.union([
    v.any(),
    UpdatePsuAuthenticationSchema,
    SelectPsuAuthenticationMethodSchema,
    TransactionAuthorisationSchema,
  ]),
  response: StartScaprocessResponseSchema,
})

export const getV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    response: ScaStatusResponseSchema,
  })

export const putV1PaymentServicePaymentProductPaymentIdAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-id': v.optional(v.string()),
      'psu-id-type': v.optional(v.string()),
      'psu-corporate-id': v.optional(v.string()),
      'psu-corporate-id-type': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    json: v.union([
      v.any(),
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
      AuthorisationConfirmationSchema,
    ]),
    response: v.union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    response: AuthorisationsSchema,
  })

export const postV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-id': v.optional(v.string()),
      'psu-id-type': v.optional(v.string()),
      'psu-corporate-id': v.optional(v.string()),
      'psu-corporate-id-type': v.optional(v.string()),
      'tpp-redirect-preferred': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'tpp-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
      'tpp-nok-redirect-uri': v.optional(v.pipe(v.string(), v.url())),
      'tpp-notification-uri': v.optional(v.string()),
      'tpp-notification-content-preferred': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    json: v.union([
      v.any(),
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
    ]),
    response: StartScaprocessResponseSchema,
  })

export const getV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    response: ScaStatusResponseSchema,
  })

export const putV1PaymentServicePaymentProductPaymentIdCancellationAuthorisationsAuthorisationIdHandler =
  defineHandler({
    param: v.object({
      'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
      'payment-product': v.picklist([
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
    header: v.object({
      'x-request-id': v.string(),
      digest: v.optional(v.string()),
      signature: v.optional(v.string()),
      'tpp-signature-certificate': v.optional(v.string()),
      'psu-id': v.optional(v.string()),
      'psu-id-type': v.optional(v.string()),
      'psu-corporate-id': v.optional(v.string()),
      'psu-corporate-id-type': v.optional(v.string()),
      'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
      'psu-ip-port': v.optional(v.string()),
      'psu-accept': v.optional(v.string()),
      'psu-accept-charset': v.optional(v.string()),
      'psu-accept-encoding': v.optional(v.string()),
      'psu-accept-language': v.optional(v.string()),
      'psu-user-agent': v.optional(v.string()),
      'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
      'psu-device-id': v.optional(v.string()),
      'psu-geo-location': v.optional(
        v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
      ),
    }),
    json: v.union([
      v.any(),
      UpdatePsuAuthenticationSchema,
      SelectPsuAuthenticationMethodSchema,
      TransactionAuthorisationSchema,
      AuthorisationConfirmationSchema,
    ]),
    response: v.union([
      UpdatePsuIdenticationResponseSchema,
      UpdatePsuAuthenticationResponseSchema,
      SelectPsuAuthenticationMethodResponseSchema,
      ScaStatusResponseSchema,
      AuthorisationConfirmationResponseSchema,
    ]),
  })

export const getV1PaymentServicePaymentProductPaymentIdStatusHandler = defineHandler({
  param: v.object({
    'payment-service': v.picklist(['payments', 'bulk-payments', 'periodic-payments']),
    'payment-product': v.picklist([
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
  header: v.object({
    'x-request-id': v.string(),
    digest: v.optional(v.string()),
    signature: v.optional(v.string()),
    'tpp-signature-certificate': v.optional(v.string()),
    'psu-ip-address': v.optional(v.pipe(v.string(), v.ipv4())),
    'psu-ip-port': v.optional(v.string()),
    'psu-accept': v.optional(v.string()),
    'psu-accept-charset': v.optional(v.string()),
    'psu-accept-encoding': v.optional(v.string()),
    'psu-accept-language': v.optional(v.string()),
    'psu-user-agent': v.optional(v.string()),
    'psu-http-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    'psu-device-id': v.optional(v.string()),
    'psu-geo-location': v.optional(
      v.pipe(v.string(), v.regex(/GEO:-?[0-9]{1,2}\.[0-9]{6};-?[0-9]{1,3}\.[0-9]{6}/)),
    ),
  }),
  response: PaymentInitiationStatusResponse200JsonSchema,
})

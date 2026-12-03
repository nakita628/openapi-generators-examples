import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AULocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  bsbCode: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe(
      'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    ),
  type: type("'auLocal'").describe('**auLocal**'),
  '+': 'reject',
})

export type AULocalAccountIdentification = typeof AULocalAccountIdentificationSchema.infer

export const AcceptTermsOfServiceRequestSchema = type({
  acceptedBy: type('string').describe(
    'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
  ),
  'ipAddress?': type('string').describe(
    'The IP address of the user accepting the Terms of Service.',
  ),
  '+': 'reject',
})

export type AcceptTermsOfServiceRequest = typeof AcceptTermsOfServiceRequestSchema.infer

export const AcceptTermsOfServiceResponseSchema = type({
  'acceptedBy?': type('string').describe(
    'The unique identifier of the user that accepted the Terms of Service.',
  ),
  'id?': type('string').describe('The unique identifier of the Terms of Service acceptance.'),
  'ipAddress?': type('string').describe(
    'The IP address of the user that accepted the Terms of Service.',
  ),
  'language?': type('string').describe(
    'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
  ),
  'termsOfServiceDocumentId?': type('string').describe(
    'The unique identifier of the Terms of Service document.',
  ),
  'type?': type(
    "'adyenAccount' | 'adyenCapital' | 'adyenCapitalCashAdvance' | 'adyenCard' | 'adyenChargeCard' | 'adyenForPlatformsAdvanced' | 'adyenForPlatformsManage' | 'adyenFranchisee' | 'adyenIssuing' | 'adyenPccr' | 'directDebit' | 'kycOnInvite'",
  ).describe(
    'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
  ),
  '+': 'reject',
})

export type AcceptTermsOfServiceResponse = typeof AcceptTermsOfServiceResponseSchema.infer

export const AdditionalBankIdentificationSchema = type({
  'code?': type('string').describe('The value of the additional bank identification.'),
  'type?': type("'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'").describe(
    'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
  ),
  '+': 'reject',
})

export type AdditionalBankIdentification = typeof AdditionalBankIdentificationSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe(
    'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  country: type('string').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
  ),
  'postalCode?': type('string').describe(
    'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
  ),
  'stateOrProvince?': type('string').describe(
    'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
  ),
  'street?': type('string').describe(
    'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'street2?': type('string').describe('The apartment, unit, or suite number.'),
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const AmountSchema = type({
  'currency?': type('string').describe('The type of currency. Must be EUR (or EUR equivalent)'),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total value of amount. Must be >= 0'),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const AttachmentSchema = type({
  content: type('string').describe('The document in Base64-encoded string format.'),
  'contentType?': type('string').describe(
    'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
  ),
  'filename?': type('string').describe('The name of the file including the file extension.'),
  'pageName?': type('string').describe('The name of the file including the file extension.'),
  'pageType?': type('string').describe(
    'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
  ),
  '+': 'reject',
})

export type Attachment = typeof AttachmentSchema.infer

export const CALocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe('The 5- to 12-digit bank account number, without separators or whitespace.'),
  'accountType?': type("'checking' | 'savings'").describe(
    'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
  ),
  institutionNumber: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit institution number, without separators or whitespace.'),
  transitNumber: type('string')
    .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
    .describe('The 5-digit transit number, without separators or whitespace.'),
  type: type("'caLocal'").describe('**caLocal**'),
  '+': 'reject',
})

export type CALocalAccountIdentification = typeof CALocalAccountIdentificationSchema.infer

export const CZLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    ),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The 4-digit bank code (Kód banky), without separators or whitespace.'),
  type: type("'czLocal'").describe('**czLocal**'),
  '+': 'reject',
})

export type CZLocalAccountIdentification = typeof CZLocalAccountIdentificationSchema.infer

export const DKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    ),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The 4-digit bank code (Registreringsnummer) (without separators or whitespace).'),
  type: type("'dkLocal'").describe('**dkLocal**'),
  '+': 'reject',
})

export type DKLocalAccountIdentification = typeof DKLocalAccountIdentificationSchema.infer

export const HKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe(
      'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    ),
  clearingCode: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit clearing code, without separators or whitespace.'),
  type: type("'hkLocal'").describe('**hkLocal**'),
  '+': 'reject',
})

export type HKLocalAccountIdentification = typeof HKLocalAccountIdentificationSchema.infer

export const HULocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
    .describe('The 24-digit bank account number, without separators or whitespace.'),
  type: type("'huLocal'").describe('**huLocal**'),
  '+': 'reject',
})

export type HULocalAccountIdentification = typeof HULocalAccountIdentificationSchema.infer

export const IbanAccountIdentificationSchema = type({
  'bic?': type('string').describe("The bank's 8- or 11-character BIC or SWIFT code."),
  iban: type('string').describe(
    'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
  ),
  type: type("'iban'").describe('**iban**'),
  '+': 'reject',
})

export type IbanAccountIdentification = typeof IbanAccountIdentificationSchema.infer

export const NOLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
    .describe('The 11-digit bank account number, without separators or whitespace.'),
  type: type("'noLocal'").describe('**noLocal**'),
  '+': 'reject',
})

export type NOLocalAccountIdentification = typeof NOLocalAccountIdentificationSchema.infer

export const NZLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe(
      'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    ),
  type: type("'nzLocal'").describe('**nzLocal**'),
  '+': 'reject',
})

export type NZLocalAccountIdentification = typeof NZLocalAccountIdentificationSchema.infer

export const NumberAndBicAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    ),
  'additionalBankIdentification?': AdditionalBankIdentificationSchema.describe(
    'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
  ),
  bic: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe("The bank's 8- or 11-character BIC or SWIFT code."),
  type: type("'numberAndBic'").describe('**numberAndBic**'),
  '+': 'reject',
})

export type NumberAndBicAccountIdentification = typeof NumberAndBicAccountIdentificationSchema.infer

export const PLLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
    .describe(
      'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    ),
  type: type("'plLocal'").describe('**plLocal**'),
  '+': 'reject',
})

export type PLLocalAccountIdentification = typeof PLLocalAccountIdentificationSchema.infer

export const SELocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    ),
  clearingNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe(
      'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    ),
  type: type("'seLocal'").describe('**seLocal**'),
  '+': 'reject',
})

export type SELocalAccountIdentification = typeof SELocalAccountIdentificationSchema.infer

export const SGLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe('The 4- to 19-digit bank account number, without separators or whitespace.'),
  bic: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe("The bank's 8- or 11-character BIC or SWIFT code."),
  'type?': type("'sgLocal'").describe('**sgLocal**'),
  '+': 'reject',
})

export type SGLocalAccountIdentification = typeof SGLocalAccountIdentificationSchema.infer

export const UKLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The 8-digit bank account number, without separators or whitespace.'),
  sortCode: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe(
      'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    ),
  type: type("'ukLocal'").describe('**ukLocal**'),
  '+': 'reject',
})

export type UKLocalAccountIdentification = typeof UKLocalAccountIdentificationSchema.infer

export const USLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  'accountType?': type("'checking' | 'savings'").describe(
    'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
  ),
  routingNumber: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    ),
  type: type("'usLocal'").describe('**usLocal**'),
  '+': 'reject',
})

export type USLocalAccountIdentification = typeof USLocalAccountIdentificationSchema.infer

export const BankAccountInfoSchema = type({
  'accountIdentification?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(AULocalAccountIdentificationSchema).and({ type: "'auLocal'" }),
                            ).or(
                              type(CALocalAccountIdentificationSchema).and({ type: "'caLocal'" }),
                            ),
                          ).or(type(CZLocalAccountIdentificationSchema).and({ type: "'czLocal'" })),
                        ).or(type(DKLocalAccountIdentificationSchema).and({ type: "'dkLocal'" })),
                      ).or(type(HKLocalAccountIdentificationSchema).and({ type: "'hkLocal'" })),
                    ).or(type(HULocalAccountIdentificationSchema).and({ type: "'huLocal'" })),
                  ).or(type(IbanAccountIdentificationSchema).and({ type: "'iban'" })),
                ).or(type(NOLocalAccountIdentificationSchema).and({ type: "'noLocal'" })),
              ).or(type(NZLocalAccountIdentificationSchema).and({ type: "'nzLocal'" })),
            ).or(type(NumberAndBicAccountIdentificationSchema).and({ type: "'numberAndBic'" })),
          ).or(type(PLLocalAccountIdentificationSchema).and({ type: "'plLocal'" })),
        ).or(type(SELocalAccountIdentificationSchema).and({ type: "'seLocal'" })),
      ).or(type(SGLocalAccountIdentificationSchema).and({ type: "'sgLocal'" })),
    ).or(type(UKLocalAccountIdentificationSchema).and({ type: "'ukLocal'" })),
  )
    .or(type(USLocalAccountIdentificationSchema).and({ type: "'usLocal'" }))
    .describe('Identification of the bank account.'),
  'accountType?': type('string').describe('The type of bank account.'),
  'bankName?': type('string').describe(
    'The name of the banking institution where the bank account is held.',
  ),
  'countryCode?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
  ),
  'trustedSource?': type('boolean').describe(
    'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
  ),
  '+': 'reject',
})

export type BankAccountInfo = typeof BankAccountInfoSchema.infer

export const BirthDataSchema = type({
  'dateOfBirth?': type('string').describe("The individual's date of birth, in YYYY-MM-DD format."),
  '+': 'reject',
})

export type BirthData = typeof BirthDataSchema.infer

export const CapabilityProblemEntityRecursiveSchema = type({
  'documents?': type('string[]').describe(
    'List of document IDs corresponding to the verification errors from capabilities.',
  ),
  'id?': 'string',
  'type?': "'BankAccount' | 'Document' | 'LegalEntity' | 'product'",
  '+': 'reject',
})

export type CapabilityProblemEntityRecursive = typeof CapabilityProblemEntityRecursiveSchema.infer

export const CapabilityProblemEntitySchema = type({
  'documents?': type('string[]').describe(
    'List of document IDs corresponding to the verification errors from capabilities.',
  ),
  'id?': 'string',
  'owner?': CapabilityProblemEntityRecursiveSchema,
  'type?': "'BankAccount' | 'Document' | 'LegalEntity' | 'product'",
  '+': 'reject',
})

export type CapabilityProblemEntity = typeof CapabilityProblemEntitySchema.infer

export const RemediatingActionSchema = type({
  'code?': 'string',
  'message?': 'string',
  '+': 'reject',
})

export type RemediatingAction = typeof RemediatingActionSchema.infer

export const VerificationErrorRecursiveSchema = type({
  'capabilities?': type(
    type.enumerated(
      'acceptExternalFunding',
      'acceptPspFunding',
      'acceptTransactionInRestrictedCountries',
      'acceptTransactionInRestrictedCountriesCommercial',
      'acceptTransactionInRestrictedCountriesConsumer',
      'acceptTransactionInRestrictedIndustries',
      'acceptTransactionInRestrictedIndustriesCommercial',
      'acceptTransactionInRestrictedIndustriesConsumer',
      'acquiring',
      'atmWithdrawal',
      'atmWithdrawalCommercial',
      'atmWithdrawalConsumer',
      'atmWithdrawalInRestrictedCountries',
      'atmWithdrawalInRestrictedCountriesCommercial',
      'atmWithdrawalInRestrictedCountriesConsumer',
      'authorisedPaymentInstrumentUser',
      'getGrantOffers',
      'issueBankAccount',
      'issueCard',
      'issueCardCommercial',
      'issueCardConsumer',
      'issueChargeCard',
      'issueChargeCardCommercial',
      'issueCreditLimit',
      'localAcceptance',
      'payout',
      'payoutToTransferInstrument',
      'processing',
      'receiveFromBalanceAccount',
      'receiveFromPlatformPayments',
      'receiveFromThirdParty',
      'receiveFromTransferInstrument',
      'receiveGrants',
      'receivePayments',
      'sendToBalanceAccount',
      'sendToThirdParty',
      'sendToTransferInstrument',
      'thirdPartyFunding',
      'useCard',
      'useCardCommercial',
      'useCardConsumer',
      'useCardInRestrictedCountries',
      'useCardInRestrictedCountriesCommercial',
      'useCardInRestrictedCountriesConsumer',
      'useCardInRestrictedIndustries',
      'useCardInRestrictedIndustriesCommercial',
      'useCardInRestrictedIndustriesConsumer',
      'useChargeCard',
      'useChargeCardCommercial',
      'withdrawFromAtm',
      'withdrawFromAtmCommercial',
      'withdrawFromAtmConsumer',
      'withdrawFromAtmInRestrictedCountries',
      'withdrawFromAtmInRestrictedCountriesCommercial',
      'withdrawFromAtmInRestrictedCountriesConsumer',
    ),
  )
    .array()
    .describe(
      'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
    ),
  'code?': type('string').describe('The general error code.'),
  'message?': type('string').describe('The general error message.'),
  'type?': type(
    "'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus' | 'rejected'",
  ).describe(
    'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
  ),
  'remediatingActions?': type(RemediatingActionSchema)
    .array()
    .describe('An object containing possible solutions to fix a verification error.'),
  '+': 'reject',
})

export type VerificationErrorRecursive = typeof VerificationErrorRecursiveSchema.infer

export const VerificationErrorSchema = type({
  'capabilities?': type(
    type.enumerated(
      'acceptExternalFunding',
      'acceptPspFunding',
      'acceptTransactionInRestrictedCountries',
      'acceptTransactionInRestrictedCountriesCommercial',
      'acceptTransactionInRestrictedCountriesConsumer',
      'acceptTransactionInRestrictedIndustries',
      'acceptTransactionInRestrictedIndustriesCommercial',
      'acceptTransactionInRestrictedIndustriesConsumer',
      'acquiring',
      'atmWithdrawal',
      'atmWithdrawalCommercial',
      'atmWithdrawalConsumer',
      'atmWithdrawalInRestrictedCountries',
      'atmWithdrawalInRestrictedCountriesCommercial',
      'atmWithdrawalInRestrictedCountriesConsumer',
      'authorisedPaymentInstrumentUser',
      'getGrantOffers',
      'issueBankAccount',
      'issueCard',
      'issueCardCommercial',
      'issueCardConsumer',
      'issueChargeCard',
      'issueChargeCardCommercial',
      'issueCreditLimit',
      'localAcceptance',
      'payout',
      'payoutToTransferInstrument',
      'processing',
      'receiveFromBalanceAccount',
      'receiveFromPlatformPayments',
      'receiveFromThirdParty',
      'receiveFromTransferInstrument',
      'receiveGrants',
      'receivePayments',
      'sendToBalanceAccount',
      'sendToThirdParty',
      'sendToTransferInstrument',
      'thirdPartyFunding',
      'useCard',
      'useCardCommercial',
      'useCardConsumer',
      'useCardInRestrictedCountries',
      'useCardInRestrictedCountriesCommercial',
      'useCardInRestrictedCountriesConsumer',
      'useCardInRestrictedIndustries',
      'useCardInRestrictedIndustriesCommercial',
      'useCardInRestrictedIndustriesConsumer',
      'useChargeCard',
      'useChargeCardCommercial',
      'withdrawFromAtm',
      'withdrawFromAtmCommercial',
      'withdrawFromAtmConsumer',
      'withdrawFromAtmInRestrictedCountries',
      'withdrawFromAtmInRestrictedCountriesCommercial',
      'withdrawFromAtmInRestrictedCountriesConsumer',
    ),
  )
    .array()
    .describe(
      'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
    ),
  'code?': type('string').describe('The general error code.'),
  'message?': type('string').describe('The general error message.'),
  'remediatingActions?': type(RemediatingActionSchema)
    .array()
    .describe('An object containing possible solutions to fix a verification error.'),
  'subErrors?': type(VerificationErrorRecursiveSchema)
    .array()
    .describe(
      'An array containing more granular information about the cause of the verification error.',
    ),
  'type?': type(
    "'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus' | 'rejected'",
  ).describe(
    'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
  ),
  '+': 'reject',
})

export type VerificationError = typeof VerificationErrorSchema.infer

export const CapabilityProblemSchema = type({
  'entity?': CapabilityProblemEntitySchema,
  'verificationErrors?': type(VerificationErrorSchema).array(),
  '+': 'reject',
})

export type CapabilityProblem = typeof CapabilityProblemSchema.infer

export const FinancierSchema = type({
  amount: AmountSchema.describe('The amount of the funds the financier provided.'),
  firstName: type('string').describe("The financier's first name."),
  lastName: type('string').describe("The financier's last name."),
  location: type('string').describe(
    'The city and country/region where the financier is currently located. For example: Chicago, USA',
  ),
  '+': 'reject',
})

export type Financier = typeof FinancierSchema.infer

export const SourceOfFundsSchema = type({
  adyenProcessedFunds: type('boolean').describe(
    'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
  ),
  'amount?': AmountSchema.describe(
    'Required if `type` is **business**, **assetSale**, **gamblingWinnings** or **inheritance**.\n\nFor `type` **business**, provide the annual turn over of the business. For `type` **assetSale**, **gamblingWinnings** or **inheritance**, provide the amount of the funds.',
  ),
  'assetMonthsHeld?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
  ),
  'cryptocurrencyExchange?': type('string').describe(
    'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
  ),
  'dateOfFundsReceived?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
  ),
  'dateOfSourceEvent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
  ),
  'description?': type('string').describe(
    'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
  ),
  'financiers?': type(FinancierSchema)
    .array()
    .describe('Required if `type` is **thirdPartyFunding**. Information about the financiers.'),
  'originatorLegalEntityId?': type('string').describe(
    'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
  ),
  'purpose?': type('string').describe(
    'Required if `type` is **donations**. The reason for receiving the funds.',
  ),
  'relationship?': type('string').describe(
    'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
  ),
  'type?': type(
    "'business' | 'employment' | 'donations' | 'inheritance' | 'financialAid' | 'rentalIncome' | 'dividendIncome' | 'royaltyIncome' | 'thirdPartyFunding' | 'pensionIncome' | 'insuranceSettlement' | 'cryptocurrencyIncome' | 'assetSale' | 'loans' | 'gamblingWinnings'",
  ).describe(
    'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
  ),
  'website?': type('string').describe(
    'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
  ),
  '+': 'reject',
})

export type SourceOfFunds = typeof SourceOfFundsSchema.infer

export const WebDataSchema = type({
  'webAddress?': type('string').describe('The URL of the website or the app store URL.'),
  'webAddressId?': type('string').describe('The unique identifier of the web address.'),
  '+': 'reject',
})

export type WebData = typeof WebDataSchema.infer

export const WebDataExemptionSchema = type({
  'reason?': type("'noOnlinePresence' | 'notCollectedDuringOnboarding'").describe(
    'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
  ),
  '+': 'reject',
})

export type WebDataExemption = typeof WebDataExemptionSchema.infer

export const BusinessLineSchema = type({
  id: type('string').describe('The unique identifier of the business line.'),
  industryCode: type('string').describe(
    'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
  ),
  'industryCodeDescription?': type('string').describe('The description of the industry code.'),
  legalEntityId: type('string').describe(
    'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
  ),
  'problems?': type(CapabilityProblemSchema)
    .array()
    .describe('The verification errors related to capabilities for this supporting entity.'),
  'salesChannels?': type('string[]').describe(
    'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
  ),
  service: type("'paymentProcessing' | 'issuing' | 'banking'").describe(
    'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
  ),
  'sourceOfFunds?': SourceOfFundsSchema.describe(
    "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
  ),
  'webData?': type(WebDataSchema)
    .array()
    .describe(
      "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
    ),
  'webDataExemption?': WebDataExemptionSchema.describe(
    'The reason why the web data is not provided.',
  ),
  '+': 'reject',
})

export type BusinessLine = typeof BusinessLineSchema.infer

export const BusinessLineInfoSchema = type({
  industryCode: type('string').describe(
    'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
  ),
  'industryCodeDescription?': type('string').describe('The description of the industry code.'),
  legalEntityId: type('string').describe(
    'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
  ),
  'salesChannels?': type('string[]').describe(
    'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
  ),
  service: type("'paymentProcessing' | 'issuing' | 'banking'").describe(
    'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
  ),
  'sourceOfFunds?': SourceOfFundsSchema.describe(
    "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
  ),
  'webData?': type(WebDataSchema)
    .array()
    .describe(
      "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
    ),
  'webDataExemption?': WebDataExemptionSchema.describe(
    'The reason why the web data is not provided.',
  ),
  '+': 'reject',
})

export type BusinessLineInfo = typeof BusinessLineInfoSchema.infer

export const BusinessLineInfoUpdateSchema = type({
  'industryCode?': type('string').describe(
    'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
  ),
  'industryCodeDescription?': type('string').describe('The description of the industry code.'),
  'salesChannels?': type('string[]').describe(
    'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
  ),
  'sourceOfFunds?': SourceOfFundsSchema.describe(
    "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
  ),
  'webData?': type(WebDataSchema)
    .array()
    .describe(
      "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
    ),
  'webDataExemption?': WebDataExemptionSchema.describe(
    'The reason why the web data is not provided.',
  ),
  '+': 'reject',
})

export type BusinessLineInfoUpdate = typeof BusinessLineInfoUpdateSchema.infer

export const BusinessLinesSchema = type({
  businessLines: type(BusinessLineSchema).array().describe('List of business lines.'),
  '+': 'reject',
})

export type BusinessLines = typeof BusinessLinesSchema.infer

export const CalculatePciStatusRequestSchema = type({
  'additionalSalesChannels?': type("'eCommerce' | 'ecomMoto' | 'pos' | 'posMoto'")
    .array()
    .describe(
      'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
    ),
  '+': 'reject',
})

export type CalculatePciStatusRequest = typeof CalculatePciStatusRequestSchema.infer

export const CalculatePciStatusResponseSchema = type({
  'signingRequired?': type('boolean').describe(
    'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
  ),
  '+': 'reject',
})

export type CalculatePciStatusResponse = typeof CalculatePciStatusResponseSchema.infer

export const CalculateTermsOfServiceStatusResponseSchema = type({
  'termsOfServiceTypes?': type(
    "'adyenAccount' | 'adyenCapital' | 'adyenCapitalCashAdvance' | 'adyenCard' | 'adyenChargeCard' | 'adyenForPlatformsAdvanced' | 'adyenForPlatformsManage' | 'adyenFranchisee' | 'adyenIssuing' | 'adyenPccr' | 'directDebit' | 'kycOnInvite'",
  )
    .array()
    .describe(
      'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
    ),
  '+': 'reject',
})

export type CalculateTermsOfServiceStatusResponse =
  typeof CalculateTermsOfServiceStatusResponseSchema.infer

export const CapabilitySettingsSchema = type({
  'amountPerIndustry?': type({ '[string]': AmountSchema }).describe(
    'The maximum amount a card holder can spend per industry.',
  ),
  'authorizedCardUsers?': type('boolean').describe(
    'The number of card holders who can use the card.',
  ),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'")
    .array()
    .describe('The funding source of the card, for example **debit**.'),
  'interval?': type("'daily' | 'monthly' | 'weekly'").describe(
    'The period when the rule conditions apply.',
  ),
  'maxAmount?': AmountSchema.describe('The maximum amount a card holder can withdraw per day.'),
  '+': 'reject',
})

export type CapabilitySettings = typeof CapabilitySettingsSchema.infer

export const CheckTaxElectronicDeliveryConsentResponseSchema = type({
  'US1099k?': type('boolean').describe('Consent to electronically deliver tax form US1099-K.'),
  '+': 'reject',
})

export type CheckTaxElectronicDeliveryConsentResponse =
  typeof CheckTaxElectronicDeliveryConsentResponseSchema.infer

export const DataReviewConfirmationResponseSchema = type({
  'dataReviewedAt?': type('string').describe('Date when data review was confirmed.'),
  '+': 'reject',
})

export type DataReviewConfirmationResponse = typeof DataReviewConfirmationResponseSchema.infer

export const OwnerEntitySchema = type({
  id: type('string').describe(
    'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
  ),
  type: type('string').describe(
    'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
  ),
  '+': 'reject',
})

export type OwnerEntity = typeof OwnerEntitySchema.infer

export const DocumentSchema = type({
  'attachment?': AttachmentSchema.describe('Object that contains the document.'),
  'attachments?': type(AttachmentSchema)
    .array()
    .describe(
      'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
    ),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the document.'),
  description: type('string').describe('Your description for the document.'),
  'expiryDate?': type('string').describe('The expiry date of the document, in YYYY-MM-DD format.'),
  'fileName?': type('string').describe('The filename of the document.'),
  'id?': type('string').describe('The unique identifier of the document.'),
  'issuerCountry?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
  ),
  'issuerState?': type('string').describe(
    'The state or province where the document was issued (AU only).',
  ),
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The modification date of the document.'),
  'number?': type('string').describe('The number in the document.'),
  'owner?': OwnerEntitySchema.describe(
    'Contains information about the resource that owns the document.',
  ),
  type: type
    .enumerated(
      'bankStatement',
      'driversLicense',
      'identityCard',
      'nationalIdNumber',
      'passport',
      'proofOfAddress',
      'proofOfNationalIdNumber',
      'proofOfResidency',
      'registrationDocument',
      'vatDocument',
      'proofOfOrganizationTaxInfo',
      'proofOfIndividualTaxId',
      'proofOfOwnership',
      'proofOfSignatory',
      'liveSelfie',
      'proofOfIndustry',
      'constitutionalDocument',
      'proofOfFundingOrWealthSource',
      'proofOfRelationship',
      'proofOfDirector',
    )
    .describe(
      'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
    ),
  '+': 'reject',
})

export type Document = typeof DocumentSchema.infer

export const DocumentPageSchema = type({
  'pageName?': 'string',
  'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': "'BACK' | 'FRONT' | 'UNDEFINED'",
  '+': 'reject',
})

export type DocumentPage = typeof DocumentPageSchema.infer

export const DocumentReferenceSchema = type({
  'active?': type('boolean').describe(
    'Identifies whether the document is active and used for checks.',
  ),
  'description?': type('string').describe('Your description for the document.'),
  'fileName?': type('string').describe('Document name.'),
  'id?': type('string').describe('The unique identifier of the resource.'),
  'modificationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The modification date of the document.'),
  'pages?': type(DocumentPageSchema).array().describe('List of document pages'),
  'type?': type('string').describe(
    'Type of document, used when providing an ID number or uploading a document.',
  ),
  '+': 'reject',
})

export type DocumentReference = typeof DocumentReferenceSchema.infer

export const EntityReferenceSchema = type({
  'id?': type('string').describe('The unique identifier of the resource.'),
  '+': 'reject',
})

export type EntityReference = typeof EntityReferenceSchema.infer

export const FinancialReportSchema = type({
  'annualTurnover?': type('string').describe('The annual turnover of the business.'),
  'balanceSheetTotal?': type('string').describe('The balance sheet total of the business.'),
  'currencyOfFinancialData?': type('string').describe('The currency used for the financial data.'),
  'dateOfFinancialData?': type('string').describe(
    'The date the financial data were provided, in YYYY-MM-DD format.',
  ),
  'employeeCount?': type('string').describe('The number of employees of the business.'),
  'netAssets?': type('string').describe('The net assets of the business.'),
  '+': 'reject',
})

export type FinancialReport = typeof FinancialReportSchema.infer

export const GeneratePciDescriptionRequestSchema = type({
  'additionalSalesChannels?': type("'eCommerce' | 'ecomMoto' | 'pos' | 'posMoto'")
    .array()
    .describe(
      'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
    ),
  'language?': type('string').describe(
    'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
  ),
  '+': 'reject',
})

export type GeneratePciDescriptionRequest = typeof GeneratePciDescriptionRequestSchema.infer

export const GeneratePciDescriptionResponseSchema = type({
  'content?': type('string').describe('The generated questionnaires in a base64 encoded format.'),
  'language?': type('string').describe(
    'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
  ),
  'pciTemplateReferences?': type('string[]').describe(
    'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
  ),
  '+': 'reject',
})

export type GeneratePciDescriptionResponse = typeof GeneratePciDescriptionResponseSchema.infer

export const GetAcceptedTermsOfServiceDocumentResponseSchema = type({
  'document?': type('string').describe(
    'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
  ),
  'id?': type('string').describe('The unique identifier of the legal entity.'),
  'termsOfServiceAcceptanceReference?': type('string').describe(
    'An Adyen-generated reference for the accepted Terms of Service.',
  ),
  'termsOfServiceDocumentFormat?': type("'JSON' | 'PDF' | 'TXT'").describe(
    'The format of the Terms of Service document.',
  ),
  '+': 'reject',
})

export type GetAcceptedTermsOfServiceDocumentResponse =
  typeof GetAcceptedTermsOfServiceDocumentResponseSchema.infer

export const PciDocumentInfoSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
  ),
  'id?': type('string').describe('The unique identifier of the signed questionnaire.'),
  'validUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
  ),
  '+': 'reject',
})

export type PciDocumentInfo = typeof PciDocumentInfoSchema.infer

export const GetPciQuestionnaireInfosResponseSchema = type({
  'data?': type(PciDocumentInfoSchema)
    .array()
    .describe('Information about the signed PCI questionnaires.'),
  '+': 'reject',
})

export type GetPciQuestionnaireInfosResponse = typeof GetPciQuestionnaireInfosResponseSchema.infer

export const GetPciQuestionnaireResponseSchema = type({
  'content?': type('string').describe('The generated questionnaire in a base64 encoded format.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
  ),
  'id?': type('string').describe('The unique identifier of the signed questionnaire.'),
  'validUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
  ),
  '+': 'reject',
})

export type GetPciQuestionnaireResponse = typeof GetPciQuestionnaireResponseSchema.infer

export const TermsOfServiceAcceptanceInfoSchema = type({
  'acceptedBy?': type('string').describe(
    'The unique identifier of the user that accepted the Terms of Service.',
  ),
  'acceptedFor?': type('string').describe(
    'The unique identifier of the legal entity for which the Terms of Service are accepted.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
  ),
  'id?': type('string').describe('An Adyen-generated reference for the accepted Terms of Service.'),
  'type?': type(
    "'adyenAccount' | 'adyenCapital' | 'adyenCapitalCashAdvance' | 'adyenCard' | 'adyenChargeCard' | 'adyenForPlatformsAdvanced' | 'adyenForPlatformsManage' | 'adyenFranchisee' | 'adyenIssuing' | 'adyenPccr' | 'directDebit' | 'kycOnInvite'",
  ).describe(
    'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
  ),
  'validTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
  ),
  '+': 'reject',
})

export type TermsOfServiceAcceptanceInfo = typeof TermsOfServiceAcceptanceInfoSchema.infer

export const GetTermsOfServiceAcceptanceInfosResponseSchema = type({
  'data?': type(TermsOfServiceAcceptanceInfoSchema)
    .array()
    .describe('The Terms of Service acceptance information.'),
  '+': 'reject',
})

export type GetTermsOfServiceAcceptanceInfosResponse =
  typeof GetTermsOfServiceAcceptanceInfosResponseSchema.infer

export const GetTermsOfServiceDocumentRequestSchema = type({
  language: type('string').describe(
    'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
  ),
  'termsOfServiceDocumentFormat?': type('string').describe(
    'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
  ),
  type: type(
    "'adyenAccount' | 'adyenCapital' | 'adyenCapitalCashAdvance' | 'adyenCard' | 'adyenChargeCard' | 'adyenForPlatformsAdvanced' | 'adyenForPlatformsManage' | 'adyenFranchisee' | 'adyenIssuing' | 'adyenPccr' | 'directDebit' | 'kycOnInvite'",
  ).describe(
    'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
  ),
  '+': 'reject',
})

export type GetTermsOfServiceDocumentRequest = typeof GetTermsOfServiceDocumentRequestSchema.infer

export const GetTermsOfServiceDocumentResponseSchema = type({
  'document?': type('string').describe('The Terms of Service document in Base64-encoded format.'),
  'id?': type('string').describe('The unique identifier of the legal entity.'),
  'language?': type('string').describe(
    'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
  ),
  'termsOfServiceDocumentFormat?': type('string').describe(
    'The format of the Terms of Service document.',
  ),
  'termsOfServiceDocumentId?': type('string').describe(
    'The unique identifier of the Terms of Service document.',
  ),
  'type?': type(
    "'adyenAccount' | 'adyenCapital' | 'adyenCapitalCashAdvance' | 'adyenCard' | 'adyenChargeCard' | 'adyenForPlatformsAdvanced' | 'adyenForPlatformsManage' | 'adyenFranchisee' | 'adyenIssuing' | 'adyenPccr' | 'directDebit' | 'kycOnInvite'",
  ).describe(
    'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
  ),
  '+': 'reject',
})

export type GetTermsOfServiceDocumentResponse = typeof GetTermsOfServiceDocumentResponseSchema.infer

export const IdentificationDataSchema = type({
  'cardNumber?': type('string').describe(
    'The card number of the document that was issued (AU only).',
  ),
  'expiryDate?': type('string').describe('The expiry date of the document, in YYYY-MM-DD format.'),
  'issuerCountry?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
  ),
  'issuerState?': type('string').describe(
    'The state or province where the document was issued (AU only).',
  ),
  'nationalIdExempt?': type('boolean').describe(
    'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
  ),
  'number?': type('string').describe('The number in the document.'),
  type: type("'nationalIdNumber' | 'passport' | 'driversLicense' | 'identityCard'").describe(
    'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
  ),
  '+': 'reject',
})

export type IdentificationData = typeof IdentificationDataSchema.infer

export const NameSchema = type({
  firstName: type('string').describe(
    "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
  ),
  'infix?': type('string').describe(
    "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
  ),
  lastName: type('string').describe(
    "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
  ),
  '+': 'reject',
})

export type Name = typeof NameSchema.infer

export const PhoneNumberSchema = type({
  number: type('string').describe(
    'The full phone number, including the country code. For example, **+3112345678**.',
  ),
  'phoneCountryCode?': type('string').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
  ),
  'type?': type('string').describe(
    'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
  ),
  '+': 'reject',
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const SupportSchema = type({
  'email?': type('string').describe(
    'The support email address of the legal entity. Required if you have a platform setup.',
  ),
  'phone?': PhoneNumberSchema.describe(
    'The support phone number of the legal entity. Required if you have a platform setup.',
  ),
  '+': 'reject',
})

export type Support = typeof SupportSchema.infer

export const TaxInformationSchema = type({
  'country?': type('string')
    .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
    .describe(
      'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    ),
  'number?': type('string').describe('The tax ID number (TIN) of the organization or individual.'),
  'numberAbsent?': type('boolean').describe(
    'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
  ),
  'type?': type('string').describe(
    'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
  ),
  '+': 'reject',
})

export type TaxInformation = typeof TaxInformationSchema.infer

export const IndividualSchema = type({
  'birthData?': BirthDataSchema.describe("The individual's birth information."),
  'email?': type('string').describe('The email address of the legal entity.'),
  'identificationData?': IdentificationDataSchema.describe(
    "Information about the individual's identification document.",
  ),
  name: NameSchema.describe(
    "The individual's name. The combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly **-**, **—**, **.**, **/** are allowed as special characters.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
  ),
  'nationality?': type('string').describe("The individual's nationality."),
  'phone?': PhoneNumberSchema.describe('The phone number of the legal entity.'),
  residentialAddress: AddressSchema.describe(
    'The residential address of the individual. Individuals cannot use a PO box as their residential address.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'support?': SupportSchema.describe(
    'Support information for the legal entity. Required if you have a platform setup.',
  ),
  'taxInformation?': type(TaxInformationSchema)
    .array()
    .describe('The tax information of the individual.'),
  'webData?': WebDataSchema.describe('The website and app URL of the legal entity.'),
  '+': 'reject',
})

export type Individual = typeof IndividualSchema.infer

export const SupportingEntityCapabilitySchema = type({
  'allowed?': type('boolean').describe(
    'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
  ),
  'id?': type('string').describe('Supporting entity reference '),
  'requested?': type('boolean').describe(
    'Indicates whether the supporting entity capability is requested. ',
  ),
  'verificationStatus?': type('string').describe(
    'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
  ),
  '+': 'reject',
})

export type SupportingEntityCapability = typeof SupportingEntityCapabilitySchema.infer

export const LegalEntityCapabilitySchema = type({
  'allowed?': type('boolean').describe(
    'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
  ),
  'allowedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'allowedSettings?': CapabilitySettingsSchema.describe(
    'The settings that are allowed for the legal entity.',
  ),
  'requested?': type('boolean').describe(
    'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
  ),
  'requestedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'requestedSettings?': CapabilitySettingsSchema.describe(
    'The settings that are requested for the legal entity.',
  ),
  'transferInstruments?': type(SupportingEntityCapabilitySchema)
    .array()
    .describe('The capability status of transfer instruments associated with the legal entity.'),
  'verificationStatus?': type('string').describe(
    'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
  ),
  '+': 'reject',
})

export type LegalEntityCapability = typeof LegalEntityCapabilitySchema.infer

export const LegalEntityAssociationSchema = type({
  'associatorId?': type('string').describe(
    'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
  ),
  'entityType?': type('string').describe(
    'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
  ),
  'jobTitle?': type('string').describe(
    "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
  ),
  legalEntityId: type('string').describe(
    'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
  ),
  'name?': type('string').describe(
    'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
  ),
  'nominee?': type('boolean').describe(
    'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
  ),
  'relationship?': type('string').describe(
    "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
  ),
  'settlorExemptionReason?': type('string[]').describe(
    'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
  ),
  type: type
    .enumerated(
      'definedBeneficiary',
      'director',
      'immediateParentCompany',
      'legalRepresentative',
      'pciSignatory',
      'protector',
      'secondaryPartner',
      'secondaryTrustee',
      'settlor',
      'signatory',
      'soleProprietorship',
      'trust',
      'trustOwnership',
      'uboThroughControl',
      'uboThroughOwnership',
      'ultimateParentCompany',
      'undefinedBeneficiary',
      'unincorporatedPartnership',
    )
    .describe(
      'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
    ),
  '+': 'reject',
})

export type LegalEntityAssociation = typeof LegalEntityAssociationSchema.infer

export const StockDataSchema = type({
  'marketIdentifier?': type('string').describe(
    "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
  ),
  'stockNumber?': type('string').describe(
    'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
  ),
  'tickerSymbol?': type('string').describe('The stock ticker symbol.'),
  '+': 'reject',
})

export type StockData = typeof StockDataSchema.infer

export const TaxReportingClassificationSchema = type({
  'businessType?': type(
    "'other' | 'listedPublicCompany' | 'subsidiaryOfListedPublicCompany' | 'governmentalOrganization' | 'internationalOrganization' | 'financialInstitution'",
  ).describe(
    "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
  ),
  'financialInstitutionNumber?': type('string').describe(
    'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
  ),
  'mainSourceOfIncome?': type(
    "'businessOperation' | 'realEstateSales' | 'investmentInterestOrRoyalty' | 'propertyRental' | 'other'",
  ).describe(
    "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
  ),
  'type?': type(
    "'nonFinancialNonReportable' | 'financialNonReportable' | 'nonFinancialActive' | 'nonFinancialPassive'",
  ).describe(
    'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
  ),
  '+': 'reject',
})

export type TaxReportingClassification = typeof TaxReportingClassificationSchema.infer

export const OrganizationSchema = type({
  'countryOfGoverningLaw?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
  ),
  'dateOfIncorporation?': type('string').describe(
    'The date when the organization was incorporated in YYYY-MM-DD format.',
  ),
  'dateOfInitiationOfLegalProceeding?': type('string').describe(
    'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
  ),
  'description?': type('string').describe('Your description for the organization.'),
  'doingBusinessAs?': type('string').describe(
    "The organization's trading name, if different from the registered legal name.",
  ),
  'doingBusinessAsAbsent?': type('boolean | null').describe(
    'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
  ),
  'economicSector?': type('string').describe(
    'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
  ),
  'email?': type('string').describe('The email address of the legal entity.'),
  'financialReports?': type(FinancialReportSchema)
    .array()
    .describe('The financial report information of the organization.'),
  'globalLegalEntityIdentifier?': type('string').describe(
    'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
  ),
  'headOfficeIndicator?': type('boolean').describe(
    "Indicates that the registered business address is also the company's headquarters.",
  ),
  'institutionalSector?': type
    .enumerated(
      'nonFinancialCorporation',
      'centralBank',
      'creditInstitutions',
      'depositTakingCorporations',
      'moneyMarketFunds',
      'nonMMFInvestmentFunds',
      'financialVehicleCorporation',
      'otherFinancialIntermediaries',
      'financialAuxiliaries',
      'captiveFinancialInstitutionsAndMoneyLenders',
      'insuranceCorporations',
      'pensionFunds',
      'centralGovernment',
      'stateGovernment',
      'localGovernment',
      'socialSecurityFunds',
      'nonProfitInstitutionsServingHouseholds',
    )
    .describe('The institutional sector the organization operates within.'),
  'legalForm?': type('string').describe(
    'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
  ),
  legalName: type('string').describe(
    "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
  ),
  'phone?': PhoneNumberSchema.describe('The phone number of the legal entity.'),
  'principalPlaceOfBusiness?': AddressSchema.describe(
    'The address where the organization operates from. Provide this if the principal place of business is different from the `registeredAddress`.',
  ),
  registeredAddress: AddressSchema.describe(
    'The address of the organization registered at their registrar (such as the Chamber of Commerce). If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'registrationNumber?': type('string').describe("The organization's registration number."),
  'registrationNumberAbsent?': type('boolean | null').describe(
    'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
  ),
  'residentialAddressIndicator?': type('boolean | null').describe(
    'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
  ),
  'statusOfLegalProceeding?': type(
    "'noLegalActionsTaken' | 'underJudicialAdministration' | 'bankruptcyInsolvency' | 'otherLegalMeasures'",
  ).describe(
    'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
  ),
  'stockData?': StockDataSchema.describe(
    "Information about the organization's publicly traded stock. Provide this object only if `type` is **listedPublicCompany**.",
  ),
  'support?': SupportSchema.describe(
    'Support information for the legal entity. Required if you have a platform setup.',
  ),
  'taxInformation?': type(TaxInformationSchema)
    .array()
    .describe('The tax information of the organization.'),
  'taxReportingClassification?': TaxReportingClassificationSchema.describe(
    'The tax reporting classification (FATCA/CRS self-certification) of the organization. Not required if your organization is US-based and requests business bank account capabilities.',
  ),
  'type?': type(
    "'associationIncorporated' | 'governmentalOrganization' | 'listedPublicCompany' | 'nonProfit' | 'partnershipIncorporated' | 'privateCompany'",
  ).describe(
    'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
  ),
  'vatAbsenceReason?': type("'industryExemption' | 'belowTaxThreshold'").describe(
    'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
  ),
  'vatNumber?': type('string').describe("The organization's VAT number."),
  'webData?': WebDataSchema.describe('The website and app URL of the legal entity.'),
  '+': 'reject',
})

export type Organization = typeof OrganizationSchema.infer

export const SoleProprietorshipSchema = type({
  'countryOfGoverningLaw?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
  ),
  'dateOfIncorporation?': type('string').describe(
    'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
  ),
  'doingBusinessAs?': type('string').describe('The registered name, if different from the `name`.'),
  'doingBusinessAsAbsent?': type('boolean | null').describe(
    'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
  ),
  'financialReports?': type(FinancialReportSchema)
    .array()
    .describe('The information from the financial report of the sole proprietorship.'),
  name: type('string').describe(
    'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'principalPlaceOfBusiness?': AddressSchema.describe(
    'The business address. Required if the principal place of business is different from the `registeredAddress`.',
  ),
  registeredAddress: AddressSchema.describe(
    'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'registrationNumber?': type('string').describe('The registration number.'),
  'residentialAddressIndicator?': type('boolean | null').describe(
    'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
  ),
  'taxAbsent?': type('boolean | null').describe('The tax information is absent.'),
  'taxInformation?': type(TaxInformationSchema)
    .array()
    .describe('The tax information of the entity.'),
  'vatAbsenceReason?': type("'industryExemption' | 'belowTaxThreshold'").describe(
    'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
  ),
  'vatNumber?': type('string').describe('The VAT number.'),
  '+': 'reject',
})

export type SoleProprietorship = typeof SoleProprietorshipSchema.infer

export const TransferInstrumentReferenceSchema = type({
  accountIdentifier: type('string').describe('The masked IBAN or bank account number.'),
  id: type('string').describe('The unique identifier of the resource.'),
  'realLastFour?': type('string').describe(
    'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
  ),
  'trustedSource?': type('boolean').describe(
    'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
  ),
  '+': 'reject',
})

export type TransferInstrumentReference = typeof TransferInstrumentReferenceSchema.infer

export const UndefinedBeneficiarySchema = type({
  'description?': type('string').describe('The details of the undefined beneficiary.'),
  'reference?': type('string').describe('The reference of the undefined beneficiary.'),
  '+': 'reject',
})

export type UndefinedBeneficiary = typeof UndefinedBeneficiarySchema.infer

export const TrustSchema = type({
  countryOfGoverningLaw: type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
  ),
  'dateOfIncorporation?': type('string').describe(
    'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
  ),
  'description?': type('string').describe(
    'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
  ),
  'doingBusinessAs?': type('string').describe('The registered name, if different from the `name`.'),
  'doingBusinessAsAbsent?': type('boolean | null').describe(
    'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
  ),
  name: type('string').describe(
    'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'principalPlaceOfBusiness?': AddressSchema.describe(
    'The business address. Required if the principal place of business is different from the `registeredAddress`.',
  ),
  registeredAddress: AddressSchema.describe(
    'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'registrationNumber?': type('string').describe('The registration number.'),
  'residentialAddressIndicator?': type('boolean | null').describe(
    'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
  ),
  'taxInformation?': type(TaxInformationSchema)
    .array()
    .describe('The tax information of the entity.'),
  type: type
    .enumerated(
      'businessTrust',
      'cashManagementTrust',
      'charitableTrust',
      'corporateUnitTrust',
      'deceasedEstate',
      'discretionaryTrust',
      'discretionaryInvestmentTrust',
      'discretionaryServicesManagementTrust',
      'discretionaryTradingTrust',
      'familyTrust',
      'firstHomeSaverAccountsTrust',
      'fixedTrust',
      'fixedUnitTrust',
      'hybridTrust',
      'listedPublicUnitTrust',
      'otherTrust',
      'pooledSuperannuationTrust',
      'publicTradingTrust',
      'unlistedPublicUnitTrust',
    )
    .describe(
      'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
    ),
  'undefinedBeneficiaryInfo?': type(UndefinedBeneficiarySchema)
    .array()
    .describe('The undefined beneficiary information of the entity.'),
  'vatAbsenceReason?': type("'industryExemption' | 'belowTaxThreshold'").describe(
    'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
  ),
  'vatNumber?': type('string').describe('The VAT number.'),
  '+': 'reject',
})

export type Trust = typeof TrustSchema.infer

export const UnincorporatedPartnershipSchema = type({
  countryOfGoverningLaw: type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
  ),
  'dateOfIncorporation?': type('string').describe(
    'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
  ),
  'description?': type('string').describe('Short description about the Legal Arrangement.'),
  'doingBusinessAs?': type('string').describe('The registered name, if different from the `name`.'),
  'doingBusinessAsAbsent?': type('boolean | null').describe(
    'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
  ),
  name: type('string').describe(
    'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'principalPlaceOfBusiness?': AddressSchema.describe(
    'The business address. Required if the principal place of business is different from the `registeredAddress`.',
  ),
  registeredAddress: AddressSchema.describe(
    'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
  ),
  'registrationNumber?': type('string').describe('The registration number.'),
  'residentialAddressIndicator?': type('boolean | null').describe(
    'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
  ),
  'taxInformation?': type(TaxInformationSchema)
    .array()
    .describe('The tax information of the entity.'),
  'type?': type
    .enumerated(
      'limitedPartnership',
      'generalPartnership',
      'familyPartnership',
      'commercialPartnership',
      'publicPartnership',
      'otherPartnership',
      'gbr',
      'gmbh',
      'kgaa',
      'cv',
      'vof',
      'maatschap',
      'privateFundLimitedPartnership',
      'businessTrustEntity',
      'businessPartnership',
      'limitedLiabilityPartnership',
      'eg',
      'cooperative',
      'vos',
      'comunidadDeBienes',
      'herenciaYacente',
      'comunidadDePropietarios',
      'sep',
      'sca',
      'bt',
      'kkt',
      'scs',
      'snc',
    )
    .describe(
      'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
    ),
  'vatAbsenceReason?': type("'industryExemption' | 'belowTaxThreshold'").describe(
    'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
  ),
  'vatNumber?': type('string').describe('The VAT number.'),
  '+': 'reject',
})

export type UnincorporatedPartnership = typeof UnincorporatedPartnershipSchema.infer

export const VerificationDeadlineSchema = type({
  capabilities: type(
    type.enumerated(
      'acceptExternalFunding',
      'acceptPspFunding',
      'acceptTransactionInRestrictedCountries',
      'acceptTransactionInRestrictedCountriesCommercial',
      'acceptTransactionInRestrictedCountriesConsumer',
      'acceptTransactionInRestrictedIndustries',
      'acceptTransactionInRestrictedIndustriesCommercial',
      'acceptTransactionInRestrictedIndustriesConsumer',
      'acquiring',
      'atmWithdrawal',
      'atmWithdrawalCommercial',
      'atmWithdrawalConsumer',
      'atmWithdrawalInRestrictedCountries',
      'atmWithdrawalInRestrictedCountriesCommercial',
      'atmWithdrawalInRestrictedCountriesConsumer',
      'authorisedPaymentInstrumentUser',
      'getGrantOffers',
      'issueBankAccount',
      'issueCard',
      'issueCardCommercial',
      'issueCardConsumer',
      'issueChargeCard',
      'issueChargeCardCommercial',
      'issueCreditLimit',
      'localAcceptance',
      'payout',
      'payoutToTransferInstrument',
      'processing',
      'receiveFromBalanceAccount',
      'receiveFromPlatformPayments',
      'receiveFromThirdParty',
      'receiveFromTransferInstrument',
      'receiveGrants',
      'receivePayments',
      'sendToBalanceAccount',
      'sendToThirdParty',
      'sendToTransferInstrument',
      'thirdPartyFunding',
      'useCard',
      'useCardCommercial',
      'useCardConsumer',
      'useCardInRestrictedCountries',
      'useCardInRestrictedCountriesCommercial',
      'useCardInRestrictedCountriesConsumer',
      'useCardInRestrictedIndustries',
      'useCardInRestrictedIndustriesCommercial',
      'useCardInRestrictedIndustriesConsumer',
      'useChargeCard',
      'useChargeCardCommercial',
      'withdrawFromAtm',
      'withdrawFromAtmCommercial',
      'withdrawFromAtmConsumer',
      'withdrawFromAtmInRestrictedCountries',
      'withdrawFromAtmInRestrictedCountriesCommercial',
      'withdrawFromAtmInRestrictedCountriesConsumer',
    ),
  )
    .array()
    .describe(
      'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
    ),
  'entityIds?': type('string[]').describe(
    'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that verification is due by before capabilities are disallowed.'),
  '+': 'reject',
})

export type VerificationDeadline = typeof VerificationDeadlineSchema.infer

export const LegalEntitySchema = type({
  'capabilities?': type({ '[string]': LegalEntityCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'documentDetails?': type(DocumentReferenceSchema)
    .array()
    .describe('List of documents uploaded for the legal entity.'),
  'documents?': type(EntityReferenceSchema)
    .array()
    .describe('List of documents uploaded for the legal entity.'),
  'entityAssociations?': type(LegalEntityAssociationSchema)
    .array()
    .describe(
      'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
    ),
  id: type('string').describe('The unique identifier of the legal entity.'),
  'individual?': IndividualSchema.describe(
    'Information about the individual. Required if `type` is **individual**.',
  ),
  'organization?': OrganizationSchema.describe(
    'Information about the organization. Required if `type` is **organization**.',
  ),
  'problems?': type(CapabilityProblemSchema)
    .array()
    .describe('List of verification errors related to capabilities for the legal entity.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the legal entity, maximum 150 characters.'),
  'soleProprietorship?': SoleProprietorshipSchema.describe(
    'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
  ),
  'transferInstruments?': type(TransferInstrumentReferenceSchema)
    .array()
    .describe('List of transfer instruments that the legal entity owns.'),
  'trust?': TrustSchema.describe('Information about the trust. Required if `type` is **trust**.'),
  'type?': type(
    "'individual' | 'organization' | 'soleProprietorship' | 'trust' | 'unincorporatedPartnership'",
  ).describe(
    'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
  ),
  'unincorporatedPartnership?': UnincorporatedPartnershipSchema.describe(
    'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
  ),
  'verificationDeadlines?': type(VerificationDeadlineSchema)
    .array()
    .describe(
      'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
    ),
  'verificationPlan?': type('string').describe(
    'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
  ),
  '+': 'reject',
})

export type LegalEntity = typeof LegalEntitySchema.infer

export const LegalEntityInfoSchema = type({
  'capabilities?': type({ '[string]': LegalEntityCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'entityAssociations?': type(LegalEntityAssociationSchema)
    .array()
    .describe(
      'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
    ),
  'individual?': IndividualSchema.describe(
    'Information about the individual. Required if `type` is **individual**.',
  ),
  'organization?': OrganizationSchema.describe(
    'Information about the organization. Required if `type` is **organization**.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the legal entity, maximum 150 characters.'),
  'soleProprietorship?': SoleProprietorshipSchema.describe(
    'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
  ),
  'trust?': TrustSchema.describe('Information about the trust. Required if `type` is **trust**.'),
  'type?': type(
    "'individual' | 'organization' | 'soleProprietorship' | 'trust' | 'unincorporatedPartnership'",
  ).describe(
    'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
  ),
  'unincorporatedPartnership?': UnincorporatedPartnershipSchema.describe(
    'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
  ),
  'verificationPlan?': type('string').describe(
    'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
  ),
  '+': 'reject',
})

export type LegalEntityInfo = typeof LegalEntityInfoSchema.infer

export const LegalEntityInfoRequiredTypeSchema = type({
  'capabilities?': type({ '[string]': LegalEntityCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'entityAssociations?': type(LegalEntityAssociationSchema)
    .array()
    .describe(
      'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
    ),
  'individual?': IndividualSchema.describe(
    'Information about the individual. Required if `type` is **individual**.',
  ),
  'organization?': OrganizationSchema.describe(
    'Information about the organization. Required if `type` is **organization**.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the legal entity, maximum 150 characters.'),
  'soleProprietorship?': SoleProprietorshipSchema.describe(
    'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
  ),
  'trust?': TrustSchema.describe('Information about the trust. Required if `type` is **trust**.'),
  type: type(
    "'individual' | 'organization' | 'soleProprietorship' | 'trust' | 'unincorporatedPartnership'",
  ).describe(
    'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
  ),
  'unincorporatedPartnership?': UnincorporatedPartnershipSchema.describe(
    'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
  ),
  'verificationPlan?': type('string').describe(
    'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
  ),
  '+': 'reject',
})

export type LegalEntityInfoRequiredType = typeof LegalEntityInfoRequiredTypeSchema.infer

export const OnboardingLinkSchema = type({
  'url?': type('string').describe(
    'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
  ),
  '+': 'reject',
})

export type OnboardingLink = typeof OnboardingLinkSchema.infer

export const OnboardingLinkSettingsSchema = type({
  'acceptedCountries?': type('string[]').describe(
    'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
  ),
  'allowBankAccountFormatSelection?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
  ),
  'allowDebugUi?': type('boolean').describe(
    'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
  ),
  'allowIntraRegionCrossBorderPayout?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
  ),
  'changeLegalEntityType?': type('boolean').describe(
    'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
  ),
  'editPrefilledCountry?': type('boolean').describe(
    "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
  ),
  'enforceLegalAge?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
  ),
  'hideOnboardingIntroductionIndividual?': type('boolean').describe(
    'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
  ),
  'hideOnboardingIntroductionOrganization?': type('boolean').describe(
    'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
  ),
  'hideOnboardingIntroductionSoleProprietor?': type('boolean').describe(
    'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
  ),
  'hideOnboardingIntroductionTrust?': type('boolean').describe(
    'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
  ),
  'instantBankVerification?': type('boolean').describe(
    'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
  ),
  'requirePciSignEcomMoto?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
  ),
  'requirePciSignEcommerce?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
  ),
  'requirePciSignPos?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
  ),
  'requirePciSignPosMoto?': type('boolean').describe(
    'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
  ),
  'transferInstrumentLimit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of transfer instruments the user can create.'),
  '+': 'reject',
})

export type OnboardingLinkSettings = typeof OnboardingLinkSettingsSchema.infer

export const OnboardingLinkInfoSchema = type({
  'locale?': type('string').describe(
    'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
  ),
  'redirectUrl?': type('string').describe(
    'The URL where the user is redirected after they complete hosted onboarding.',
  ),
  'settings?': OnboardingLinkSettingsSchema.describe(
    'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
  ),
  'themeId?': type('string').describe('The unique identifier of the hosted onboarding theme.'),
  '+': 'reject',
})

export type OnboardingLinkInfo = typeof OnboardingLinkInfoSchema.infer

export const OnboardingThemeSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the theme.'),
  'description?': type('string').describe('The description of the theme.'),
  id: type('string').describe('The unique identifier of the theme.'),
  properties: type({ '[string]': 'string' }).describe('The properties of the theme.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the theme was last updated.'),
  '+': 'reject',
})

export type OnboardingTheme = typeof OnboardingThemeSchema.infer

export const OnboardingThemesSchema = type({
  'next?': type('string').describe('The next page. Only present if there is a next page.'),
  'previous?': type('string').describe(
    'The previous page. Only present if there is a previous page.',
  ),
  themes: type(OnboardingThemeSchema).array().describe('List of onboarding themes.'),
  '+': 'reject',
})

export type OnboardingThemes = typeof OnboardingThemesSchema.infer

export const PciSigningRequestSchema = type({
  pciTemplateReferences: type('string[]').describe(
    'The array of Adyen-generated unique identifiers for the questionnaires.',
  ),
  signedBy: type('string').describe(
    'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
  ),
  '+': 'reject',
})

export type PciSigningRequest = typeof PciSigningRequestSchema.infer

export const PciSigningResponseSchema = type({
  'pciQuestionnaireIds?': type('string[]').describe(
    'The unique identifiers of the signed PCI documents.',
  ),
  'signedBy?': type('string').describe(
    'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
  ),
  '+': 'reject',
})

export type PciSigningResponse = typeof PciSigningResponseSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SetTaxElectronicDeliveryConsentRequestSchema = type({
  'US1099k?': type('boolean').describe('Consent to electronically deliver tax form US1099-K.'),
  '+': 'reject',
})

export type SetTaxElectronicDeliveryConsentRequest =
  typeof SetTaxElectronicDeliveryConsentRequestSchema.infer

export const TransferInstrumentSchema = type({
  bankAccount: BankAccountInfoSchema.describe(
    "Contains information about the legal entity's bank account.",
  ),
  'capabilities?': type({ '[string]': SupportingEntityCapabilitySchema }).describe(
    'List of capabilities for this transfer instrument.',
  ),
  'documentDetails?': type(DocumentReferenceSchema)
    .array()
    .describe('List of documents uploaded for the transfer instrument.'),
  id: type('string').describe('The unique identifier of the transfer instrument.'),
  legalEntityId: type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
  ),
  'problems?': type(CapabilityProblemSchema)
    .array()
    .describe('The verification errors related to capabilities for this transfer instrument.'),
  type: type("'bankAccount' | 'recurringDetail'").describe(
    'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
  ),
  '+': 'reject',
})

export type TransferInstrument = typeof TransferInstrumentSchema.infer

export const TransferInstrumentInfoSchema = type({
  bankAccount: BankAccountInfoSchema.describe(
    "Contains information about the legal entity's bank account.",
  ),
  legalEntityId: type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
  ),
  type: type("'bankAccount' | 'recurringDetail'").describe(
    'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
  ),
  '+': 'reject',
})

export type TransferInstrumentInfo = typeof TransferInstrumentInfoSchema.infer

export const VerificationErrorsSchema = type({
  'problems?': type(CapabilityProblemSchema).array().describe('List of the verification errors.'),
  '+': 'reject',
})

export type VerificationErrors = typeof VerificationErrorsSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const GetBusinessLinesIdSuccess200Example = {
  summary: 'Details of a business line',
  description: 'Example response when getting the details of a business line',
  value: {
    service: 'banking',
    industryCode: '4531',
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.adyen.com', webAddressId: 'SE322JV223222J5H8V87B3DHN' }],
    id: 'SE322KH223222F5GV2SQ924F6',
  },
}
export const GetDocumentsIdSuccess200Example = {
  summary: 'Details of a document',
  description: 'Example response when getting document details',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    fileName: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const GetLegalEntitiesIdBusinessLinesSuccess200Example = {
  summary: 'List of business lines for a legal entity',
  description: 'Example response when getting the list of business lines for a legal entity',
  value: {
    businessLines: [
      {
        service: 'banking',
        industryCode: '55',
        legalEntityId: 'LE00000000000000000000001',
        sourceOfFunds: {
          adyenProcessedFunds: false,
          description: 'Funds from my flower shop business',
          type: 'business',
        },
        webData: [
          { webAddress: 'https://www.adyen.com', webAddressId: 'SE577HA334222K5H8V87B3BPU' },
        ],
        id: 'SE322JV223222F5GVGMLNB83F',
      },
      {
        service: 'paymentProcessing',
        industryCode: '339E',
        legalEntityId: 'LE00000000000000000000001',
        salesChannels: ['eCommerce', 'ecomMoto'],
        webData: [{ webAddress: 'https://yoururl.com', webAddressId: 'SE908HJ723222F5GVGPNR55YH' }],
        id: 'SE322JV223222F5GVGPNRB9GJ',
      },
    ],
  },
}
export const GetLegalEntitiesIdPciQuestionnairesPciidSuccess200Example = {
  summary: 'Details of a PCI questionnaire',
  description: 'Example response when getting the details of a PCI questionnaire',
  value: {
    content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
    createdAt: '2023-03-02T17:54:19.538365Z',
    id: 'PCID422GZ22322565HHMH48CW63CPH',
    validUntil: '2024-03-01T17:54:19.538365Z',
  },
}
export const GetLegalEntitiesIdPciQuestionnairesSuccess200Example = {
  summary: 'Details of PCI questionnaires signed by a user',
  description: 'Example response when getting the list of PCI questionnaires',
  value: {
    data: [
      {
        createdAt: '2023-03-02T17:54:19.538365Z',
        id: 'PCID422GZ22322565HHMH48CW63CPH',
        validUntil: '2024-03-01T17:54:19.538365Z',
      },
      {
        createdAt: '2023-03-02T17:54:19.538365Z',
        id: 'PCID422GZ22322565HHMH49CW75Z9H',
        validUntil: '2024-03-01T17:54:19.538365Z',
      },
    ],
  },
}
export const GetLegalEntitiesIdSuccess200Example = {
  summary: 'Details of a legal entity',
  description: 'Example response when getting the details of a legal entity',
  value: {
    capabilities: {
      sendToTransferInstrument: {
        allowed: false,
        requested: true,
        transferInstruments: [
          {
            allowed: false,
            id: 'SE322KH223222F5GXZFNM3BGP',
            requested: true,
            verificationStatus: 'pending',
          },
        ],
        verificationStatus: 'pending',
      },
      receivePayments: { allowed: false, requested: true, verificationStatus: 'pending' },
      sendToBalanceAccount: { allowed: false, requested: true, verificationStatus: 'pending' },
      receiveFromPlatformPayments: {
        allowed: false,
        requested: true,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    individual: {
      email: 's.hopper@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Simone', lastName: 'Hopper' },
      phone: { number: '+31858888138', phoneCountryCode: 'NL', type: 'mobile' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
        street2: '274',
      },
    },
    type: 'individual',
    id: 'YOUR_LEGAL_ENTITY',
    transferInstruments: [
      {
        id: 'SE322KH223222F5GXZFNM3BGP',
        accountIdentifier: 'NL**ABNA******0123',
        trustedSource: false,
      },
    ],
  },
}
export const GetLegalEntitiesIdTermsOfServiceAcceptanceInfosSuccess200Example = {
  summary: 'Terms of Service information for a legal entity',
  description: 'Example response when getting Terms of Service information for a legal entity',
  value: {
    data: [
      {
        acceptedBy: 'LE00000000000000000000002',
        acceptedFor: 'LE00000000000000000000001',
        createdAt: '2022-12-05T13:36:58.212253Z',
        id: 'TOSA000AB00000000B2AAAB2BA0AA0',
        type: 'adyenIssuing',
      },
    ],
  },
}
export const GetLegalEntitiesIdTermsOfServiceStatusSuccess200Example = {
  summary: 'Terms of Service status for a legal entity',
  description: 'Example response when getting the type of Terms of Service',
  value: { termsOfServiceTypes: ['adyenIssuing'] },
}
export const GetThemesIdSuccess200Example = {
  summary: 'Details of a page theme',
  description: 'Example response when getting the details of a page theme',
  value: {
    description: 'Light colors theme',
    properties: {
      privacyStatementPage: 'https://www.adyen.com/legal/terms-and-conditions',
      supportPage: 'https://www.adyen.com/contact',
      logo: 'ONBA422JV223222D5FWC4TK25S3DQW',
      pageTitle: 'Example onboarding light colors',
      backgroundColor: '#FFFFFF',
      faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
      backgroundImage: 'ONBA422JV223222D5G82M96F6P2VTV',
      pageLayout: 'withBackground',
    },
    createdAt: '2022-06-22T00:00:00+02:00',
    id: 'ONBT422KH223222D5G82M968PB46HR',
    updatedAt: '2022-08-25T00:00:00+02:00',
  },
}
export const GetThemesSuccess200Example = {
  summary: 'List of hosted onboarding themes for your balance platform',
  description: 'Example response when getting the list of hosted onboarding themes',
  value: {
    themes: [
      {
        description: 'Dark colors theme',
        properties: {
          supportPage: 'https://www.adyen.com/contact',
          logo: 'ONBA422JV223222D5G8VG2T8JV39GV',
          pageTitle: 'Example onboarding dark colors',
          backgroundColor: '#000000',
          faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
          backgroundImage: 'ONBA422KH223222D5G8VG2TG9S5ZBH',
          pageLayout: 'withBackground',
        },
        createdAt: '2022-01-20T00:00:00+01:00',
        id: 'ONBT422JV223222D5FGJ77B9C52WNN',
        updatedAt: '2022-08-25T00:00:00+02:00',
      },
      {
        description: 'Light colors theme',
        properties: {
          privacyStatementPage: 'https://www.adyen.com/legal/terms-and-conditions',
          supportPage: 'https://www.adyen.com/contact',
          logo: 'ONBA422JV223222D5FWC4TK25S3DQW',
          pageTitle: 'Example onboarding light colors',
          backgroundColor: '#FFFFFF',
          faqPage: 'https://docs.adyen.com/hosted-onboarding-faqs',
          backgroundImage: 'ONBA422JV223222D5G82M96F6P2VTV',
          pageLayout: 'withBackground',
        },
        createdAt: '2022-06-22T00:00:00+02:00',
        id: 'ONBT422KH223222D5G82M968PB46HR',
        updatedAt: '2022-08-25T00:00:00+02:00',
      },
    ],
  },
}
export const GetTransferInstrumentsIdSuccess200Example = {
  summary: 'Details of a transfer instrument',
  description: 'Example response when getting the details of a new transfer instrument',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' },
      countryCode: 'NL',
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PatchBusinessLinesIdUpdateBusinessLineExample = {
  summary: 'Update a business line',
  description: 'Example request for updating the industry code of a business line',
  value: { industryCode: '55', webData: [{ webAddress: 'https://www.example.com' }] },
}
export const PatchBusinessLinesIdUpdateBusinessLine200Example = {
  summary: 'Business line updated',
  description: 'Example response for updating the industry code of a business line',
  value: {
    service: 'banking',
    industryCode: '55',
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.example.com', webAddressId: 'SE966LI345672J5H8V87B3FGH' }],
    id: 'SE322JV223222F5GVGMLNB83F',
  },
}
export const PatchDocumentsIdUpdateDocumentExample = {
  summary: 'Update a document',
  description: 'Example request for updating a document',
  value: { type: 'proofOfIndustry', description: 'Proof of industry doc for Example Company' },
}
export const PatchDocumentsIdUpdateDocument200Example = {
  summary: 'Document updated',
  description: 'Example response when a document is updated',
  value: {
    type: 'proofOfIndustry',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Proof of industry for Example Company',
    fileName: 'Proof of industry for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const PatchLegalEntitiesIdChangeLegalEntityTypeExample = {
  summary: 'Change a legal entity from an organization to an individual',
  description: 'Example request when changing the legal entity type',
  value: { type: 'individual' },
}
export const PatchLegalEntitiesIdChangeLegalEntityType200Example = {
  summary: 'Legal entity type changed',
  description: 'Example response when changing the legal entity type',
  value: {
    individual: {
      name: { firstName: 'Explorer', lastName: 'Company based in US' },
      residentialAddress: { country: 'US' },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidUpdateTermsofServiceExample =
  {
    summary: 'Accept the Terms of Service document',
    description: 'Example request for accepting the Terms of Service document',
    value: { acceptedBy: 'LE00000000000000000000002' },
  }
export const PatchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidUpdateTermsofService200Example =
  {
    summary: 'Terms of Service document accepted',
    description: 'Example response when accepting a Terms of Service document',
    value: {
      acceptedBy: 'LE00000000000000000000002',
      id: 'TOSA000AB00000000B2AAAB2BA0AA0',
      language: 'en',
      termsOfServiceDocumentId: 'abc123',
      type: 'adyenIssuing',
    },
  }
export const PatchLegalEntitiesIdUpdateLegalEntityOrganizationExample = {
  summary: 'Add entity associations to an organization',
  description: 'Example request adding entity associations to a legal entity',
  value: {
    entityAssociations: [
      { jobTitle: 'CEO', legalEntityId: 'LE00000000000000000000002', type: 'uboThroughControl' },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntityOrganization200Example = {
  summary: 'Entity associations added',
  description: 'Example response for adding an entity association to an organization',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        entityType: 'individual',
        jobTitle: 'CEO',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'uboThroughControl',
      },
    ],
    organization: {
      email: 'john.doe@adyen.com',
      phone: { number: '646467363', type: 'mobile' },
      description: 'FinTech',
      doingBusinessAs: 'Adyen BV',
      legalName: 'Adyen BV',
      registeredAddress: {
        city: 'AMS',
        country: 'NL',
        postalCode: '1234EE',
        stateOrProvince: 'NH',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '',
      stockData: { marketIdentifier: 'ADYN', stockNumber: 'NL012345ABC4', tickerSymbol: 'ADYN.M' },
      type: 'listedPublicCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntitySolePropExample = {
  summary: 'Add entity associations to a sole proprietorship',
  description: 'Example request adding an entity association to a sole proprietorship',
  value: {
    entityAssociations: [
      { legalEntityId: 'LE00000000000000000000002', type: 'soleProprietorship' },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalEntitySoleProp200Example = {
  summary: 'Entity association added to a sole proprietorship',
  description: 'Example response for adding an entity association to a sole proprietorship',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        entityType: 'soleProprietorship',
        legalEntityId: 'LE00000000000000000000002',
        type: 'soleProprietorship',
      },
    ],
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateLegalRepresentativeExample = {
  summary: 'Associate a legal representative with a minor user',
  description: 'Example request associating a legal representative with a minor user',
  value: {
    entityAssociations: [
      {
        legalEntityId: 'LE00000000000000000000002',
        relationship: 'parent',
        type: 'legalRepresentative',
      },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateLegalRepresentative200Example = {
  summary: 'Legal representative associated',
  description: 'Example response for associating a legal representative with a minor user',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'legalRepresentative',
      },
    ],
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExample = {
  summary: 'Associate a trust member with a trust',
  description: 'Example request associating a trust member with a trust',
  value: {
    entityAssociations: [{ legalEntityId: 'LE00000000000000000000002', type: 'protector' }],
  },
}
export const PatchLegalEntitiesIdUpdateTrustMember200Example = {
  summary: 'Trust member associated',
  description: 'Example response for associating a trust member with a trust',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        name: 'Simone Hopper',
        type: 'protector',
      },
    ],
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
    type: 'trust',
    id: 'LE00000000000000000000001',
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExemptExample = {
  summary: 'Associate an exempt settlor with a trust',
  description: 'Example request associating an exempt settlor with a trust',
  value: {
    entityAssociations: [
      {
        legalEntityId: 'LE00000000000000000000002',
        type: 'settlor',
        entityType: 'individual',
        settlorExemptionReason: ['deceased', 'professionalServiceProvider'],
      },
    ],
  },
}
export const PatchLegalEntitiesIdUpdateTrustMemberExempt200Example = {
  summary: 'Exempt settlor associated',
  description: 'Example response for associating an exempt settlor with a trust',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000001',
        legalEntityId: 'LE00000000000000000000002',
        type: 'settlor',
        entityType: 'individual',
        settlorExemptionReason: ['deceased', 'professionalServiceProvider'],
      },
    ],
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
    type: 'trust',
    id: 'LE00000000000000000000001',
  },
}
export const PatchTransferInstrumentsIdUpdateTransferInstrumentExample = {
  summary: 'Update a transfer instrument',
  description: 'Example request for updating a transfer instrument',
  value: {
    bankAccount: { accountIdentification: { type: 'iban', iban: 'NL02ABNA0123456789' } },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
  },
}
export const PatchTransferInstrumentsIdUpdateTransferInstrument200Example = {
  summary: 'Transfer instrument updated',
  description: 'Example response for updating a transfer instrument',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL02ABNA0123456789' },
      countryCode: 'NL',
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PostBusinessLinesCreateBusinessLinesBusinessAccountsExample = {
  summary: 'Create a business line for a business account',
  description: 'Example request for creating a business line for a business account',
  value: {
    service: 'banking',
    industryCode: '4531',
    webData: [{ webAddress: 'https://www.adyen.com' }],
    legalEntityId: 'LE00000000000000000000001',
    sourceOfFunds: {
      type: 'business',
      amount: { currency: 'EUR', value: 600000 },
      adyenProcessedFunds: false,
      description: 'Funds from my flower shop business',
    },
  },
}
export const PostBusinessLinesCreateBusinessLinesBusinessAccounts200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for a business account',
  value: {
    industryCode: '4531',
    legalEntityId: 'LE00000000000000000000001',
    service: 'banking',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      amount: { currency: 'EUR', value: 600000 },
      description: 'Funds from my flower shop business',
      type: 'business',
    },
    webData: [{ webAddress: 'https://www.adyen.com', webAddressId: 'SE322JV223222F5H4CQGS77V4' }],
    id: 'SE322KT223222D5FJ7TJN2986',
  },
}
export const PostBusinessLinesCreateBusinessLinesIssuingExample = {
  summary: 'Create a business line for card issuing',
  description: 'Example request for creating a business line for card issuing',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    service: 'issuing',
    industryCode: '45391',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      type: 'assetSale',
      dateOfSourceEvent: '2024-12-03',
      description: 'Sale of my property at Turfmarkt 654A, Haarlem, 2011CA.',
      amount: { currency: 'EUR', value: 600000 },
    },
  },
}
export const PostBusinessLinesCreateBusinessLinesIssuing200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for card issuing',
  value: {
    industryCode: '45391',
    legalEntityId: 'LE00000000000000000000001',
    service: 'issuing',
    sourceOfFunds: {
      adyenProcessedFunds: false,
      amount: { currency: 'EUR', value: 600000 },
      dateOfSourceEvent: '2024-12-03',
      description: 'Sale of my property at Turfmarkt 654A, Haarlem, 2011CA.',
      type: 'assetSale',
    },
    id: 'SE3292Q22322695M2KT779RHG',
  },
}
export const PostBusinessLinesCreateBusinessLinesReceiveExample = {
  summary: 'Create a business line for receiving payments',
  description: 'Example request for creating a business line for receiving payments',
  value: {
    service: 'paymentProcessing',
    industryCode: '339E',
    salesChannels: ['eCommerce', 'ecomMoto'],
    legalEntityId: 'LE00000000000000000000001',
    webData: [{ webAddress: 'https://yoururl.com' }],
  },
}
export const PostBusinessLinesCreateBusinessLinesReceive200Example = {
  summary: 'Business line created',
  description: 'Example response for creating a business line for receiving payments',
  value: {
    service: 'paymentProcessing',
    industryCode: '339E',
    legalEntityId: 'LE00000000000000000000001',
    salesChannels: ['eCommerce', 'ecomMoto'],
    webData: [{ webAddress: 'https://yoururl.com', webAddressId: 'SE654AC923222F5H4CQGS77V4' }],
    id: 'SE322KT223222D5FJ7TJN2986',
  },
}
export const PostDocumentsUploadDocumentExample = {
  summary: 'Upload a document',
  description: 'Example request for uploading a document',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
  },
}
export const PostDocumentsUploadDocument200Example = {
  summary: 'Document uploaded',
  description: 'Example response when a document is uploaded',
  value: {
    type: 'registrationDocument',
    attachments: [{ content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==' }],
    description: 'Registration doc for Example Company',
    fileName: 'Registration doc for Example Company',
    owner: { id: 'LE00000000000000000000001', type: 'legalEntity' },
    id: 'SE322JV223222F5GV2N9L8GDK',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualAUExample = {
  summary: 'Create a legal entity for an individual residing in Australia',
  description:
    'Example request for creating a legal entity for an individual residing in Australia',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1122',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
        street2: '12',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      identificationData: {
        issuerState: 'NSW',
        number: '1234567891',
        type: 'driversLicense',
        cardNumber: '112327',
      },
      birthData: { dateOfBirth: '1991-01-01' },
      email: 's.hopper@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualAU200Example = {
  summary: 'Individual legal entity created',
  description:
    'Example response for creating a legal entity for an individual residing in Australia',
  value: {
    individual: {
      email: 's.hopper@example.com',
      birthData: { dateOfBirth: '1991-01-01' },
      identificationData: {
        cardNumber: '112327',
        issuerState: 'NSW',
        number: '1234567891',
        type: 'driversLicense',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1122',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
        street2: '12',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualNLExample = {
  summary: 'Create a legal entity for an individual residing in the Netherlands',
  description:
    'Example request for creating a legal entity for an individual residing in the Netherlands',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      phone: { number: '+31858888138', type: 'mobile' },
      birthData: { dateOfBirth: '1990-06-21' },
      email: 's.eller@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualNL200Example = {
  summary: 'Individual legal entity created',
  description:
    'Example response for creating a legal entity for an individual residing in the Netherlands',
  value: {
    individual: {
      email: 's.eller@example.com',
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      phone: { number: '+31858888138', phoneCountryCode: 'NL', type: 'mobile' },
      residentialAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualUSExample = {
  summary: 'Create a legal entity for an individual residing in the US',
  description: 'Example request for creating a legal entity for an individual residing in the US',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
      phone: { number: '+14153671502', type: 'mobile' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      birthData: { dateOfBirth: '1990-06-21' },
      email: 's.eller@example.com',
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityIndividualUS200Example = {
  summary: 'Individual legal entity created',
  description: 'Example response for creating a legal entity for an individual residing in the US',
  value: {
    individual: {
      email: 's.eller@example.com',
      phone: { number: '+14153671502', type: 'mobile' },
      birthData: { dateOfBirth: '1990-06-21' },
      name: { firstName: 'Shelly', lastName: 'Eller' },
      residentialAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
    type: 'individual',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationNLExample = {
  summary: 'Create a legal entity for a Dutch organization',
  description:
    'Example request for creating a legal entity for an organization operating in the Netherlands',
  value: {
    type: 'organization',
    organization: {
      legalName: 'Explorer Company based in NL',
      doingBusinessAs: 'API Company Trading',
      type: 'privateCompany',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '34179503',
      email: 'organization@example.com',
    },
    entityAssociations: [
      { jobTitle: 'CEO', legalEntityId: 'LE00000000000000000000001', type: 'signatory' },
    ],
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationNL200Example = {
  summary: 'Organization legal entity created',
  description:
    'Example response for creating a legal entity for an organization operating in the Netherlands',
  value: {
    entityAssociations: [
      {
        associatorId: 'LE00000000000000000000002',
        entityType: 'individual',
        jobTitle: 'CEO',
        legalEntityId: 'LE00000000000000000000001',
        name: 'Simone Hopper',
        type: 'signatory',
      },
    ],
    organization: {
      email: 'organization@example.com',
      doingBusinessAs: 'API Company Trading',
      legalName: 'Explorer Company based in NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
      registrationNumber: '34179503',
      type: 'privateCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000002',
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationUSExample = {
  summary: 'Create a legal entity for an organization in the US',
  description:
    'Example request for creating a legal entity for an organization operating in the US',
  value: {
    type: 'organization',
    organization: {
      legalName: 'Explorer Company based in US',
      registrationNumber: '101002749',
      type: 'privateCompany',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityOrganizationUS200Example = {
  summary: 'Organization legal entity created',
  description:
    'Example response for creating a legal entity for an organization operating in the US',
  value: {
    organization: {
      legalName: 'Explorer Company based in US',
      registrationNumber: '101002749',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
      type: 'privateCompany',
    },
    type: 'organization',
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntityPaymentInstrumentUserExample = {
  summary: 'Create an authorized user for an issued card.',
  description: 'Example request for creating an authorized user for an issued card',
  value: {
    type: 'individual',
    individual: {
      residentialAddress: { country: 'NL' },
      name: { firstName: 'John', lastName: 'Test' },
      birthData: { dateOfBirth: '1990-01-01' },
    },
    capabilities: {
      authorisedPaymentInstrumentUser: { requested: true, requestedLevel: 'notApplicable' },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntityPaymentInstrumentUser200Example = {
  summary: 'Authorized user for an issued card created.',
  description: 'Example response for creating an authorized user for an issued card',
  value: {
    capabilities: {
      authorisedPaymentInstrumentUser: {
        allowed: false,
        requested: true,
        verificationStatus: 'pending',
      },
    },
    individual: {
      birthData: { dateOfBirth: '1990-01-01' },
      name: { firstName: 'John', lastName: 'Test' },
      residentialAddress: { country: 'NL' },
    },
    type: 'individual',
    id: 'LE32DBK223226C5M7MSG8CPD2',
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropNLExample = {
  summary: 'Create a legal entity for a Dutch sole proprietor',
  description:
    'Example request for creating a legal entity for a sole proprietor operating in the Netherlands',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Seller Sole Trader',
      countryOfGoverningLaw: 'NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropNL200Example = {
  summary: 'Sole proprietor legal entity created',
  description:
    'Example response for creating a legal entity for a sole proprietor operating in the Netherlands',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Seller Sole Trader',
      countryOfGoverningLaw: 'NL',
      registeredAddress: {
        city: 'Amsterdam',
        country: 'NL',
        postalCode: '1011DJ',
        street: 'Simon Carmiggeltstraat 6 - 50',
      },
    },
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropUSExample = {
  summary: 'Create a legal entity for a sole proprietor in the US',
  description:
    'Example request for creating a legal entity for a sole proprietor operating in the US',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Eller Sole Trader',
      countryOfGoverningLaw: 'US',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
  },
}
export const PostLegalEntitiesCreateLegalEntitySolePropUS200Example = {
  summary: 'Sole proprietor legal entity created',
  description:
    'Example response for creating a legal entity for a sole proprietor operating in the US',
  value: {
    type: 'soleProprietorship',
    soleProprietorship: {
      name: 'Shelly Eller Sole Trader',
      countryOfGoverningLaw: 'US',
      registeredAddress: {
        city: 'New York',
        country: 'US',
        postalCode: '10003',
        stateOrProvince: 'NY',
        street: '71 5th Avenue',
        street2: '11th floor',
      },
    },
    id: 'LE00000000000000000000001',
  },
}
export const PostLegalEntitiesCreateTrustAUExample = {
  summary: 'Create a legal entity for a trust in Australia',
  description: 'Example request for creating a legal entity for a trust in Australia',
  value: {
    type: 'trust',
    trust: {
      name: 'Example Trust',
      type: 'fixedUnitTrust',
      doingBusinessAs: "West's Store",
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678123' }],
      registeredAddress: {
        street: 'Winfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      undefinedBeneficiaryInfo: [{ description: 'My future children' }],
    },
  },
}
export const PostLegalEntitiesCreateTrustAU200Example = {
  summary: 'Trust legal entity created',
  description: 'Example response for creating a legal entity for a trust in Australia',
  value: {
    trust: {
      countryOfGoverningLaw: 'AU',
      doingBusinessAs: "West's Store",
      name: 'Example Trust',
      registeredAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        street: 'Winfield Avenue',
      },
      taxInformation: [{ country: 'AU', number: '12345678901', type: 'ABN' }],
      type: 'fixedUnitTrust',
      undefinedBeneficiaryInfo: [
        { description: 'My future children', reference: 'SE322KH223222J5HJ6JRB75HQ' },
      ],
    },
    type: 'trust',
    id: 'LE322KH223222J5HJ6JRB75C5',
  },
}
export const PostLegalEntitiesCreateUnincorporatedPartnershipAUExample = {
  summary: 'Create a legal entity for an unincorporated partnership in Australia',
  description:
    'Example request for creating a legal entity for an unincorporated partnership in Australia',
  value: {
    type: 'unincorporatedPartnership',
    unincorporatedPartnership: {
      name: 'West Family Partnership',
      type: 'familyPartnership',
      doingBusinessAs: '',
      countryOfGoverningLaw: 'AU',
      taxInformation: [{ country: 'AU', type: 'ABN', number: '12345678901' }],
      registeredAddress: {
        street: ' 53 Winterfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      principalPlaceOfBusiness: {
        street: 'East City Street ',
        street2: '222',
        city: 'Sydney',
        postalCode: '5566',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
    },
  },
}
export const PostLegalEntitiesCreateUnincorporatedPartnershipAU200Example = {
  summary: 'Unincorporated partnership legal entity created',
  description:
    'Example response for creating a legal entity for an unincorporated partnership in Australia',
  value: {
    unincorporatedPartnership: {
      countryOfGoverningLaw: 'AU',
      doingBusinessAs: '',
      name: 'West Family Partnership',
      registeredAddress: {
        city: 'Sydney',
        country: 'AU',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        street: 'Winterfield Avenue',
      },
      principalPlaceOfBusiness: {
        street: '53 Winterfield Avenue',
        city: 'Sydney',
        postalCode: '1197',
        stateOrProvince: 'NSW',
        country: 'AU',
      },
      taxInformation: [{ country: 'AU', number: '12345678901', type: 'ABN' }],
      type: 'familyPartnership',
    },
    type: 'unincorporatedPartnership',
    id: 'LE322KH223222J5HJ6JRB78K8',
  },
}
export const PostLegalEntitiesIdCheckVerificationErrorsCheckVerificationErrors200Example = {
  summary: 'Verification errors for a legal entity',
  description: 'Example response when checking the verification errors of a legal entity',
  value: {
    problems: [
      {
        entity: { id: 'LE00000000000000000000001', type: 'LegalEntity' },
        verificationErrors: [
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8179',
            message: "'vatNumber' was missing.",
            remediatingActions: [
              { code: '2_158', message: "Add 'organization.vatNumber' to legal entity." },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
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
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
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
            capabilities: ['receivePayments'],
            code: '2_8190',
            message: "'businessLine' was missing.",
            remediatingActions: [{ code: '2_136', message: 'Add business line' }],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8021',
            message: "'individual.residentialAddress.postalCode' was missing.",
            remediatingActions: [
              {
                code: '2_108',
                message: "Add 'individual.residentialAddress.postalCode' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8064',
            message: "'UBO through ownership' was missing.",
            remediatingActions: [
              {
                code: '2_123',
                message:
                  "Add 'organization.entityAssociations' of type 'uboThroughOwnership' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8141',
            message: "'Registration document' was missing.",
            remediatingActions: [{ code: '1_501', message: 'Upload a registration document' }],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8019',
            message: "'individual.residentialAddress.street' was missing.",
            remediatingActions: [
              {
                code: '2_106',
                message: "Add 'individual.residentialAddress.street' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8020',
            message: "'individual.residentialAddress.city' was missing.",
            remediatingActions: [
              {
                code: '2_107',
                message: "Add 'individual.residentialAddress.city' to legal entity",
              },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8045',
            message: "'organization.taxId' was missing.",
            remediatingActions: [
              { code: '2_118', message: "Add 'organization.taxId' to legal entity" },
            ],
            type: 'dataMissing',
          },
          {
            capabilities: ['receivePayments', 'sendToTransferInstrument'],
            code: '2_8043',
            message: "'organization.registrationNumber' was missing.",
            remediatingActions: [
              { code: '2_117', message: "Add 'organization.registrationNumber' to legal entity" },
            ],
            type: 'dataMissing',
          },
        ],
      },
    ],
  },
}
export const PostLegalEntitiesIdConfirmDataReviewConfirmDataReview200Example = {
  summary: 'Data review for a legal entity',
  description: 'Example response when reviewing the data for a legal entity',
  value: { dataReviewedAt: '2023-11-13T15:19:02Z' },
}
export const PostLegalEntitiesIdOnboardingLinksCreateOnboardingLinkExample = {
  summary: 'Create a hosted onboarding link',
  description: 'Example request for creating a hosted onboarding link',
  value: {
    themeId: 'YOUR_THEME_ID',
    redirectUrl: 'https://your-company.example.com',
    locale: 'nl-NL',
  },
}
export const PostLegalEntitiesIdOnboardingLinksCreateOnboardingLink200Example = {
  summary: 'Hosted onboarding link created',
  description: 'Example response for a hosted onboarding link',
  value: {
    url: 'https://balanceplatform-test.adyen.com/balanceplatform/uo/form/xtl-...?signature=..&cd=..&redirectUrl=https%3A%2F%2Fyour-company.example.com%2F&expiry=1667226404807&locale=nl-NL',
  },
}
export const PostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesCreatePciQuestionnaireExample =
  {
    summary: 'Generate PCI questionnaires',
    description: 'Example request for generating PCI questionnaires in French',
    value: { language: 'fr' },
  }
export const PostLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesCreatePciQuestionnaire200Example =
  {
    summary: 'PCI questionnaires returned',
    description: 'Example response for getting PCI questionnaires',
    value: {
      content: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
      language: 'fr',
      pciTemplateReferences: ['PCIT-T7KC6VGL', 'PCIT-PKB6DKS4'],
    },
  }
export const PostLegalEntitiesIdPciQuestionnairesSignPciTemplatesSignPciQuestionnaireExample = {
  summary: 'Sign PCI questionnaires',
  description: 'Example request for signing PCI questionnaires',
  value: {
    signedBy: 'LE00000000000000000000002',
    pciTemplateReferences: ['PCIT-T7KC6VGL', 'PCIT-PKB6DKS4'],
  },
}
export const PostLegalEntitiesIdPciQuestionnairesSignPciTemplatesSignPciQuestionnaire200Example = {
  summary: 'PCI questionnaires signed',
  description: 'Example response for signing PCI questionnaires',
  value: {
    pciQuestionnaireIds: ['PCID422GZ22322565HHMH48CW63CPH', 'PCID422GZ22322565HHMH49CW75Z9H'],
  },
}
export const PostLegalEntitiesIdTermsOfServiceCreateTermsofServiceExample = {
  summary: 'Get the Terms of Service document',
  description: 'Example request for getting the Terms of Service document',
  value: { type: 'adyenIssuing', language: 'en' },
}
export const PostLegalEntitiesIdTermsOfServiceCreateTermsofService200Example = {
  summary: 'Terms of Service document returned',
  description: 'Example response for getting a Terms of Service document',
  value: {
    id: 'LE00000000000000000000001',
    type: 'adyenIssuing',
    language: 'en',
    document: 'JVBERi0xLjQKJcOkw7zDtsOfCjIgMCBv+f/ub0j6JPRX+E3EmC==',
    termsOfServiceDocumentId: 'abc123',
    termsOfServiceDocumentFormat: 'JSON',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentEURExample = {
  summary: 'Add an EU bank account',
  description: 'Example request for creating an EU transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: { accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' } },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentEUR200Example = {
  summary: 'EU bank account added',
  description:
    'Example response for adding an EU bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: { type: 'iban', iban: 'NL62ABNA0000000123' },
      countryCode: 'NL',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    capabilities: {
      sendToTransferInstrument: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    id: 'SE322KH223222F5GXZFNM3BGP',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUKExample = {
  summary: 'Add a UK bank account',
  description: 'Example request for creating a UK transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: {
      accountIdentification: { type: 'ukLocal', accountNumber: '00000123', sortCode: '090102' },
    },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUK200Example = {
  summary: 'UK bank account added',
  description:
    'Example response for adding a UK bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: { type: 'ukLocal', accountNumber: '00000123', sortCode: '090102' },
      countryCode: 'GB',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    id: 'SE3293N223226C5M9TQ9GFBRV',
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUSDExample = {
  summary: 'Add a US bank account',
  description: 'Example request for creating a US transfer instrument',
  value: {
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    bankAccount: {
      accountIdentification: {
        type: 'usLocal',
        accountNumber: '0000000123',
        routingNumber: '121202211',
      },
    },
  },
}
export const PostTransferInstrumentsCreateTransferInstrumentUSD200Example = {
  summary: 'US bank account added',
  description:
    'Example response for adding a US bank account as a transfer instrument of a legal entity',
  value: {
    bankAccount: {
      accountIdentification: {
        type: 'usLocal',
        accountNumber: '0000000123',
        accountType: 'checking',
        routingNumber: '121202211',
      },
      countryCode: 'US',
      trustedSource: false,
    },
    legalEntityId: 'LE00000000000000000000001',
    type: 'bankAccount',
    capabilities: {
      sendToTransferInstrument: { allowed: false, requested: true, verificationStatus: 'pending' },
    },
    id: 'SE322JV223222F5GJVKHH8DTC',
  },
}

export const postBusinessLinesHandler = defineHandler({
  json: { '~standard': BusinessLineInfoSchema['~standard'] },
  response: { '~standard': BusinessLineSchema['~standard'] },
})

export const getBusinessLinesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BusinessLineSchema['~standard'] },
})

export const deleteBusinessLinesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchBusinessLinesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BusinessLineInfoUpdateSchema['~standard'] },
  response: { '~standard': BusinessLineSchema['~standard'] },
})

export const postDocumentsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': DocumentSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const getDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'skipContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const deleteDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchDocumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': DocumentSchema['~standard'] },
  response: { '~standard': DocumentSchema['~standard'] },
})

export const postLegalEntitiesHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': LegalEntityInfoRequiredTypeSchema['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const getLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const patchLegalEntitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': LegalEntityInfoSchema['~standard'] },
  response: { '~standard': LegalEntitySchema['~standard'] },
})

export const getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceHandler =
  defineHandler({
    param: {
      '~standard': type({ id: 'string', termsofserviceacceptancereference: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'termsOfServiceDocumentFormat?': 'string' })['~standard'] },
    response: { '~standard': GetAcceptedTermsOfServiceDocumentResponseSchema['~standard'] },
  })

export const getLegalEntitiesIdBusinessLinesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BusinessLinesSchema['~standard'] },
})

export const postLegalEntitiesIdCheckTaxElectronicDeliveryConsentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CheckTaxElectronicDeliveryConsentResponseSchema['~standard'] },
})

export const postLegalEntitiesIdCheckVerificationErrorsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VerificationErrorsSchema['~standard'] },
})

export const postLegalEntitiesIdConfirmDataReviewHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DataReviewConfirmationResponseSchema['~standard'] },
})

export const postLegalEntitiesIdOnboardingLinksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': OnboardingLinkInfoSchema['~standard'] },
  response: { '~standard': OnboardingLinkSchema['~standard'] },
})

export const getLegalEntitiesIdPciQuestionnairesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetPciQuestionnaireInfosResponseSchema['~standard'] },
})

export const postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': GeneratePciDescriptionRequestSchema['~standard'] },
  response: { '~standard': GeneratePciDescriptionResponseSchema['~standard'] },
})

export const postLegalEntitiesIdPciQuestionnairesSignPciTemplatesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PciSigningRequestSchema['~standard'] },
  response: { '~standard': PciSigningResponseSchema['~standard'] },
})

export const postLegalEntitiesIdPciQuestionnairesSigningRequiredHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CalculatePciStatusRequestSchema['~standard'] },
  response: { '~standard': CalculatePciStatusResponseSchema['~standard'] },
})

export const getLegalEntitiesIdPciQuestionnairesPciidHandler = defineHandler({
  param: { '~standard': type({ id: 'string', pciid: 'string' })['~standard'] },
  response: { '~standard': GetPciQuestionnaireResponseSchema['~standard'] },
})

export const postLegalEntitiesIdSetTaxElectronicDeliveryConsentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': SetTaxElectronicDeliveryConsentRequestSchema['~standard'] },
})

export const postLegalEntitiesIdTermsOfServiceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': GetTermsOfServiceDocumentRequestSchema['~standard'] },
  response: { '~standard': GetTermsOfServiceDocumentResponseSchema['~standard'] },
})

export const patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidHandler = defineHandler({
  param: { '~standard': type({ id: 'string', termsofservicedocumentid: 'string' })['~standard'] },
  json: { '~standard': AcceptTermsOfServiceRequestSchema['~standard'] },
  response: { '~standard': AcceptTermsOfServiceResponseSchema['~standard'] },
})

export const getLegalEntitiesIdTermsOfServiceAcceptanceInfosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GetTermsOfServiceAcceptanceInfosResponseSchema['~standard'] },
})

export const getLegalEntitiesIdTermsOfServiceStatusHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CalculateTermsOfServiceStatusResponseSchema['~standard'] },
})

export const postLegalEntitiesIdRequestPeriodicReviewHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getThemesHandler = defineHandler({
  response: { '~standard': OnboardingThemesSchema['~standard'] },
})

export const getThemesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': OnboardingThemeSchema['~standard'] },
})

export const postTransferInstrumentsHandler = defineHandler({
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': TransferInstrumentInfoSchema['~standard'] },
  response: { '~standard': TransferInstrumentSchema['~standard'] },
})

export const getTransferInstrumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransferInstrumentSchema['~standard'] },
})

export const deleteTransferInstrumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchTransferInstrumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-requested-verification-code?': 'string' })['~standard'] },
  json: { '~standard': TransferInstrumentInfoSchema['~standard'] },
  response: { '~standard': TransferInstrumentSchema['~standard'] },
})

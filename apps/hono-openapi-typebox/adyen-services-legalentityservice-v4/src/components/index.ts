import { Type, type Static } from 'typebox'

export const AULocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 5,
      maxLength: 9,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bsbCode: Type.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('auLocal', { description: '**auLocal**', default: 'auLocal' }),
    ),
  },
  { ref: 'AULocalAccountIdentification', additionalProperties: false },
)

export type AULocalAccountIdentification = Static<typeof AULocalAccountIdentificationSchema>

export const AcceptTermsOfServiceRequestSchema = Type.Object(
  {
    acceptedBy: Type.String({
      description:
        'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
    }),
    ipAddress: Type.Optional(
      Type.String({ description: 'The IP address of the user accepting the Terms of Service.' }),
    ),
  },
  { ref: 'AcceptTermsOfServiceRequest', additionalProperties: false },
)

export type AcceptTermsOfServiceRequest = Static<typeof AcceptTermsOfServiceRequestSchema>

export const AcceptTermsOfServiceResponseSchema = Type.Object(
  {
    acceptedBy: Type.Optional(
      Type.String({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the Terms of Service acceptance.' }),
    ),
    ipAddress: Type.Optional(
      Type.String({
        description: 'The IP address of the user that accepted the Terms of Service.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentId: Type.Optional(
      Type.String({ description: 'The unique identifier of the Terms of Service document.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('adyenAccount'),
          Type.Literal('adyenCapital'),
          Type.Literal('adyenCapitalCashAdvance'),
          Type.Literal('adyenCard'),
          Type.Literal('adyenChargeCard'),
          Type.Literal('adyenForPlatformsAdvanced'),
          Type.Literal('adyenForPlatformsManage'),
          Type.Literal('adyenFranchisee'),
          Type.Literal('adyenIssuing'),
          Type.Literal('adyenPccr'),
          Type.Literal('directDebit'),
          Type.Literal('kycOnInvite'),
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
        },
      ),
    ),
  },
  { ref: 'AcceptTermsOfServiceResponse', additionalProperties: false },
)

export type AcceptTermsOfServiceResponse = Static<typeof AcceptTermsOfServiceResponseSchema>

export const AdditionalBankIdentificationSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'The value of the additional bank identification.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('auBsbCode'),
          Type.Literal('caRoutingNumber'),
          Type.Literal('gbSortCode'),
          Type.Literal('usRoutingNumber'),
        ],
        {
          description:
            'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        },
      ),
    ),
  },
  { ref: 'AdditionalBankIdentification', additionalProperties: false },
)

export type AdditionalBankIdentification = Static<typeof AdditionalBankIdentificationSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description:
          'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    country: Type.String({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    }),
    postalCode: Type.Optional(
      Type.String({
        description:
          'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
      }),
    ),
    stateOrProvince: Type.Optional(
      Type.String({
        description:
          'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
      }),
    ),
    street: Type.Optional(
      Type.String({
        description:
          'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    street2: Type.Optional(Type.String({ description: 'The apartment, unit, or suite number.' })),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ description: 'The type of currency. Must be EUR (or EUR equivalent)' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Total value of amount. Must be >= 0' })),
  },
  { ref: 'Amount', additionalProperties: false },
)

export type Amount = Static<typeof AmountSchema>

export const AttachmentSchema = Type.Object(
  {
    content: Type.String({ description: 'The document in Base64-encoded string format.' }),
    contentType: Type.Optional(
      Type.String({
        description:
          'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
        deprecated: true,
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description: 'The name of the file including the file extension.',
        deprecated: true,
      }),
    ),
    pageName: Type.Optional(
      Type.String({ description: 'The name of the file including the file extension.' }),
    ),
    pageType: Type.Optional(
      Type.String({
        description:
          'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
      }),
    ),
  },
  { ref: 'Attachment', additionalProperties: false },
)

export type Attachment = Static<typeof AttachmentSchema>

export const CALocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 5,
      maxLength: 12,
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    institutionNumber: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: Type.String({
      minLength: 5,
      maxLength: 5,
      description: 'The 5-digit transit number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('caLocal', { description: '**caLocal**', default: 'caLocal' }),
    ),
  },
  { ref: 'CALocalAccountIdentification', additionalProperties: false },
)

export type CALocalAccountIdentification = Static<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 2,
      maxLength: 17,
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: Type.String({
      minLength: 4,
      maxLength: 4,
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('czLocal', { description: '**czLocal**', default: 'czLocal' }),
    ),
  },
  { ref: 'CZLocalAccountIdentification', additionalProperties: false },
)

export type CZLocalAccountIdentification = Static<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 4,
      maxLength: 10,
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: Type.String({
      minLength: 4,
      maxLength: 4,
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: Type.Optional(
      Type.Literal('dkLocal', { description: '**dkLocal**', default: 'dkLocal' }),
    ),
  },
  { ref: 'DKLocalAccountIdentification', additionalProperties: false },
)

export type DKLocalAccountIdentification = Static<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 9,
      maxLength: 17,
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit clearing code, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('hkLocal', { description: '**hkLocal**', default: 'hkLocal' }),
    ),
  },
  { ref: 'HKLocalAccountIdentification', additionalProperties: false },
)

export type HKLocalAccountIdentification = Static<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 24,
      maxLength: 24,
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('huLocal', { description: '**huLocal**', default: 'huLocal' }),
    ),
  },
  { ref: 'HULocalAccountIdentification', additionalProperties: false },
)

export type HULocalAccountIdentification = Static<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = Type.Object(
  {
    bic: Type.Optional(
      Type.String({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    iban: Type.String({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: Type.Optional(Type.Literal('iban', { description: '**iban**', default: 'iban' })),
  },
  { ref: 'IbanAccountIdentification', additionalProperties: false },
)

export type IbanAccountIdentification = Static<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 11,
      maxLength: 11,
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('noLocal', { description: '**noLocal**', default: 'noLocal' }),
    ),
  },
  { ref: 'NOLocalAccountIdentification', additionalProperties: false },
)

export type NOLocalAccountIdentification = Static<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 15,
      maxLength: 16,
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: Type.Optional(
      Type.Literal('nzLocal', { description: '**nzLocal**', default: 'nzLocal' }),
    ),
  },
  { ref: 'NZLocalAccountIdentification', additionalProperties: false },
)

export type NZLocalAccountIdentification = Static<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      maxLength: 34,
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: Type.Optional(AdditionalBankIdentificationSchema),
    bic: Type.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: Type.Optional(
      Type.Literal('numberAndBic', { description: '**numberAndBic**', default: 'numberAndBic' }),
    ),
  },
  { ref: 'NumberAndBicAccountIdentification', additionalProperties: false },
)

export type NumberAndBicAccountIdentification = Static<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 26,
      maxLength: 26,
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('plLocal', { description: '**plLocal**', default: 'plLocal' }),
    ),
  },
  { ref: 'PLLocalAccountIdentification', additionalProperties: false },
)

export type PLLocalAccountIdentification = Static<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 7,
      maxLength: 10,
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: Type.String({
      minLength: 4,
      maxLength: 5,
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('seLocal', { description: '**seLocal**', default: 'seLocal' }),
    ),
  },
  { ref: 'SELocalAccountIdentification', additionalProperties: false },
)

export type SELocalAccountIdentification = Static<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 4,
      maxLength: 19,
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: Type.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: Type.Optional(
      Type.Literal('sgLocal', { description: '**sgLocal**', default: 'sgLocal' }),
    ),
  },
  { ref: 'SGLocalAccountIdentification', additionalProperties: false },
)

export type SGLocalAccountIdentification = Static<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 8,
      maxLength: 8,
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: Type.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('ukLocal', { description: '**ukLocal**', default: 'ukLocal' }),
    ),
  },
  { ref: 'UKLocalAccountIdentification', additionalProperties: false },
)

export type UKLocalAccountIdentification = Static<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = Type.Object(
  {
    accountNumber: Type.String({
      minLength: 2,
      maxLength: 18,
      description: 'The bank account number, without separators or whitespace.',
    }),
    accountType: Type.Optional(
      Type.Union([Type.Literal('checking'), Type.Literal('savings')], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    routingNumber: Type.String({
      minLength: 9,
      maxLength: 9,
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: Type.Optional(
      Type.Literal('usLocal', { description: '**usLocal**', default: 'usLocal' }),
    ),
  },
  { ref: 'USLocalAccountIdentification', additionalProperties: false },
)

export type USLocalAccountIdentification = Static<typeof USLocalAccountIdentificationSchema>

export const BankAccountInfoSchema = Type.Object(
  {
    accountIdentification: Type.Optional(
      Type.Union(
        [
          Type.Intersect([
            AULocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('auLocal') }),
          ]),
          Type.Intersect([
            CALocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('caLocal') }),
          ]),
          Type.Intersect([
            CZLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('czLocal') }),
          ]),
          Type.Intersect([
            DKLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('dkLocal') }),
          ]),
          Type.Intersect([
            HKLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('hkLocal') }),
          ]),
          Type.Intersect([
            HULocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('huLocal') }),
          ]),
          Type.Intersect([
            IbanAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('iban') }),
          ]),
          Type.Intersect([
            NOLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('noLocal') }),
          ]),
          Type.Intersect([
            NZLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('nzLocal') }),
          ]),
          Type.Intersect([
            NumberAndBicAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('numberAndBic') }),
          ]),
          Type.Intersect([
            PLLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('plLocal') }),
          ]),
          Type.Intersect([
            SELocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('seLocal') }),
          ]),
          Type.Intersect([
            SGLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('sgLocal') }),
          ]),
          Type.Intersect([
            UKLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('ukLocal') }),
          ]),
          Type.Intersect([
            USLocalAccountIdentificationSchema,
            Type.Object({ type: Type.Literal('usLocal') }),
          ]),
        ],
        { description: 'Identification of the bank account.' },
      ),
    ),
    accountType: Type.Optional(
      Type.String({ description: 'The type of bank account.', deprecated: true }),
    ),
    bankName: Type.Optional(
      Type.String({
        description: 'The name of the banking institution where the bank account is held.',
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
      }),
    ),
    trustedSource: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'BankAccountInfo', additionalProperties: false },
)

export type BankAccountInfo = Static<typeof BankAccountInfoSchema>

export const BirthDataSchema = Type.Object(
  {
    dateOfBirth: Type.Optional(
      Type.String({ description: "The individual's date of birth, in YYYY-MM-DD format." }),
    ),
  },
  { ref: 'BirthData', additionalProperties: false },
)

export type BirthData = Static<typeof BirthDataSchema>

export const CapabilityProblemEntityRecursiveSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('BankAccount'),
        Type.Literal('Document'),
        Type.Literal('LegalEntity'),
        Type.Literal('product'),
      ]),
    ),
  },
  { ref: 'CapabilityProblemEntity-recursive', additionalProperties: false },
)

export type CapabilityProblemEntityRecursive = Static<typeof CapabilityProblemEntityRecursiveSchema>

export const CapabilityProblemEntitySchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: Type.Optional(Type.String()),
    owner: Type.Optional(CapabilityProblemEntityRecursiveSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('BankAccount'),
        Type.Literal('Document'),
        Type.Literal('LegalEntity'),
        Type.Literal('product'),
      ]),
    ),
  },
  { ref: 'CapabilityProblemEntity', additionalProperties: false },
)

export type CapabilityProblemEntity = Static<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = Type.Object(
  { code: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  { ref: 'RemediatingAction', additionalProperties: false },
)

export type RemediatingAction = Static<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('acceptExternalFunding'),
          Type.Literal('acceptPspFunding'),
          Type.Literal('acceptTransactionInRestrictedCountries'),
          Type.Literal('acceptTransactionInRestrictedCountriesCommercial'),
          Type.Literal('acceptTransactionInRestrictedCountriesConsumer'),
          Type.Literal('acceptTransactionInRestrictedIndustries'),
          Type.Literal('acceptTransactionInRestrictedIndustriesCommercial'),
          Type.Literal('acceptTransactionInRestrictedIndustriesConsumer'),
          Type.Literal('acquiring'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalCommercial'),
          Type.Literal('atmWithdrawalConsumer'),
          Type.Literal('atmWithdrawalInRestrictedCountries'),
          Type.Literal('atmWithdrawalInRestrictedCountriesCommercial'),
          Type.Literal('atmWithdrawalInRestrictedCountriesConsumer'),
          Type.Literal('authorisedPaymentInstrumentUser'),
          Type.Literal('getGrantOffers'),
          Type.Literal('issueBankAccount'),
          Type.Literal('issueCard'),
          Type.Literal('issueCardCommercial'),
          Type.Literal('issueCardConsumer'),
          Type.Literal('issueChargeCard'),
          Type.Literal('issueChargeCardCommercial'),
          Type.Literal('issueCreditLimit'),
          Type.Literal('localAcceptance'),
          Type.Literal('payout'),
          Type.Literal('payoutToTransferInstrument'),
          Type.Literal('processing'),
          Type.Literal('receiveFromBalanceAccount'),
          Type.Literal('receiveFromPlatformPayments'),
          Type.Literal('receiveFromThirdParty'),
          Type.Literal('receiveFromTransferInstrument'),
          Type.Literal('receiveGrants'),
          Type.Literal('receivePayments'),
          Type.Literal('sendToBalanceAccount'),
          Type.Literal('sendToThirdParty'),
          Type.Literal('sendToTransferInstrument'),
          Type.Literal('thirdPartyFunding'),
          Type.Literal('useCard'),
          Type.Literal('useCardCommercial'),
          Type.Literal('useCardConsumer'),
          Type.Literal('useCardInRestrictedCountries'),
          Type.Literal('useCardInRestrictedCountriesCommercial'),
          Type.Literal('useCardInRestrictedCountriesConsumer'),
          Type.Literal('useCardInRestrictedIndustries'),
          Type.Literal('useCardInRestrictedIndustriesCommercial'),
          Type.Literal('useCardInRestrictedIndustriesConsumer'),
          Type.Literal('useChargeCard'),
          Type.Literal('useChargeCardCommercial'),
          Type.Literal('withdrawFromAtm'),
          Type.Literal('withdrawFromAtmCommercial'),
          Type.Literal('withdrawFromAtmConsumer'),
          Type.Literal('withdrawFromAtmInRestrictedCountries'),
          Type.Literal('withdrawFromAtmInRestrictedCountriesCommercial'),
          Type.Literal('withdrawFromAtmInRestrictedCountriesConsumer'),
        ]),
        {
          description:
            'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
        },
      ),
    ),
    code: Type.Optional(Type.String({ description: 'The general error code.' })),
    message: Type.Optional(Type.String({ description: 'The general error message.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('dataMissing'),
          Type.Literal('dataReview'),
          Type.Literal('invalidInput'),
          Type.Literal('pendingStatus'),
          Type.Literal('rejected'),
        ],
        {
          description:
            'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
        },
      ),
    ),
    remediatingActions: Type.Optional(
      Type.Array(RemediatingActionSchema, {
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
  },
  { ref: 'VerificationError-recursive', additionalProperties: false },
)

export type VerificationErrorRecursive = Static<typeof VerificationErrorRecursiveSchema>

export const VerificationErrorSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('acceptExternalFunding'),
          Type.Literal('acceptPspFunding'),
          Type.Literal('acceptTransactionInRestrictedCountries'),
          Type.Literal('acceptTransactionInRestrictedCountriesCommercial'),
          Type.Literal('acceptTransactionInRestrictedCountriesConsumer'),
          Type.Literal('acceptTransactionInRestrictedIndustries'),
          Type.Literal('acceptTransactionInRestrictedIndustriesCommercial'),
          Type.Literal('acceptTransactionInRestrictedIndustriesConsumer'),
          Type.Literal('acquiring'),
          Type.Literal('atmWithdrawal'),
          Type.Literal('atmWithdrawalCommercial'),
          Type.Literal('atmWithdrawalConsumer'),
          Type.Literal('atmWithdrawalInRestrictedCountries'),
          Type.Literal('atmWithdrawalInRestrictedCountriesCommercial'),
          Type.Literal('atmWithdrawalInRestrictedCountriesConsumer'),
          Type.Literal('authorisedPaymentInstrumentUser'),
          Type.Literal('getGrantOffers'),
          Type.Literal('issueBankAccount'),
          Type.Literal('issueCard'),
          Type.Literal('issueCardCommercial'),
          Type.Literal('issueCardConsumer'),
          Type.Literal('issueChargeCard'),
          Type.Literal('issueChargeCardCommercial'),
          Type.Literal('issueCreditLimit'),
          Type.Literal('localAcceptance'),
          Type.Literal('payout'),
          Type.Literal('payoutToTransferInstrument'),
          Type.Literal('processing'),
          Type.Literal('receiveFromBalanceAccount'),
          Type.Literal('receiveFromPlatformPayments'),
          Type.Literal('receiveFromThirdParty'),
          Type.Literal('receiveFromTransferInstrument'),
          Type.Literal('receiveGrants'),
          Type.Literal('receivePayments'),
          Type.Literal('sendToBalanceAccount'),
          Type.Literal('sendToThirdParty'),
          Type.Literal('sendToTransferInstrument'),
          Type.Literal('thirdPartyFunding'),
          Type.Literal('useCard'),
          Type.Literal('useCardCommercial'),
          Type.Literal('useCardConsumer'),
          Type.Literal('useCardInRestrictedCountries'),
          Type.Literal('useCardInRestrictedCountriesCommercial'),
          Type.Literal('useCardInRestrictedCountriesConsumer'),
          Type.Literal('useCardInRestrictedIndustries'),
          Type.Literal('useCardInRestrictedIndustriesCommercial'),
          Type.Literal('useCardInRestrictedIndustriesConsumer'),
          Type.Literal('useChargeCard'),
          Type.Literal('useChargeCardCommercial'),
          Type.Literal('withdrawFromAtm'),
          Type.Literal('withdrawFromAtmCommercial'),
          Type.Literal('withdrawFromAtmConsumer'),
          Type.Literal('withdrawFromAtmInRestrictedCountries'),
          Type.Literal('withdrawFromAtmInRestrictedCountriesCommercial'),
          Type.Literal('withdrawFromAtmInRestrictedCountriesConsumer'),
        ]),
        {
          description:
            'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
        },
      ),
    ),
    code: Type.Optional(Type.String({ description: 'The general error code.' })),
    message: Type.Optional(Type.String({ description: 'The general error message.' })),
    remediatingActions: Type.Optional(
      Type.Array(RemediatingActionSchema, {
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
    subErrors: Type.Optional(
      Type.Array(VerificationErrorRecursiveSchema, {
        description:
          'An array containing more granular information about the cause of the verification error.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('dataMissing'),
          Type.Literal('dataReview'),
          Type.Literal('invalidInput'),
          Type.Literal('pendingStatus'),
          Type.Literal('rejected'),
        ],
        {
          description:
            'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
        },
      ),
    ),
  },
  { ref: 'VerificationError', additionalProperties: false },
)

export type VerificationError = Static<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = Type.Object(
  {
    entity: Type.Optional(CapabilityProblemEntitySchema),
    verificationErrors: Type.Optional(Type.Array(VerificationErrorSchema)),
  },
  { ref: 'CapabilityProblem', additionalProperties: false },
)

export type CapabilityProblem = Static<typeof CapabilityProblemSchema>

export const FinancierSchema = Type.Object(
  {
    amount: AmountSchema,
    firstName: Type.String({ description: "The financier's first name." }),
    lastName: Type.String({ description: "The financier's last name." }),
    location: Type.String({
      description:
        'The city and country/region where the financier is currently located. For example: Chicago, USA',
    }),
  },
  { ref: 'Financier', additionalProperties: false },
)

export type Financier = Static<typeof FinancierSchema>

export const SourceOfFundsSchema = Type.Object(
  {
    adyenProcessedFunds: Type.Boolean({
      description:
        'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
    }),
    amount: Type.Optional(AmountSchema),
    assetMonthsHeld: Type.Optional(
      Type.Integer({
        description:
          'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
      }),
    ),
    cryptocurrencyExchange: Type.Optional(
      Type.String({
        description:
          'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
      }),
    ),
    dateOfFundsReceived: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
      }),
    ),
    dateOfSourceEvent: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
      }),
    ),
    financiers: Type.Optional(
      Type.Array(FinancierSchema, {
        description:
          'Required if `type` is **thirdPartyFunding**. Information about the financiers.',
      }),
    ),
    originatorLegalEntityId: Type.Optional(
      Type.String({
        description:
          'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
      }),
    ),
    purpose: Type.Optional(
      Type.String({
        description: 'Required if `type` is **donations**. The reason for receiving the funds.',
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description:
          'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('business'),
          Type.Literal('employment'),
          Type.Literal('donations'),
          Type.Literal('inheritance'),
          Type.Literal('financialAid'),
          Type.Literal('rentalIncome'),
          Type.Literal('dividendIncome'),
          Type.Literal('royaltyIncome'),
          Type.Literal('thirdPartyFunding'),
          Type.Literal('pensionIncome'),
          Type.Literal('insuranceSettlement'),
          Type.Literal('cryptocurrencyIncome'),
          Type.Literal('assetSale'),
          Type.Literal('loans'),
          Type.Literal('gamblingWinnings'),
        ],
        {
          description:
            'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
        },
      ),
    ),
    website: Type.Optional(
      Type.String({
        description:
          'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
      }),
    ),
  },
  { ref: 'SourceOfFunds', additionalProperties: false },
)

export type SourceOfFunds = Static<typeof SourceOfFundsSchema>

export const WebDataSchema = Type.Object(
  {
    webAddress: Type.Optional(
      Type.String({ description: 'The URL of the website or the app store URL.' }),
    ),
    webAddressId: Type.Optional(
      Type.String({ description: 'The unique identifier of the web address.', readOnly: true }),
    ),
  },
  { ref: 'WebData', additionalProperties: false },
)

export type WebData = Static<typeof WebDataSchema>

export const WebDataExemptionSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union([Type.Literal('noOnlinePresence'), Type.Literal('notCollectedDuringOnboarding')], {
        description:
          'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
      }),
    ),
  },
  { ref: 'WebDataExemption', additionalProperties: false },
)

export type WebDataExemption = Static<typeof WebDataExemptionSchema>

export const BusinessLineSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier of the business line.', readOnly: true }),
    industryCode: Type.String({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: Type.Optional(
      Type.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    legalEntityId: Type.String({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    problems: Type.Optional(
      Type.Array(CapabilityProblemSchema, {
        description: 'The verification errors related to capabilities for this supporting entity.',
      }),
    ),
    salesChannels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: Type.Union(
      [Type.Literal('paymentProcessing'), Type.Literal('issuing'), Type.Literal('banking')],
      {
        description:
          'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      },
    ),
    sourceOfFunds: Type.Optional(SourceOfFundsSchema),
    webData: Type.Optional(
      Type.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Type.Optional(WebDataExemptionSchema),
  },
  { ref: 'BusinessLine', additionalProperties: false },
)

export type BusinessLine = Static<typeof BusinessLineSchema>

export const BusinessLineInfoSchema = Type.Object(
  {
    industryCode: Type.String({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: Type.Optional(
      Type.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    legalEntityId: Type.String({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    salesChannels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: Type.Union(
      [Type.Literal('paymentProcessing'), Type.Literal('issuing'), Type.Literal('banking')],
      {
        description:
          'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      },
    ),
    sourceOfFunds: Type.Optional(SourceOfFundsSchema),
    webData: Type.Optional(
      Type.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Type.Optional(WebDataExemptionSchema),
  },
  { ref: 'BusinessLineInfo', additionalProperties: false },
)

export type BusinessLineInfo = Static<typeof BusinessLineInfoSchema>

export const BusinessLineInfoUpdateSchema = Type.Object(
  {
    industryCode: Type.Optional(
      Type.String({
        description:
          'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
      }),
    ),
    industryCodeDescription: Type.Optional(
      Type.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    salesChannels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    sourceOfFunds: Type.Optional(SourceOfFundsSchema),
    webData: Type.Optional(
      Type.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: Type.Optional(WebDataExemptionSchema),
  },
  { ref: 'BusinessLineInfoUpdate', additionalProperties: false },
)

export type BusinessLineInfoUpdate = Static<typeof BusinessLineInfoUpdateSchema>

export const BusinessLinesSchema = Type.Object(
  { businessLines: Type.Array(BusinessLineSchema, { description: 'List of business lines.' }) },
  { ref: 'BusinessLines', additionalProperties: false },
)

export type BusinessLines = Static<typeof BusinessLinesSchema>

export const CalculatePciStatusRequestSchema = Type.Object(
  {
    additionalSalesChannels: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('eCommerce'),
          Type.Literal('ecomMoto'),
          Type.Literal('pos'),
          Type.Literal('posMoto'),
        ]),
        {
          description:
            'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
        },
      ),
    ),
  },
  { ref: 'CalculatePciStatusRequest', additionalProperties: false },
)

export type CalculatePciStatusRequest = Static<typeof CalculatePciStatusRequestSchema>

export const CalculatePciStatusResponseSchema = Type.Object(
  {
    signingRequired: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
      }),
    ),
  },
  { ref: 'CalculatePciStatusResponse', additionalProperties: false },
)

export type CalculatePciStatusResponse = Static<typeof CalculatePciStatusResponseSchema>

export const CalculateTermsOfServiceStatusResponseSchema = Type.Object(
  {
    termsOfServiceTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('adyenAccount'),
          Type.Literal('adyenCapital'),
          Type.Literal('adyenCapitalCashAdvance'),
          Type.Literal('adyenCard'),
          Type.Literal('adyenChargeCard'),
          Type.Literal('adyenForPlatformsAdvanced'),
          Type.Literal('adyenForPlatformsManage'),
          Type.Literal('adyenFranchisee'),
          Type.Literal('adyenIssuing'),
          Type.Literal('adyenPccr'),
          Type.Literal('directDebit'),
          Type.Literal('kycOnInvite'),
        ]),
        {
          description:
            'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
        },
      ),
    ),
  },
  { ref: 'CalculateTermsOfServiceStatusResponse', additionalProperties: false },
)

export type CalculateTermsOfServiceStatusResponse = Static<
  typeof CalculateTermsOfServiceStatusResponseSchema
>

export const CapabilitySettingsSchema = Type.Object(
  {
    amountPerIndustry: Type.Optional(
      Type.Record(Type.String(), AmountSchema, {
        description: 'The maximum amount a card holder can spend per industry.',
      }),
    ),
    authorizedCardUsers: Type.Optional(
      Type.Boolean({ description: 'The number of card holders who can use the card.' }),
    ),
    fundingSource: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')]),
        { description: 'The funding source of the card, for example **debit**.' },
      ),
    ),
    interval: Type.Optional(
      Type.Union([Type.Literal('daily'), Type.Literal('monthly'), Type.Literal('weekly')], {
        description: 'The period when the rule conditions apply.',
      }),
    ),
    maxAmount: Type.Optional(AmountSchema),
  },
  { ref: 'CapabilitySettings', additionalProperties: false },
)

export type CapabilitySettings = Static<typeof CapabilitySettingsSchema>

export const CheckTaxElectronicDeliveryConsentResponseSchema = Type.Object(
  {
    US1099k: Type.Optional(
      Type.Boolean({ description: 'Consent to electronically deliver tax form US1099-K.' }),
    ),
  },
  { ref: 'CheckTaxElectronicDeliveryConsentResponse', additionalProperties: false },
)

export type CheckTaxElectronicDeliveryConsentResponse = Static<
  typeof CheckTaxElectronicDeliveryConsentResponseSchema
>

export const DataReviewConfirmationResponseSchema = Type.Object(
  {
    dataReviewedAt: Type.Optional(
      Type.String({ description: 'Date when data review was confirmed.' }),
    ),
  },
  { ref: 'DataReviewConfirmationResponse', additionalProperties: false },
)

export type DataReviewConfirmationResponse = Static<typeof DataReviewConfirmationResponseSchema>

export const OwnerEntitySchema = Type.Object(
  {
    id: Type.String({
      description:
        'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    }),
    type: Type.String({
      description:
        'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
    }),
  },
  { ref: 'OwnerEntity', additionalProperties: false },
)

export type OwnerEntity = Static<typeof OwnerEntitySchema>

export const DocumentSchema = Type.Object(
  {
    attachment: Type.Optional(AttachmentSchema),
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, {
        description:
          'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
      }),
    ),
    creationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation date of the document.',
        readOnly: true,
      }),
    ),
    description: Type.String({ description: 'Your description for the document.' }),
    expiryDate: Type.Optional(
      Type.String({
        description: 'The expiry date of the document, in YYYY-MM-DD format.',
        deprecated: true,
      }),
    ),
    fileName: Type.Optional(Type.String({ description: 'The filename of the document.' })),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the document.', readOnly: true }),
    ),
    issuerCountry: Type.Optional(
      Type.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      }),
    ),
    issuerState: Type.Optional(
      Type.String({
        description: 'The state or province where the document was issued (AU only).',
        deprecated: true,
      }),
    ),
    modificationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The modification date of the document.',
        readOnly: true,
      }),
    ),
    number: Type.Optional(Type.String({ description: 'The number in the document.' })),
    owner: Type.Optional(OwnerEntitySchema),
    type: Type.Union(
      [
        Type.Literal('bankStatement'),
        Type.Literal('driversLicense'),
        Type.Literal('identityCard'),
        Type.Literal('nationalIdNumber'),
        Type.Literal('passport'),
        Type.Literal('proofOfAddress'),
        Type.Literal('proofOfNationalIdNumber'),
        Type.Literal('proofOfResidency'),
        Type.Literal('registrationDocument'),
        Type.Literal('vatDocument'),
        Type.Literal('proofOfOrganizationTaxInfo'),
        Type.Literal('proofOfIndividualTaxId'),
        Type.Literal('proofOfOwnership'),
        Type.Literal('proofOfSignatory'),
        Type.Literal('liveSelfie'),
        Type.Literal('proofOfIndustry'),
        Type.Literal('constitutionalDocument'),
        Type.Literal('proofOfFundingOrWealthSource'),
        Type.Literal('proofOfRelationship'),
        Type.Literal('proofOfDirector'),
      ],
      {
        description:
          'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
      },
    ),
  },
  { ref: 'Document', additionalProperties: false },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentPageSchema = Type.Object(
  {
    pageName: Type.Optional(Type.String()),
    pageNumber: Type.Optional(Type.Integer()),
    type: Type.Optional(
      Type.Union([Type.Literal('BACK'), Type.Literal('FRONT'), Type.Literal('UNDEFINED')]),
    ),
  },
  { ref: 'DocumentPage', additionalProperties: false },
)

export type DocumentPage = Static<typeof DocumentPageSchema>

export const DocumentReferenceSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'Identifies whether the document is active and used for checks.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Your description for the document.' })),
    fileName: Type.Optional(Type.String({ description: 'Document name.' })),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the resource.' })),
    modificationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The modification date of the document.' }),
    ),
    pages: Type.Optional(Type.Array(DocumentPageSchema, { description: 'List of document pages' })),
    type: Type.Optional(
      Type.String({
        description: 'Type of document, used when providing an ID number or uploading a document.',
      }),
    ),
  },
  { ref: 'DocumentReference', additionalProperties: false },
)

export type DocumentReference = Static<typeof DocumentReferenceSchema>

export const EntityReferenceSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'The unique identifier of the resource.' })) },
  { ref: 'EntityReference', additionalProperties: false },
)

export type EntityReference = Static<typeof EntityReferenceSchema>

export const FinancialReportSchema = Type.Object(
  {
    annualTurnover: Type.Optional(
      Type.String({ description: 'The annual turnover of the business.' }),
    ),
    balanceSheetTotal: Type.Optional(
      Type.String({ description: 'The balance sheet total of the business.' }),
    ),
    currencyOfFinancialData: Type.Optional(
      Type.String({ description: 'The currency used for the financial data.' }),
    ),
    dateOfFinancialData: Type.Optional(
      Type.String({
        description: 'The date the financial data were provided, in YYYY-MM-DD format.',
      }),
    ),
    employeeCount: Type.Optional(
      Type.String({ description: 'The number of employees of the business.' }),
    ),
    netAssets: Type.Optional(Type.String({ description: 'The net assets of the business.' })),
  },
  { ref: 'FinancialReport', additionalProperties: false },
)

export type FinancialReport = Static<typeof FinancialReportSchema>

export const GeneratePciDescriptionRequestSchema = Type.Object(
  {
    additionalSalesChannels: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('eCommerce'),
          Type.Literal('ecomMoto'),
          Type.Literal('pos'),
          Type.Literal('posMoto'),
        ]),
        {
          description:
            'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
        },
      ),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
      }),
    ),
  },
  { ref: 'GeneratePciDescriptionRequest', additionalProperties: false },
)

export type GeneratePciDescriptionRequest = Static<typeof GeneratePciDescriptionRequestSchema>

export const GeneratePciDescriptionResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The generated questionnaires in a base64 encoded format.' }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
      }),
    ),
    pciTemplateReferences: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
      }),
    ),
  },
  { ref: 'GeneratePciDescriptionResponse', additionalProperties: false },
)

export type GeneratePciDescriptionResponse = Static<typeof GeneratePciDescriptionResponseSchema>

export const GetAcceptedTermsOfServiceDocumentResponseSchema = Type.Object(
  {
    document: Type.Optional(
      Type.String({
        description:
          'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the legal entity.' })),
    termsOfServiceAcceptanceReference: Type.Optional(
      Type.String({
        description: 'An Adyen-generated reference for the accepted Terms of Service.',
      }),
    ),
    termsOfServiceDocumentFormat: Type.Optional(
      Type.Union([Type.Literal('JSON'), Type.Literal('PDF'), Type.Literal('TXT')], {
        description: 'The format of the Terms of Service document.',
      }),
    ),
  },
  { ref: 'GetAcceptedTermsOfServiceDocumentResponse', additionalProperties: false },
)

export type GetAcceptedTermsOfServiceDocumentResponse = Static<
  typeof GetAcceptedTermsOfServiceDocumentResponseSchema
>

export const PciDocumentInfoSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the signed questionnaire.' }),
    ),
    validUntil: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  },
  { ref: 'PciDocumentInfo', additionalProperties: false },
)

export type PciDocumentInfo = Static<typeof PciDocumentInfoSchema>

export const GetPciQuestionnaireInfosResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(PciDocumentInfoSchema, {
        description: 'Information about the signed PCI questionnaires.',
      }),
    ),
  },
  { ref: 'GetPciQuestionnaireInfosResponse', additionalProperties: false },
)

export type GetPciQuestionnaireInfosResponse = Static<typeof GetPciQuestionnaireInfosResponseSchema>

export const GetPciQuestionnaireResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The generated questionnaire in a base64 encoded format.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the signed questionnaire.' }),
    ),
    validUntil: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  },
  { ref: 'GetPciQuestionnaireResponse', additionalProperties: false },
)

export type GetPciQuestionnaireResponse = Static<typeof GetPciQuestionnaireResponseSchema>

export const TermsOfServiceAcceptanceInfoSchema = Type.Object(
  {
    acceptedBy: Type.Optional(
      Type.String({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    acceptedFor: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the legal entity for which the Terms of Service are accepted.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'An Adyen-generated reference for the accepted Terms of Service.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('adyenAccount'),
          Type.Literal('adyenCapital'),
          Type.Literal('adyenCapitalCashAdvance'),
          Type.Literal('adyenCard'),
          Type.Literal('adyenChargeCard'),
          Type.Literal('adyenForPlatformsAdvanced'),
          Type.Literal('adyenForPlatformsManage'),
          Type.Literal('adyenFranchisee'),
          Type.Literal('adyenIssuing'),
          Type.Literal('adyenPccr'),
          Type.Literal('directDebit'),
          Type.Literal('kycOnInvite'),
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
        },
      ),
    ),
    validTo: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
      }),
    ),
  },
  { ref: 'TermsOfServiceAcceptanceInfo', additionalProperties: false },
)

export type TermsOfServiceAcceptanceInfo = Static<typeof TermsOfServiceAcceptanceInfoSchema>

export const GetTermsOfServiceAcceptanceInfosResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(TermsOfServiceAcceptanceInfoSchema, {
        description: 'The Terms of Service acceptance information.',
      }),
    ),
  },
  { ref: 'GetTermsOfServiceAcceptanceInfosResponse', additionalProperties: false },
)

export type GetTermsOfServiceAcceptanceInfosResponse = Static<
  typeof GetTermsOfServiceAcceptanceInfosResponseSchema
>

export const GetTermsOfServiceDocumentRequestSchema = Type.Object(
  {
    language: Type.String({
      description:
        'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
    }),
    termsOfServiceDocumentFormat: Type.Optional(
      Type.String({
        description:
          'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('adyenAccount'),
        Type.Literal('adyenCapital'),
        Type.Literal('adyenCapitalCashAdvance'),
        Type.Literal('adyenCard'),
        Type.Literal('adyenChargeCard'),
        Type.Literal('adyenForPlatformsAdvanced'),
        Type.Literal('adyenForPlatformsManage'),
        Type.Literal('adyenFranchisee'),
        Type.Literal('adyenIssuing'),
        Type.Literal('adyenPccr'),
        Type.Literal('directDebit'),
        Type.Literal('kycOnInvite'),
      ],
      {
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      },
    ),
  },
  { ref: 'GetTermsOfServiceDocumentRequest', additionalProperties: false },
)

export type GetTermsOfServiceDocumentRequest = Static<typeof GetTermsOfServiceDocumentRequestSchema>

export const GetTermsOfServiceDocumentResponseSchema = Type.Object(
  {
    document: Type.Optional(
      Type.String({ description: 'The Terms of Service document in Base64-encoded format.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique identifier of the legal entity.' })),
    language: Type.Optional(
      Type.String({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentFormat: Type.Optional(
      Type.String({ description: 'The format of the Terms of Service document.' }),
    ),
    termsOfServiceDocumentId: Type.Optional(
      Type.String({ description: 'The unique identifier of the Terms of Service document.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('adyenAccount'),
          Type.Literal('adyenCapital'),
          Type.Literal('adyenCapitalCashAdvance'),
          Type.Literal('adyenCard'),
          Type.Literal('adyenChargeCard'),
          Type.Literal('adyenForPlatformsAdvanced'),
          Type.Literal('adyenForPlatformsManage'),
          Type.Literal('adyenFranchisee'),
          Type.Literal('adyenIssuing'),
          Type.Literal('adyenPccr'),
          Type.Literal('directDebit'),
          Type.Literal('kycOnInvite'),
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
        },
      ),
    ),
  },
  { ref: 'GetTermsOfServiceDocumentResponse', additionalProperties: false },
)

export type GetTermsOfServiceDocumentResponse = Static<
  typeof GetTermsOfServiceDocumentResponseSchema
>

export const IdentificationDataSchema = Type.Object(
  {
    cardNumber: Type.Optional(
      Type.String({ description: 'The card number of the document that was issued (AU only).' }),
    ),
    expiryDate: Type.Optional(
      Type.String({ description: 'The expiry date of the document, in YYYY-MM-DD format.' }),
    ),
    issuerCountry: Type.Optional(
      Type.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      }),
    ),
    issuerState: Type.Optional(
      Type.String({
        description: 'The state or province where the document was issued (AU only).',
      }),
    ),
    nationalIdExempt: Type.Optional(
      Type.Boolean({
        description:
          'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
      }),
    ),
    number: Type.Optional(Type.String({ description: 'The number in the document.' })),
    type: Type.Union(
      [
        Type.Literal('nationalIdNumber'),
        Type.Literal('passport'),
        Type.Literal('driversLicense'),
        Type.Literal('identityCard'),
      ],
      {
        description:
          'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
      },
    ),
  },
  { ref: 'IdentificationData', additionalProperties: false },
)

export type IdentificationData = Static<typeof IdentificationDataSchema>

export const NameSchema = Type.Object(
  {
    firstName: Type.String({
      description:
        "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    infix: Type.Optional(
      Type.String({
        description:
          "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
    ),
    lastName: Type.String({
      description:
        "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
  },
  { ref: 'Name', additionalProperties: false },
)

export type Name = Static<typeof NameSchema>

export const PhoneNumberSchema = Type.Object(
  {
    number: Type.String({
      description:
        'The full phone number, including the country code. For example, **+3112345678**.',
    }),
    phoneCountryCode: Type.Optional(
      Type.String({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
      }),
    ),
  },
  { ref: 'PhoneNumber', additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const SupportSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'The support email address of the legal entity. Required if you have a platform setup.',
      }),
    ),
    phone: Type.Optional(PhoneNumberSchema),
  },
  { ref: 'Support', additionalProperties: false },
)

export type Support = Static<typeof SupportSchema>

export const TaxInformationSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      }),
    ),
    number: Type.Optional(
      Type.String({ description: 'The tax ID number (TIN) of the organization or individual.' }),
    ),
    numberAbsent: Type.Optional(
      Type.Boolean({
        description:
          'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
      }),
    ),
  },
  { ref: 'TaxInformation', additionalProperties: false },
)

export type TaxInformation = Static<typeof TaxInformationSchema>

export const IndividualSchema = Type.Object(
  {
    birthData: Type.Optional(BirthDataSchema),
    email: Type.Optional(Type.String({ description: 'The email address of the legal entity.' })),
    identificationData: Type.Optional(IdentificationDataSchema),
    name: NameSchema,
    nationality: Type.Optional(Type.String({ description: "The individual's nationality." })),
    phone: Type.Optional(PhoneNumberSchema),
    residentialAddress: AddressSchema,
    support: Type.Optional(SupportSchema),
    taxInformation: Type.Optional(
      Type.Array(TaxInformationSchema, { description: 'The tax information of the individual.' }),
    ),
    webData: Type.Optional(WebDataSchema),
  },
  { ref: 'Individual', additionalProperties: false },
)

export type Individual = Static<typeof IndividualSchema>

export const SupportingEntityCapabilitySchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Supporting entity reference ', readOnly: true })),
    requested: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the supporting entity capability is requested. ',
        readOnly: true,
      }),
    ),
    verificationStatus: Type.Optional(
      Type.String({
        description:
          'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SupportingEntityCapability', additionalProperties: false },
)

export type SupportingEntityCapability = Static<typeof SupportingEntityCapabilitySchema>

export const LegalEntityCapabilitySchema = Type.Object(
  {
    allowed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
        readOnly: true,
      }),
    ),
    allowedLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('high'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('notApplicable'),
        ],
        {
          description:
            'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
          readOnly: true,
        },
      ),
    ),
    allowedSettings: Type.Optional(CapabilitySettingsSchema),
    requested: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
        readOnly: true,
      }),
    ),
    requestedLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('high'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('notApplicable'),
        ],
        {
          description:
            'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
          readOnly: true,
        },
      ),
    ),
    requestedSettings: Type.Optional(CapabilitySettingsSchema),
    transferInstruments: Type.Optional(
      Type.Array(SupportingEntityCapabilitySchema, {
        description:
          'The capability status of transfer instruments associated with the legal entity.',
        readOnly: true,
      }),
    ),
    verificationStatus: Type.Optional(
      Type.String({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  },
  { ref: 'LegalEntityCapability', additionalProperties: false },
)

export type LegalEntityCapability = Static<typeof LegalEntityCapabilitySchema>

export const LegalEntityAssociationSchema = Type.Object(
  {
    associatorId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
        readOnly: true,
      }),
    ),
    entityType: Type.Optional(
      Type.String({
        description:
          'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
        readOnly: true,
      }),
    ),
    jobTitle: Type.Optional(
      Type.String({
        description:
          "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
      }),
    ),
    legalEntityId: Type.String({
      description:
        'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
        readOnly: true,
      }),
    ),
    nominee: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description:
          "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
      }),
    ),
    settlorExemptionReason: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('definedBeneficiary'),
        Type.Literal('director'),
        Type.Literal('immediateParentCompany'),
        Type.Literal('legalRepresentative'),
        Type.Literal('pciSignatory'),
        Type.Literal('protector'),
        Type.Literal('secondaryPartner'),
        Type.Literal('secondaryTrustee'),
        Type.Literal('settlor'),
        Type.Literal('signatory'),
        Type.Literal('soleProprietorship'),
        Type.Literal('trust'),
        Type.Literal('trustOwnership'),
        Type.Literal('uboThroughControl'),
        Type.Literal('uboThroughOwnership'),
        Type.Literal('ultimateParentCompany'),
        Type.Literal('undefinedBeneficiary'),
        Type.Literal('unincorporatedPartnership'),
      ],
      {
        description:
          'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
      },
    ),
  },
  { ref: 'LegalEntityAssociation', additionalProperties: false },
)

export type LegalEntityAssociation = Static<typeof LegalEntityAssociationSchema>

export const StockDataSchema = Type.Object(
  {
    marketIdentifier: Type.Optional(
      Type.String({
        description:
          "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
      }),
    ),
    stockNumber: Type.Optional(
      Type.String({
        description:
          'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
      }),
    ),
    tickerSymbol: Type.Optional(Type.String({ description: 'The stock ticker symbol.' })),
  },
  { ref: 'StockData', additionalProperties: false },
)

export type StockData = Static<typeof StockDataSchema>

export const TaxReportingClassificationSchema = Type.Object(
  {
    businessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('other'),
          Type.Literal('listedPublicCompany'),
          Type.Literal('subsidiaryOfListedPublicCompany'),
          Type.Literal('governmentalOrganization'),
          Type.Literal('internationalOrganization'),
          Type.Literal('financialInstitution'),
        ],
        {
          description:
            "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
        },
      ),
    ),
    financialInstitutionNumber: Type.Optional(
      Type.String({
        description:
          'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
      }),
    ),
    mainSourceOfIncome: Type.Optional(
      Type.Union(
        [
          Type.Literal('businessOperation'),
          Type.Literal('realEstateSales'),
          Type.Literal('investmentInterestOrRoyalty'),
          Type.Literal('propertyRental'),
          Type.Literal('other'),
        ],
        {
          description:
            "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('nonFinancialNonReportable'),
          Type.Literal('financialNonReportable'),
          Type.Literal('nonFinancialActive'),
          Type.Literal('nonFinancialPassive'),
        ],
        {
          description:
            'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
        },
      ),
    ),
  },
  { ref: 'TaxReportingClassification', additionalProperties: false },
)

export type TaxReportingClassification = Static<typeof TaxReportingClassificationSchema>

export const OrganizationSchema = Type.Object(
  {
    countryOfGoverningLaw: Type.Optional(
      Type.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: Type.Optional(
      Type.String({
        description: 'The date when the organization was incorporated in YYYY-MM-DD format.',
      }),
    ),
    dateOfInitiationOfLegalProceeding: Type.Optional(
      Type.String({
        description:
          'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Your description for the organization.' }),
    ),
    doingBusinessAs: Type.Optional(
      Type.String({
        description:
          "The organization's trading name, if different from the registered legal name.",
      }),
    ),
    doingBusinessAsAbsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
        }),
        Type.Null(),
      ]),
    ),
    economicSector: Type.Optional(
      Type.String({
        description:
          'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the legal entity.' })),
    financialReports: Type.Optional(
      Type.Array(FinancialReportSchema, {
        description: 'The financial report information of the organization.',
      }),
    ),
    globalLegalEntityIdentifier: Type.Optional(
      Type.String({
        description:
          'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
      }),
    ),
    headOfficeIndicator: Type.Optional(
      Type.Boolean({
        description:
          "Indicates that the registered business address is also the company's headquarters.",
      }),
    ),
    institutionalSector: Type.Optional(
      Type.Union(
        [
          Type.Literal('nonFinancialCorporation'),
          Type.Literal('centralBank'),
          Type.Literal('creditInstitutions'),
          Type.Literal('depositTakingCorporations'),
          Type.Literal('moneyMarketFunds'),
          Type.Literal('nonMMFInvestmentFunds'),
          Type.Literal('financialVehicleCorporation'),
          Type.Literal('otherFinancialIntermediaries'),
          Type.Literal('financialAuxiliaries'),
          Type.Literal('captiveFinancialInstitutionsAndMoneyLenders'),
          Type.Literal('insuranceCorporations'),
          Type.Literal('pensionFunds'),
          Type.Literal('centralGovernment'),
          Type.Literal('stateGovernment'),
          Type.Literal('localGovernment'),
          Type.Literal('socialSecurityFunds'),
          Type.Literal('nonProfitInstitutionsServingHouseholds'),
        ],
        { description: 'The institutional sector the organization operates within.' },
      ),
    ),
    legalForm: Type.Optional(
      Type.String({
        description:
          'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
      }),
    ),
    legalName: Type.String({
      description:
        "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    phone: Type.Optional(PhoneNumberSchema),
    principalPlaceOfBusiness: Type.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: Type.Optional(
      Type.String({ description: "The organization's registration number." }),
    ),
    registrationNumberAbsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
        }),
        Type.Null(),
      ]),
    ),
    residentialAddressIndicator: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        Type.Null(),
      ]),
    ),
    statusOfLegalProceeding: Type.Optional(
      Type.Union(
        [
          Type.Literal('noLegalActionsTaken'),
          Type.Literal('underJudicialAdministration'),
          Type.Literal('bankruptcyInsolvency'),
          Type.Literal('otherLegalMeasures'),
        ],
        {
          description:
            'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
        },
      ),
    ),
    stockData: Type.Optional(StockDataSchema),
    support: Type.Optional(SupportSchema),
    taxInformation: Type.Optional(
      Type.Array(TaxInformationSchema, { description: 'The tax information of the organization.' }),
    ),
    taxReportingClassification: Type.Optional(TaxReportingClassificationSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('associationIncorporated'),
          Type.Literal('governmentalOrganization'),
          Type.Literal('listedPublicCompany'),
          Type.Literal('nonProfit'),
          Type.Literal('partnershipIncorporated'),
          Type.Literal('privateCompany'),
        ],
        {
          description:
            'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
        },
      ),
    ),
    vatAbsenceReason: Type.Optional(
      Type.Union([Type.Literal('industryExemption'), Type.Literal('belowTaxThreshold')], {
        description:
          'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Type.Optional(Type.String({ description: "The organization's VAT number." })),
    webData: Type.Optional(WebDataSchema),
  },
  { ref: 'Organization', additionalProperties: false },
)

export type Organization = Static<typeof OrganizationSchema>

export const SoleProprietorshipSchema = Type.Object(
  {
    countryOfGoverningLaw: Type.Optional(
      Type.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: Type.Optional(
      Type.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    doingBusinessAs: Type.Optional(
      Type.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        Type.Null(),
      ]),
    ),
    financialReports: Type.Optional(
      Type.Array(FinancialReportSchema, {
        description: 'The information from the financial report of the sole proprietorship.',
      }),
    ),
    name: Type.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Type.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: Type.Optional(Type.String({ description: 'The registration number.' })),
    residentialAddressIndicator: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        Type.Null(),
      ]),
    ),
    taxAbsent: Type.Optional(
      Type.Union([Type.Boolean({ description: 'The tax information is absent.' }), Type.Null()]),
    ),
    taxInformation: Type.Optional(
      Type.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    vatAbsenceReason: Type.Optional(
      Type.Union([Type.Literal('industryExemption'), Type.Literal('belowTaxThreshold')], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Type.Optional(Type.String({ description: 'The VAT number.' })),
  },
  { ref: 'SoleProprietorship', additionalProperties: false },
)

export type SoleProprietorship = Static<typeof SoleProprietorshipSchema>

export const TransferInstrumentReferenceSchema = Type.Object(
  {
    accountIdentifier: Type.String({ description: 'The masked IBAN or bank account number.' }),
    id: Type.String({ description: 'The unique identifier of the resource.' }),
    realLastFour: Type.Optional(
      Type.String({
        description:
          'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
      }),
    ),
    trustedSource: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'TransferInstrumentReference', additionalProperties: false },
)

export type TransferInstrumentReference = Static<typeof TransferInstrumentReferenceSchema>

export const UndefinedBeneficiarySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The details of the undefined beneficiary.' }),
    ),
    reference: Type.Optional(
      Type.String({ description: 'The reference of the undefined beneficiary.', readOnly: true }),
    ),
  },
  { ref: 'UndefinedBeneficiary', additionalProperties: false },
)

export type UndefinedBeneficiary = Static<typeof UndefinedBeneficiarySchema>

export const TrustSchema = Type.Object(
  {
    countryOfGoverningLaw: Type.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: Type.Optional(
      Type.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
      }),
    ),
    doingBusinessAs: Type.Optional(
      Type.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Type.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: Type.Optional(Type.String({ description: 'The registration number.' })),
    residentialAddressIndicator: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        Type.Null(),
      ]),
    ),
    taxInformation: Type.Optional(
      Type.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('businessTrust'),
        Type.Literal('cashManagementTrust'),
        Type.Literal('charitableTrust'),
        Type.Literal('corporateUnitTrust'),
        Type.Literal('deceasedEstate'),
        Type.Literal('discretionaryTrust'),
        Type.Literal('discretionaryInvestmentTrust'),
        Type.Literal('discretionaryServicesManagementTrust'),
        Type.Literal('discretionaryTradingTrust'),
        Type.Literal('familyTrust'),
        Type.Literal('firstHomeSaverAccountsTrust'),
        Type.Literal('fixedTrust'),
        Type.Literal('fixedUnitTrust'),
        Type.Literal('hybridTrust'),
        Type.Literal('listedPublicUnitTrust'),
        Type.Literal('otherTrust'),
        Type.Literal('pooledSuperannuationTrust'),
        Type.Literal('publicTradingTrust'),
        Type.Literal('unlistedPublicUnitTrust'),
      ],
      {
        description:
          'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
      },
    ),
    undefinedBeneficiaryInfo: Type.Optional(
      Type.Array(UndefinedBeneficiarySchema, {
        description: 'The undefined beneficiary information of the entity.',
      }),
    ),
    vatAbsenceReason: Type.Optional(
      Type.Union([Type.Literal('industryExemption'), Type.Literal('belowTaxThreshold')], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Type.Optional(Type.String({ description: 'The VAT number.' })),
  },
  { ref: 'Trust', additionalProperties: false },
)

export type Trust = Static<typeof TrustSchema>

export const UnincorporatedPartnershipSchema = Type.Object(
  {
    countryOfGoverningLaw: Type.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: Type.Optional(
      Type.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Short description about the Legal Arrangement.' }),
    ),
    doingBusinessAs: Type.Optional(
      Type.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: Type.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: Type.Optional(Type.String({ description: 'The registration number.' })),
    residentialAddressIndicator: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        Type.Null(),
      ]),
    ),
    taxInformation: Type.Optional(
      Type.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('limitedPartnership'),
          Type.Literal('generalPartnership'),
          Type.Literal('familyPartnership'),
          Type.Literal('commercialPartnership'),
          Type.Literal('publicPartnership'),
          Type.Literal('otherPartnership'),
          Type.Literal('gbr'),
          Type.Literal('gmbh'),
          Type.Literal('kgaa'),
          Type.Literal('cv'),
          Type.Literal('vof'),
          Type.Literal('maatschap'),
          Type.Literal('privateFundLimitedPartnership'),
          Type.Literal('businessTrustEntity'),
          Type.Literal('businessPartnership'),
          Type.Literal('limitedLiabilityPartnership'),
          Type.Literal('eg'),
          Type.Literal('cooperative'),
          Type.Literal('vos'),
          Type.Literal('comunidadDeBienes'),
          Type.Literal('herenciaYacente'),
          Type.Literal('comunidadDePropietarios'),
          Type.Literal('sep'),
          Type.Literal('sca'),
          Type.Literal('bt'),
          Type.Literal('kkt'),
          Type.Literal('scs'),
          Type.Literal('snc'),
        ],
        {
          description:
            'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
          readOnly: true,
        },
      ),
    ),
    vatAbsenceReason: Type.Optional(
      Type.Union([Type.Literal('industryExemption'), Type.Literal('belowTaxThreshold')], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      }),
    ),
    vatNumber: Type.Optional(Type.String({ description: 'The VAT number.' })),
  },
  { ref: 'UnincorporatedPartnership', additionalProperties: false },
)

export type UnincorporatedPartnership = Static<typeof UnincorporatedPartnershipSchema>

export const VerificationDeadlineSchema = Type.Object(
  {
    capabilities: Type.Array(
      Type.Union([
        Type.Literal('acceptExternalFunding'),
        Type.Literal('acceptPspFunding'),
        Type.Literal('acceptTransactionInRestrictedCountries'),
        Type.Literal('acceptTransactionInRestrictedCountriesCommercial'),
        Type.Literal('acceptTransactionInRestrictedCountriesConsumer'),
        Type.Literal('acceptTransactionInRestrictedIndustries'),
        Type.Literal('acceptTransactionInRestrictedIndustriesCommercial'),
        Type.Literal('acceptTransactionInRestrictedIndustriesConsumer'),
        Type.Literal('acquiring'),
        Type.Literal('atmWithdrawal'),
        Type.Literal('atmWithdrawalCommercial'),
        Type.Literal('atmWithdrawalConsumer'),
        Type.Literal('atmWithdrawalInRestrictedCountries'),
        Type.Literal('atmWithdrawalInRestrictedCountriesCommercial'),
        Type.Literal('atmWithdrawalInRestrictedCountriesConsumer'),
        Type.Literal('authorisedPaymentInstrumentUser'),
        Type.Literal('getGrantOffers'),
        Type.Literal('issueBankAccount'),
        Type.Literal('issueCard'),
        Type.Literal('issueCardCommercial'),
        Type.Literal('issueCardConsumer'),
        Type.Literal('issueChargeCard'),
        Type.Literal('issueChargeCardCommercial'),
        Type.Literal('issueCreditLimit'),
        Type.Literal('localAcceptance'),
        Type.Literal('payout'),
        Type.Literal('payoutToTransferInstrument'),
        Type.Literal('processing'),
        Type.Literal('receiveFromBalanceAccount'),
        Type.Literal('receiveFromPlatformPayments'),
        Type.Literal('receiveFromThirdParty'),
        Type.Literal('receiveFromTransferInstrument'),
        Type.Literal('receiveGrants'),
        Type.Literal('receivePayments'),
        Type.Literal('sendToBalanceAccount'),
        Type.Literal('sendToThirdParty'),
        Type.Literal('sendToTransferInstrument'),
        Type.Literal('thirdPartyFunding'),
        Type.Literal('useCard'),
        Type.Literal('useCardCommercial'),
        Type.Literal('useCardConsumer'),
        Type.Literal('useCardInRestrictedCountries'),
        Type.Literal('useCardInRestrictedCountriesCommercial'),
        Type.Literal('useCardInRestrictedCountriesConsumer'),
        Type.Literal('useCardInRestrictedIndustries'),
        Type.Literal('useCardInRestrictedIndustriesCommercial'),
        Type.Literal('useCardInRestrictedIndustriesConsumer'),
        Type.Literal('useChargeCard'),
        Type.Literal('useChargeCardCommercial'),
        Type.Literal('withdrawFromAtm'),
        Type.Literal('withdrawFromAtmCommercial'),
        Type.Literal('withdrawFromAtmConsumer'),
        Type.Literal('withdrawFromAtmInRestrictedCountries'),
        Type.Literal('withdrawFromAtmInRestrictedCountriesCommercial'),
        Type.Literal('withdrawFromAtmInRestrictedCountriesConsumer'),
      ]),
      {
        description:
          'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
        readOnly: true,
      },
    ),
    entityIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
        readOnly: true,
      }),
    ),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The date that verification is due by before capabilities are disallowed.',
      readOnly: true,
    }),
  },
  { ref: 'VerificationDeadline', additionalProperties: false },
)

export type VerificationDeadline = Static<typeof VerificationDeadlineSchema>

export const LegalEntitySchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Record(Type.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    documentDetails: Type.Optional(
      Type.Array(DocumentReferenceSchema, {
        description: 'List of documents uploaded for the legal entity.',
      }),
    ),
    documents: Type.Optional(
      Type.Array(EntityReferenceSchema, {
        description: 'List of documents uploaded for the legal entity.',
        deprecated: true,
      }),
    ),
    entityAssociations: Type.Optional(
      Type.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    id: Type.String({ description: 'The unique identifier of the legal entity.', readOnly: true }),
    individual: Type.Optional(IndividualSchema),
    organization: Type.Optional(OrganizationSchema),
    problems: Type.Optional(
      Type.Array(CapabilityProblemSchema, {
        description: 'List of verification errors related to capabilities for the legal entity.',
      }),
    ),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: Type.Optional(SoleProprietorshipSchema),
    transferInstruments: Type.Optional(
      Type.Array(TransferInstrumentReferenceSchema, {
        description: 'List of transfer instruments that the legal entity owns.',
        readOnly: true,
      }),
    ),
    trust: Type.Optional(TrustSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('individual'),
          Type.Literal('organization'),
          Type.Literal('soleProprietorship'),
          Type.Literal('trust'),
          Type.Literal('unincorporatedPartnership'),
        ],
        {
          description:
            'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
        },
      ),
    ),
    unincorporatedPartnership: Type.Optional(UnincorporatedPartnershipSchema),
    verificationDeadlines: Type.Optional(
      Type.Array(VerificationDeadlineSchema, {
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      }),
    ),
    verificationPlan: Type.Optional(
      Type.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { ref: 'LegalEntity', additionalProperties: false },
)

export type LegalEntity = Static<typeof LegalEntitySchema>

export const LegalEntityInfoSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Record(Type.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: Type.Optional(
      Type.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: Type.Optional(IndividualSchema),
    organization: Type.Optional(OrganizationSchema),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: Type.Optional(SoleProprietorshipSchema),
    trust: Type.Optional(TrustSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('individual'),
          Type.Literal('organization'),
          Type.Literal('soleProprietorship'),
          Type.Literal('trust'),
          Type.Literal('unincorporatedPartnership'),
        ],
        {
          description:
            'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
        },
      ),
    ),
    unincorporatedPartnership: Type.Optional(UnincorporatedPartnershipSchema),
    verificationPlan: Type.Optional(
      Type.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { ref: 'LegalEntityInfo', additionalProperties: false },
)

export type LegalEntityInfo = Static<typeof LegalEntityInfoSchema>

export const LegalEntityInfoRequiredTypeSchema = Type.Object(
  {
    capabilities: Type.Optional(
      Type.Record(Type.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: Type.Optional(
      Type.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: Type.Optional(IndividualSchema),
    organization: Type.Optional(OrganizationSchema),
    reference: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: Type.Optional(SoleProprietorshipSchema),
    trust: Type.Optional(TrustSchema),
    type: Type.Union(
      [
        Type.Literal('individual'),
        Type.Literal('organization'),
        Type.Literal('soleProprietorship'),
        Type.Literal('trust'),
        Type.Literal('unincorporatedPartnership'),
      ],
      {
        description:
          'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      },
    ),
    unincorporatedPartnership: Type.Optional(UnincorporatedPartnershipSchema),
    verificationPlan: Type.Optional(
      Type.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { ref: 'LegalEntityInfoRequiredType', additionalProperties: false },
)

export type LegalEntityInfoRequiredType = Static<typeof LegalEntityInfoRequiredTypeSchema>

export const OnboardingLinkSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
      }),
    ),
  },
  { ref: 'OnboardingLink', additionalProperties: false },
)

export type OnboardingLink = Static<typeof OnboardingLinkSchema>

export const OnboardingLinkSettingsSchema = Type.Object(
  {
    acceptedCountries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
      }),
    ),
    allowBankAccountFormatSelection: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
      }),
    ),
    allowDebugUi: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
      }),
    ),
    allowIntraRegionCrossBorderPayout: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
      }),
    ),
    changeLegalEntityType: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
      }),
    ),
    editPrefilledCountry: Type.Optional(
      Type.Boolean({
        description:
          "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
      }),
    ),
    enforceLegalAge: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
      }),
    ),
    hideOnboardingIntroductionIndividual: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionOrganization: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionSoleProprietor: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionTrust: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    instantBankVerification: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
      }),
    ),
    requirePciSignEcomMoto: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
      }),
    ),
    requirePciSignEcommerce: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
      }),
    ),
    requirePciSignPos: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
      }),
    ),
    requirePciSignPosMoto: Type.Optional(
      Type.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
      }),
    ),
    transferInstrumentLimit: Type.Optional(
      Type.Integer({
        description: 'The maximum number of transfer instruments the user can create.',
      }),
    ),
  },
  { ref: 'OnboardingLinkSettings', additionalProperties: false },
)

export type OnboardingLinkSettings = Static<typeof OnboardingLinkSettingsSchema>

export const OnboardingLinkInfoSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.String({
        description:
          'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description: 'The URL where the user is redirected after they complete hosted onboarding.',
      }),
    ),
    settings: Type.Optional(OnboardingLinkSettingsSchema),
    themeId: Type.Optional(
      Type.String({ description: 'The unique identifier of the hosted onboarding theme.' }),
    ),
  },
  { ref: 'OnboardingLinkInfo', additionalProperties: false },
)

export type OnboardingLinkInfo = Static<typeof OnboardingLinkInfoSchema>

export const OnboardingThemeSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time', description: 'The creation date of the theme.' }),
    description: Type.Optional(Type.String({ description: 'The description of the theme.' })),
    id: Type.String({ description: 'The unique identifier of the theme.' }),
    properties: Type.Record(Type.String(), Type.String(), {
      description: 'The properties of the theme.',
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the theme was last updated.',
      }),
    ),
  },
  { ref: 'OnboardingTheme', additionalProperties: false },
)

export type OnboardingTheme = Static<typeof OnboardingThemeSchema>

export const OnboardingThemesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({ description: 'The next page. Only present if there is a next page.' }),
    ),
    previous: Type.Optional(
      Type.String({ description: 'The previous page. Only present if there is a previous page.' }),
    ),
    themes: Type.Array(OnboardingThemeSchema, { description: 'List of onboarding themes.' }),
  },
  { ref: 'OnboardingThemes', additionalProperties: false },
)

export type OnboardingThemes = Static<typeof OnboardingThemesSchema>

export const PciSigningRequestSchema = Type.Object(
  {
    pciTemplateReferences: Type.Array(Type.String(), {
      description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
    }),
    signedBy: Type.String({
      description:
        'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
    }),
  },
  { ref: 'PciSigningRequest', additionalProperties: false },
)

export type PciSigningRequest = Static<typeof PciSigningRequestSchema>

export const PciSigningResponseSchema = Type.Object(
  {
    pciQuestionnaireIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The unique identifiers of the signed PCI documents.',
      }),
    ),
    signedBy: Type.Optional(
      Type.String({
        description:
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
      }),
    ),
  },
  { ref: 'PciSigningResponse', additionalProperties: false },
)

export type PciSigningResponse = Static<typeof PciSigningResponseSchema>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SetTaxElectronicDeliveryConsentRequestSchema = Type.Object(
  {
    US1099k: Type.Optional(
      Type.Boolean({ description: 'Consent to electronically deliver tax form US1099-K.' }),
    ),
  },
  { ref: 'SetTaxElectronicDeliveryConsentRequest', additionalProperties: false },
)

export type SetTaxElectronicDeliveryConsentRequest = Static<
  typeof SetTaxElectronicDeliveryConsentRequestSchema
>

export const TransferInstrumentSchema = Type.Object(
  {
    bankAccount: BankAccountInfoSchema,
    capabilities: Type.Optional(
      Type.Record(Type.String(), SupportingEntityCapabilitySchema, {
        description: 'List of capabilities for this transfer instrument.',
      }),
    ),
    documentDetails: Type.Optional(
      Type.Array(DocumentReferenceSchema, {
        description: 'List of documents uploaded for the transfer instrument.',
      }),
    ),
    id: Type.String({
      description: 'The unique identifier of the transfer instrument.',
      readOnly: true,
    }),
    legalEntityId: Type.String({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    problems: Type.Optional(
      Type.Array(CapabilityProblemSchema, {
        description:
          'The verification errors related to capabilities for this transfer instrument.',
      }),
    ),
    type: Type.Union([Type.Literal('bankAccount'), Type.Literal('recurringDetail')], {
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
    }),
  },
  { ref: 'TransferInstrument', additionalProperties: false },
)

export type TransferInstrument = Static<typeof TransferInstrumentSchema>

export const TransferInstrumentInfoSchema = Type.Object(
  {
    bankAccount: BankAccountInfoSchema,
    legalEntityId: Type.String({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    type: Type.Union([Type.Literal('bankAccount'), Type.Literal('recurringDetail')], {
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
    }),
  },
  { ref: 'TransferInstrumentInfo', additionalProperties: false },
)

export type TransferInstrumentInfo = Static<typeof TransferInstrumentInfoSchema>

export const VerificationErrorsSchema = Type.Object(
  {
    problems: Type.Optional(
      Type.Array(CapabilityProblemSchema, { description: 'List of the verification errors.' }),
    ),
  },
  { ref: 'VerificationErrors', additionalProperties: false },
)

export type VerificationErrors = Static<typeof VerificationErrorsSchema>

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

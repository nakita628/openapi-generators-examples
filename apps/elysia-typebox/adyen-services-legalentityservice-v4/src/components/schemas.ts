import { t } from 'elysia'

export const AULocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 5,
      maxLength: 9,
      description: 'The bank account number, without separators or whitespace.',
    }),
    bsbCode: t.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: t.Literal('auLocal', { description: '**auLocal**', default: 'auLocal' }),
  },
  { additionalProperties: false },
)

export const AcceptTermsOfServiceRequestSchema = t.Object(
  {
    acceptedBy: t.String({
      description:
        'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
    }),
    ipAddress: t.Optional(
      t.String({ description: 'The IP address of the user accepting the Terms of Service.' }),
    ),
  },
  { additionalProperties: false },
)

export const AcceptTermsOfServiceResponseSchema = t.Object(
  {
    acceptedBy: t.Optional(
      t.String({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'The unique identifier of the Terms of Service acceptance.' }),
    ),
    ipAddress: t.Optional(
      t.String({ description: 'The IP address of the user that accepted the Terms of Service.' }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentId: t.Optional(
      t.String({ description: 'The unique identifier of the Terms of Service document.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'adyenAccount',
          'adyenCapital',
          'adyenCapitalCashAdvance',
          'adyenCard',
          'adyenChargeCard',
          'adyenForPlatformsAdvanced',
          'adyenForPlatformsManage',
          'adyenFranchisee',
          'adyenIssuing',
          'adyenPccr',
          'directDebit',
          'kycOnInvite',
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const AdditionalBankIdentificationSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The value of the additional bank identification.' })),
    type: t.Optional(
      t.UnionEnum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'], {
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        description:
          'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    country: t.String({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
    }),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
      }),
    ),
    street: t.Optional(
      t.String({
        description:
          'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    ),
    street2: t.Optional(t.String({ description: 'The apartment, unit, or suite number.' })),
  },
  { additionalProperties: false },
)

export const AmountSchema = t.Object(
  {
    currency: t.Optional(
      t.String({ description: 'The type of currency. Must be EUR (or EUR equivalent)' }),
    ),
    value: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Total value of amount. Must be >= 0',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AttachmentSchema = t.Object(
  {
    content: t.String({
      format: 'byte',
      description: 'The document in Base64-encoded string format.',
    }),
    contentType: t.Optional(
      t.String({
        description:
          'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
        deprecated: true,
      }),
    ),
    filename: t.Optional(
      t.String({
        description: 'The name of the file including the file extension.',
        deprecated: true,
      }),
    ),
    pageName: t.Optional(
      t.String({ description: 'The name of the file including the file extension.' }),
    ),
    pageType: t.Optional(
      t.String({
        description:
          'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CALocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 5,
      maxLength: 12,
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    institutionNumber: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: t.String({
      minLength: 5,
      maxLength: 5,
      description: 'The 5-digit transit number, without separators or whitespace.',
    }),
    type: t.Literal('caLocal', { description: '**caLocal**', default: 'caLocal' }),
  },
  { additionalProperties: false },
)

export const CZLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 2,
      maxLength: 17,
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: t.String({
      minLength: 4,
      maxLength: 4,
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: t.Literal('czLocal', { description: '**czLocal**', default: 'czLocal' }),
  },
  { additionalProperties: false },
)

export const DKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 4,
      maxLength: 10,
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: t.String({
      minLength: 4,
      maxLength: 4,
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: t.Literal('dkLocal', { description: '**dkLocal**', default: 'dkLocal' }),
  },
  { additionalProperties: false },
)

export const HKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 9,
      maxLength: 17,
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: t.String({
      minLength: 3,
      maxLength: 3,
      description: 'The 3-digit clearing code, without separators or whitespace.',
    }),
    type: t.Literal('hkLocal', { description: '**hkLocal**', default: 'hkLocal' }),
  },
  { additionalProperties: false },
)

export const HULocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 24,
      maxLength: 24,
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: t.Literal('huLocal', { description: '**huLocal**', default: 'huLocal' }),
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

export const NOLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 11,
      maxLength: 11,
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: t.Literal('noLocal', { description: '**noLocal**', default: 'noLocal' }),
  },
  { additionalProperties: false },
)

export const NZLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 15,
      maxLength: 16,
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: t.Literal('nzLocal', { description: '**nzLocal**', default: 'nzLocal' }),
  },
  { additionalProperties: false },
)

export const NumberAndBicAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      maxLength: 34,
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: t.Optional(AdditionalBankIdentificationSchema),
    bic: t.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: t.Literal('numberAndBic', { description: '**numberAndBic**', default: 'numberAndBic' }),
  },
  { additionalProperties: false },
)

export const PLLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 26,
      maxLength: 26,
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: t.Literal('plLocal', { description: '**plLocal**', default: 'plLocal' }),
  },
  { additionalProperties: false },
)

export const SELocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 7,
      maxLength: 10,
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: t.String({
      minLength: 4,
      maxLength: 5,
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: t.Literal('seLocal', { description: '**seLocal**', default: 'seLocal' }),
  },
  { additionalProperties: false },
)

export const SGLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 4,
      maxLength: 19,
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: t.String({
      minLength: 8,
      maxLength: 11,
      description: "The bank's 8- or 11-character BIC or SWIFT code.",
    }),
    type: t.Optional(t.Literal('sgLocal', { description: '**sgLocal**', default: 'sgLocal' })),
  },
  { additionalProperties: false },
)

export const UKLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 8,
      maxLength: 8,
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: t.String({
      minLength: 6,
      maxLength: 6,
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: t.Literal('ukLocal', { description: '**ukLocal**', default: 'ukLocal' }),
  },
  { additionalProperties: false },
)

export const USLocalAccountIdentificationSchema = t.Object(
  {
    accountNumber: t.String({
      minLength: 2,
      maxLength: 18,
      description: 'The bank account number, without separators or whitespace.',
    }),
    accountType: t.Optional(
      t.UnionEnum(['checking', 'savings'], {
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    routingNumber: t.String({
      minLength: 9,
      maxLength: 9,
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: t.Literal('usLocal', { description: '**usLocal**', default: 'usLocal' }),
  },
  { additionalProperties: false },
)

export const BankAccountInfoSchema = t.Object(
  {
    accountIdentification: t.Optional(
      t.Union(
        [
          AULocalAccountIdentificationSchema,
          CALocalAccountIdentificationSchema,
          CZLocalAccountIdentificationSchema,
          DKLocalAccountIdentificationSchema,
          HKLocalAccountIdentificationSchema,
          HULocalAccountIdentificationSchema,
          IbanAccountIdentificationSchema,
          NOLocalAccountIdentificationSchema,
          NZLocalAccountIdentificationSchema,
          NumberAndBicAccountIdentificationSchema,
          PLLocalAccountIdentificationSchema,
          SELocalAccountIdentificationSchema,
          SGLocalAccountIdentificationSchema,
          UKLocalAccountIdentificationSchema,
          USLocalAccountIdentificationSchema,
        ],
        { description: 'Identification of the bank account.' },
      ),
    ),
    accountType: t.Optional(
      t.String({ description: 'The type of bank account.', deprecated: true }),
    ),
    bankName: t.Optional(
      t.String({
        description: 'The name of the banking institution where the bank account is held.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
      }),
    ),
    trustedSource: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const BirthDataSchema = t.Object(
  {
    dateOfBirth: t.Optional(
      t.String({ description: "The individual's date of birth, in YYYY-MM-DD format." }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemEntityRecursiveSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity', 'product'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemEntitySchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      }),
    ),
    id: t.Optional(t.String()),
    owner: t.Optional(CapabilityProblemEntityRecursiveSchema),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity', 'product'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const RemediatingActionSchema = t.Object(
  { code: t.Optional(t.String()), message: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const VerificationErrorRecursiveSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
        },
      ),
    ),
    code: t.Optional(t.String({ description: 'The general error code.' })),
    message: t.Optional(t.String({ description: 'The general error message.' })),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected'], {
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
        default: undefined,
      }),
    ),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const VerificationErrorSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
        },
      ),
    ),
    code: t.Optional(t.String({ description: 'The general error code.' })),
    message: t.Optional(t.String({ description: 'The general error message.' })),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'An object containing possible solutions to fix a verification error.',
      }),
    ),
    subErrors: t.Optional(
      t.Array(VerificationErrorRecursiveSchema, {
        description:
          'An array containing more granular information about the cause of the verification error.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected'], {
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemSchema = t.Object(
  {
    entity: t.Optional(CapabilityProblemEntitySchema),
    verificationErrors: t.Optional(t.Array(VerificationErrorSchema)),
  },
  { additionalProperties: false },
)

export const FinancierSchema = t.Object(
  {
    amount: AmountSchema,
    firstName: t.String({ description: "The financier's first name." }),
    lastName: t.String({ description: "The financier's last name." }),
    location: t.String({
      description:
        'The city and country/region where the financier is currently located. For example: Chicago, USA',
    }),
  },
  { additionalProperties: false },
)

export const SourceOfFundsSchema = t.Object(
  {
    adyenProcessedFunds: t.Boolean({
      description:
        'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
    }),
    amount: t.Optional(AmountSchema),
    assetMonthsHeld: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
      }),
    ),
    cryptocurrencyExchange: t.Optional(
      t.String({
        description:
          'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
      }),
    ),
    dateOfFundsReceived: t.Optional(
      t.Date({
        description:
          'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
      }),
    ),
    dateOfSourceEvent: t.Optional(
      t.Date({
        description:
          'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
      }),
    ),
    financiers: t.Optional(
      t.Array(FinancierSchema, {
        description:
          'Required if `type` is **thirdPartyFunding**. Information about the financiers.',
      }),
    ),
    originatorLegalEntityId: t.Optional(
      t.String({
        description:
          'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
      }),
    ),
    purpose: t.Optional(
      t.String({
        description: 'Required if `type` is **donations**. The reason for receiving the funds.',
      }),
    ),
    relationship: t.Optional(
      t.String({
        description:
          'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'business',
          'employment',
          'donations',
          'inheritance',
          'financialAid',
          'rentalIncome',
          'dividendIncome',
          'royaltyIncome',
          'thirdPartyFunding',
          'pensionIncome',
          'insuranceSettlement',
          'cryptocurrencyIncome',
          'assetSale',
          'loans',
          'gamblingWinnings',
        ],
        {
          description:
            'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
          default: undefined,
        },
      ),
    ),
    website: t.Optional(
      t.String({
        description:
          'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WebDataSchema = t.Object(
  {
    webAddress: t.Optional(
      t.String({ description: 'The URL of the website or the app store URL.' }),
    ),
    webAddressId: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier of the web address.', readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const WebDataExemptionSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(['noOnlinePresence', 'notCollectedDuringOnboarding'], {
        description:
          'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const BusinessLineSchema = t.Object(
  {
    id: t.Readonly(
      t.String({ description: 'The unique identifier of the business line.', readOnly: true }),
    ),
    industryCode: t.String({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: t.ReadonlyOptional(
      t.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    legalEntityId: t.String({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, {
        description: 'The verification errors related to capabilities for this supporting entity.',
      }),
    ),
    salesChannels: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: t.UnionEnum(['paymentProcessing', 'issuing', 'banking'], {
      description:
        'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      default: undefined,
    }),
    sourceOfFunds: t.Optional(SourceOfFundsSchema),
    webData: t.Optional(
      t.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: t.Optional(WebDataExemptionSchema),
  },
  { additionalProperties: false },
)

export const BusinessLineInfoSchema = t.Object(
  {
    industryCode: t.String({
      description:
        'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
    }),
    industryCodeDescription: t.ReadonlyOptional(
      t.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    legalEntityId: t.String({
      description:
        'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
    }),
    salesChannels: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    service: t.UnionEnum(['paymentProcessing', 'issuing', 'banking'], {
      description:
        'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      default: undefined,
    }),
    sourceOfFunds: t.Optional(SourceOfFundsSchema),
    webData: t.Optional(
      t.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: t.Optional(WebDataExemptionSchema),
  },
  { additionalProperties: false },
)

export const BusinessLineInfoUpdateSchema = t.Object(
  {
    industryCode: t.Optional(
      t.String({
        description:
          'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
      }),
    ),
    industryCodeDescription: t.ReadonlyOptional(
      t.String({ description: 'The description of the industry code.', readOnly: true }),
    ),
    salesChannels: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      }),
    ),
    sourceOfFunds: t.Optional(SourceOfFundsSchema),
    webData: t.Optional(
      t.Array(WebDataSchema, {
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      }),
    ),
    webDataExemption: t.Optional(WebDataExemptionSchema),
  },
  { additionalProperties: false },
)

export const BusinessLinesSchema = t.Object(
  { businessLines: t.Array(BusinessLineSchema, { description: 'List of business lines.' }) },
  { additionalProperties: false },
)

export const CalculatePciStatusRequestSchema = t.Object(
  {
    additionalSalesChannels: t.Optional(
      t.Array(t.UnionEnum(['eCommerce', 'ecomMoto', 'pos', 'posMoto'], { default: undefined }), {
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CalculatePciStatusResponseSchema = t.Object(
  {
    signingRequired: t.Optional(
      t.Boolean({
        description:
          'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CalculateTermsOfServiceStatusResponseSchema = t.Object(
  {
    termsOfServiceTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'adyenAccount',
            'adyenCapital',
            'adyenCapitalCashAdvance',
            'adyenCard',
            'adyenChargeCard',
            'adyenForPlatformsAdvanced',
            'adyenForPlatformsManage',
            'adyenFranchisee',
            'adyenIssuing',
            'adyenPccr',
            'directDebit',
            'kycOnInvite',
          ],
          { default: undefined },
        ),
        {
          description:
            'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CapabilitySettingsSchema = t.Object(
  {
    amountPerIndustry: t.Optional(
      t.Record(t.String(), AmountSchema, {
        description: 'The maximum amount a card holder can spend per industry.',
      }),
    ),
    authorizedCardUsers: t.Optional(
      t.Boolean({ description: 'The number of card holders who can use the card.' }),
    ),
    fundingSource: t.Optional(
      t.Array(t.UnionEnum(['credit', 'debit', 'prepaid'], { default: undefined }), {
        description: 'The funding source of the card, for example **debit**.',
      }),
    ),
    interval: t.Optional(
      t.UnionEnum(['daily', 'monthly', 'weekly'], {
        description: 'The period when the rule conditions apply.',
        default: undefined,
      }),
    ),
    maxAmount: t.Optional(AmountSchema),
  },
  { additionalProperties: false },
)

export const CheckTaxElectronicDeliveryConsentResponseSchema = t.Object(
  {
    US1099k: t.Optional(
      t.Boolean({ description: 'Consent to electronically deliver tax form US1099-K.' }),
    ),
  },
  { additionalProperties: false },
)

export const DataReviewConfirmationResponseSchema = t.Object(
  { dataReviewedAt: t.Optional(t.String({ description: 'Date when data review was confirmed.' })) },
  { additionalProperties: false },
)

export const OwnerEntitySchema = t.Object(
  {
    id: t.String({
      description:
        'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
    }),
    type: t.String({
      description:
        'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
    }),
  },
  { additionalProperties: false },
)

export const DocumentSchema = t.Object(
  {
    attachment: t.Optional(AttachmentSchema),
    attachments: t.Optional(
      t.Array(AttachmentSchema, {
        description:
          'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
      }),
    ),
    creationDate: t.ReadonlyOptional(
      t.Date({ description: 'The creation date of the document.', readOnly: true }),
    ),
    description: t.String({ description: 'Your description for the document.' }),
    expiryDate: t.Optional(
      t.String({
        description: 'The expiry date of the document, in YYYY-MM-DD format.',
        deprecated: true,
      }),
    ),
    fileName: t.Optional(t.String({ description: 'The filename of the document.' })),
    id: t.ReadonlyOptional(
      t.String({ description: 'The unique identifier of the document.', readOnly: true }),
    ),
    issuerCountry: t.Optional(
      t.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      }),
    ),
    issuerState: t.Optional(
      t.String({
        description: 'The state or province where the document was issued (AU only).',
        deprecated: true,
      }),
    ),
    modificationDate: t.ReadonlyOptional(
      t.Date({ description: 'The modification date of the document.', readOnly: true }),
    ),
    number: t.Optional(t.String({ description: 'The number in the document.' })),
    owner: t.Optional(OwnerEntitySchema),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const DocumentPageSchema = t.Object(
  {
    pageName: t.Optional(t.String()),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    type: t.Optional(t.UnionEnum(['BACK', 'FRONT', 'UNDEFINED'], { default: undefined })),
  },
  { additionalProperties: false },
)

export const DocumentReferenceSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Identifies whether the document is active and used for checks.' }),
    ),
    description: t.Optional(t.String({ description: 'Your description for the document.' })),
    fileName: t.Optional(t.String({ description: 'Document name.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    modificationDate: t.Optional(t.Date({ description: 'The modification date of the document.' })),
    pages: t.Optional(t.Array(DocumentPageSchema, { description: 'List of document pages' })),
    type: t.Optional(
      t.String({
        description: 'Type of document, used when providing an ID number or uploading a document.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const EntityReferenceSchema = t.Object(
  { id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })) },
  { additionalProperties: false },
)

export const FinancialReportSchema = t.Object(
  {
    annualTurnover: t.Optional(t.String({ description: 'The annual turnover of the business.' })),
    balanceSheetTotal: t.Optional(
      t.String({ description: 'The balance sheet total of the business.' }),
    ),
    currencyOfFinancialData: t.Optional(
      t.String({ description: 'The currency used for the financial data.' }),
    ),
    dateOfFinancialData: t.Optional(
      t.String({ description: 'The date the financial data were provided, in YYYY-MM-DD format.' }),
    ),
    employeeCount: t.Optional(
      t.String({ description: 'The number of employees of the business.' }),
    ),
    netAssets: t.Optional(t.String({ description: 'The net assets of the business.' })),
  },
  { additionalProperties: false },
)

export const GeneratePciDescriptionRequestSchema = t.Object(
  {
    additionalSalesChannels: t.Optional(
      t.Array(t.UnionEnum(['eCommerce', 'ecomMoto', 'pos', 'posMoto'], { default: undefined }), {
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GeneratePciDescriptionResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description: 'The generated questionnaires in a base64 encoded format.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
      }),
    ),
    pciTemplateReferences: t.Optional(
      t.Array(t.String(), {
        description:
          'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetAcceptedTermsOfServiceDocumentResponseSchema = t.Object(
  {
    document: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the legal entity.' })),
    termsOfServiceAcceptanceReference: t.Optional(
      t.String({ description: 'An Adyen-generated reference for the accepted Terms of Service.' }),
    ),
    termsOfServiceDocumentFormat: t.Optional(
      t.UnionEnum(['JSON', 'PDF', 'TXT'], {
        description: 'The format of the Terms of Service document.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PciDocumentInfoSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the signed questionnaire.' })),
    validUntil: t.Optional(
      t.Date({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetPciQuestionnaireInfosResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(PciDocumentInfoSchema, {
        description: 'Information about the signed PCI questionnaires.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetPciQuestionnaireResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description: 'The generated questionnaire in a base64 encoded format.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the signed questionnaire.' })),
    validUntil: t.Optional(
      t.Date({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      }),
    ),
  },
  { additionalProperties: false },
)

export const TermsOfServiceAcceptanceInfoSchema = t.Object(
  {
    acceptedBy: t.Optional(
      t.String({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      }),
    ),
    acceptedFor: t.Optional(
      t.String({
        description:
          'The unique identifier of the legal entity for which the Terms of Service are accepted.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
      }),
    ),
    id: t.Optional(
      t.String({ description: 'An Adyen-generated reference for the accepted Terms of Service.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'adyenAccount',
          'adyenCapital',
          'adyenCapitalCashAdvance',
          'adyenCard',
          'adyenChargeCard',
          'adyenForPlatformsAdvanced',
          'adyenForPlatformsManage',
          'adyenFranchisee',
          'adyenIssuing',
          'adyenPccr',
          'directDebit',
          'kycOnInvite',
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
          default: undefined,
        },
      ),
    ),
    validTo: t.Optional(
      t.Date({
        description:
          'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetTermsOfServiceAcceptanceInfosResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(TermsOfServiceAcceptanceInfoSchema, {
        description: 'The Terms of Service acceptance information.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetTermsOfServiceDocumentRequestSchema = t.Object(
  {
    language: t.String({
      description:
        'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
    }),
    termsOfServiceDocumentFormat: t.Optional(
      t.String({
        description:
          'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
      }),
    ),
    type: t.UnionEnum(
      [
        'adyenAccount',
        'adyenCapital',
        'adyenCapitalCashAdvance',
        'adyenCard',
        'adyenChargeCard',
        'adyenForPlatformsAdvanced',
        'adyenForPlatformsManage',
        'adyenFranchisee',
        'adyenIssuing',
        'adyenPccr',
        'directDebit',
        'kycOnInvite',
      ],
      {
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const GetTermsOfServiceDocumentResponseSchema = t.Object(
  {
    document: t.Optional(
      t.String({
        format: 'byte',
        description: 'The Terms of Service document in Base64-encoded format.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the legal entity.' })),
    language: t.Optional(
      t.String({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      }),
    ),
    termsOfServiceDocumentFormat: t.Optional(
      t.String({ description: 'The format of the Terms of Service document.' }),
    ),
    termsOfServiceDocumentId: t.Optional(
      t.String({ description: 'The unique identifier of the Terms of Service document.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'adyenAccount',
          'adyenCapital',
          'adyenCapitalCashAdvance',
          'adyenCard',
          'adyenChargeCard',
          'adyenForPlatformsAdvanced',
          'adyenForPlatformsManage',
          'adyenFranchisee',
          'adyenIssuing',
          'adyenPccr',
          'directDebit',
          'kycOnInvite',
        ],
        {
          description:
            'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const IdentificationDataSchema = t.Object(
  {
    cardNumber: t.Optional(
      t.String({ description: 'The card number of the document that was issued (AU only).' }),
    ),
    expiryDate: t.Optional(
      t.String({ description: 'The expiry date of the document, in YYYY-MM-DD format.' }),
    ),
    issuerCountry: t.Optional(
      t.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      }),
    ),
    issuerState: t.Optional(
      t.String({ description: 'The state or province where the document was issued (AU only).' }),
    ),
    nationalIdExempt: t.Optional(
      t.Boolean({
        description:
          'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
      }),
    ),
    number: t.Optional(t.String({ description: 'The number in the document.' })),
    type: t.UnionEnum(['nationalIdNumber', 'passport', 'driversLicense', 'identityCard'], {
      description:
        'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const NameSchema = t.Object(
  {
    firstName: t.String({
      description:
        "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    infix: t.Optional(
      t.String({
        description:
          "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
    ),
    lastName: t.String({
      description:
        "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
  },
  { additionalProperties: false },
)

export const PhoneNumberSchema = t.Object(
  {
    number: t.String({
      description:
        'The full phone number, including the country code. For example, **+3112345678**.',
    }),
    phoneCountryCode: t.ReadonlyOptional(
      t.String({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SupportSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'The support email address of the legal entity. Required if you have a platform setup.',
      }),
    ),
    phone: t.Optional(PhoneNumberSchema),
  },
  { additionalProperties: false },
)

export const TaxInformationSchema = t.Object(
  {
    country: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      }),
    ),
    number: t.Optional(
      t.String({ description: 'The tax ID number (TIN) of the organization or individual.' }),
    ),
    numberAbsent: t.Optional(
      t.Boolean({
        description:
          'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const IndividualSchema = t.Object(
  {
    birthData: t.Optional(BirthDataSchema),
    email: t.Optional(t.String({ description: 'The email address of the legal entity.' })),
    identificationData: t.Optional(IdentificationDataSchema),
    name: NameSchema,
    nationality: t.Optional(t.String({ description: "The individual's nationality." })),
    phone: t.Optional(PhoneNumberSchema),
    residentialAddress: AddressSchema,
    support: t.Optional(SupportSchema),
    taxInformation: t.Optional(
      t.Array(TaxInformationSchema, { description: 'The tax information of the individual.' }),
    ),
    webData: t.Optional(WebDataSchema),
  },
  { additionalProperties: false },
)

export const SupportingEntityCapabilitySchema = t.Object(
  {
    allowed: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({ description: 'Supporting entity reference ', readOnly: true }),
    ),
    requested: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicates whether the supporting entity capability is requested. ',
        readOnly: true,
      }),
    ),
    verificationStatus: t.ReadonlyOptional(
      t.String({
        description:
          'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegalEntityCapabilitySchema = t.Object(
  {
    allowed: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
        readOnly: true,
      }),
    ),
    allowedLevel: t.ReadonlyOptional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
        default: undefined,
      }),
    ),
    allowedSettings: t.ReadonlyOptional(CapabilitySettingsSchema),
    requested: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
        readOnly: true,
      }),
    ),
    requestedLevel: t.ReadonlyOptional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
        default: undefined,
      }),
    ),
    requestedSettings: t.ReadonlyOptional(CapabilitySettingsSchema),
    transferInstruments: t.ReadonlyOptional(
      t.Array(SupportingEntityCapabilitySchema, {
        description:
          'The capability status of transfer instruments associated with the legal entity.',
        readOnly: true,
      }),
    ),
    verificationStatus: t.ReadonlyOptional(
      t.String({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegalEntityAssociationSchema = t.Object(
  {
    associatorId: t.ReadonlyOptional(
      t.String({
        description:
          'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
        readOnly: true,
      }),
    ),
    entityType: t.ReadonlyOptional(
      t.String({
        description:
          'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
        readOnly: true,
      }),
    ),
    jobTitle: t.Optional(
      t.String({
        description:
          "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
      }),
    ),
    legalEntityId: t.String({
      description:
        'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
    }),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
        readOnly: true,
      }),
    ),
    nominee: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
      }),
    ),
    relationship: t.Optional(
      t.String({
        description:
          "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
      }),
    ),
    settlorExemptionReason: t.Optional(
      t.Array(t.String(), {
        description:
          'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
      }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const StockDataSchema = t.Object(
  {
    marketIdentifier: t.Optional(
      t.String({
        description:
          "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
      }),
    ),
    stockNumber: t.Optional(
      t.String({
        description:
          'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
      }),
    ),
    tickerSymbol: t.Optional(t.String({ description: 'The stock ticker symbol.' })),
  },
  { additionalProperties: false },
)

export const TaxReportingClassificationSchema = t.Object(
  {
    businessType: t.Optional(
      t.UnionEnum(
        [
          'other',
          'listedPublicCompany',
          'subsidiaryOfListedPublicCompany',
          'governmentalOrganization',
          'internationalOrganization',
          'financialInstitution',
        ],
        {
          description:
            "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
          default: undefined,
        },
      ),
    ),
    financialInstitutionNumber: t.Optional(
      t.String({
        description:
          'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
      }),
    ),
    mainSourceOfIncome: t.Optional(
      t.UnionEnum(
        [
          'businessOperation',
          'realEstateSales',
          'investmentInterestOrRoyalty',
          'propertyRental',
          'other',
        ],
        {
          description:
            "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
          default: undefined,
        },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'nonFinancialNonReportable',
          'financialNonReportable',
          'nonFinancialActive',
          'nonFinancialPassive',
        ],
        {
          description:
            'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const OrganizationSchema = t.Object(
  {
    countryOfGoverningLaw: t.Optional(
      t.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: t.Optional(
      t.String({
        description: 'The date when the organization was incorporated in YYYY-MM-DD format.',
      }),
    ),
    dateOfInitiationOfLegalProceeding: t.Optional(
      t.String({
        description:
          'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
      }),
    ),
    description: t.Optional(t.String({ description: 'Your description for the organization.' })),
    doingBusinessAs: t.Optional(
      t.String({
        description:
          "The organization's trading name, if different from the registered legal name.",
      }),
    ),
    doingBusinessAsAbsent: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
        }),
        t.Null(),
      ]),
    ),
    economicSector: t.Optional(
      t.String({
        description:
          'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
      }),
    ),
    email: t.Optional(t.String({ description: 'The email address of the legal entity.' })),
    financialReports: t.Optional(
      t.Array(FinancialReportSchema, {
        description: 'The financial report information of the organization.',
      }),
    ),
    globalLegalEntityIdentifier: t.Optional(
      t.String({
        description:
          'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
      }),
    ),
    headOfficeIndicator: t.Optional(
      t.Boolean({
        description:
          "Indicates that the registered business address is also the company's headquarters.",
      }),
    ),
    institutionalSector: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The institutional sector the organization operates within.',
          default: undefined,
        },
      ),
    ),
    legalForm: t.Optional(
      t.String({
        description:
          'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
      }),
    ),
    legalName: t.String({
      description:
        "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    phone: t.Optional(PhoneNumberSchema),
    principalPlaceOfBusiness: t.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: t.Optional(
      t.String({ description: "The organization's registration number." }),
    ),
    registrationNumberAbsent: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
        }),
        t.Null(),
      ]),
    ),
    residentialAddressIndicator: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        t.Null(),
      ]),
    ),
    statusOfLegalProceeding: t.Optional(
      t.UnionEnum(
        [
          'noLegalActionsTaken',
          'underJudicialAdministration',
          'bankruptcyInsolvency',
          'otherLegalMeasures',
        ],
        {
          description:
            'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
          default: undefined,
        },
      ),
    ),
    stockData: t.Optional(StockDataSchema),
    support: t.Optional(SupportSchema),
    taxInformation: t.Optional(
      t.Array(TaxInformationSchema, { description: 'The tax information of the organization.' }),
    ),
    taxReportingClassification: t.Optional(TaxReportingClassificationSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'associationIncorporated',
          'governmentalOrganization',
          'listedPublicCompany',
          'nonProfit',
          'partnershipIncorporated',
          'privateCompany',
        ],
        {
          description:
            'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
          default: undefined,
        },
      ),
    ),
    vatAbsenceReason: t.Optional(
      t.UnionEnum(['industryExemption', 'belowTaxThreshold'], {
        description:
          'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
        default: undefined,
      }),
    ),
    vatNumber: t.Optional(t.String({ description: "The organization's VAT number." })),
    webData: t.Optional(WebDataSchema),
  },
  { additionalProperties: false },
)

export const SoleProprietorshipSchema = t.Object(
  {
    countryOfGoverningLaw: t.Optional(
      t.String({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    ),
    dateOfIncorporation: t.Optional(
      t.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    doingBusinessAs: t.Optional(
      t.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        t.Null(),
      ]),
    ),
    financialReports: t.Optional(
      t.Array(FinancialReportSchema, {
        description: 'The information from the financial report of the sole proprietorship.',
      }),
    ),
    name: t.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: t.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: t.Optional(t.String({ description: 'The registration number.' })),
    residentialAddressIndicator: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        t.Null(),
      ]),
    ),
    taxAbsent: t.Optional(
      t.Union([t.Boolean({ description: 'The tax information is absent.' }), t.Null()]),
    ),
    taxInformation: t.Optional(
      t.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    vatAbsenceReason: t.Optional(
      t.UnionEnum(['industryExemption', 'belowTaxThreshold'], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
        default: undefined,
      }),
    ),
    vatNumber: t.Optional(t.String({ description: 'The VAT number.' })),
  },
  { additionalProperties: false },
)

export const TransferInstrumentReferenceSchema = t.Object(
  {
    accountIdentifier: t.String({ description: 'The masked IBAN or bank account number.' }),
    id: t.String({ description: 'The unique identifier of the resource.' }),
    realLastFour: t.Optional(
      t.String({
        description:
          'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
      }),
    ),
    trustedSource: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const UndefinedBeneficiarySchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The details of the undefined beneficiary.' })),
    reference: t.ReadonlyOptional(
      t.String({ description: 'The reference of the undefined beneficiary.', readOnly: true }),
    ),
  },
  { additionalProperties: false },
)

export const TrustSchema = t.Object(
  {
    countryOfGoverningLaw: t.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: t.Optional(
      t.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
      }),
    ),
    doingBusinessAs: t.Optional(
      t.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: t.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: t.Optional(t.String({ description: 'The registration number.' })),
    residentialAddressIndicator: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        t.Null(),
      ]),
    ),
    taxInformation: t.Optional(
      t.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
        default: undefined,
      },
    ),
    undefinedBeneficiaryInfo: t.Optional(
      t.Array(UndefinedBeneficiarySchema, {
        description: 'The undefined beneficiary information of the entity.',
      }),
    ),
    vatAbsenceReason: t.Optional(
      t.UnionEnum(['industryExemption', 'belowTaxThreshold'], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
        default: undefined,
      }),
    ),
    vatNumber: t.Optional(t.String({ description: 'The VAT number.' })),
  },
  { additionalProperties: false },
)

export const UnincorporatedPartnershipSchema = t.Object(
  {
    countryOfGoverningLaw: t.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
    }),
    dateOfIncorporation: t.Optional(
      t.String({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Short description about the Legal Arrangement.' }),
    ),
    doingBusinessAs: t.Optional(
      t.String({ description: 'The registered name, if different from the `name`.' }),
    ),
    doingBusinessAsAbsent: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      description:
        'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    principalPlaceOfBusiness: t.Optional(AddressSchema),
    registeredAddress: AddressSchema,
    registrationNumber: t.Optional(t.String({ description: 'The registration number.' })),
    residentialAddressIndicator: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
        }),
        t.Null(),
      ]),
    ),
    taxInformation: t.Optional(
      t.Array(TaxInformationSchema, { description: 'The tax information of the entity.' }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    vatAbsenceReason: t.Optional(
      t.UnionEnum(['industryExemption', 'belowTaxThreshold'], {
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
        default: undefined,
      }),
    ),
    vatNumber: t.Optional(t.String({ description: 'The VAT number.' })),
  },
  { additionalProperties: false },
)

export const VerificationDeadlineSchema = t.Object(
  {
    capabilities: t.Readonly(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
          readOnly: true,
        },
      ),
    ),
    entityIds: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
        readOnly: true,
      }),
    ),
    expiresAt: t.Readonly(
      t.Date({
        description: 'The date that verification is due by before capabilities are disallowed.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegalEntitySchema = t.Object(
  {
    capabilities: t.Optional(
      t.Record(t.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    documentDetails: t.Optional(
      t.Array(DocumentReferenceSchema, {
        description: 'List of documents uploaded for the legal entity.',
      }),
    ),
    documents: t.Optional(
      t.Array(EntityReferenceSchema, {
        description: 'List of documents uploaded for the legal entity.',
        deprecated: true,
      }),
    ),
    entityAssociations: t.Optional(
      t.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    id: t.Readonly(
      t.String({ description: 'The unique identifier of the legal entity.', readOnly: true }),
    ),
    individual: t.Optional(IndividualSchema),
    organization: t.Optional(OrganizationSchema),
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, {
        description: 'List of verification errors related to capabilities for the legal entity.',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: t.Optional(SoleProprietorshipSchema),
    transferInstruments: t.ReadonlyOptional(
      t.Array(TransferInstrumentReferenceSchema, {
        description: 'List of transfer instruments that the legal entity owns.',
        readOnly: true,
      }),
    ),
    trust: t.Optional(TrustSchema),
    type: t.Optional(
      t.UnionEnum(
        ['individual', 'organization', 'soleProprietorship', 'trust', 'unincorporatedPartnership'],
        {
          description:
            'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
          default: undefined,
        },
      ),
    ),
    unincorporatedPartnership: t.Optional(UnincorporatedPartnershipSchema),
    verificationDeadlines: t.ReadonlyOptional(
      t.Array(VerificationDeadlineSchema, {
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      }),
    ),
    verificationPlan: t.Optional(
      t.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegalEntityInfoSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Record(t.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: t.Optional(
      t.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: t.Optional(IndividualSchema),
    organization: t.Optional(OrganizationSchema),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: t.Optional(SoleProprietorshipSchema),
    trust: t.Optional(TrustSchema),
    type: t.Optional(
      t.UnionEnum(
        ['individual', 'organization', 'soleProprietorship', 'trust', 'unincorporatedPartnership'],
        {
          description:
            'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
          default: undefined,
        },
      ),
    ),
    unincorporatedPartnership: t.Optional(UnincorporatedPartnershipSchema),
    verificationPlan: t.Optional(
      t.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const LegalEntityInfoRequiredTypeSchema = t.Object(
  {
    capabilities: t.Optional(
      t.Record(t.String(), LegalEntityCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    entityAssociations: t.Optional(
      t.Array(LegalEntityAssociationSchema, {
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      }),
    ),
    individual: t.Optional(IndividualSchema),
    organization: t.Optional(OrganizationSchema),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the legal entity, maximum 150 characters.',
      }),
    ),
    soleProprietorship: t.Optional(SoleProprietorshipSchema),
    trust: t.Optional(TrustSchema),
    type: t.UnionEnum(
      ['individual', 'organization', 'soleProprietorship', 'trust', 'unincorporatedPartnership'],
      {
        description:
          'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
        default: undefined,
      },
    ),
    unincorporatedPartnership: t.Optional(UnincorporatedPartnershipSchema),
    verificationPlan: t.Optional(
      t.String({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OnboardingLinkSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        description:
          'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OnboardingLinkSettingsSchema = t.Object(
  {
    acceptedCountries: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
      }),
    ),
    allowBankAccountFormatSelection: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
      }),
    ),
    allowDebugUi: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
      }),
    ),
    allowIntraRegionCrossBorderPayout: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
      }),
    ),
    changeLegalEntityType: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
      }),
    ),
    editPrefilledCountry: t.Optional(
      t.Boolean({
        description:
          "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
      }),
    ),
    enforceLegalAge: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
      }),
    ),
    hideOnboardingIntroductionIndividual: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionOrganization: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionSoleProprietor: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    hideOnboardingIntroductionTrust: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      }),
    ),
    instantBankVerification: t.Optional(
      t.Boolean({
        description:
          'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
      }),
    ),
    requirePciSignEcomMoto: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
      }),
    ),
    requirePciSignEcommerce: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
      }),
    ),
    requirePciSignPos: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
      }),
    ),
    requirePciSignPosMoto: t.Optional(
      t.Boolean({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
      }),
    ),
    transferInstrumentLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of transfer instruments the user can create.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OnboardingLinkInfoSchema = t.Object(
  {
    locale: t.Optional(
      t.String({
        description:
          'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
      }),
    ),
    redirectUrl: t.Optional(
      t.String({
        description: 'The URL where the user is redirected after they complete hosted onboarding.',
      }),
    ),
    settings: t.Optional(OnboardingLinkSettingsSchema),
    themeId: t.Optional(
      t.String({ description: 'The unique identifier of the hosted onboarding theme.' }),
    ),
  },
  { additionalProperties: false },
)

export const OnboardingThemeSchema = t.Object(
  {
    createdAt: t.Date({ description: 'The creation date of the theme.' }),
    description: t.Optional(t.String({ description: 'The description of the theme.' })),
    id: t.String({ description: 'The unique identifier of the theme.' }),
    properties: t.Record(t.String(), t.String(), { description: 'The properties of the theme.' }),
    updatedAt: t.Optional(t.Date({ description: 'The date when the theme was last updated.' })),
  },
  { additionalProperties: false },
)

export const OnboardingThemesSchema = t.Object(
  {
    next: t.Optional(
      t.String({ description: 'The next page. Only present if there is a next page.' }),
    ),
    previous: t.Optional(
      t.String({ description: 'The previous page. Only present if there is a previous page.' }),
    ),
    themes: t.Array(OnboardingThemeSchema, { description: 'List of onboarding themes.' }),
  },
  { additionalProperties: false },
)

export const PciSigningRequestSchema = t.Object(
  {
    pciTemplateReferences: t.Array(t.String(), {
      description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
    }),
    signedBy: t.String({
      description:
        'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
    }),
  },
  { additionalProperties: false },
)

export const PciSigningResponseSchema = t.Object(
  {
    pciQuestionnaireIds: t.Optional(
      t.Array(t.String(), { description: 'The unique identifiers of the signed PCI documents.' }),
    ),
    signedBy: t.Optional(
      t.String({
        description:
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
      }),
    ),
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

export const SetTaxElectronicDeliveryConsentRequestSchema = t.Object(
  {
    US1099k: t.Optional(
      t.Boolean({ description: 'Consent to electronically deliver tax form US1099-K.' }),
    ),
  },
  { additionalProperties: false },
)

export const TransferInstrumentSchema = t.Object(
  {
    bankAccount: BankAccountInfoSchema,
    capabilities: t.Optional(
      t.Record(t.String(), SupportingEntityCapabilitySchema, {
        description: 'List of capabilities for this transfer instrument.',
      }),
    ),
    documentDetails: t.Optional(
      t.Array(DocumentReferenceSchema, {
        description: 'List of documents uploaded for the transfer instrument.',
      }),
    ),
    id: t.Readonly(
      t.String({
        description: 'The unique identifier of the transfer instrument.',
        readOnly: true,
      }),
    ),
    legalEntityId: t.String({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, {
        description:
          'The verification errors related to capabilities for this transfer instrument.',
      }),
    ),
    type: t.UnionEnum(['bankAccount', 'recurringDetail'], {
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const TransferInstrumentInfoSchema = t.Object(
  {
    bankAccount: BankAccountInfoSchema,
    legalEntityId: t.String({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
    }),
    type: t.UnionEnum(['bankAccount', 'recurringDetail'], {
      description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const VerificationErrorsSchema = t.Object(
  {
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, { description: 'List of the verification errors.' }),
    ),
  },
  { additionalProperties: false },
)

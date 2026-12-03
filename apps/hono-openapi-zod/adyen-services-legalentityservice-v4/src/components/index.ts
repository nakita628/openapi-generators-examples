import * as z from 'zod'

export const AULocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(5)
      .max(9)
      .meta({ description: 'The bank account number, without separators or whitespace.' }),
    bsbCode: z
      .string()
      .length(6)
      .meta({
        description:
          'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
      }),
    type: z.literal('auLocal').default('auLocal').meta({ description: '**auLocal**' }),
  })
  .meta({ ref: 'AULocalAccountIdentification' })

export type AULocalAccountIdentification = z.infer<typeof AULocalAccountIdentificationSchema>

export const AcceptTermsOfServiceRequestSchema = z
  .strictObject({
    acceptedBy: z
      .string()
      .meta({
        description:
          'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
      }),
    ipAddress: z
      .string()
      .meta({ description: 'The IP address of the user accepting the Terms of Service.' })
      .exactOptional(),
  })
  .meta({ ref: 'AcceptTermsOfServiceRequest' })

export type AcceptTermsOfServiceRequest = z.infer<typeof AcceptTermsOfServiceRequestSchema>

export const AcceptTermsOfServiceResponseSchema = z
  .strictObject({
    acceptedBy: z
      .string()
      .meta({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the Terms of Service acceptance.' })
      .exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: 'The IP address of the user that accepted the Terms of Service.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      })
      .exactOptional(),
    termsOfServiceDocumentId: z
      .string()
      .meta({ description: 'The unique identifier of the Terms of Service document.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AcceptTermsOfServiceResponse' })

export type AcceptTermsOfServiceResponse = z.infer<typeof AcceptTermsOfServiceResponseSchema>

export const AdditionalBankIdentificationSchema = z
  .strictObject({
    code: z
      .string()
      .meta({ description: 'The value of the additional bank identification.' })
      .exactOptional(),
    type: z
      .enum(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber'])
      .meta({
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalBankIdentification' })

export type AdditionalBankIdentification = z.infer<typeof AdditionalBankIdentificationSchema>

export const AddressSchema = z
  .strictObject({
    city: z
      .string()
      .meta({
        description:
          'The name of the city. Required if `stateOrProvince` is provided.\n\nIf you specify the city, you must also send `postalCode` and `street`.\n\nThe city name must be at least 3 characters. If the city name contains only repeated characters, the minimum length is two characters. For example, Aa is accepted, but Aaaa is not.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      }),
    postalCode: z
      .string()
      .meta({
        description:
          'The postal code. Required if `stateOrProvince` and/or `city` is provided.\n\nWhen using alphanumeric postal codes, all letters must be uppercase. For example, 1234 AB or SW1A 1AA.',
      })
      .exactOptional(),
    stateOrProvince: z
      .string()
      .meta({
        description:
          'The two-letter ISO 3166-2 state or province code. For example, **CA** in the US. Required for Australia and New Zealand.\n\nIf you specify the state or province, you must also send `city`, `postalCode`, and `street`.',
      })
      .exactOptional(),
    street: z
      .string()
      .meta({
        description:
          'The name of the street, and the house or building number. Must be at least 3 characters. Required if `stateOrProvince` and/or `city` is provided. For more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      })
      .exactOptional(),
    street2: z
      .string()
      .meta({ description: 'The apartment, unit, or suite number.' })
      .exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AmountSchema = z
  .strictObject({
    currency: z
      .string()
      .meta({ description: 'The type of currency. Must be EUR (or EUR equivalent)' })
      .exactOptional(),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total value of amount. Must be >= 0' })
      .exactOptional(),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const AttachmentSchema = z
  .strictObject({
    content: z.string().meta({ description: 'The document in Base64-encoded string format.' }),
    contentType: z
      .string()
      .meta({
        description:
          'The file format.\n\n Possible values: **application/pdf**, **image/jpg**, **image/jpeg**, **image/png**. ',
        deprecated: true,
      })
      .exactOptional(),
    filename: z
      .string()
      .meta({ description: 'The name of the file including the file extension.', deprecated: true })
      .exactOptional(),
    pageName: z
      .string()
      .meta({ description: 'The name of the file including the file extension.' })
      .exactOptional(),
    pageType: z
      .string()
      .meta({
        description:
          'Specifies which side of the ID card is uploaded.\n\n* If the `type` is **driversLicense** or **identityCard**, you must set this to **front** or **back** and include both sides in the same API request.\n\n* For any other types, when this is omitted, we infer the page number based on the order of attachments.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const CALocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(5)
      .max(12)
      .meta({
        description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
      }),
    accountType: z
      .enum(['checking', 'savings'])
      .default('checking')
      .meta({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      })
      .exactOptional(),
    institutionNumber: z
      .string()
      .length(3)
      .meta({ description: 'The 3-digit institution number, without separators or whitespace.' }),
    transitNumber: z
      .string()
      .length(5)
      .meta({ description: 'The 5-digit transit number, without separators or whitespace.' }),
    type: z.literal('caLocal').default('caLocal').meta({ description: '**caLocal**' }),
  })
  .meta({ ref: 'CALocalAccountIdentification' })

export type CALocalAccountIdentification = z.infer<typeof CALocalAccountIdentificationSchema>

export const CZLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(2)
      .max(17)
      .meta({
        description:
          'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
      }),
    bankCode: z
      .string()
      .length(4)
      .meta({
        description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
      }),
    type: z.literal('czLocal').default('czLocal').meta({ description: '**czLocal**' }),
  })
  .meta({ ref: 'CZLocalAccountIdentification' })

export type CZLocalAccountIdentification = z.infer<typeof CZLocalAccountIdentificationSchema>

export const DKLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(4)
      .max(10)
      .meta({
        description:
          'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
      }),
    bankCode: z
      .string()
      .length(4)
      .meta({
        description:
          'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
      }),
    type: z.literal('dkLocal').default('dkLocal').meta({ description: '**dkLocal**' }),
  })
  .meta({ ref: 'DKLocalAccountIdentification' })

export type DKLocalAccountIdentification = z.infer<typeof DKLocalAccountIdentificationSchema>

export const HKLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(9)
      .max(17)
      .meta({
        description:
          'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
      }),
    clearingCode: z
      .string()
      .length(3)
      .meta({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
    type: z.literal('hkLocal').default('hkLocal').meta({ description: '**hkLocal**' }),
  })
  .meta({ ref: 'HKLocalAccountIdentification' })

export type HKLocalAccountIdentification = z.infer<typeof HKLocalAccountIdentificationSchema>

export const HULocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .length(24)
      .meta({ description: 'The 24-digit bank account number, without separators or whitespace.' }),
    type: z.literal('huLocal').default('huLocal').meta({ description: '**huLocal**' }),
  })
  .meta({ ref: 'HULocalAccountIdentification' })

export type HULocalAccountIdentification = z.infer<typeof HULocalAccountIdentificationSchema>

export const IbanAccountIdentificationSchema = z
  .strictObject({
    bic: z
      .string()
      .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." })
      .exactOptional(),
    iban: z
      .string()
      .meta({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    type: z.literal('iban').default('iban').meta({ description: '**iban**' }),
  })
  .meta({ ref: 'IbanAccountIdentification' })

export type IbanAccountIdentification = z.infer<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .length(11)
      .meta({ description: 'The 11-digit bank account number, without separators or whitespace.' }),
    type: z.literal('noLocal').default('noLocal').meta({ description: '**noLocal**' }),
  })
  .meta({ ref: 'NOLocalAccountIdentification' })

export type NOLocalAccountIdentification = z.infer<typeof NOLocalAccountIdentificationSchema>

export const NZLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(15)
      .max(16)
      .meta({
        description:
          'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
      }),
    type: z.literal('nzLocal').default('nzLocal').meta({ description: '**nzLocal**' }),
  })
  .meta({ ref: 'NZLocalAccountIdentification' })

export type NZLocalAccountIdentification = z.infer<typeof NZLocalAccountIdentificationSchema>

export const NumberAndBicAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .max(34)
      .meta({
        description:
          'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
      }),
    additionalBankIdentification: AdditionalBankIdentificationSchema.meta({
      description:
        'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
    }).exactOptional(),
    bic: z
      .string()
      .min(8)
      .max(11)
      .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: z
      .literal('numberAndBic')
      .default('numberAndBic')
      .meta({ description: '**numberAndBic**' }),
  })
  .meta({ ref: 'NumberAndBicAccountIdentification' })

export type NumberAndBicAccountIdentification = z.infer<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .length(26)
      .meta({
        description:
          'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
      }),
    type: z.literal('plLocal').default('plLocal').meta({ description: '**plLocal**' }),
  })
  .meta({ ref: 'PLLocalAccountIdentification' })

export type PLLocalAccountIdentification = z.infer<typeof PLLocalAccountIdentificationSchema>

export const SELocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(7)
      .max(10)
      .meta({
        description:
          'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
      }),
    clearingNumber: z
      .string()
      .min(4)
      .max(5)
      .meta({
        description:
          'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
      }),
    type: z.literal('seLocal').default('seLocal').meta({ description: '**seLocal**' }),
  })
  .meta({ ref: 'SELocalAccountIdentification' })

export type SELocalAccountIdentification = z.infer<typeof SELocalAccountIdentificationSchema>

export const SGLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(4)
      .max(19)
      .meta({
        description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
      }),
    bic: z
      .string()
      .min(8)
      .max(11)
      .meta({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: z
      .literal('sgLocal')
      .default('sgLocal')
      .meta({ description: '**sgLocal**' })
      .exactOptional(),
  })
  .meta({ ref: 'SGLocalAccountIdentification' })

export type SGLocalAccountIdentification = z.infer<typeof SGLocalAccountIdentificationSchema>

export const UKLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .length(8)
      .meta({ description: 'The 8-digit bank account number, without separators or whitespace.' }),
    sortCode: z
      .string()
      .length(6)
      .meta({
        description:
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    type: z.literal('ukLocal').default('ukLocal').meta({ description: '**ukLocal**' }),
  })
  .meta({ ref: 'UKLocalAccountIdentification' })

export type UKLocalAccountIdentification = z.infer<typeof UKLocalAccountIdentificationSchema>

export const USLocalAccountIdentificationSchema = z
  .strictObject({
    accountNumber: z
      .string()
      .min(2)
      .max(18)
      .meta({ description: 'The bank account number, without separators or whitespace.' }),
    accountType: z
      .enum(['checking', 'savings'])
      .default('checking')
      .meta({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      })
      .exactOptional(),
    routingNumber: z
      .string()
      .length(9)
      .meta({
        description:
          'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    type: z.literal('usLocal').default('usLocal').meta({ description: '**usLocal**' }),
  })
  .meta({ ref: 'USLocalAccountIdentification' })

export type USLocalAccountIdentification = z.infer<typeof USLocalAccountIdentificationSchema>

export const BankAccountInfoSchema = z
  .strictObject({
    accountIdentification: z
      .xor([
        z.intersection(
          AULocalAccountIdentificationSchema,
          z.object({ type: z.literal('auLocal') }),
        ),
        z.intersection(
          CALocalAccountIdentificationSchema,
          z.object({ type: z.literal('caLocal') }),
        ),
        z.intersection(
          CZLocalAccountIdentificationSchema,
          z.object({ type: z.literal('czLocal') }),
        ),
        z.intersection(
          DKLocalAccountIdentificationSchema,
          z.object({ type: z.literal('dkLocal') }),
        ),
        z.intersection(
          HKLocalAccountIdentificationSchema,
          z.object({ type: z.literal('hkLocal') }),
        ),
        z.intersection(
          HULocalAccountIdentificationSchema,
          z.object({ type: z.literal('huLocal') }),
        ),
        z.intersection(IbanAccountIdentificationSchema, z.object({ type: z.literal('iban') })),
        z.intersection(
          NOLocalAccountIdentificationSchema,
          z.object({ type: z.literal('noLocal') }),
        ),
        z.intersection(
          NZLocalAccountIdentificationSchema,
          z.object({ type: z.literal('nzLocal') }),
        ),
        z.intersection(
          NumberAndBicAccountIdentificationSchema,
          z.object({ type: z.literal('numberAndBic') }),
        ),
        z.intersection(
          PLLocalAccountIdentificationSchema,
          z.object({ type: z.literal('plLocal') }),
        ),
        z.intersection(
          SELocalAccountIdentificationSchema,
          z.object({ type: z.literal('seLocal') }),
        ),
        z.intersection(
          SGLocalAccountIdentificationSchema,
          z.object({ type: z.literal('sgLocal') }),
        ),
        z.intersection(
          UKLocalAccountIdentificationSchema,
          z.object({ type: z.literal('ukLocal') }),
        ),
        z.intersection(
          USLocalAccountIdentificationSchema,
          z.object({ type: z.literal('usLocal') }),
        ),
      ])
      .meta({ description: 'Identification of the bank account.' })
      .exactOptional(),
    accountType: z
      .string()
      .meta({ description: 'The type of bank account.', deprecated: true })
      .exactOptional(),
    bankName: z
      .string()
      .meta({ description: 'The name of the banking institution where the bank account is held.' })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the bank account is registered. For example, **NL**.',
      })
      .exactOptional(),
    trustedSource: z
      .boolean()
      .meta({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BankAccountInfo' })

export type BankAccountInfo = z.infer<typeof BankAccountInfoSchema>

export const BirthDataSchema = z
  .strictObject({
    dateOfBirth: z
      .string()
      .meta({ description: "The individual's date of birth, in YYYY-MM-DD format." })
      .exactOptional(),
  })
  .meta({ ref: 'BirthData' })

export type BirthData = z.infer<typeof BirthDataSchema>

export const CapabilityProblemEntityRecursiveSchema = z
  .strictObject({
    documents: z
      .array(z.string())
      .meta({
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    type: z.enum(['BankAccount', 'Document', 'LegalEntity', 'product']).exactOptional(),
  })
  .meta({ ref: 'CapabilityProblemEntity-recursive' })

export type CapabilityProblemEntityRecursive = z.infer<
  typeof CapabilityProblemEntityRecursiveSchema
>

export const CapabilityProblemEntitySchema = z
  .strictObject({
    documents: z
      .array(z.string())
      .meta({
        description:
          'List of document IDs corresponding to the verification errors from capabilities.',
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    owner: CapabilityProblemEntityRecursiveSchema.exactOptional(),
    type: z.enum(['BankAccount', 'Document', 'LegalEntity', 'product']).exactOptional(),
  })
  .meta({ ref: 'CapabilityProblemEntity' })

export type CapabilityProblemEntity = z.infer<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = z
  .strictObject({ code: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'RemediatingAction' })

export type RemediatingAction = z.infer<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = z
  .strictObject({
    capabilities: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      })
      .exactOptional(),
    code: z.string().meta({ description: 'The general error code.' }).exactOptional(),
    message: z.string().meta({ description: 'The general error message.' }).exactOptional(),
    type: z
      .enum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected'])
      .meta({
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      })
      .exactOptional(),
    remediatingActions: z
      .array(RemediatingActionSchema)
      .meta({ description: 'An object containing possible solutions to fix a verification error.' })
      .exactOptional(),
  })
  .meta({ ref: 'VerificationError-recursive' })

export type VerificationErrorRecursive = z.infer<typeof VerificationErrorRecursiveSchema>

export const VerificationErrorSchema = z
  .strictObject({
    capabilities: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing.The value is an object containing the settings for the capability.',
      })
      .exactOptional(),
    code: z.string().meta({ description: 'The general error code.' }).exactOptional(),
    message: z.string().meta({ description: 'The general error message.' }).exactOptional(),
    remediatingActions: z
      .array(RemediatingActionSchema)
      .meta({ description: 'An object containing possible solutions to fix a verification error.' })
      .exactOptional(),
    subErrors: z
      .array(VerificationErrorRecursiveSchema)
      .meta({
        description:
          'An array containing more granular information about the cause of the verification error.',
      })
      .exactOptional(),
    type: z
      .enum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus', 'rejected'])
      .meta({
        description:
          'The type of error.\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **rejected**\n*  **dataReview**\n\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'VerificationError' })

export type VerificationError = z.infer<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = z
  .strictObject({
    entity: CapabilityProblemEntitySchema.exactOptional(),
    verificationErrors: z.array(VerificationErrorSchema).exactOptional(),
  })
  .meta({ ref: 'CapabilityProblem' })

export type CapabilityProblem = z.infer<typeof CapabilityProblemSchema>

export const FinancierSchema = z
  .strictObject({
    amount: AmountSchema.meta({ description: 'The amount of the funds the financier provided.' }),
    firstName: z.string().meta({ description: "The financier's first name." }),
    lastName: z.string().meta({ description: "The financier's last name." }),
    location: z
      .string()
      .meta({
        description:
          'The city and country/region where the financier is currently located. For example: Chicago, USA',
      }),
  })
  .meta({ ref: 'Financier' })

export type Financier = z.infer<typeof FinancierSchema>

export const SourceOfFundsSchema = z
  .strictObject({
    adyenProcessedFunds: z
      .boolean()
      .meta({
        description:
          'Indicates whether the funds are coming from transactions processed by Adyen. If **false**, the `type` is required.',
      }),
    amount: AmountSchema.meta({
      description:
        'Required if `type` is **business**, **assetSale**, **gamblingWinnings** or **inheritance**.\n\nFor `type` **business**, provide the annual turn over of the business. For `type` **assetSale**, **gamblingWinnings** or **inheritance**, provide the amount of the funds.',
    }).exactOptional(),
    assetMonthsHeld: z
      .int32()
      .meta({
        description:
          'The number of months that the asset has been in possession of the user.\n\nFor example, if the source of funds is of type **cryptocurrencyIncome** then `assetMonthsHeld` is the number of months the user has owned the cryptocurrency.',
      })
      .exactOptional(),
    cryptocurrencyExchange: z
      .string()
      .meta({
        description:
          'Required if `type` is **cryptocurrencyIncome**. The cryptocurrency exchange where the funds were acquired.',
      })
      .exactOptional(),
    dateOfFundsReceived: z.iso
      .date()
      .meta({
        description:
          'Required if `type` is **donations** or **inheritance**. The date the funds were received, in YYYY-MM-DD format.',
      })
      .exactOptional(),
    dateOfSourceEvent: z.iso
      .date()
      .meta({
        description:
          'Required if `type` is **assetSale** or **gamblingWinnings**. The date the funds were received, in YYYY-MM-DD format.\n\nFor example, if the source of funds is of type **assetSale**, the dateOfSourceEvent is the date of the sale. If the source of funds is of type **gamblingWinnings**, the dateOfSourceEvent is the date of winnings.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Required if `type` is **business** or **assetSale**. A description for the source of funds.\n\nFor example, for `type` **business**, provide a description of where the business transactions come from, such as payments through bank transfer. For `type` **assetSale**, provide a description of the asset. For example, the address of a residential property if it is a property sale.',
      })
      .exactOptional(),
    financiers: z
      .array(FinancierSchema)
      .meta({
        description:
          'Required if `type` is **thirdPartyFunding**. Information about the financiers.',
      })
      .exactOptional(),
    originatorLegalEntityId: z
      .string()
      .meta({
        description:
          'Required if `type` is **donations** or **inheritance**. The legal entity ID representing the originator of the source of funds.\n\nFor example, if the source of funds is **inheritance**, then `originatorOfFundsReference` should be the legal entity reference of the benefactor.',
      })
      .exactOptional(),
    purpose: z
      .string()
      .meta({
        description: 'Required if `type` is **donations**. The reason for receiving the funds.',
      })
      .exactOptional(),
    relationship: z
      .string()
      .meta({
        description:
          'Required if `type` is **donations** or **inheritance**. The relationship of the originator of the funds to the recipient.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of the source of funds.\n\n\n\nPossible values:\n*  **business**\n*  **employment**\n*  **donations**\n*  **inheritance**\n*  **financialAid**\n*  **rentalIncome**\n*  **dividendIncome**\n*  **royaltyIncome**\n*  **thirdPartyFunding**\n*  **pensionIncome**\n*  **insuranceSettlement**\n*  **cryptocurrencyIncome**\n*  **assetSale**\n*  **loans**\n*  **gamblingWinnings**\n\n',
      })
      .exactOptional(),
    website: z
      .string()
      .meta({
        description:
          'Required if `type` is **gamblingWinnings**. The location of the gambling site for the winnings.\n\nFor example, if the source of funds is online gambling, provide the website of the gambling company.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SourceOfFunds' })

export type SourceOfFunds = z.infer<typeof SourceOfFundsSchema>

export const WebDataSchema = z
  .strictObject({
    webAddress: z
      .string()
      .meta({ description: 'The URL of the website or the app store URL.' })
      .exactOptional(),
    webAddressId: z
      .string()
      .meta({ description: 'The unique identifier of the web address.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'WebData' })

export type WebData = z.infer<typeof WebDataSchema>

export const WebDataExemptionSchema = z
  .strictObject({
    reason: z
      .enum(['noOnlinePresence', 'notCollectedDuringOnboarding'])
      .meta({
        description:
          'The reason why the web data was not provided. Possible value: **noOnlinePresence**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WebDataExemption' })

export type WebDataExemption = z.infer<typeof WebDataExemptionSchema>

export const BusinessLineSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the business line.', readOnly: true }),
    industryCode: z
      .string()
      .meta({
        description:
          'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
      }),
    industryCodeDescription: z
      .string()
      .meta({ description: 'The description of the industry code.', readOnly: true })
      .exactOptional(),
    legalEntityId: z
      .string()
      .meta({
        description:
          'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
      }),
    problems: z
      .array(CapabilityProblemSchema)
      .meta({
        description: 'The verification errors related to capabilities for this supporting entity.',
      })
      .exactOptional(),
    salesChannels: z
      .array(z.string())
      .meta({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      })
      .exactOptional(),
    service: z
      .enum(['paymentProcessing', 'issuing', 'banking'])
      .meta({
        description:
          'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      }),
    sourceOfFunds: SourceOfFundsSchema.meta({
      description:
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
    }).exactOptional(),
    webData: z
      .array(WebDataSchema)
      .meta({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      })
      .exactOptional(),
    webDataExemption: WebDataExemptionSchema.meta({
      description: 'The reason why the web data is not provided.',
    }).exactOptional(),
  })
  .meta({ ref: 'BusinessLine' })

export type BusinessLine = z.infer<typeof BusinessLineSchema>

export const BusinessLineInfoSchema = z
  .strictObject({
    industryCode: z
      .string()
      .meta({
        description:
          'A code that represents the industry of the legal entity for [marketplaces](https://docs.adyen.com/marketplaces/verification-requirements/reference-additional-products/#list-industry-codes) or [platforms](https://docs.adyen.com/platforms/verification-requirements/reference-additional-products/#list-industry-codes). For example, **4431A** for computer software stores.',
      }),
    industryCodeDescription: z
      .string()
      .meta({ description: 'The description of the industry code.', readOnly: true })
      .exactOptional(),
    legalEntityId: z
      .string()
      .meta({
        description:
          'Unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) that owns the business line.',
      }),
    salesChannels: z
      .array(z.string())
      .meta({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      })
      .exactOptional(),
    service: z
      .enum(['paymentProcessing', 'issuing', 'banking'])
      .meta({
        description:
          'The service for which you are creating the business line.\n\n\n\nPossible values:\n*  **paymentProcessing**\n*  **issuing**\n*  **banking**\n\n',
      }),
    sourceOfFunds: SourceOfFundsSchema.meta({
      description:
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
    }).exactOptional(),
    webData: z
      .array(WebDataSchema)
      .meta({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      })
      .exactOptional(),
    webDataExemption: WebDataExemptionSchema.meta({
      description: 'The reason why the web data is not provided.',
    }).exactOptional(),
  })
  .meta({ ref: 'BusinessLineInfo' })

export type BusinessLineInfo = z.infer<typeof BusinessLineInfoSchema>

export const BusinessLineInfoUpdateSchema = z
  .strictObject({
    industryCode: z
      .string()
      .meta({
        description:
          'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
      })
      .exactOptional(),
    industryCodeDescription: z
      .string()
      .meta({ description: 'The description of the industry code.', readOnly: true })
      .exactOptional(),
    salesChannels: z
      .array(z.string())
      .meta({
        description:
          'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
      })
      .exactOptional(),
    sourceOfFunds: SourceOfFundsSchema.meta({
      description:
        "Contains information about the source of your user's funds. Required only if the `service` is **banking** or **issuing**.",
    }).exactOptional(),
    webData: z
      .array(WebDataSchema)
      .meta({
        description:
          "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
      })
      .exactOptional(),
    webDataExemption: WebDataExemptionSchema.meta({
      description: 'The reason why the web data is not provided.',
    }).exactOptional(),
  })
  .meta({ ref: 'BusinessLineInfoUpdate' })

export type BusinessLineInfoUpdate = z.infer<typeof BusinessLineInfoUpdateSchema>

export const BusinessLinesSchema = z
  .strictObject({
    businessLines: z.array(BusinessLineSchema).meta({ description: 'List of business lines.' }),
  })
  .meta({ ref: 'BusinessLines' })

export type BusinessLines = z.infer<typeof BusinessLinesSchema>

export const CalculatePciStatusRequestSchema = z
  .strictObject({
    additionalSalesChannels: z
      .array(z.enum(['eCommerce', 'ecomMoto', 'pos', 'posMoto']))
      .meta({
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CalculatePciStatusRequest' })

export type CalculatePciStatusRequest = z.infer<typeof CalculatePciStatusRequestSchema>

export const CalculatePciStatusResponseSchema = z
  .strictObject({
    signingRequired: z
      .boolean()
      .meta({
        description:
          'Indicates if the user is required to sign PCI questionnaires. If **false**, they do not need to sign any questionnaires.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CalculatePciStatusResponse' })

export type CalculatePciStatusResponse = z.infer<typeof CalculatePciStatusResponseSchema>

export const CalculateTermsOfServiceStatusResponseSchema = z
  .strictObject({
    termsOfServiceTypes: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'The type of Terms of Service that the legal entity needs to accept. If empty, no Terms of Service needs to be accepted.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CalculateTermsOfServiceStatusResponse' })

export type CalculateTermsOfServiceStatusResponse = z.infer<
  typeof CalculateTermsOfServiceStatusResponseSchema
>

export const CapabilitySettingsSchema = z
  .strictObject({
    amountPerIndustry: z
      .record(z.string(), AmountSchema)
      .meta({ description: 'The maximum amount a card holder can spend per industry.' })
      .exactOptional(),
    authorizedCardUsers: z
      .boolean()
      .meta({ description: 'The number of card holders who can use the card.' })
      .exactOptional(),
    fundingSource: z
      .array(z.enum(['credit', 'debit', 'prepaid']))
      .meta({ description: 'The funding source of the card, for example **debit**.' })
      .exactOptional(),
    interval: z
      .enum(['daily', 'monthly', 'weekly'])
      .meta({ description: 'The period when the rule conditions apply.' })
      .exactOptional(),
    maxAmount: AmountSchema.meta({
      description: 'The maximum amount a card holder can withdraw per day.',
    }).exactOptional(),
  })
  .meta({ ref: 'CapabilitySettings' })

export type CapabilitySettings = z.infer<typeof CapabilitySettingsSchema>

export const CheckTaxElectronicDeliveryConsentResponseSchema = z
  .strictObject({
    US1099k: z
      .boolean()
      .meta({ description: 'Consent to electronically deliver tax form US1099-K.' })
      .exactOptional(),
  })
  .meta({ ref: 'CheckTaxElectronicDeliveryConsentResponse' })

export type CheckTaxElectronicDeliveryConsentResponse = z.infer<
  typeof CheckTaxElectronicDeliveryConsentResponseSchema
>

export const DataReviewConfirmationResponseSchema = z
  .strictObject({
    dataReviewedAt: z
      .string()
      .meta({ description: 'Date when data review was confirmed.' })
      .exactOptional(),
  })
  .meta({ ref: 'DataReviewConfirmationResponse' })

export type DataReviewConfirmationResponse = z.infer<typeof DataReviewConfirmationResponseSchema>

export const OwnerEntitySchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of the resource that owns the document. For `type` **legalEntity**, this value is the unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id). For `type` **bankAccount**, this value is the unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id).',
      }),
    type: z
      .string()
      .meta({
        description:
          'Type of resource that owns the document.\n\nPossible values: **legalEntity**, **bankAccount**.',
      }),
  })
  .meta({ ref: 'OwnerEntity' })

export type OwnerEntity = z.infer<typeof OwnerEntitySchema>

export const DocumentSchema = z
  .strictObject({
    attachment: AttachmentSchema.meta({
      description: 'Object that contains the document.',
      deprecated: true,
    }).exactOptional(),
    attachments: z
      .array(AttachmentSchema)
      .meta({
        description:
          'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
      })
      .exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of the document.', readOnly: true })
      .exactOptional(),
    description: z.string().meta({ description: 'Your description for the document.' }),
    expiryDate: z
      .string()
      .meta({
        description: 'The expiry date of the document, in YYYY-MM-DD format.',
        deprecated: true,
      })
      .exactOptional(),
    fileName: z.string().meta({ description: 'The filename of the document.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the document.', readOnly: true })
      .exactOptional(),
    issuerCountry: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      })
      .exactOptional(),
    issuerState: z
      .string()
      .meta({
        description: 'The state or province where the document was issued (AU only).',
        deprecated: true,
      })
      .exactOptional(),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The modification date of the document.', readOnly: true })
      .exactOptional(),
    number: z.string().meta({ description: 'The number in the document.' }).exactOptional(),
    owner: OwnerEntitySchema.meta({
      description: 'Contains information about the resource that owns the document.',
    }).exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
      }),
  })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const DocumentPageSchema = z
  .strictObject({
    pageName: z.string().exactOptional(),
    pageNumber: z.int32().exactOptional(),
    type: z.enum(['BACK', 'FRONT', 'UNDEFINED']).exactOptional(),
  })
  .meta({ ref: 'DocumentPage' })

export type DocumentPage = z.infer<typeof DocumentPageSchema>

export const DocumentReferenceSchema = z
  .strictObject({
    active: z
      .boolean()
      .meta({ description: 'Identifies whether the document is active and used for checks.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Your description for the document.' })
      .exactOptional(),
    fileName: z.string().meta({ description: 'Document name.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the resource.' }).exactOptional(),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The modification date of the document.' })
      .exactOptional(),
    pages: z
      .array(DocumentPageSchema)
      .meta({ description: 'List of document pages' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Type of document, used when providing an ID number or uploading a document.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DocumentReference' })

export type DocumentReference = z.infer<typeof DocumentReferenceSchema>

export const EntityReferenceSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The unique identifier of the resource.' }).exactOptional(),
  })
  .meta({ ref: 'EntityReference' })

export type EntityReference = z.infer<typeof EntityReferenceSchema>

export const FinancialReportSchema = z
  .strictObject({
    annualTurnover: z
      .string()
      .meta({ description: 'The annual turnover of the business.' })
      .exactOptional(),
    balanceSheetTotal: z
      .string()
      .meta({ description: 'The balance sheet total of the business.' })
      .exactOptional(),
    currencyOfFinancialData: z
      .string()
      .meta({ description: 'The currency used for the financial data.' })
      .exactOptional(),
    dateOfFinancialData: z
      .string()
      .meta({ description: 'The date the financial data were provided, in YYYY-MM-DD format.' })
      .exactOptional(),
    employeeCount: z
      .string()
      .meta({ description: 'The number of employees of the business.' })
      .exactOptional(),
    netAssets: z.string().meta({ description: 'The net assets of the business.' }).exactOptional(),
  })
  .meta({ ref: 'FinancialReport' })

export type FinancialReport = z.infer<typeof FinancialReportSchema>

export const GeneratePciDescriptionRequestSchema = z
  .strictObject({
    additionalSalesChannels: z
      .array(z.enum(['eCommerce', 'ecomMoto', 'pos', 'posMoto']))
      .meta({
        description:
          'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GeneratePciDescriptionRequest' })

export type GeneratePciDescriptionRequest = z.infer<typeof GeneratePciDescriptionRequestSchema>

export const GeneratePciDescriptionResponseSchema = z
  .strictObject({
    content: z
      .string()
      .meta({ description: 'The generated questionnaires in a base64 encoded format.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code for the questionnaire. For example, **en**.',
      })
      .exactOptional(),
    pciTemplateReferences: z
      .array(z.string())
      .meta({
        description:
          'The array of Adyen-generated unique identifiers for the questionnaires. If empty, the user is not required to sign questionnaires.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GeneratePciDescriptionResponse' })

export type GeneratePciDescriptionResponse = z.infer<typeof GeneratePciDescriptionResponseSchema>

export const GetAcceptedTermsOfServiceDocumentResponseSchema = z
  .strictObject({
    document: z
      .string()
      .meta({
        description:
          'The accepted Terms of Service document in the requested format represented as a Base64-encoded bytes array.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the legal entity.' })
      .exactOptional(),
    termsOfServiceAcceptanceReference: z
      .string()
      .meta({ description: 'An Adyen-generated reference for the accepted Terms of Service.' })
      .exactOptional(),
    termsOfServiceDocumentFormat: z
      .enum(['JSON', 'PDF', 'TXT'])
      .meta({ description: 'The format of the Terms of Service document.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetAcceptedTermsOfServiceDocumentResponse' })

export type GetAcceptedTermsOfServiceDocumentResponse = z.infer<
  typeof GetAcceptedTermsOfServiceDocumentResponseSchema
>

export const PciDocumentInfoSchema = z
  .strictObject({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the signed questionnaire.' })
      .exactOptional(),
    validUntil: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PciDocumentInfo' })

export type PciDocumentInfo = z.infer<typeof PciDocumentInfoSchema>

export const GetPciQuestionnaireInfosResponseSchema = z
  .strictObject({
    data: z
      .array(PciDocumentInfoSchema)
      .meta({ description: 'Information about the signed PCI questionnaires.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetPciQuestionnaireInfosResponse' })

export type GetPciQuestionnaireInfosResponse = z.infer<
  typeof GetPciQuestionnaireInfosResponseSchema
>

export const GetPciQuestionnaireResponseSchema = z
  .strictObject({
    content: z
      .string()
      .meta({ description: 'The generated questionnaire in a base64 encoded format.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date the questionnaire was created, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the signed questionnaire.' })
      .exactOptional(),
    validUntil: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date of the questionnaire, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GetPciQuestionnaireResponse' })

export type GetPciQuestionnaireResponse = z.infer<typeof GetPciQuestionnaireResponseSchema>

export const TermsOfServiceAcceptanceInfoSchema = z
  .strictObject({
    acceptedBy: z
      .string()
      .meta({
        description: 'The unique identifier of the user that accepted the Terms of Service.',
      })
      .exactOptional(),
    acceptedFor: z
      .string()
      .meta({
        description:
          'The unique identifier of the legal entity for which the Terms of Service are accepted.',
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date when the Terms of Service were accepted, in ISO 8601 extended format. For example, 2022-12-18T10:15:30+01:00.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An Adyen-generated reference for the accepted Terms of Service.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      })
      .exactOptional(),
    validTo: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The expiration date for the Terms of Service acceptance, in ISO 8601 extended format. For example, 2022-12-18T00:00:00+01:00.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TermsOfServiceAcceptanceInfo' })

export type TermsOfServiceAcceptanceInfo = z.infer<typeof TermsOfServiceAcceptanceInfoSchema>

export const GetTermsOfServiceAcceptanceInfosResponseSchema = z
  .strictObject({
    data: z
      .array(TermsOfServiceAcceptanceInfoSchema)
      .meta({ description: 'The Terms of Service acceptance information.' })
      .exactOptional(),
  })
  .meta({ ref: 'GetTermsOfServiceAcceptanceInfosResponse' })

export type GetTermsOfServiceAcceptanceInfosResponse = z.infer<
  typeof GetTermsOfServiceAcceptanceInfosResponseSchema
>

export const GetTermsOfServiceDocumentRequestSchema = z
  .strictObject({
    language: z
      .string()
      .meta({
        description:
          'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
      }),
    termsOfServiceDocumentFormat: z
      .string()
      .meta({
        description:
          'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      }),
  })
  .meta({ ref: 'GetTermsOfServiceDocumentRequest' })

export type GetTermsOfServiceDocumentRequest = z.infer<
  typeof GetTermsOfServiceDocumentRequestSchema
>

export const GetTermsOfServiceDocumentResponseSchema = z
  .strictObject({
    document: z
      .string()
      .meta({ description: 'The Terms of Service document in Base64-encoded format.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the legal entity.' })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'The language used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible value: **en** for English or **fr** for French.\n\nNote that French is only available for some integration types in certain countries/regions. Reach out to your Adyen contact for more information.',
      })
      .exactOptional(),
    termsOfServiceDocumentFormat: z
      .string()
      .meta({ description: 'The format of the Terms of Service document.' })
      .exactOptional(),
    termsOfServiceDocumentId: z
      .string()
      .meta({ description: 'The unique identifier of the Terms of Service document.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GetTermsOfServiceDocumentResponse' })

export type GetTermsOfServiceDocumentResponse = z.infer<
  typeof GetTermsOfServiceDocumentResponseSchema
>

export const IdentificationDataSchema = z
  .strictObject({
    cardNumber: z
      .string()
      .meta({ description: 'The card number of the document that was issued (AU only).' })
      .exactOptional(),
    expiryDate: z
      .string()
      .meta({ description: 'The expiry date of the document, in YYYY-MM-DD format.' })
      .exactOptional(),
    issuerCountry: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
        deprecated: true,
      })
      .exactOptional(),
    issuerState: z
      .string()
      .meta({ description: 'The state or province where the document was issued (AU only).' })
      .exactOptional(),
    nationalIdExempt: z
      .boolean()
      .meta({
        description:
          'Applies only to individuals in the US. Set to **true** if the individual does not have an SSN. To verify their identity, Adyen will require them to upload an ID document.',
      })
      .exactOptional(),
    number: z.string().meta({ description: 'The number in the document.' }).exactOptional(),
    type: z
      .enum(['nationalIdNumber', 'passport', 'driversLicense', 'identityCard'])
      .meta({
        description:
          'Type of identity data. For individuals, the following types are supported. See our [onboarding guide](https://docs.adyen.com/platforms/onboard-users/onboarding-steps/?onboarding_type=custom) for other supported countries.\n\n- Australia: **driversLicense**, **passport**\n\n- Hong Kong: **driversLicense**, **nationalIdNumber**, **passport**\n\n- New Zealand: **driversLicense**, **passport**\n\n- Singapore: **driversLicense**, **nationalIdNumber**, **passport** \n\n- All other supported countries: **nationalIdNumber**',
      }),
  })
  .meta({ ref: 'IdentificationData' })

export type IdentificationData = z.infer<typeof IdentificationDataSchema>

export const NameSchema = z
  .strictObject({
    firstName: z
      .string()
      .meta({
        description:
          "The individual's first name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters. For example, a `firstName` of N and `lastName` of Ha is accepted.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
    infix: z
      .string()
      .meta({
        description:
          "The infix in the individual's name, if any.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only symbols, only numbers, or only spaces.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description:
          "The individual's last name. Must not be blank.\n\nThe combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly the following special characters are allowed: **-**, **—**, **.**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
  })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const PhoneNumberSchema = z
  .strictObject({
    number: z
      .string()
      .meta({
        description:
          'The full phone number, including the country code. For example, **+3112345678**.',
      }),
    phoneCountryCode: z
      .string()
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code prefix of the phone number. For example, **US** or **NL**.\n\nThe value of the `phoneCountryCode` is determined by the country code digit(s) of `phone.number`',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of phone number.\n Possible values: **mobile**, **landline**, **sip**, **fax.** ',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const SupportSchema = z
  .strictObject({
    email: z
      .string()
      .meta({
        description:
          'The support email address of the legal entity. Required if you have a platform setup.',
      })
      .exactOptional(),
    phone: PhoneNumberSchema.meta({
      description:
        'The support phone number of the legal entity. Required if you have a platform setup.',
    }).exactOptional(),
  })
  .meta({ ref: 'Support' })

export type Support = z.infer<typeof SupportSchema>

export const TaxInformationSchema = z
  .strictObject({
    country: z
      .string()
      .length(2)
      .meta({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      })
      .exactOptional(),
    number: z
      .string()
      .meta({ description: 'The tax ID number (TIN) of the organization or individual.' })
      .exactOptional(),
    numberAbsent: z
      .boolean()
      .meta({
        description:
          'Set this to **true** if the legal entity or legal arrangement does not have a tax ID number (TIN). Only applicable in Australia.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The TIN type depending on the country where it was issued. Only provide if the country has multiple tax IDs: Singapore, Sweden, the UK, or the US. For example, provide **SSN**, **EIN**, or **ITIN** for the US.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaxInformation' })

export type TaxInformation = z.infer<typeof TaxInformationSchema>

export const IndividualSchema = z
  .strictObject({
    birthData: BirthDataSchema.meta({
      description: "The individual's birth information.",
    }).exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the legal entity.' })
      .exactOptional(),
    identificationData: IdentificationDataSchema.meta({
      description: "Information about the individual's identification document.",
    }).exactOptional(),
    name: NameSchema.meta({
      description:
        "The individual's name. The combined length of `firstName` and `lastName` must be at least 3 characters.\n\nOnly **-**, **—**, **.**, **/** are allowed as special characters.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
    }),
    nationality: z.string().meta({ description: "The individual's nationality." }).exactOptional(),
    phone: PhoneNumberSchema.meta({
      description: 'The phone number of the legal entity.',
    }).exactOptional(),
    residentialAddress: AddressSchema.meta({
      description:
        'The residential address of the individual. Individuals cannot use a PO box as their residential address.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    support: SupportSchema.meta({
      description:
        'Support information for the legal entity. Required if you have a platform setup.',
    }).exactOptional(),
    taxInformation: z
      .array(TaxInformationSchema)
      .meta({ description: 'The tax information of the individual.' })
      .exactOptional(),
    webData: WebDataSchema.meta({
      description: 'The website and app URL of the legal entity.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ ref: 'Individual' })

export type Individual = z.infer<typeof IndividualSchema>

export const SupportingEntityCapabilitySchema = z
  .strictObject({
    allowed: z
      .boolean()
      .meta({
        description:
          'Indicates whether the capability is allowed for the supporting entity.\n\nIf a capability is allowed for a supporting entity but not for the parent legal entity, this means the legal entity has other supporting entities that failed verification.\n\n**You can use the allowed supporting entity** regardless of the verification status of other supporting entities.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Supporting entity reference ', readOnly: true })
      .exactOptional(),
    requested: z
      .boolean()
      .meta({
        description: 'Indicates whether the supporting entity capability is requested. ',
        readOnly: true,
      })
      .exactOptional(),
    verificationStatus: z
      .string()
      .meta({
        description:
          'The status of the verification checks for the capability of the supporting entity.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SupportingEntityCapability' })

export type SupportingEntityCapability = z.infer<typeof SupportingEntityCapabilitySchema>

export const LegalEntityCapabilitySchema = z
  .strictObject({
    allowed: z
      .boolean()
      .meta({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful.',
        readOnly: true,
      })
      .exactOptional(),
    allowedLevel: z
      .enum(['high', 'low', 'medium', 'notApplicable'])
      .meta({
        description:
          'The capability level that is allowed for the legal entity.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      })
      .exactOptional(),
    allowedSettings: CapabilitySettingsSchema.meta({
      description: 'The settings that are allowed for the legal entity.',
      readOnly: true,
    }).exactOptional(),
    requested: z
      .boolean()
      .meta({
        description:
          'Indicates whether the capability is requested. To check whether the legal entity is permitted to use the capability, refer to the `allowed` field.',
        readOnly: true,
      })
      .exactOptional(),
    requestedLevel: z
      .enum(['high', 'low', 'medium', 'notApplicable'])
      .meta({
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      })
      .exactOptional(),
    requestedSettings: CapabilitySettingsSchema.meta({
      description: 'The settings that are requested for the legal entity.',
      readOnly: true,
    }).exactOptional(),
    transferInstruments: z
      .array(SupportingEntityCapabilitySchema)
      .meta({
        description:
          'The capability status of transfer instruments associated with the legal entity.',
        readOnly: true,
      })
      .exactOptional(),
    verificationStatus: z
      .string()
      .meta({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'LegalEntityCapability' })

export type LegalEntityCapability = z.infer<typeof LegalEntityCapabilitySchema>

export const LegalEntityAssociationSchema = z
  .strictObject({
    associatorId: z
      .string()
      .meta({
        description:
          'The unique identifier of another legal entity with which the `legalEntityId` is associated. When the `legalEntityId` is associated to legal entities other than the current one, the response returns all the associations.',
        readOnly: true,
      })
      .exactOptional(),
    entityType: z
      .string()
      .meta({
        description:
          'The legal entity type of associated legal entity.\n\nFor example, **organization**, **soleProprietorship** or **individual**.',
        readOnly: true,
      })
      .exactOptional(),
    jobTitle: z
      .string()
      .meta({
        description:
          "The individual's job title if the `type` is **uboThroughControl** or **signatory**.",
      })
      .exactOptional(),
    legalEntityId: z
      .string()
      .meta({
        description:
          'The unique identifier of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).',
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the associated [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id).\n\n- For **individual**, `name.firstName` and `name.lastName`.\n- For **organization**, `legalName`.\n- For **soleProprietorship**, `name`.',
        readOnly: true,
      })
      .exactOptional(),
    nominee: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\nSet to **true** if the entity association `type` **director**, **secondaryPartner** or **shareholder** is also a nominee. Only applicable to New Zealand.',
      })
      .exactOptional(),
    relationship: z
      .string()
      .meta({
        description:
          "The individual's relationship to a legal representative if the `type` is **legalRepresentative**. Possible values: **parent**, **guardian**.",
      })
      .exactOptional(),
    settlorExemptionReason: z
      .array(z.string())
      .meta({
        description:
          'Defines the KYC exemption reason for a settlor associated with a trust. Only applicable to trusts in Australia.\n\nFor example, **professionalServiceProvider**, **deceased**, or **contributionBelowThreshold**.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Defines the relationship of the legal entity to the current legal entity.\n\nPossible value for individuals: **legalRepresentative**.\n\nPossible values for organizations: **director**, **signatory**, **trustOwnership**, **uboThroughOwnership**, **uboThroughControl**, **ultimateParentCompany**, or **immediateParentCompany**.\n\nPossible values for sole proprietorships: **soleProprietorship**.\n\nPossible value for trusts: **trust**.\n\nPossible values for trust members: **definedBeneficiary**, **protector**, **secondaryTrustee**, **settlor**, **uboThroughControl**, or **uboThroughOwnership**.\n\nPossible value for unincorporated partnership: **unincorporatedPartnership**.\n\nPossible values for unincorporated partnership members: **secondaryPartner**, **uboThroughControl**, **uboThroughOwnership**',
      }),
  })
  .meta({ ref: 'LegalEntityAssociation' })

export type LegalEntityAssociation = z.infer<typeof LegalEntityAssociationSchema>

export const StockDataSchema = z
  .strictObject({
    marketIdentifier: z
      .string()
      .meta({
        description:
          "The four-digit [Market Identifier Code](https://en.wikipedia.org/wiki/Market_Identifier_Code) of the stock market where the organization's stocks are traded.",
      })
      .exactOptional(),
    stockNumber: z
      .string()
      .meta({
        description:
          'The 12-digit International Securities Identification Number (ISIN) of the company, without dashes (-).',
      })
      .exactOptional(),
    tickerSymbol: z.string().meta({ description: 'The stock ticker symbol.' }).exactOptional(),
  })
  .meta({ ref: 'StockData' })

export type StockData = z.infer<typeof StockDataSchema>

export const TaxReportingClassificationSchema = z
  .strictObject({
    businessType: z
      .enum([
        'other',
        'listedPublicCompany',
        'subsidiaryOfListedPublicCompany',
        'governmentalOrganization',
        'internationalOrganization',
        'financialInstitution',
      ])
      .meta({
        description:
          "The organization's business type.\n\nPossible values: **other**, **listedPublicCompany**, **subsidiaryOfListedPublicCompany**, **governmentalOrganization**, **internationalOrganization**, **financialInstitution**.",
      })
      .exactOptional(),
    financialInstitutionNumber: z
      .string()
      .meta({
        description:
          'The Global Intermediary Identification Number (GIIN) required for FATCA. Only required if the organization is a US financial institution and the `businessType` is **financialInstitution**.',
      })
      .exactOptional(),
    mainSourceOfIncome: z
      .enum([
        'businessOperation',
        'realEstateSales',
        'investmentInterestOrRoyalty',
        'propertyRental',
        'other',
      ])
      .meta({
        description:
          "The organization's main source of income. Only required if `businessType` is **other**.\n\nPossible values: **businessOperation**, **realEstateSales**, **investmentInterestOrRoyalty**, **propertyRental**, **other**.",
      })
      .exactOptional(),
    type: z
      .enum([
        'nonFinancialNonReportable',
        'financialNonReportable',
        'nonFinancialActive',
        'nonFinancialPassive',
      ])
      .meta({
        description:
          'The tax reporting classification type.\n\nPossible values: **nonFinancialNonReportable**, **financialNonReportable**, **nonFinancialActive**, **nonFinancialPassive**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TaxReportingClassification' })

export type TaxReportingClassification = z.infer<typeof TaxReportingClassificationSchema>

export const OrganizationSchema = z
  .strictObject({
    countryOfGoverningLaw: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      })
      .exactOptional(),
    dateOfIncorporation: z
      .string()
      .meta({
        description: 'The date when the organization was incorporated in YYYY-MM-DD format.',
      })
      .exactOptional(),
    dateOfInitiationOfLegalProceeding: z
      .string()
      .meta({
        description:
          'Required if the value of `statusOfLegalProceeding` is one of the following:\n\n**underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nThe date at which a legal proceeding was initiated, in **YYYY-MM-DD** format. Example: **2000-02-12**\n',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Your description for the organization.' })
      .exactOptional(),
    doingBusinessAs: z
      .string()
      .meta({
        description:
          "The organization's trading name, if different from the registered legal name.",
      })
      .exactOptional(),
    doingBusinessAsAbsent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this to **true** if the organization or legal arrangement does not have a `Doing business as` name.',
      })
      .exactOptional(),
    economicSector: z
      .string()
      .meta({
        description:
          'The sector of the economy the legal entity operates within, represented by a 2-4 digit code that may include a ".". Example: 45.11\n\nYou can locate economic sector codes for your area by referencing codes defined by the NACE (Nomenclature of Economic Activities) used in the European Union.\n',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the legal entity.' })
      .exactOptional(),
    financialReports: z
      .array(FinancialReportSchema)
      .meta({ description: 'The financial report information of the organization.' })
      .exactOptional(),
    globalLegalEntityIdentifier: z
      .string()
      .meta({
        description:
          'The global legal entity identifier for the organization.\n\nThis field is not required if the `registrationNumber` for the organization has been provided.',
      })
      .exactOptional(),
    headOfficeIndicator: z
      .boolean()
      .meta({
        description:
          "Indicates that the registered business address is also the company's headquarters.",
      })
      .exactOptional(),
    institutionalSector: z
      .enum([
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
      ])
      .meta({ description: 'The institutional sector the organization operates within.' })
      .exactOptional(),
    legalForm: z
      .string()
      .meta({
        description:
          'The type of business entity as defined in the national legal system. Use a legal form listed within the accepted legal forms compiled by the Central Bank of Europe.\n',
      })
      .exactOptional(),
    legalName: z
      .string()
      .meta({
        description:
          "The organization's legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **\"**, **'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).",
      }),
    phone: PhoneNumberSchema.meta({
      description: 'The phone number of the legal entity.',
    }).exactOptional(),
    principalPlaceOfBusiness: AddressSchema.meta({
      description:
        'The address where the organization operates from. Provide this if the principal place of business is different from the `registeredAddress`.',
    }).exactOptional(),
    registeredAddress: AddressSchema.meta({
      description:
        'The address of the organization registered at their registrar (such as the Chamber of Commerce). If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: z
      .string()
      .meta({ description: "The organization's registration number." })
      .exactOptional(),
    registrationNumberAbsent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this to **true** if the organization does not have a registration number available. Only applicable for organizations in New Zealand, and incorporated partnerships and government organizations in Australia.',
      })
      .exactOptional(),
    residentialAddressIndicator: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      })
      .exactOptional(),
    statusOfLegalProceeding: z
      .enum([
        'noLegalActionsTaken',
        'underJudicialAdministration',
        'bankruptcyInsolvency',
        'otherLegalMeasures',
      ])
      .meta({
        description:
          'The status of any current or past legal action taken against the legal entity.\n\nPossible values: **noLegalActionsTaken**, **underJudicialAdministration**, **bankruptcyInsolvency**, **otherLegalMeasures**\n\nIf the value of this field is **noLegalActionsTaken**, then `dateOfInitiationOfLegalProceeding` is not required. Otherwise, it is required.\n',
      })
      .exactOptional(),
    stockData: StockDataSchema.meta({
      description:
        "Information about the organization's publicly traded stock. Provide this object only if `type` is **listedPublicCompany**.",
    }).exactOptional(),
    support: SupportSchema.meta({
      description:
        'Support information for the legal entity. Required if you have a platform setup.',
    }).exactOptional(),
    taxInformation: z
      .array(TaxInformationSchema)
      .meta({ description: 'The tax information of the organization.' })
      .exactOptional(),
    taxReportingClassification: TaxReportingClassificationSchema.meta({
      description:
        'The tax reporting classification (FATCA/CRS self-certification) of the organization. Not required if your organization is US-based and requests business bank account capabilities.',
    }).exactOptional(),
    type: z
      .enum([
        'associationIncorporated',
        'governmentalOrganization',
        'listedPublicCompany',
        'nonProfit',
        'partnershipIncorporated',
        'privateCompany',
      ])
      .meta({
        description:
          'Type of organization.\n\nPossible values: **associationIncorporated**, **governmentalOrganization**, **listedPublicCompany**, **nonProfit**, **partnershipIncorporated**, **privateCompany**.',
      })
      .exactOptional(),
    vatAbsenceReason: z
      .enum(['industryExemption', 'belowTaxThreshold'])
      .meta({
        description:
          'The reason the organization has not provided a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      })
      .exactOptional(),
    vatNumber: z.string().meta({ description: "The organization's VAT number." }).exactOptional(),
    webData: WebDataSchema.meta({
      description: 'The website and app URL of the legal entity.',
      deprecated: true,
    }).exactOptional(),
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const SoleProprietorshipSchema = z
  .strictObject({
    countryOfGoverningLaw: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      })
      .exactOptional(),
    dateOfIncorporation: z
      .string()
      .meta({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      })
      .exactOptional(),
    doingBusinessAs: z
      .string()
      .meta({ description: 'The registered name, if different from the `name`.' })
      .exactOptional(),
    doingBusinessAsAbsent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      })
      .exactOptional(),
    financialReports: z
      .array(FinancialReportSchema)
      .meta({
        description: 'The information from the financial report of the sole proprietorship.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    principalPlaceOfBusiness: AddressSchema.meta({
      description:
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
    }).exactOptional(),
    registeredAddress: AddressSchema.meta({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number.' })
      .exactOptional(),
    residentialAddressIndicator: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      })
      .exactOptional(),
    taxAbsent: z
      .boolean()
      .nullable()
      .meta({ description: 'The tax information is absent.' })
      .exactOptional(),
    taxInformation: z
      .array(TaxInformationSchema)
      .meta({ description: 'The tax information of the entity.' })
      .exactOptional(),
    vatAbsenceReason: z
      .enum(['industryExemption', 'belowTaxThreshold'])
      .meta({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      })
      .exactOptional(),
    vatNumber: z.string().meta({ description: 'The VAT number.' }).exactOptional(),
  })
  .meta({ ref: 'SoleProprietorship' })

export type SoleProprietorship = z.infer<typeof SoleProprietorshipSchema>

export const TransferInstrumentReferenceSchema = z
  .strictObject({
    accountIdentifier: z.string().meta({ description: 'The masked IBAN or bank account number.' }),
    id: z.string().meta({ description: 'The unique identifier of the resource.' }),
    realLastFour: z
      .string()
      .meta({
        description:
          'Four last digits of the bank account number. If the transfer instrument is created using [instant bank account verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding), and it is a virtual bank account, these digits may be different from the last four digits of the masked account number.',
      })
      .exactOptional(),
    trustedSource: z
      .boolean()
      .meta({
        description:
          'Identifies if the bank account was created through [instant bank verification](https://docs.adyen.com/release-notes/platforms-and-financial-products#releaseNote=2023-05-08-hosted-onboarding).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferInstrumentReference' })

export type TransferInstrumentReference = z.infer<typeof TransferInstrumentReferenceSchema>

export const UndefinedBeneficiarySchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The details of the undefined beneficiary.' })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference of the undefined beneficiary.', readOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'UndefinedBeneficiary' })

export type UndefinedBeneficiary = z.infer<typeof UndefinedBeneficiarySchema>

export const TrustSchema = z
  .strictObject({
    countryOfGoverningLaw: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    dateOfIncorporation: z
      .string()
      .meta({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short description about the trust. Only applicable for charitable trusts in New Zealand.',
      })
      .exactOptional(),
    doingBusinessAs: z
      .string()
      .meta({ description: 'The registered name, if different from the `name`.' })
      .exactOptional(),
    doingBusinessAsAbsent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    principalPlaceOfBusiness: AddressSchema.meta({
      description:
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
    }).exactOptional(),
    registeredAddress: AddressSchema.meta({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number.' })
      .exactOptional(),
    residentialAddressIndicator: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      })
      .exactOptional(),
    taxInformation: z
      .array(TaxInformationSchema)
      .meta({ description: 'The tax information of the entity.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of trust.\n\nSee possible values for trusts in [Australia](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-australia) and [New Zealand](https://docs.adyen.com/platforms/verification-requirements/?tab=trust_3_4#trust-types-in-new-zealand).',
      }),
    undefinedBeneficiaryInfo: z
      .array(UndefinedBeneficiarySchema)
      .meta({ description: 'The undefined beneficiary information of the entity.' })
      .exactOptional(),
    vatAbsenceReason: z
      .enum(['industryExemption', 'belowTaxThreshold'])
      .meta({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      })
      .exactOptional(),
    vatNumber: z.string().meta({ description: 'The VAT number.' }).exactOptional(),
  })
  .meta({ ref: 'Trust' })

export type Trust = z.infer<typeof TrustSchema>

export const UnincorporatedPartnershipSchema = z
  .strictObject({
    countryOfGoverningLaw: z
      .string()
      .meta({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code of the governing country.',
      }),
    dateOfIncorporation: z
      .string()
      .meta({
        description: 'The date when the legal arrangement was incorporated in YYYY-MM-DD format.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Short description about the Legal Arrangement.' })
      .exactOptional(),
    doingBusinessAs: z
      .string()
      .meta({ description: 'The registered name, if different from the `name`.' })
      .exactOptional(),
    doingBusinessAsAbsent: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set this to **true** if the legal arrangement does not have a `Doing business as` name.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The legal name. Must be at least 3 characters.\n\nOnly the following special characters are allowed: **,**, **-**, **—**, **.**, **;**, **:**, **&**, **?**, **@**, **(**, **)**, **"**, **\'**, **!**, **\\**, **+**, **/**. Accents and non-Latin scripts are allowed.\n\nThe field cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious names** such as **John Doe** or **N/A**.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
      }),
    principalPlaceOfBusiness: AddressSchema.meta({
      description:
        'The business address. Required if the principal place of business is different from the `registeredAddress`.',
    }).exactOptional(),
    registeredAddress: AddressSchema.meta({
      description:
        'The address registered at the registrar, such as the Chamber of Commerce. If you use a PO box, you must also provide a `principalPlaceOfBusiness`. The principal place of business cannot be a PO box.\n\nAddress fields cannot contain emojis, only one repeated character (unless two characters long), only symbols, only numbers, only spaces, or **fictitious values** such as **John Doe** or **N/A**. All parts of the address must be different. For example, Spain, Spain, Spain is not allowed.\n\nFor more information, see [validations on fields](https://docs.adyen.com/platforms/onboard-users/onboarding-versions/onboarding-v4/#validations).',
    }),
    registrationNumber: z
      .string()
      .meta({ description: 'The registration number.' })
      .exactOptional(),
    residentialAddressIndicator: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Indicates if the `registeredAddress` is a place of residence, instead of a business address.\n\nSet to **true** if the address is a place of residence. The default value is **false**.',
      })
      .exactOptional(),
    taxInformation: z
      .array(TaxInformationSchema)
      .meta({ description: 'The tax information of the entity.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type of Partnership.\n\nPossible values:\n*  **limitedPartnership**\n*  **generalPartnership**\n*  **familyPartnership**\n*  **commercialPartnership**\n*  **publicPartnership**\n*  **otherPartnership**\n*  **gbr**\n*  **gmbh**\n*  **kgaa**\n*  **cv**\n*  **vof**\n*  **maatschap**\n*  **privateFundLimitedPartnership**\n*  **businessTrustEntity**\n*  **businessPartnership**\n*  **limitedLiabilityPartnership**\n*  **eg**\n*  **cooperative**\n*  **vos**\n*  **comunidadDeBienes**\n*  **herenciaYacente**\n*  **comunidadDePropietarios**\n*  **sep**\n*  **sca**\n*  **bt**\n*  **kkt**\n*  **scs**\n*  **snc**\n\n',
        readOnly: true,
      })
      .exactOptional(),
    vatAbsenceReason: z
      .enum(['industryExemption', 'belowTaxThreshold'])
      .meta({
        description:
          'The reason for not providing a VAT number.\n\nPossible values: **industryExemption**, **belowTaxThreshold**.',
      })
      .exactOptional(),
    vatNumber: z.string().meta({ description: 'The VAT number.' }).exactOptional(),
  })
  .meta({ ref: 'UnincorporatedPartnership' })

export type UnincorporatedPartnership = z.infer<typeof UnincorporatedPartnershipSchema>

export const VerificationDeadlineSchema = z
  .strictObject({
    capabilities: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'The list of capabilities that will be disallowed if information is not reviewed by the time of the deadline',
        readOnly: true,
      }),
    entityIds: z
      .array(z.string())
      .meta({
        description:
          'The unique identifiers of the legal entity or supporting entities that the deadline applies to',
        readOnly: true,
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date that verification is due by before capabilities are disallowed.',
        readOnly: true,
      }),
  })
  .meta({ ref: 'VerificationDeadline' })

export type VerificationDeadline = z.infer<typeof VerificationDeadlineSchema>

export const LegalEntitySchema = z
  .strictObject({
    capabilities: z
      .record(z.string(), LegalEntityCapabilitySchema)
      .meta({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      })
      .exactOptional(),
    documentDetails: z
      .array(DocumentReferenceSchema)
      .meta({ description: 'List of documents uploaded for the legal entity.' })
      .exactOptional(),
    documents: z
      .array(EntityReferenceSchema)
      .meta({ description: 'List of documents uploaded for the legal entity.', deprecated: true })
      .exactOptional(),
    entityAssociations: z
      .array(LegalEntityAssociationSchema)
      .meta({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the legal entity.', readOnly: true }),
    individual: IndividualSchema.meta({
      description: 'Information about the individual. Required if `type` is **individual**.',
    }).exactOptional(),
    organization: OrganizationSchema.meta({
      description: 'Information about the organization. Required if `type` is **organization**.',
    }).exactOptional(),
    problems: z
      .array(CapabilityProblemSchema)
      .meta({
        description: 'List of verification errors related to capabilities for the legal entity.',
      })
      .exactOptional(),
    reference: z
      .string()
      .max(150)
      .meta({ description: 'Your reference for the legal entity, maximum 150 characters.' })
      .exactOptional(),
    soleProprietorship: SoleProprietorshipSchema.meta({
      description:
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
    }).exactOptional(),
    transferInstruments: z
      .array(TransferInstrumentReferenceSchema)
      .meta({
        description: 'List of transfer instruments that the legal entity owns.',
        readOnly: true,
      })
      .exactOptional(),
    trust: TrustSchema.meta({
      description: 'Information about the trust. Required if `type` is **trust**.',
    }).exactOptional(),
    type: z
      .enum([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ])
      .meta({
        description:
          'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      })
      .exactOptional(),
    unincorporatedPartnership: UnincorporatedPartnershipSchema.meta({
      description:
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
    }).exactOptional(),
    verificationDeadlines: z
      .array(VerificationDeadlineSchema)
      .meta({
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      })
      .exactOptional(),
    verificationPlan: z
      .string()
      .meta({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LegalEntity' })

export type LegalEntity = z.infer<typeof LegalEntitySchema>

export const LegalEntityInfoSchema = z
  .strictObject({
    capabilities: z
      .record(z.string(), LegalEntityCapabilitySchema)
      .meta({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      })
      .exactOptional(),
    entityAssociations: z
      .array(LegalEntityAssociationSchema)
      .meta({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      })
      .exactOptional(),
    individual: IndividualSchema.meta({
      description: 'Information about the individual. Required if `type` is **individual**.',
    }).exactOptional(),
    organization: OrganizationSchema.meta({
      description: 'Information about the organization. Required if `type` is **organization**.',
    }).exactOptional(),
    reference: z
      .string()
      .max(150)
      .meta({ description: 'Your reference for the legal entity, maximum 150 characters.' })
      .exactOptional(),
    soleProprietorship: SoleProprietorshipSchema.meta({
      description:
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
    }).exactOptional(),
    trust: TrustSchema.meta({
      description: 'Information about the trust. Required if `type` is **trust**.',
    }).exactOptional(),
    type: z
      .enum([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ])
      .meta({
        description:
          'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      })
      .exactOptional(),
    unincorporatedPartnership: UnincorporatedPartnershipSchema.meta({
      description:
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
    }).exactOptional(),
    verificationPlan: z
      .string()
      .meta({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LegalEntityInfo' })

export type LegalEntityInfo = z.infer<typeof LegalEntityInfoSchema>

export const LegalEntityInfoRequiredTypeSchema = z
  .strictObject({
    capabilities: z
      .record(z.string(), LegalEntityCapabilitySchema)
      .meta({
        description:
          'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      })
      .exactOptional(),
    entityAssociations: z
      .array(LegalEntityAssociationSchema)
      .meta({
        description:
          'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
      })
      .exactOptional(),
    individual: IndividualSchema.meta({
      description: 'Information about the individual. Required if `type` is **individual**.',
    }).exactOptional(),
    organization: OrganizationSchema.meta({
      description: 'Information about the organization. Required if `type` is **organization**.',
    }).exactOptional(),
    reference: z
      .string()
      .max(150)
      .meta({ description: 'Your reference for the legal entity, maximum 150 characters.' })
      .exactOptional(),
    soleProprietorship: SoleProprietorshipSchema.meta({
      description:
        'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
    }).exactOptional(),
    trust: TrustSchema.meta({
      description: 'Information about the trust. Required if `type` is **trust**.',
    }).exactOptional(),
    type: z
      .enum([
        'individual',
        'organization',
        'soleProprietorship',
        'trust',
        'unincorporatedPartnership',
      ])
      .meta({
        description:
          'The type of legal entity.\n\n Possible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
      }),
    unincorporatedPartnership: UnincorporatedPartnershipSchema.meta({
      description:
        'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
    }).exactOptional(),
    verificationPlan: z
      .string()
      .meta({
        description:
          'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LegalEntityInfoRequiredType' })

export type LegalEntityInfoRequiredType = z.infer<typeof LegalEntityInfoRequiredTypeSchema>

export const OnboardingLinkSchema = z
  .strictObject({
    url: z
      .string()
      .meta({
        description:
          'The URL of the hosted onboarding page where you need to redirect your user. This URL:\n\n - Expires after 4 minutes.\n\n- Can only be used once.\n\n- Can only be clicked once by the user.\n\nIf the link expires, you need to create a new link.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OnboardingLink' })

export type OnboardingLink = z.infer<typeof OnboardingLinkSchema>

export const OnboardingLinkSettingsSchema = z
  .strictObject({
    acceptedCountries: z
      .array(z.string())
      .meta({
        description:
          'The list of countries the user can choose from in hosted onboarding when `editPrefilledCountry` is allowed.\n\nThe value must be in the two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code format.\n\nThe array is empty by default, allowing all [countries and regions supported by hosted onboarding](https://docs.adyen.com/platforms/onboard-users/#hosted-onboarding).',
      })
      .exactOptional(),
    allowBankAccountFormatSelection: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user can select the format for their payout account (if applicable).',
      })
      .exactOptional(),
    allowDebugUi: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates whether the debug user interface (UI) is enabled. The debug UI provides information for your support staff to diagnose and resolve user issues during onboarding. It can be accessed using a keyboard shortcut.',
      })
      .exactOptional(),
    allowIntraRegionCrossBorderPayout: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user can select a payout account in a different EU/EEA location (including Switzerland and the UK) than the location of their legal entity.',
      })
      .exactOptional(),
    changeLegalEntityType: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates if the user can change their legal entity type.',
      })
      .exactOptional(),
    editPrefilledCountry: z
      .boolean()
      .meta({
        description:
          "Default value: **true**\n\nIndicates if the user can change the country of their legal entity's address, for example the registered address of an organization.",
      })
      .exactOptional(),
    enforceLegalAge: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if only users above the age of 18 can be onboarded.',
      })
      .exactOptional(),
    hideOnboardingIntroductionIndividual: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the individual legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      })
      .exactOptional(),
    hideOnboardingIntroductionOrganization: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the organization legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      })
      .exactOptional(),
    hideOnboardingIntroductionSoleProprietor: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the sole proprietorship legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      })
      .exactOptional(),
    hideOnboardingIntroductionTrust: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates whether the introduction screen is hidden for the user of the trust legal entity type.\nThe introduction screen provides brief instructions for the subsequent steps in the hosted onboarding process.',
      })
      .exactOptional(),
    instantBankVerification: z
      .boolean()
      .meta({
        description:
          'Default value: **true**\n\nIndicates if the user can initiate the verification process through open banking providers, like Plaid or Tink.',
      })
      .exactOptional(),
    requirePciSignEcomMoto: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **ecomMoto** sales channel type.',
      })
      .exactOptional(),
    requirePciSignEcommerce: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **eCommerce** sales channel type.',
      })
      .exactOptional(),
    requirePciSignPos: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **pos** sales channel type.',
      })
      .exactOptional(),
    requirePciSignPosMoto: z
      .boolean()
      .meta({
        description:
          'Default value: **false**\n\nIndicates if the user is required to sign a PCI questionnaires for the **posMoto** sales channel type.',
      })
      .exactOptional(),
    transferInstrumentLimit: z
      .int32()
      .meta({ description: 'The maximum number of transfer instruments the user can create.' })
      .exactOptional(),
  })
  .meta({ ref: 'OnboardingLinkSettings' })

export type OnboardingLinkSettings = z.infer<typeof OnboardingLinkSettingsSchema>

export const OnboardingLinkInfoSchema = z
  .strictObject({
    locale: z
      .string()
      .meta({
        description:
          'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description: 'The URL where the user is redirected after they complete hosted onboarding.',
      })
      .exactOptional(),
    settings: OnboardingLinkSettingsSchema.meta({
      description:
        'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
    }).exactOptional(),
    themeId: z
      .string()
      .meta({ description: 'The unique identifier of the hosted onboarding theme.' })
      .exactOptional(),
  })
  .meta({ ref: 'OnboardingLinkInfo' })

export type OnboardingLinkInfo = z.infer<typeof OnboardingLinkInfoSchema>

export const OnboardingThemeSchema = z
  .strictObject({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation date of the theme.' }),
    description: z.string().meta({ description: 'The description of the theme.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the theme.' }),
    properties: z
      .record(z.string(), z.string())
      .meta({ description: 'The properties of the theme.' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date when the theme was last updated.' })
      .exactOptional(),
  })
  .meta({ ref: 'OnboardingTheme' })

export type OnboardingTheme = z.infer<typeof OnboardingThemeSchema>

export const OnboardingThemesSchema = z
  .strictObject({
    next: z
      .string()
      .meta({ description: 'The next page. Only present if there is a next page.' })
      .exactOptional(),
    previous: z
      .string()
      .meta({ description: 'The previous page. Only present if there is a previous page.' })
      .exactOptional(),
    themes: z.array(OnboardingThemeSchema).meta({ description: 'List of onboarding themes.' }),
  })
  .meta({ ref: 'OnboardingThemes' })

export type OnboardingThemes = z.infer<typeof OnboardingThemesSchema>

export const PciSigningRequestSchema = z
  .strictObject({
    pciTemplateReferences: z
      .array(z.string())
      .meta({
        description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
      }),
    signedBy: z
      .string()
      .meta({
        description:
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
      }),
  })
  .meta({ ref: 'PciSigningRequest' })

export type PciSigningRequest = z.infer<typeof PciSigningRequestSchema>

export const PciSigningResponseSchema = z
  .strictObject({
    pciQuestionnaireIds: z
      .array(z.string())
      .meta({ description: 'The unique identifiers of the signed PCI documents.' })
      .exactOptional(),
    signedBy: z
      .string()
      .meta({
        description:
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signed the PCI questionnaire.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PciSigningResponse' })

export type PciSigningResponse = z.infer<typeof PciSigningResponseSchema>

export const ServiceErrorSchema = z
  .strictObject({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SetTaxElectronicDeliveryConsentRequestSchema = z
  .strictObject({
    US1099k: z
      .boolean()
      .meta({ description: 'Consent to electronically deliver tax form US1099-K.' })
      .exactOptional(),
  })
  .meta({ ref: 'SetTaxElectronicDeliveryConsentRequest' })

export type SetTaxElectronicDeliveryConsentRequest = z.infer<
  typeof SetTaxElectronicDeliveryConsentRequestSchema
>

export const TransferInstrumentSchema = z
  .strictObject({
    bankAccount: BankAccountInfoSchema.meta({
      description: "Contains information about the legal entity's bank account.",
    }),
    capabilities: z
      .record(z.string(), SupportingEntityCapabilitySchema)
      .meta({ description: 'List of capabilities for this transfer instrument.' })
      .exactOptional(),
    documentDetails: z
      .array(DocumentReferenceSchema)
      .meta({ description: 'List of documents uploaded for the transfer instrument.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier of the transfer instrument.', readOnly: true }),
    legalEntityId: z
      .string()
      .meta({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
      }),
    problems: z
      .array(CapabilityProblemSchema)
      .meta({
        description:
          'The verification errors related to capabilities for this transfer instrument.',
      })
      .exactOptional(),
    type: z
      .enum(['bankAccount', 'recurringDetail'])
      .meta({
        description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
      }),
  })
  .meta({ ref: 'TransferInstrument' })

export type TransferInstrument = z.infer<typeof TransferInstrumentSchema>

export const TransferInstrumentInfoSchema = z
  .strictObject({
    bankAccount: BankAccountInfoSchema.meta({
      description: "Contains information about the legal entity's bank account.",
    }),
    legalEntityId: z
      .string()
      .meta({
        description:
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
      }),
    type: z
      .enum(['bankAccount', 'recurringDetail'])
      .meta({
        description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
      }),
  })
  .meta({ ref: 'TransferInstrumentInfo' })

export type TransferInstrumentInfo = z.infer<typeof TransferInstrumentInfoSchema>

export const VerificationErrorsSchema = z
  .strictObject({
    problems: z
      .array(CapabilityProblemSchema)
      .meta({ description: 'List of the verification errors.' })
      .exactOptional(),
  })
  .meta({ ref: 'VerificationErrors' })

export type VerificationErrors = z.infer<typeof VerificationErrorsSchema>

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

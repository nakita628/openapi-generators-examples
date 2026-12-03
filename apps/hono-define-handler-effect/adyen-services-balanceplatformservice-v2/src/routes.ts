import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AULocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 9, {
        expected: 'a string of at most 9 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    bsbCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({
      description:
        'The 6-digit [Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or whitespace.',
    }),
    type: Schema.Literal('auLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('auLocal')))
      .annotate({ description: '**auLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bsbCode', 'type'].includes(key)),
  ),
)

export type AULocalAccountIdentification = Schema.Schema.Type<
  typeof AULocalAccountIdentificationSchema
>

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const CapabilitySettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    amountPerIndustry: Schema.optionalKey(
      Schema.Record(Schema.String, AmountSchema).annotate({ description: '' }),
    ),
    authorizedCardUsers: Schema.optionalKey(Schema.Boolean.annotate({ description: '' })),
    fundingSource: Schema.optionalKey(
      Schema.Array(Schema.Literals(['credit', 'debit', 'prepaid'])).annotate({ description: '' }),
    ),
    interval: Schema.optionalKey(
      Schema.Literals(['daily', 'monthly', 'weekly']).annotate({ description: '' }),
    ),
    maxAmount: Schema.optionalKey(AmountSchema.annotate({ description: '' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amountPerIndustry',
        'authorizedCardUsers',
        'fundingSource',
        'interval',
        'maxAmount',
      ].includes(key),
    ),
  ),
)

export type CapabilitySettings = Schema.Schema.Type<typeof CapabilitySettingsSchema>

export const CapabilityProblemEntityRecursiveSchema = Schema.StructWithRest(
  Schema.Struct({
    documents: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the entity.' })),
    type: Schema.optionalKey(
      Schema.Literals(['BankAccount', 'Document', 'LegalEntity']).annotate({
        description:
          'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['documents', 'id', 'type'].includes(key)),
  ),
)

export type CapabilityProblemEntityRecursive = Schema.Schema.Type<
  typeof CapabilityProblemEntityRecursiveSchema
>

export const CapabilityProblemEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    documents: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the entity.' })),
    owner: Schema.optionalKey(
      CapabilityProblemEntityRecursiveSchema.annotate({
        description: 'Contains details about the owner of the entity that has an error.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['BankAccount', 'Document', 'LegalEntity']).annotate({
        description:
          'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['documents', 'id', 'owner', 'type'].includes(key)),
  ),
)

export type CapabilityProblemEntity = Schema.Schema.Type<typeof CapabilityProblemEntitySchema>

export const RemediatingActionSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The remediating action code.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A description of how you can resolve the verification error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'message'].includes(key)),
  ),
)

export type RemediatingAction = Schema.Schema.Type<typeof RemediatingActionSchema>

export const VerificationErrorRecursiveSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description: 'Contains the capabilities that the verification error applies to.',
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The verification error code.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the error.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus']).annotate({
        description:
          'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
      }),
    ),
    remediatingActions: Schema.optionalKey(
      Schema.Array(RemediatingActionSchema).annotate({
        description: 'Contains the actions that you can take to resolve the verification error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['capabilities', 'code', 'message', 'type', 'remediatingActions'].includes(key),
    ),
  ),
)

export type VerificationErrorRecursive = Schema.Schema.Type<typeof VerificationErrorRecursiveSchema>

export const VerificationErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description: 'Contains the capabilities that the verification error applies to.',
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The verification error code.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the error.' }),
    ),
    remediatingActions: Schema.optionalKey(
      Schema.Array(RemediatingActionSchema).annotate({
        description: 'Contains the actions that you can take to resolve the verification error.',
      }),
    ),
    subErrors: Schema.optionalKey(
      Schema.Array(VerificationErrorRecursiveSchema).annotate({
        description: 'Contains more granular information about the verification error.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus']).annotate({
        description:
          'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['capabilities', 'code', 'message', 'remediatingActions', 'subErrors', 'type'].includes(key),
    ),
  ),
)

export type VerificationError = Schema.Schema.Type<typeof VerificationErrorSchema>

export const CapabilityProblemSchema = Schema.StructWithRest(
  Schema.Struct({
    entity: Schema.optionalKey(
      CapabilityProblemEntitySchema.annotate({
        description: 'Contains the type of the entity and the corresponding ID.',
      }),
    ),
    verificationErrors: Schema.optionalKey(
      Schema.Array(VerificationErrorSchema).annotate({
        description: 'Contains information about the verification error.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['entity', 'verificationErrors'].includes(key)),
  ),
)

export type CapabilityProblem = Schema.Schema.Type<typeof CapabilityProblemSchema>

export const AccountSupportingEntityCapabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the supporting entity capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
        readOnly: true,
      }),
    ),
    allowedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the supporting entity.', readOnly: true }),
    ),
    requested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      }),
    ),
    requestedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      }),
    ),
    verificationStatus: Schema.optionalKey(
      Schema.Literals(['invalid', 'pending', 'rejected', 'valid']).annotate({
        description:
          'The status of the verification checks for the supporting entity capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed',
        'allowedLevel',
        'enabled',
        'id',
        'requested',
        'requestedLevel',
        'verificationStatus',
      ].includes(key),
    ),
  ),
)

export type AccountSupportingEntityCapability = Schema.Schema.Type<
  typeof AccountSupportingEntityCapabilitySchema
>

export const AccountHolderCapabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    allowed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
        readOnly: true,
      }),
    ),
    allowedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        readOnly: true,
      }),
    ),
    allowedSettings: Schema.optionalKey(
      CapabilitySettingsSchema.annotate({
        description:
          'A JSON object containing the settings that are allowed for the account holder.',
        readOnly: true,
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      }),
    ),
    problems: Schema.optionalKey(
      Schema.Array(CapabilityProblemSchema).annotate({
        description:
          'Contains verification errors and the actions that you can take to resolve them.',
        readOnly: true,
      }),
    ),
    requested: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      }),
    ),
    requestedLevel: Schema.optionalKey(
      Schema.Literals(['high', 'low', 'medium', 'notApplicable']).annotate({
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
      }),
    ),
    requestedSettings: Schema.optionalKey(
      CapabilitySettingsSchema.annotate({
        description:
          'A JSON object containing the settings that were requested for the account holder.',
        readOnly: true,
      }),
    ),
    transferInstruments: Schema.optionalKey(
      Schema.Array(AccountSupportingEntityCapabilitySchema).annotate({
        description:
          'Contains the status of the transfer instruments associated with this capability. ',
        readOnly: true,
      }),
    ),
    verificationStatus: Schema.optionalKey(
      Schema.Literals(['invalid', 'pending', 'rejected', 'valid']).annotate({
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'allowed',
        'allowedLevel',
        'allowedSettings',
        'enabled',
        'problems',
        'requested',
        'requestedLevel',
        'requestedSettings',
        'transferInstruments',
        'verificationStatus',
      ].includes(key),
    ),
  ),
)

export type AccountHolderCapability = Schema.Schema.Type<typeof AccountHolderCapabilitySchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ description: 'The name of the city. Maximum length: 3000 characters.' }),
    country: Schema.String.annotate({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: Schema.String.annotate({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'houseNumberOrName', 'postalCode', 'stateOrProvince', 'street'].includes(
        key,
      ),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const PhoneSchema = Schema.StructWithRest(
  Schema.Struct({
    number: Schema.String.annotate({
      description:
        'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
    }),
    type: Schema.Literals(['landline', 'mobile']).annotate({
      description: 'Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['number', 'type'].includes(key))),
)

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const ContactDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    address: AddressSchema.annotate({ description: 'The address of the account holder.' }),
    email: Schema.String.annotate({ description: 'The email address of the account holder.' }),
    phone: PhoneSchema.annotate({ description: 'The phone number of the account holder.' }),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The URL of the account holder's website." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['address', 'email', 'phone', 'webAddress'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaDeprecated: true })

export type ContactDetails = Schema.Schema.Type<typeof ContactDetailsSchema>

export const VerificationDeadlineSchema = Schema.StructWithRest(
  Schema.Struct({
    capabilities: Schema.Array(
      Schema.Literals([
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
    ).annotate({ description: 'The names of the capabilities to be disallowed.', readOnly: true }),
    entityIds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The unique identifiers of the bank account(s) that the deadline applies to',
        readOnly: true,
      }),
    ),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date that verification is due by before capabilities are disallowed.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['capabilities', 'entityIds', 'expiresAt'].includes(key)),
  ),
)

export type VerificationDeadline = Schema.Schema.Type<typeof VerificationDeadlineSchema>

export const AccountHolderSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      }),
    ),
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, AccountHolderCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    contactDetails: Schema.optionalKey(
      ContactDetailsSchema.annotate({
        description: 'Contact details of the account holder.',
        jsonSchemaDeprecated: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description for the account holder.' }),
    ),
    id: Schema.String.annotate({
      description: 'The unique identifier of the account holder.',
      readOnly: true,
    }),
    legalEntityId: Schema.String.annotate({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    }),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountHolderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    primaryBalanceAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the account holder.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'suspended']).annotate({
        description:
          'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
    verificationDeadlines: Schema.optionalKey(
      Schema.Array(VerificationDeadlineSchema).annotate({
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balancePlatform',
        'capabilities',
        'contactDetails',
        'description',
        'id',
        'legalEntityId',
        'metadata',
        'migratedAccountHolderCode',
        'primaryBalanceAccount',
        'reference',
        'status',
        'timeZone',
        'verificationDeadlines',
      ].includes(key),
    ),
  ),
)

export type AccountHolder = Schema.Schema.Type<typeof AccountHolderSchema>

export const AccountHolderInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      }),
    ),
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, AccountHolderCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    contactDetails: Schema.optionalKey(
      ContactDetailsSchema.annotate({
        description: 'Contact details of the account holder.',
        jsonSchemaDeprecated: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description for the account holder.' }),
    ),
    legalEntityId: Schema.String.annotate({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    }),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountHolderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the account holder.' }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balancePlatform',
        'capabilities',
        'contactDetails',
        'description',
        'legalEntityId',
        'metadata',
        'migratedAccountHolderCode',
        'reference',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type AccountHolderInfo = Schema.Schema.Type<typeof AccountHolderInfoSchema>

export const AccountHolderUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      }),
    ),
    capabilities: Schema.optionalKey(
      Schema.Record(Schema.String, AccountHolderCapabilitySchema).annotate({
        description:
          'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    contactDetails: Schema.optionalKey(
      ContactDetailsSchema.annotate({
        description: 'Contact details of the account holder.',
        jsonSchemaDeprecated: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description for the account holder.' }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountHolderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    primaryBalanceAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the account holder.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'suspended']).annotate({
        description:
          'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
    verificationDeadlines: Schema.optionalKey(
      Schema.Array(VerificationDeadlineSchema).annotate({
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balancePlatform',
        'capabilities',
        'contactDetails',
        'description',
        'metadata',
        'migratedAccountHolderCode',
        'primaryBalanceAccount',
        'reference',
        'status',
        'timeZone',
        'verificationDeadlines',
      ].includes(key),
    ),
  ),
)

export type AccountHolderUpdateRequest = Schema.Schema.Type<typeof AccountHolderUpdateRequestSchema>

export const ActiveNetworkTokensRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of tokens.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type ActiveNetworkTokensRestriction = Schema.Schema.Type<
  typeof ActiveNetworkTokensRestrictionSchema
>

export const AdditionalBankIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the additional bank identification.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']).annotate({
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'type'].includes(key))),
)

export type AdditionalBankIdentification = Schema.Schema.Type<
  typeof AdditionalBankIdentificationSchema
>

export const AdditionalBankIdentificationRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalBankIdentificationType: Schema.optionalKey(
      Schema.Literals(['auBsbCode', 'caRoutingNumber', 'gbSortCode', 'usRoutingNumber']).annotate({
        description:
          'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the additional bank identification requirement.',
      }),
    ),
    type: Schema.Literal('additionalBankIdentificationRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('additionalBankIdentificationRequirement')))
      .annotate({ description: '**additionalBankIdentificationRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['additionalBankIdentificationType', 'description', 'type'].includes(key),
    ),
  ),
)

export type AdditionalBankIdentificationRequirement = Schema.Schema.Type<
  typeof AdditionalBankIdentificationRequirementSchema
>

export const AddressRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the required address related fields for a particular route.',
      }),
    ),
    requiredAddressFields: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['city', 'country', 'line1', 'postalCode', 'stateOrProvince']),
      ).annotate({ description: 'List of address fields.' }),
    ),
    type: Schema.Literal('addressRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('addressRequirement')))
      .annotate({ description: '**addressRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'requiredAddressFields', 'type'].includes(key),
    ),
  ),
)

export type AddressRequirement = Schema.Schema.Type<typeof AddressRequirementSchema>

export const AmountMinMaxRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specifies the eligible amounts for a particular route.',
      }),
    ),
    max: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Maximum amount.' }),
    ),
    min: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Minimum amount.' }),
    ),
    type: Schema.Literal('amountMinMaxRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('amountMinMaxRequirement')))
      .annotate({ description: '**amountMinMaxRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'max', 'min', 'type'].includes(key)),
  ),
)

export type AmountMinMaxRequirement = Schema.Schema.Type<typeof AmountMinMaxRequirementSchema>

export const AmountNonZeroDecimalsRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies for which routes the amount in a transfer request must have no non-zero decimal places, so the transfer can only be processed if the amount consists of round numbers.',
      }),
    ),
    type: Schema.Literal('amountNonZeroDecimalsRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('amountNonZeroDecimalsRequirement')))
      .annotate({ description: '**amountNonZeroDecimalsRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'type'].includes(key)),
  ),
)

export type AmountNonZeroDecimalsRequirement = Schema.Schema.Type<
  typeof AmountNonZeroDecimalsRequirementSchema
>

export const AssociationDelegatedAuthenticationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkOutput: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description:
        'A base64-encoded block with the data required to authenticate the request. You obtain this information by using our authentication SDK.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdkOutput'].includes(key))),
)

export type AssociationDelegatedAuthenticationData = Schema.Schema.Type<
  typeof AssociationDelegatedAuthenticationDataSchema
>

export const AssociationFinaliseRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.Array(Schema.String).annotate({
      description:
        'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    }),
    strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.annotate({
      description:
        'Contains authentication information required to associate the resource with the SCA device.',
    }),
    type: Schema.Literal('PaymentInstrument').annotate({
      description:
        'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ids', 'strongCustomerAuthentication', 'type'].includes(key),
    ),
  ),
)

export type AssociationFinaliseRequest = Schema.Schema.Type<typeof AssociationFinaliseRequestSchema>

export const AssociationFinaliseResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    deviceId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the SCA device you associated with a resource.',
      }),
    ),
    ids: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of unique identifiers of the resources that you associated with the SCA device.',
      }),
    ),
    type: Schema.Literal('PAYMENT_INSTRUMENT').annotate({
      description: 'The type of resource that you associated with the SCA device.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['deviceId', 'ids', 'type'].includes(key)),
  ),
)

export type AssociationFinaliseResponse = Schema.Schema.Type<
  typeof AssociationFinaliseResponseSchema
>

export const AssociationInitiateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.Array(Schema.String).annotate({
      description:
        'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
    }),
    type: Schema.Literal('PaymentInstrument').annotate({
      description:
        'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids', 'type'].includes(key))),
)

export type AssociationInitiateRequest = Schema.Schema.Type<typeof AssociationInitiateRequestSchema>

export const AssociationInitiateResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkInput: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({
        description:
          'A string that you must pass to the authentication SDK to continue with the association process.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdkInput'].includes(key))))

export type AssociationInitiateResponse = Schema.Schema.Type<
  typeof AssociationInitiateResponseSchema
>

export const AuthenticationSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The email address where the one-time password (OTP) is sent.',
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 30, {
          expected: 'a string of at most 30 characters',
        }),
      ).annotate({
        description:
          'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
      }),
    ),
    phone: Schema.optionalKey(
      PhoneSchema.annotate({
        description:
          'The phone number where the one-time password (OTP) is sent.\n\nThis object must have:\n\n* A `type` set to **mobile**.\n\n* A `number` with a valid country code.\n\n* A `number` with more than 4 digits, excluding the country code.\n\n>Make sure to verify that the card user owns the phone number.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'password', 'phone'].includes(key)),
  ),
)

export type Authentication = Schema.Schema.Type<typeof AuthenticationSchema>

export const BRLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'The 3-digit bank code, with leading zeros.' }),
    branchNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description: 'The bank account branch number, without separators or whitespace.',
    }),
    ispb: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({ description: 'The 8-digit ISPB, with leading zeros.' }),
    ),
    type: Schema.Literal('brLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('brLocal')))
      .annotate({ description: '**brLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'bankCode', 'branchNumber', 'ispb', 'type'].includes(key),
    ),
  ),
)

export type BRLocalAccountIdentification = Schema.Schema.Type<
  typeof BRLocalAccountIdentificationSchema
>

export const BalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The balance available for use.' }),
    balance: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The sum of the transactions that have already been settled.' }),
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
    pending: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'The sum of the transactions that will be settled in the future.',
        }),
    ),
    pendingAvailable: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'The balance that will become the available balance after the pending balance is settled.\n\nThe pending available balance is equal to the lower of the following:\n- The `pending` balance\n- The `pending` balance plus the `available` balance.',
        }),
    ),
    reserved: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The balance currently held in reserve.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['available', 'balance', 'currency', 'pending', 'pendingAvailable', 'reserved'].includes(key),
    ),
  ),
)

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const PlatformPaymentConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    salesDayClosingTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ).annotate({
        description:
          'Specifies at what time a sales day ends for this account.\n\nPossible values: Time in **"HH:MM"** format. **HH** ranges from **00** to **07**. **MM** must be **00**.\n\nDefault value: **"00:00"**.',
      }),
    ),
    settlementDelayDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Specifies after how many business days the funds in a settlement batch are made available in this balance account. Requires Custom Sales Day Payout to be enabled for your balance account. Contact your account manager or implementation manager to enable this.\n\nPossible values: **1** to **20**, or **null**.\n\nDefault value: **null**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['salesDayClosingTime', 'settlementDelayDays'].includes(key)),
  ),
)

export type PlatformPaymentConfiguration = Schema.Schema.Type<
  typeof PlatformPaymentConfigurationSchema
>

export const BalanceAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.String.annotate({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
    balances: Schema.optionalKey(
      Schema.Array(BalanceSchema).annotate({
        description: 'List of balances with the amount and currency.',
      }),
    ),
    defaultCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description:
          'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the balance account.' }),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    platformPaymentConfiguration: Schema.optionalKey(
      PlatformPaymentConfigurationSchema.annotate({
        description:
          'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the balance account, maximum 150 characters.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description: 'The status of the balance account, set to **active** by default. \n',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderId',
        'balances',
        'defaultCurrencyCode',
        'description',
        'id',
        'metadata',
        'migratedAccountCode',
        'platformPaymentConfiguration',
        'reference',
        'status',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type BalanceAccount = Schema.Schema.Type<typeof BalanceAccountSchema>

export const BalanceAccountBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.String.annotate({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
    defaultCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description:
          'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the balance account.' }),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    platformPaymentConfiguration: Schema.optionalKey(
      PlatformPaymentConfigurationSchema.annotate({
        description:
          'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the balance account, maximum 150 characters.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description: 'The status of the balance account, set to **active** by default. \n',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderId',
        'defaultCurrencyCode',
        'description',
        'id',
        'metadata',
        'migratedAccountCode',
        'platformPaymentConfiguration',
        'reference',
        'status',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type BalanceAccountBase = Schema.Schema.Type<typeof BalanceAccountBaseSchema>

export const BalanceAccountInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.String.annotate({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
    defaultCurrencyCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description:
          'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
        readOnly: true,
      }),
    ),
    platformPaymentConfiguration: Schema.optionalKey(
      PlatformPaymentConfigurationSchema.annotate({
        description:
          'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the balance account, maximum 150 characters.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderId',
        'defaultCurrencyCode',
        'description',
        'metadata',
        'migratedAccountCode',
        'platformPaymentConfiguration',
        'reference',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type BalanceAccountInfo = Schema.Schema.Type<typeof BalanceAccountInfoSchema>

export const BalanceAccountUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description:
          'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    platformPaymentConfiguration: Schema.optionalKey(
      PlatformPaymentConfigurationSchema.annotate({
        description:
          'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference to the balance account.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description:
          'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderId',
        'description',
        'metadata',
        'platformPaymentConfiguration',
        'reference',
        'status',
        'timeZone',
      ].includes(key),
    ),
  ),
)

export type BalanceAccountUpdateRequest = Schema.Schema.Type<
  typeof BalanceAccountUpdateRequestSchema
>

export const BalancePlatformSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description of the balance platform.' }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the balance platform.' }),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the balance platform.\n\nPossible values: **Active**, **Inactive**, **Closed**, **Suspended**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'status'].includes(key)),
  ),
)

export type BalancePlatform = Schema.Schema.Type<typeof BalancePlatformSchema>

export const SweepCounterpartySchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the destination or source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\n\n > If you are updating the counterparty from a transfer instrument to a balance account, set `transferInstrumentId` to **null**.',
      }),
    ),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant account that will be the source of funds.\n\nYou can only use this parameter with sweeps of `type` **pull** and if you are processing payments with Adyen.',
      }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the destination or source [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) depending on the sweep `type`\n\n. To set up automated top-up sweeps to balance accounts in your [marketplace](https://docs.adyen.com/marketplaces/top-up-balance-account/#before-you-begin) or [platform](https://docs.adyen.com/platforms/top-up-balance-account/#before-you-begin), use this parameter in combination with a `merchantAccount` and a sweep `type` of **pull**.\n\nTop-up sweeps start a direct debit request from the source transfer instrument. Contact Adyen Support to enable this feature.> If you are updating the counterparty from a balance account to a transfer instrument, set `balanceAccountId` to **null**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'merchantAccount', 'transferInstrumentId'].includes(key),
    ),
  ),
)

export type SweepCounterparty = Schema.Schema.Type<typeof SweepCounterpartySchema>

export const SweepScheduleSchema = Schema.StructWithRest(
  Schema.Struct({
    cronExpression: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A [cron expression](https://en.wikipedia.org/wiki/Cron#CRON_expression) that is used to set the sweep schedule. The schedule uses the time zone of the balance account. \nFor example, **30 17 * * MON** schedules a sweep every Monday at 17:30.\n\nThe expression must have five values separated by a single space in the following order:\n\n* Minute: **0-59**\n\n* Hour: **0-23**\n\n* Day of the month: **1-31**\n\n* Month: **1-12** or **JAN-DEC**\n\n* Day of the week: **0-7** (0 and 7 are Sunday) or **MON-SUN**.\n\nThe following non-standard characters are supported: **&ast;**, **L**, **#**, **W** and **/**. See [crontab guru](https://crontab.guru/) for more examples.\n\nRequired when `type` is **cron**.\n',
      }),
    ),
    type: Schema.Literals(['daily', 'weekly', 'monthly', 'balance', 'cron']).annotate({
      description:
        'The schedule type.\n\nPossible values:\n\n* **cron**: push out funds based on a `cronExpression`.\n\n* **daily**: push out funds daily at 07:00 AM CET.\n\n* **weekly**: push out funds every Monday at 07:00 AM CET.\n\n* **monthly**: push out funds every first of the month at 07:00 AM CET.\n\n* **balance**: execute the sweep instantly if the `triggerAmount` is reached.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cronExpression', 'type'].includes(key)),
  ),
)

export type SweepSchedule = Schema.Schema.Type<typeof SweepScheduleSchema>

export const SweepConfigurationV2Schema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.Literals(['bank', 'internal', 'platformPayment']).annotate({
        description:
          'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      }),
    ),
    counterparty: SweepCounterpartySchema.annotate({
      description:
        'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
    }),
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      }),
    ),
    id: Schema.String.annotate({
      description: 'The unique identifier of the sweep.',
      readOnly: true,
    }),
    priorities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      ).annotate({
        description:
          'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]).annotate({ description: 'The reason for disabling the sweep.', readOnly: true }),
    ),
    reasonDetail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The human readable reason for disabling the sweep.',
        readOnly: true,
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'Your reference for the sweep configuration.' }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      }),
    ),
    schedule: SweepScheduleSchema.annotate({
      description:
        'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
    }),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description:
          'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      }),
    ),
    sweepAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    targetAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    triggerAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      }),
    ),
    type: Schema.Literals(['pull', 'push'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
      .annotate({
        description:
          'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'category',
        'counterparty',
        'currency',
        'description',
        'id',
        'priorities',
        'reason',
        'reasonDetail',
        'reference',
        'referenceForBeneficiary',
        'schedule',
        'status',
        'sweepAmount',
        'targetAmount',
        'triggerAmount',
        'type',
      ].includes(key),
    ),
  ),
)

export type SweepConfigurationV2 = Schema.Schema.Type<typeof SweepConfigurationV2Schema>

export const BalanceSweepConfigurationsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
    sweeps: Schema.Array(SweepConfigurationV2Schema).annotate({
      description: 'List of sweeps associated with the balance account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hasNext', 'hasPrevious', 'sweeps'].includes(key)),
  ),
)

export type BalanceSweepConfigurationsResponse = Schema.Schema.Type<
  typeof BalanceSweepConfigurationsResponseSchema
>

export const CALocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 5, {
        expected: 'a string of at least 5 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description: 'The 5- to 12-digit bank account number, without separators or whitespace.',
    }),
    accountType: Schema.Literals(['checking', 'savings'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('checking')))
      .annotate({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      }),
    institutionNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({
      description: 'The 3-digit institution number, without separators or whitespace.',
    }),
    transitNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 5, {
        expected: 'a string of 5 characters',
      }),
    ).annotate({ description: 'The 5-digit transit number, without separators or whitespace.' }),
    type: Schema.Literal('caLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('caLocal')))
      .annotate({ description: '**caLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'accountType', 'institutionNumber', 'transitNumber', 'type'].includes(key),
    ),
  ),
)

export type CALocalAccountIdentification = Schema.Schema.Type<
  typeof CALocalAccountIdentificationSchema
>

export const CZLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description:
        'The 2- to 16-digit bank account number (Číslo účtu) in the following format:\n\n- The optional prefix (předčíslí).\n\n- The required second part (základní část) which must be at least two non-zero digits.\n\nExamples:\n\n- **19-123457** (with prefix)\n\n- **123457** (without prefix)\n\n- **000019-0000123457** (with prefix, normalized)\n\n- **000000-0000123457** (without prefix, normalized)',
    }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description: 'The 4-digit bank code (Kód banky), without separators or whitespace.',
    }),
    type: Schema.Literal('czLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('czLocal')))
      .annotate({ description: '**czLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bankCode', 'type'].includes(key)),
  ),
)

export type CZLocalAccountIdentification = Schema.Schema.Type<
  typeof CZLocalAccountIdentificationSchema
>

export const DKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'The 4-10 digits bank account number (Kontonummer) (without separators or whitespace).',
    }),
    bankCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        'The 4-digit bank code (Registreringsnummer) (without separators or whitespace).',
    }),
    type: Schema.Literal('dkLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('dkLocal')))
      .annotate({ description: '**dkLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bankCode', 'type'].includes(key)),
  ),
)

export type DKLocalAccountIdentification = Schema.Schema.Type<
  typeof DKLocalAccountIdentificationSchema
>

export const HKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 9, {
        expected: 'a string of at least 9 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ).annotate({
      description:
        'The 9- to 17-digit bank account number, without separators or whitespace. Starts with the 3-digit branch code.',
    }),
    clearingCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 3, {
        expected: 'a string of 3 characters',
      }),
    ).annotate({ description: 'The 3-digit clearing code, without separators or whitespace.' }),
    type: Schema.Literal('hkLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('hkLocal')))
      .annotate({ description: '**hkLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'clearingCode', 'type'].includes(key)),
  ),
)

export type HKLocalAccountIdentification = Schema.Schema.Type<
  typeof HKLocalAccountIdentificationSchema
>

export const HULocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    ).annotate({
      description: 'The 24-digit bank account number, without separators or whitespace.',
    }),
    type: Schema.Literal('huLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('huLocal')))
      .annotate({ description: '**huLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type HULocalAccountIdentification = Schema.Schema.Type<
  typeof HULocalAccountIdentificationSchema
>

export const IbanAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    bic: Schema.optionalKey(
      Schema.String.annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    ),
    iban: Schema.String.annotate({
      description:
        'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
    }),
    type: Schema.Literal('iban')
      .pipe(Schema.withDecodingDefault(Effect.succeed('iban')))
      .annotate({ description: '**iban**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bic', 'iban', 'type'].includes(key)),
  ),
)

export type IbanAccountIdentification = Schema.Schema.Type<typeof IbanAccountIdentificationSchema>

export const NOLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 11, {
        expected: 'a string of 11 characters',
      }),
    ).annotate({
      description: 'The 11-digit bank account number, without separators or whitespace.',
    }),
    type: Schema.Literal('noLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('noLocal')))
      .annotate({ description: '**noLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type NOLocalAccountIdentification = Schema.Schema.Type<
  typeof NOLocalAccountIdentificationSchema
>

export const NZLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 15, {
        expected: 'a string of at least 15 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ).annotate({
      description:
        'The 15-16 digit bank account number. The first 2 digits are the bank number, the next 4 digits are the branch number, the next 7 digits are the account number, and the final 2-3 digits are the suffix.',
    }),
    type: Schema.Literal('nzLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('nzLocal')))
      .annotate({ description: '**nzLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type NZLocalAccountIdentification = Schema.Schema.Type<
  typeof NZLocalAccountIdentificationSchema
>

export const NumberAndBicAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description:
        'The bank account number, without separators or whitespace. The length and format depends on the bank or country.',
    }),
    additionalBankIdentification: Schema.optionalKey(
      AdditionalBankIdentificationSchema.annotate({
        description:
          'Additional identification codes of the bank. Some banks may require these identifiers for cross-border transfers.',
      }),
    ),
    bic: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: Schema.Literal('numberAndBic')
      .pipe(Schema.withDecodingDefault(Effect.succeed('numberAndBic')))
      .annotate({ description: '**numberAndBic**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'additionalBankIdentification', 'bic', 'type'].includes(key),
    ),
  ),
)

export type NumberAndBicAccountIdentification = Schema.Schema.Type<
  typeof NumberAndBicAccountIdentificationSchema
>

export const PLLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    ).annotate({
      description:
        'The 26-digit bank account number ([Numer rachunku](https://pl.wikipedia.org/wiki/Numer_Rachunku_Bankowego)), without separators or whitespace.',
    }),
    type: Schema.Literal('plLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('plLocal')))
      .annotate({ description: '**plLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'type'].includes(key)),
  ),
)

export type PLLocalAccountIdentification = Schema.Schema.Type<
  typeof PLLocalAccountIdentificationSchema
>

export const SELocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 7, {
        expected: 'a string of at least 7 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({
      description:
        'The 7- to 10-digit bank account number ([Bankkontonummer](https://sv.wikipedia.org/wiki/Bankkonto)), without the clearing number, separators, or whitespace.',
    }),
    clearingNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 5, {
        expected: 'a string of at most 5 characters',
      }),
    ).annotate({
      description:
        'The 4- to 5-digit clearing number ([Clearingnummer](https://sv.wikipedia.org/wiki/Clearingnummer)), without separators or whitespace.',
    }),
    type: Schema.Literal('seLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('seLocal')))
      .annotate({ description: '**seLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'clearingNumber', 'type'].includes(key)),
  ),
)

export type SELocalAccountIdentification = Schema.Schema.Type<
  typeof SELocalAccountIdentificationSchema
>

export const SGLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({
      description: 'The 4- to 19-digit bank account number, without separators or whitespace.',
    }),
    bic: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: "The bank's 8- or 11-character BIC or SWIFT code." }),
    type: Schema.Literal('sgLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('sgLocal')))
      .annotate({ description: '**sgLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'bic', 'type'].includes(key)),
  ),
)

export type SGLocalAccountIdentification = Schema.Schema.Type<
  typeof SGLocalAccountIdentificationSchema
>

export const UKLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    ).annotate({
      description: 'The 8-digit bank account number, without separators or whitespace.',
    }),
    sortCode: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({
      description:
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
    }),
    type: Schema.Literal('ukLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ukLocal')))
      .annotate({ description: '**ukLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountNumber', 'sortCode', 'type'].includes(key)),
  ),
)

export type UKLocalAccountIdentification = Schema.Schema.Type<
  typeof UKLocalAccountIdentificationSchema
>

export const USLocalAccountIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ).annotate({ description: 'The bank account number, without separators or whitespace.' }),
    accountType: Schema.Literals(['checking', 'savings'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('checking')))
      .annotate({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
      }),
    routingNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    ).annotate({
      description:
        'The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
    }),
    type: Schema.Literal('usLocal')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usLocal')))
      .annotate({ description: '**usLocal**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountNumber', 'accountType', 'routingNumber', 'type'].includes(key),
    ),
  ),
)

export type USLocalAccountIdentification = Schema.Schema.Type<
  typeof USLocalAccountIdentificationSchema
>

export const BankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIdentification: Schema.Union([
      (() => {
        const M0 = AULocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('auLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = BRLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('brLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CALocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('caLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CZLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('czLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('dkLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = HKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('hkLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = HULocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('huLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = IbanAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('iban') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NOLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('noLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NZLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('nzLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NumberAndBicAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('numberAndBic') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PLLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('plLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SELocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('seLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SGLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('sgLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('ukLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = USLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('usLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({
      description:
        'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountIdentification'].includes(key)),
  ),
)

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const BankAccountDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The bank account number, without separators or whitespace.',
      }),
    ),
    accountType: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('checking')),
    ).annotate({
      description:
        'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
    }),
    branchNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The bank account branch number, without separators or whitespace',
      }),
    ),
    formFactor: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('physical'))).annotate(
      {
        description:
          'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
      },
    ),
    iban: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    routingNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    ),
    sortCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('iban'))).annotate({
      description: '**iban** or **usLocal** or **ukLocal**',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountNumber',
        'accountType',
        'branchNumber',
        'formFactor',
        'iban',
        'routingNumber',
        'sortCode',
        'type',
      ].includes(key),
    ),
  ),
)

export type BankAccountDetails = Schema.Schema.Type<typeof BankAccountDetailsSchema>

export const BankAccountIdentificationTypeRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccountIdentificationTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'auLocal',
          'brLocal',
          'caLocal',
          'czLocal',
          'dkLocal',
          'hkLocal',
          'huLocal',
          'iban',
          'inLocal',
          'jpLocal',
          'legacy',
          'mxLocal',
          'myLocal',
          'noLocal',
          'numberAndBic',
          'nzLocal',
          'plLocal',
          'seLocal',
          'sgLocal',
          'ukLocal',
          'usLocal',
        ]),
      ).annotate({
        description: 'List of bank account identification types: eg.; [iban , numberAndBic]',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the bank account details for a particular route per required field in this object depending on the country of the bank account and the currency of the transfer.',
      }),
    ),
    type: Schema.Literal('bankAccountIdentificationTypeRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('bankAccountIdentificationTypeRequirement')))
      .annotate({ description: '**bankAccountIdentificationTypeRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bankAccountIdentificationTypes', 'description', 'type'].includes(key),
    ),
  ),
)

export type BankAccountIdentificationTypeRequirement = Schema.Schema.Type<
  typeof BankAccountIdentificationTypeRequirementSchema
>

export const BankAccountIdentificationValidationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountIdentification: Schema.Union([
      (() => {
        const M0 = AULocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('auLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = BRLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('brLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CALocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('caLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CZLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('czLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = DKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('dkLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = HKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('hkLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = HULocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('huLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = IbanAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('iban') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NOLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('noLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NZLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('nzLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = NumberAndBicAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('numberAndBic') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = PLLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('plLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SELocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('seLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = SGLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('sgLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UKLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('ukLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = USLocalAccountIdentificationSchema
        const M1 = Schema.Struct({ type: Schema.Literal('usLocal') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'Bank account identification.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountIdentification'].includes(key)),
  ),
)

export type BankAccountIdentificationValidationRequest = Schema.Schema.Type<
  typeof BankAccountIdentificationValidationRequestSchema
>

export const BankAccountModelSchema = Schema.StructWithRest(
  Schema.Struct({
    formFactor: Schema.NullOr(Schema.Literals(['physical', 'unknown', 'virtual']))
      .pipe(Schema.withDecodingDefault(Effect.succeed('physical')))
      .annotate({
        description:
          'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['formFactor'].includes(key))),
)

export type BankAccountModel = Schema.Schema.Type<typeof BankAccountModelSchema>

export const BankIdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
      }),
    ),
    identification: Schema.optionalKey(
      Schema.String.annotate({ description: 'The bank identification code.' }),
    ),
    identificationType: Schema.optionalKey(
      Schema.Literals(['bic', 'iban', 'routingNumber', 'sortCode']).annotate({
        description:
          'The type of the identification.\n\nPossible values: **iban**, **routingNumber**, **sortCode**, **bic**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['country', 'identification', 'identificationType'].includes(key),
    ),
  ),
)

export type BankIdentification = Schema.Schema.Type<typeof BankIdentificationSchema>

export const BrandVariantsRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of card brand variants.\n\nPossible values: \n\n- **mc**, **mccredit**, **mccommercialcredit_b2b**, **mcdebit**, **mcbusinessdebit**, **mcbusinessworlddebit**, **mcprepaid**, **mcmaestro**\n\n - **visa**, **visacredit**, **visadebit**, **visaprepaid**.\n\nYou can specify a rule for a generic variant. For example, to create a rule for all Mastercard payment instruments, use **mc**. The rule is applied to all payment instruments under **mc**, such as **mcbusinessdebit** and **mcdebit**.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type BrandVariantsRestriction = Schema.Schema.Type<typeof BrandVariantsRestrictionSchema>

export const BulkAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the city.' })),
    company: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the company.' }),
    ),
    country: Schema.String.annotate({
      description: 'The two-character ISO-3166-1 alpha-2 country code. For example, **US**.',
    }),
    email: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
    houseNumberOrName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The house number or name.' }),
    ),
    line1: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
      }),
    ),
    line2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Additional information about the delivery address. For example, an apartment number.',
      }),
    ),
    line3: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional information about the delivery address.' }),
    ),
    mobile: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full telephone number.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The recipient’s name (person or contact), for example ‘John Doe’.',
      }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
      }),
    ),
    street: Schema.optionalKey(
      Schema.String.annotate({ description: 'The streetname of the house.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'company',
        'country',
        'email',
        'houseNumberOrName',
        'line1',
        'line2',
        'line3',
        'mobile',
        'name',
        'postalCode',
        'stateOrProvince',
        'street',
      ].includes(key),
    ),
  ),
)

export type BulkAddress = Schema.Schema.Type<typeof BulkAddressSchema>

export const CapitalBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    fee: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Fee amount.' }),
    principal: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Principal amount.' }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total amount. A sum of principal amount and fee amount.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['currency', 'fee', 'principal', 'total'].includes(key)),
  ),
)

export type CapitalBalance = Schema.Schema.Type<typeof CapitalBalanceSchema>

export const GrantLimitSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount available on the grant account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['amount'].includes(key))))

export type GrantLimit = Schema.Schema.Type<typeof GrantLimitSchema>

export const CapitalGrantAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    balances: Schema.optionalKey(
      Schema.Array(CapitalBalanceSchema).annotate({
        description: 'The balances of the grant account.',
      }),
    ),
    fundingBalanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the balance account used to fund the grant.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of the grant account.' }),
    ),
    limits: Schema.optionalKey(
      Schema.Array(GrantLimitSchema).annotate({ description: 'The limits of the grant account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balances', 'fundingBalanceAccountId', 'id', 'limits'].includes(key),
    ),
  ),
)

export type CapitalGrantAccount = Schema.Schema.Type<typeof CapitalGrantAccountSchema>

export const CardConfigurationSchema = Schema.StructWithRest(
  Schema.Struct({
    activation: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
      }),
    ),
    activationUrl: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
      }),
    ),
    bulkAddress: Schema.optionalKey(
      BulkAddressSchema.annotate({
        description:
          'Overrides the shipment bulk address defined in the card configuration profile.',
      }),
    ),
    cardImageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the card image. This image is printed on the full front of the card.',
      }),
    ),
    carrier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
      }),
    ),
    carrierImageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
      }),
    ),
    configurationProfileId: Schema.String.annotate({
      description:
        'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
    }),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
      }),
    ),
    envelope: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Overrides the envelope design ID defined in the card configuration profile. ',
      }),
    ),
    insert: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code of the card. For example, **en**.',
      }),
    ),
    logoImageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
      }),
    ),
    pinMailer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
      }),
    ),
    printLine: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
      }),
    ),
    shipmentMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'activation',
        'activationUrl',
        'bulkAddress',
        'cardImageId',
        'carrier',
        'carrierImageId',
        'configurationProfileId',
        'currency',
        'envelope',
        'insert',
        'language',
        'logoImageId',
        'pinMailer',
        'printLine',
        'shipmentMethod',
      ].includes(key),
    ),
  ),
)

export type CardConfiguration = Schema.Schema.Type<typeof CardConfigurationSchema>

export const DeliveryAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the city.' })),
    country: Schema.String.annotate({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    line1: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the street. Do not include the number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **Simon Carmiggeltstraat**.',
      }),
    ),
    line2: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **6-50**.',
      }),
    ),
    line3: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional information about the delivery address.' }),
    ),
    postalCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
      }),
    ),
    stateOrProvince: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['city', 'country', 'line1', 'line2', 'line3', 'postalCode', 'stateOrProvince'].includes(key),
    ),
  ),
)

export type DeliveryAddress = Schema.Schema.Type<typeof DeliveryAddressSchema>

export const NameSchema = Schema.StructWithRest(
  Schema.Struct({
    firstName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The first name.' }),
    lastName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({ description: 'The last name.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['firstName', 'lastName'].includes(key)),
  ),
)

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    phoneCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO-3166-1 alpha-2 country code of the phone number.\nFor example, **US** or **NL**.',
      }),
    ),
    phoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The phone number.\nThe inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: Schema.optionalKey(
      Schema.Literals(['Fax', 'Landline', 'Mobile', 'SIP']).annotate({
        description:
          'The type of the phone number.\nPossible values: **Landline**, **Mobile**, **SIP**, **Fax**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['phoneCountryCode', 'phoneNumber', 'phoneType'].includes(key),
    ),
  ),
)

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const DeliveryContactSchema = Schema.StructWithRest(
  Schema.Struct({
    address: DeliveryAddressSchema.annotate({ description: 'The address of the contact.' }),
    company: Schema.optionalKey(
      Schema.String.annotate({ description: 'The company name of the contact.' }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({ description: 'The email address of the contact.' }),
    ),
    fullPhoneNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The full phone number of the contact provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    name: NameSchema.annotate({ description: 'The name of the contact.' }),
    phoneNumber: Schema.optionalKey(
      PhoneNumberSchema.annotate({ description: 'The phone number of the contact.' }),
    ),
    webAddress: Schema.optionalKey(
      Schema.String.annotate({ description: "The URL of the contact's website." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'company',
        'email',
        'fullPhoneNumber',
        'name',
        'phoneNumber',
        'webAddress',
      ].includes(key),
    ),
  ),
)

export type DeliveryContact = Schema.Schema.Type<typeof DeliveryContactSchema>

export const ExpirySchema = Schema.StructWithRest(
  Schema.Struct({
    month: Schema.optionalKey(
      Schema.String.annotate({ description: 'The month in which the card will expire.' }),
    ),
    year: Schema.optionalKey(
      Schema.String.annotate({ description: 'The year in which the card will expire.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['month', 'year'].includes(key))),
)

export type Expiry = Schema.Schema.Type<typeof ExpirySchema>

export const CardSchema = Schema.StructWithRest(
  Schema.Struct({
    authentication: Schema.optionalKey(
      AuthenticationSchema.annotate({
        description:
          "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
      }),
    ),
    bin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The bank identification number (BIN) of the card number.',
      }),
    ),
    brand: Schema.String.annotate({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
    brandVariant: Schema.String.annotate({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
    cardholderName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 26, {
        expected: 'a string of at most 26 characters',
      }),
    ).annotate({ description: 'The name of the cardholder.\n Maximum length: 26 characters.' }),
    configuration: Schema.optionalKey(
      CardConfigurationSchema.annotate({
        description:
          'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
      }),
    ),
    cvc: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
      }),
    ),
    deliveryContact: Schema.optionalKey(
      DeliveryContactSchema.annotate({
        description: 'The delivery contact (name and address) for physical card delivery.',
      }),
    ),
    expiration: Schema.optionalKey(
      ExpirySchema.annotate({ description: 'The expiration date of the card.' }),
    ),
    formFactor: Schema.Literals(['physical', 'unknown', 'virtual']).annotate({
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
    }),
    lastFour: Schema.optionalKey(
      Schema.String.annotate({ description: 'Last last four digits of the card number.' }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
        readOnly: true,
      }),
    ),
    threeDSecure: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      }),
    ),
    usage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authentication',
        'bin',
        'brand',
        'brandVariant',
        'cardholderName',
        'configuration',
        'cvc',
        'deliveryContact',
        'expiration',
        'formFactor',
        'lastFour',
        'number',
        'threeDSecure',
        'usage',
      ].includes(key),
    ),
  ),
)

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    authentication: Schema.optionalKey(
      AuthenticationSchema.annotate({
        description:
          "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
      }),
    ),
    brand: Schema.String.annotate({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
    brandVariant: Schema.String.annotate({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
    cardholderName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 26, {
        expected: 'a string of at most 26 characters',
      }),
    ).annotate({ description: 'The name of the cardholder.\n Maximum length: 26 characters.' }),
    configuration: Schema.optionalKey(
      CardConfigurationSchema.annotate({
        description:
          'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
      }),
    ),
    deliveryContact: Schema.optionalKey(
      DeliveryContactSchema.annotate({
        description: 'The delivery contact (name and address) for physical card delivery.',
      }),
    ),
    formFactor: Schema.Literals(['physical', 'unknown', 'virtual']).annotate({
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
    }),
    threeDSecure: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      }),
    ),
    usage: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authentication',
        'brand',
        'brandVariant',
        'cardholderName',
        'configuration',
        'deliveryContact',
        'formFactor',
        'threeDSecure',
        'usage',
      ].includes(key),
    ),
  ),
)

export type CardInfo = Schema.Schema.Type<typeof CardInfoSchema>

export const CardOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    beginDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the card order is created.' }),
    ),
    cardManufacturingProfileId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the card manufacturer profile.',
      }),
    ),
    closedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the card order processing ends.' }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date when you manually closed the card order.\n\nCard orders are automatically closed by the end of the day it was created. If you manually closed it beforehand, the closing date is shown as the `endDate`.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the card order.' }),
    ),
    lockDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date when the card order processing begins.' }),
    ),
    serviceCenter: Schema.optionalKey(
      Schema.String.annotate({ description: 'The service center.' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['closed', 'open']).annotate({
        description: 'The status of the card order.\n\nPossible values: **Open**, **Closed**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'beginDate',
        'cardManufacturingProfileId',
        'closedDate',
        'endDate',
        'id',
        'lockDate',
        'serviceCenter',
        'status',
      ].includes(key),
    ),
  ),
)

export type CardOrder = Schema.Schema.Type<typeof CardOrderSchema>

export const CardOrderItemDeliveryStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    errorMessage: Schema.optionalKey(Schema.String.annotate({ description: 'An error message.' })),
    status: Schema.optionalKey(
      Schema.Literals([
        'created',
        'delivered',
        'notApplicable',
        'processing',
        'produced',
        'rejected',
        'shipped',
        'unknown',
      ]).annotate({ description: 'The status of the PIN delivery.' }),
    ),
    trackingNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tracking number of the PIN delivery.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['errorMessage', 'status', 'trackingNumber'].includes(key)),
  ),
)

export type CardOrderItemDeliveryStatus = Schema.Schema.Type<
  typeof CardOrderItemDeliveryStatusSchema
>

export const CardOrderItemSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the balance platform.' }),
    ),
    card: Schema.optionalKey(
      CardOrderItemDeliveryStatusSchema.annotate({
        description:
          'The status of the card delivery.\n\nPossible values: **created**, **rejected**, **processing**, **produced**, **shipped**, **delivered**, **notApplicable**, **unknown**. ',
      }),
    ),
    cardOrderItemId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the card order item.' }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The ID of the resource.', readOnly: true }),
    ),
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument related to the card order item.',
      }),
    ),
    pin: Schema.optionalKey(
      CardOrderItemDeliveryStatusSchema.annotate({
        description: 'Contains information about the status of the PIN delivery.',
      }),
    ),
    shippingMethod: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The shipping method used to deliver the card or the PIN.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balancePlatform',
        'card',
        'cardOrderItemId',
        'creationDate',
        'id',
        'paymentInstrumentId',
        'pin',
        'shippingMethod',
      ].includes(key),
    ),
  ),
)

export type CardOrderItem = Schema.Schema.Type<typeof CardOrderItemSchema>

export const CounterpartySchema = Schema.StructWithRest(
  Schema.Struct({
    bankAccount: Schema.optionalKey(
      BankAccountSchema.annotate({ description: 'Contains information about the bank account.' }),
    ),
    transferInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bankAccount', 'transferInstrumentId'].includes(key)),
  ),
)

export type Counterparty = Schema.Schema.Type<typeof CounterpartySchema>

export const CounterpartyBankRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(BankIdentificationSchema).annotate({
        description: 'The list of counterparty bank institutions to be evaluated.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type CounterpartyBankRestriction = Schema.Schema.Type<
  typeof CounterpartyBankRestrictionSchema
>

export const CounterpartyTypesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['balanceAccount', 'bankAccount', 'card', 'transferInstrument']),
      ).annotate({ description: 'The list of counterparty types to be evaluated.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type CounterpartyTypesRestriction = Schema.Schema.Type<
  typeof CounterpartyTypesRestrictionSchema
>

export const CountriesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type CountriesRestriction = Schema.Schema.Type<typeof CountriesRestrictionSchema>

export const CreateSweepConfigurationV2Schema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.Literals(['bank', 'internal', 'platformPayment']).annotate({
        description:
          'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      }),
    ),
    counterparty: SweepCounterpartySchema.annotate({
      description:
        'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
    }),
    currency: Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      }),
    ),
    priorities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      ).annotate({
        description:
          'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]).annotate({ description: 'The reason for disabling the sweep.', readOnly: true }),
    ),
    reasonDetail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The human readable reason for disabling the sweep.',
        readOnly: true,
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'Your reference for the sweep configuration.' }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      }),
    ),
    schedule: SweepScheduleSchema.annotate({
      description:
        'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
    }),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description:
          'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      }),
    ),
    sweepAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    targetAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    triggerAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      }),
    ),
    type: Schema.Literals(['pull', 'push'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
      .annotate({
        description:
          'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'category',
        'counterparty',
        'currency',
        'description',
        'priorities',
        'reason',
        'reasonDetail',
        'reference',
        'referenceForBeneficiary',
        'schedule',
        'status',
        'sweepAmount',
        'targetAmount',
        'triggerAmount',
        'type',
      ].includes(key),
    ),
  ),
)

export type CreateSweepConfigurationV2 = Schema.Schema.Type<typeof CreateSweepConfigurationV2Schema>

export const DayOfWeekRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'friday',
          'monday',
          'saturday',
          'sunday',
          'thursday',
          'tuesday',
          'wednesday',
        ]),
      ).annotate({
        description:
          'List of days of the week.\n\nPossible values: **monday**, **tuesday**, **wednesday**, **thursday**, **friday**, **saturday**, **sunday**.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type DayOfWeekRestriction = Schema.Schema.Type<typeof DayOfWeekRestrictionSchema>

export const DelegatedAuthenticationDataSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkOutput: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description:
        'A base64-encoded block with the data required to register the SCA device. You obtain this information by using our authentication SDK.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdkOutput'].includes(key))),
)

export type DelegatedAuthenticationData = Schema.Schema.Type<
  typeof DelegatedAuthenticationDataSchema
>

export const DeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the SCA device.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the SCA device. You can show this name to your user to help them identify the device.',
      }),
    ),
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument that is associated with the SCA device.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['ios', 'android', 'browser']).annotate({
        description: 'The type of device.\n\nPossible values: **ios**, **android**, **browser**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'paymentInstrumentId', 'type'].includes(key)),
  ),
)

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const PhoneInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    hashedNumber: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The hashed value of the phone number used to provision the network token.',
      }),
    ),
    lastFourDigits: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The last four digits of the phone number used to provision the network token.',
      }),
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The full phone number of the device used to provision the network token.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hashedNumber', 'lastFourDigits', 'number'].includes(key)),
  ),
)

export type PhoneInfo = Schema.Schema.Type<typeof PhoneInfoSchema>

export const DeviceInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    formFactor: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of device used to provision the network token.',
      }),
    ),
    osName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The operating system of the device used to provision the network token.',
      }),
    ),
    phone: Schema.optionalKey(
      PhoneInfoSchema.annotate({
        description:
          'The information about the phone number of the device used to provision the the network token. This object is conditionally returned and is available for up to 24 hours after the provisioning request (access to this field requires a specific user role, please contact your Adyen representative to request permission).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['formFactor', 'osName', 'phone'].includes(key)),
  ),
)

export type DeviceInfo = Schema.Schema.Type<typeof DeviceInfoSchema>

export const DifferentCurrenciesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Checks the currency of the payment against the currency of the payment instrument.\n\nPossible values:\n\n- **true**: The currency of the payment is different from the currency of the payment instrument.\n\n- **false**: The currencies are the same.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type DifferentCurrenciesRestriction = Schema.Schema.Type<
  typeof DifferentCurrenciesRestrictionSchema
>

export const DurationSchema = Schema.StructWithRest(
  Schema.Struct({
    unit: Schema.optionalKey(
      Schema.Literals(['days', 'hours', 'minutes', 'months', 'weeks']).annotate({
        description:
          'The unit of time. You can only use **minutes** and **hours** if the `interval.type` is **sliding**.\n\nPossible values: **minutes**, **hours**, **days**, **weeks**, or **months**',
      }),
    ),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The length of time by the unit. For example, 5 days.\n\nThe maximum duration is 90 days or an equivalent in other units. For example, 3 months.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['unit', 'value'].includes(key))),
)

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const EntryModesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'barcode',
          'chip',
          'cof',
          'contactless',
          'magstripe',
          'manual',
          'ocr',
          'server',
          'unknown',
        ]),
      ).annotate({
        description:
          'List of point-of-sale entry modes.\n\nPossible values: **barcode**, **chip**, **cof**, **contactless**, **magstripe**, **manual**, **ocr**, **server**.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type EntryModesRestriction = Schema.Schema.Type<typeof EntryModesRestrictionSchema>

export const FeeSchema = Schema.StructWithRest(
  Schema.Struct({ amount: AmountSchema.annotate({ description: 'Contains the fee amount.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['amount'].includes(key))))

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const NetworkTokenRequestorSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the network token requestor.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the network token requestor.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type NetworkTokenRequestor = Schema.Schema.Type<typeof NetworkTokenRequestorSchema>

export const NetworkTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    brandVariant: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The card brand variant of the payment instrument associated with the network token. For example, **mc_prepaid_mrw**.',
      }),
    ),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Date and time when the network token was created, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) extended format. For example, **2025-03-19T10:15:30+01:00**..',
      }),
    ),
    device: Schema.optionalKey(
      DeviceInfoSchema.annotate({
        description: 'Contains information about the device used to provision the network token.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the network token.' }),
    ),
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument to which this network token belongs to.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive', 'suspended', 'closed']).annotate({
        description:
          'The status of the network token. Possible values: **active**, **inactive**, **suspended**, **closed**.',
      }),
    ),
    tokenLastFour: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last four digits of the network token `id`.' }),
    ),
    tokenRequestor: Schema.optionalKey(
      NetworkTokenRequestorSchema.annotate({
        description:
          'The token requestor is an entity who requested tokenization of the card for secure payments.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of network token. For example, **wallet**, **cof**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'brandVariant',
        'creationDate',
        'device',
        'id',
        'paymentInstrumentId',
        'status',
        'tokenLastFour',
        'tokenRequestor',
        'type',
      ].includes(key),
    ),
  ),
)

export type NetworkToken = Schema.Schema.Type<typeof NetworkTokenSchema>

export const GetNetworkTokenResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    token: NetworkTokenSchema.annotate({ description: 'The details of the network token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))))

export type GetNetworkTokenResponse = Schema.Schema.Type<typeof GetNetworkTokenResponseSchema>

export const GetTaxFormResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.String.annotate({
      description: 'The content of the tax form in Base64 format.',
    }),
    contentType: Schema.optionalKey(
      Schema.Literal('application/pdf').annotate({
        description:
          'The content type of the tax form.\n\nPossible values:\n*  **application/pdf**\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content', 'contentType'].includes(key)),
  ),
)

export type GetTaxFormResponse = Schema.Schema.Type<typeof GetTaxFormResponseSchema>

export const RepaymentTermSchema = Schema.StructWithRest(
  Schema.Struct({
    estimatedDays: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The estimated term for repaying the grant, in days.',
    }),
    maximumDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['estimatedDays', 'maximumDays'].includes(key)),
  ),
)

export type RepaymentTerm = Schema.Schema.Type<typeof RepaymentTermSchema>

export const ThresholdRepaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: AmountSchema.annotate({ description: 'The amount to be repaid on a 30-day basis.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['amount'].includes(key))))

export type ThresholdRepayment = Schema.Schema.Type<typeof ThresholdRepaymentSchema>

export const RepaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    basisPoints: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
    }),
    term: Schema.optionalKey(
      RepaymentTermSchema.annotate({
        description: 'An object containing the details of the configuration for repayment term.',
      }),
    ),
    threshold: Schema.optionalKey(
      ThresholdRepaymentSchema.annotate({
        description: 'An object containing the details of the 30-day repayment threshold.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['basisPoints', 'term', 'threshold'].includes(key)),
  ),
)

export type Repayment = Schema.Schema.Type<typeof RepaymentSchema>

export const GrantOfferSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderId: Schema.String.annotate({
      description: 'The identifier of the account holder to which the grant is offered.',
    }),
    amount: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The principal amount of the grant.' }),
    ),
    contractType: Schema.optionalKey(
      Schema.Literals(['cashAdvance', 'loan']).annotate({
        description:
          'The contract type of the grant offer. Possible value: **cashAdvance**, **loan**.',
      }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The end date of the grant offer validity period.' }),
    ),
    fee: Schema.optionalKey(
      FeeSchema.annotate({ description: 'Details of the fee configuration.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the grant offer.' }),
    ),
    repayment: Schema.optionalKey(
      RepaymentSchema.annotate({ description: 'Details of the repayment configuration.' }),
    ),
    startsAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The starting date of the grant offer validity period.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accountHolderId',
        'amount',
        'contractType',
        'expiresAt',
        'fee',
        'id',
        'repayment',
        'startsAt',
      ].includes(key),
    ),
  ),
)

export type GrantOffer = Schema.Schema.Type<typeof GrantOfferSchema>

export const GrantOffersSchema = Schema.StructWithRest(
  Schema.Struct({
    grantOffers: Schema.Array(GrantOfferSchema).annotate({
      description: 'A list of available grant offers.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['grantOffers'].includes(key))),
)

export type GrantOffers = Schema.Schema.Type<typeof GrantOffersSchema>

export const HrefSchema = Schema.Struct({ href: Schema.optionalKey(Schema.String) })

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const IbanAccountIdentificationRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the allowed prefixes for the international bank account number as defined in the ISO-13616 standard.',
      }),
    ),
    ibanPrefixes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Contains the list of allowed prefixes for international bank accounts. For example: NL, US, UK.',
      }),
    ),
    type: Schema.Literal('ibanAccountIdentificationRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('ibanAccountIdentificationRequirement')))
      .annotate({ description: '**ibanAccountIdentificationRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'ibanPrefixes', 'type'].includes(key)),
  ),
)

export type IbanAccountIdentificationRequirement = Schema.Schema.Type<
  typeof IbanAccountIdentificationRequirementSchema
>

export const InternationalTransactionRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean indicating whether transaction is an international transaction.\n\nPossible values:\n\n- **true**: The transaction is an international transaction.\n\n- **false**: The transaction is a domestic transaction.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type InternationalTransactionRestriction = Schema.Schema.Type<
  typeof InternationalTransactionRestrictionSchema
>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const JSONObjectSchema = Schema.Struct({})

export type JSONObject = Schema.Schema.Type<typeof JSONObjectSchema>

export const LinkSchema = Schema.Struct({
  first: Schema.optionalKey(
    HrefSchema.annotate({ description: 'The link to the first page of the list.' }),
  ),
  last: Schema.optionalKey(
    HrefSchema.annotate({ description: 'The link to the last page of the list.' }),
  ),
  next: Schema.optionalKey(
    HrefSchema.annotate({ description: 'The link to the next page of the list.' }),
  ),
  previous: Schema.optionalKey(
    HrefSchema.annotate({ description: 'The link to the previous page of the list.' }),
  ),
  self: Schema.optionalKey(
    HrefSchema.annotate({ description: 'The link to the list page you are currently viewing.' }),
  ),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const ListNetworkTokensResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    networkTokens: Schema.optionalKey(
      Schema.Array(NetworkTokenSchema).annotate({ description: 'List of network tokens.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['networkTokens'].includes(key))),
)

export type ListNetworkTokensResponse = Schema.Schema.Type<typeof ListNetworkTokensResponseSchema>

export const MatchingTransactionsRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of transactions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type MatchingTransactionsRestriction = Schema.Schema.Type<
  typeof MatchingTransactionsRestrictionSchema
>

export const MatchingValuesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['acquirerId', 'amount', 'currency', 'merchantId', 'merchantName']),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type MatchingValuesRestriction = Schema.Schema.Type<typeof MatchingValuesRestrictionSchema>

export const MccsRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of merchant category codes (MCCs).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type MccsRestriction = Schema.Schema.Type<typeof MccsRestrictionSchema>

export const MerchantAcquirerPairSchema = Schema.StructWithRest(
  Schema.Struct({
    acquirerId: Schema.optionalKey(Schema.String.annotate({ description: 'The acquirer ID.' })),
    merchantId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The merchant identification number (MID).' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acquirerId', 'merchantId'].includes(key)),
  ),
)

export type MerchantAcquirerPair = Schema.Schema.Type<typeof MerchantAcquirerPairSchema>

export const StringMatchSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.optionalKey(
      Schema.Literals(['contains', 'endsWith', 'isEqualTo', 'startsWith']).annotate({
        description:
          'The type of string matching operation. Possible values:  **startsWith**, **endsWith**, **isEqualTo**, **contains**,',
      }),
    ),
    value: Schema.optionalKey(Schema.String.annotate({ description: 'The string to be matched.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type StringMatch = Schema.Schema.Type<typeof StringMatchSchema>

export const MerchantNamesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Array(StringMatchSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type MerchantNamesRestriction = Schema.Schema.Type<typeof MerchantNamesRestrictionSchema>

export const MerchantsRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(MerchantAcquirerPairSchema).annotate({
        description: 'List of merchant ID and acquirer ID pairs.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type MerchantsRestriction = Schema.Schema.Type<typeof MerchantsRestrictionSchema>

export const NetworkTokenActivationDataRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkOutput: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdkOutput'].includes(key))),
)

export type NetworkTokenActivationDataRequest = Schema.Schema.Type<
  typeof NetworkTokenActivationDataRequestSchema
>

export const NetworkTokenActivationDataResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    sdkInput: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A block of data that contains the activation data for a network token. This `sdkInput` is required to initialize Adyen's SDK for network token provisioning.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdkInput'].includes(key))))

export type NetworkTokenActivationDataResponse = Schema.Schema.Type<
  typeof NetworkTokenActivationDataResponseSchema
>

export const PaginatedAccountHoldersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolders: Schema.Array(AccountHolderSchema).annotate({
      description: 'List of account holders.',
    }),
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accountHolders', 'hasNext', 'hasPrevious'].includes(key)),
  ),
)

export type PaginatedAccountHoldersResponse = Schema.Schema.Type<
  typeof PaginatedAccountHoldersResponseSchema
>

export const PaginatedBalanceAccountsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccounts: Schema.Array(BalanceAccountBaseSchema).annotate({
      description: 'List of balance accounts.',
    }),
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['balanceAccounts', 'hasNext', 'hasPrevious'].includes(key)),
  ),
)

export type PaginatedBalanceAccountsResponse = Schema.Schema.Type<
  typeof PaginatedBalanceAccountsResponseSchema
>

export const PaginatedGetCardOrderItemResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(CardOrderItemSchema).annotate({
      description: 'List of card order items in the card order batch.',
    }),
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'hasNext', 'hasPrevious'].includes(key)),
  ),
)

export type PaginatedGetCardOrderItemResponse = Schema.Schema.Type<
  typeof PaginatedGetCardOrderItemResponseSchema
>

export const PaginatedGetCardOrderResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    cardOrders: Schema.optionalKey(
      Schema.Array(CardOrderSchema).annotate({
        description: 'Contains objects with information about card orders.',
      }),
    ),
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cardOrders', 'hasNext', 'hasPrevious'].includes(key)),
  ),
)

export type PaginatedGetCardOrderResponse = Schema.Schema.Type<
  typeof PaginatedGetCardOrderResponseSchema
>

export const PaymentInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalBankAccountIdentifications: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = IbanAccountIdentificationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('iban') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    balanceAccountId: Schema.String.annotate({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
    bankAccount: Schema.optionalKey(
      BankAccountDetailsSchema.annotate({
        description:
          'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description: 'Your description for the payment instrument, maximum 300 characters.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the payment instrument.' }),
    issuingCountryCode: Schema.String.annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
    paymentInstrumentGroupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the payment instrument, maximum 150 characters.',
      }),
    ),
    replacedById: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument that replaced this payment instrument.',
      }),
    ),
    replacementOfId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      }),
    ),
    statusComment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status comment provides additional information for the statusReason of the payment instrument.',
      }),
    ),
    statusReason: Schema.optionalKey(
      Schema.Literals([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]).annotate({
        description:
          'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      }),
    ),
    type: Schema.Literals(['bankAccount', 'card']).annotate({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additionalBankAccountIdentifications',
        'balanceAccountId',
        'bankAccount',
        'card',
        'description',
        'id',
        'issuingCountryCode',
        'paymentInstrumentGroupId',
        'reference',
        'replacedById',
        'replacementOfId',
        'status',
        'statusComment',
        'statusReason',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentInstrument = Schema.Schema.Type<typeof PaymentInstrumentSchema>

export const PaginatedPaymentInstrumentsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    hasNext: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the next page.',
    }),
    hasPrevious: Schema.Boolean.annotate({
      description: 'Indicates whether there are more items on the previous page.',
    }),
    paymentInstruments: Schema.Array(PaymentInstrumentSchema).annotate({
      description: 'List of payment instruments associated with the balance account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['hasNext', 'hasPrevious', 'paymentInstruments'].includes(key),
    ),
  ),
)

export type PaginatedPaymentInstrumentsResponse = Schema.Schema.Type<
  typeof PaginatedPaymentInstrumentsResponseSchema
>

export const PaymentInstrumentGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.String.annotate({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description for the payment instrument group.' }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the payment instrument group.',
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Properties of the payment instrument group.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the payment instrument group.' }),
    ),
    txVariant: Schema.String.annotate({
      description: 'The tx variant of the payment instrument group.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balancePlatform', 'description', 'id', 'properties', 'reference', 'txVariant'].includes(
        key,
      ),
    ),
  ),
)

export type PaymentInstrumentGroup = Schema.Schema.Type<typeof PaymentInstrumentGroupSchema>

export const PaymentInstrumentGroupInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    balancePlatform: Schema.String.annotate({
      description:
        'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
    }),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({ description: 'Your description for the payment instrument group.' }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Properties of the payment instrument group.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({ description: 'Your reference for the payment instrument group.' }),
    ),
    txVariant: Schema.String.annotate({
      description: 'The tx variant of the payment instrument group.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balancePlatform', 'description', 'properties', 'reference', 'txVariant'].includes(key),
    ),
  ),
)

export type PaymentInstrumentGroupInfo = Schema.Schema.Type<typeof PaymentInstrumentGroupInfoSchema>

export const PaymentInstrumentInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.String.annotate({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
    bankAccount: Schema.optionalKey(
      BankAccountModelSchema.annotate({ description: 'Contains the business account details.' }),
    ),
    card: Schema.optionalKey(
      CardInfoSchema.annotate({
        description:
          'Contains information about the card. Required when you create a payment instrument of `type` **card**.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description: 'Your description for the payment instrument, maximum 300 characters.',
      }),
    ),
    issuingCountryCode: Schema.String.annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
    paymentInstrumentGroupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the payment instrument, maximum 150 characters.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      }),
    ),
    statusComment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status comment provides additional information for the statusReason of the payment instrument.',
      }),
    ),
    statusReason: Schema.optionalKey(
      Schema.Literals([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]).annotate({
        description:
          'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      }),
    ),
    type: Schema.Literals(['bankAccount', 'card']).annotate({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balanceAccountId',
        'bankAccount',
        'card',
        'description',
        'issuingCountryCode',
        'paymentInstrumentGroupId',
        'reference',
        'status',
        'statusComment',
        'statusReason',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentInstrumentInfo = Schema.Schema.Type<typeof PaymentInstrumentInfoSchema>

export const PaymentInstrumentRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the requirements for the payment instrument that need to be included in the request for a particular route.',
      }),
    ),
    issuingCountryCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
      }),
    ),
    issuingCountryCodes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The two-character ISO-3166-1 alpha-2 country code list for payment instruments.',
      }),
    ),
    onlyForCrossBalancePlatform: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies if the requirement only applies to transfers to another balance platform.',
      }),
    ),
    paymentInstrumentType: Schema.optionalKey(
      Schema.Literals(['BankAccount', 'Card']).annotate({
        description: 'The type of the payment instrument. For example, "BankAccount" or "Card".',
      }),
    ),
    type: Schema.Literal('paymentInstrumentRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('paymentInstrumentRequirement')))
      .annotate({ description: '**paymentInstrumentRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'description',
        'issuingCountryCode',
        'issuingCountryCodes',
        'onlyForCrossBalancePlatform',
        'paymentInstrumentType',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentInstrumentRequirement = Schema.Schema.Type<
  typeof PaymentInstrumentRequirementSchema
>

export const PaymentInstrumentRevealInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    cvc: Schema.String.annotate({ description: 'The CVC2 value of the card.' }),
    expiration: ExpirySchema.annotate({ description: 'The expiration date of the card.' }),
    pan: Schema.String.annotate({ description: 'The primary account number (PAN) of the card.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cvc', 'expiration', 'pan'].includes(key)),
  ),
)

export type PaymentInstrumentRevealInfo = Schema.Schema.Type<
  typeof PaymentInstrumentRevealInfoSchema
>

export const PaymentInstrumentRevealRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    encryptedKey: Schema.String.annotate({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
    paymentInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['encryptedKey', 'paymentInstrumentId'].includes(key)),
  ),
)

export type PaymentInstrumentRevealRequest = Schema.Schema.Type<
  typeof PaymentInstrumentRevealRequestSchema
>

export const PaymentInstrumentRevealResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    encryptedData: Schema.String.annotate({
      description: 'The data encrypted using the `encryptedKey`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['encryptedData'].includes(key))),
)

export type PaymentInstrumentRevealResponse = Schema.Schema.Type<
  typeof PaymentInstrumentRevealResponseSchema
>

export const PaymentInstrumentUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
      }),
    ),
    card: Schema.optionalKey(
      CardInfoSchema.annotate({
        description: 'Object that contains information about the card payment instrument.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      }),
    ),
    statusComment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
      }),
    ),
    statusReason: Schema.optionalKey(
      Schema.Literals([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]).annotate({
        description:
          'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balanceAccountId', 'card', 'status', 'statusComment', 'statusReason'].includes(key),
    ),
  ),
)

export type PaymentInstrumentUpdateRequest = Schema.Schema.Type<
  typeof PaymentInstrumentUpdateRequestSchema
>

export const PinChangeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    encryptedKey: Schema.String.annotate({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
    encryptedPinBlock: Schema.String.annotate({
      description:
        'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    }),
    paymentInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
    token: Schema.String.annotate({
      description: 'The 16-digit token that you used to generate the `encryptedPinBlock`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['encryptedKey', 'encryptedPinBlock', 'paymentInstrumentId', 'token'].includes(key),
    ),
  ),
)

export type PinChangeRequest = Schema.Schema.Type<typeof PinChangeRequestSchema>

export const PinChangeResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['completed', 'pending', 'unavailable']).annotate({
      description:
        'The status of the request for PIN change.\n\nPossible values: **completed**, **pending**, **unavailable**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type PinChangeResponse = Schema.Schema.Type<typeof PinChangeResponseSchema>

export const ProcessingTypesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'atmWithdraw',
          'balanceInquiry',
          'ecommerce',
          'moto',
          'pos',
          'recurring',
          'token',
          'unknown',
        ]),
      ).annotate({
        description:
          'List of processing types.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **recurring**, **token**.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type ProcessingTypesRestriction = Schema.Schema.Type<typeof ProcessingTypesRestrictionSchema>

export const PublicKeyResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    publicKey: Schema.String.annotate({
      description: 'The public key you need for encrypting a symmetric session key.',
    }),
    publicKeyExpiryDate: Schema.String.annotate({
      description: 'The expiry date of the public key.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['publicKey', 'publicKeyExpiryDate'].includes(key)),
  ),
)

export type PublicKeyResponse = Schema.Schema.Type<typeof PublicKeyResponseSchema>

export const RegisterSCAFinalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if the registration was initiated successfully.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))))

export type RegisterSCAFinalResponse = Schema.Schema.Type<typeof RegisterSCAFinalResponseSchema>

export const RegisterSCARequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
      }),
    ),
    paymentInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the payment instrument for which you are registering the SCA device.',
    }),
    strongCustomerAuthentication: DelegatedAuthenticationDataSchema.annotate({
      description: 'Contains information required to register the SCA device.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'paymentInstrumentId', 'strongCustomerAuthentication'].includes(key),
    ),
  ),
)

export type RegisterSCARequest = Schema.Schema.Type<typeof RegisterSCARequestSchema>

export const RegisterSCAResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the SCA device you are registering.',
      }),
    ),
    paymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument for which you are registering the SCA device.',
      }),
    ),
    sdkInput: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ).annotate({
        description:
          'A string that you must pass to the authentication SDK to continue with the registration process.',
      }),
    ),
    success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Specifies if the registration was initiated successfully.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'paymentInstrumentId', 'sdkInput', 'success'].includes(key),
    ),
  ),
)

export type RegisterSCAResponse = Schema.Schema.Type<typeof RegisterSCAResponseSchema>

export const RestServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
    errorCode: Schema.String.annotate({ description: 'A code that identifies the problem type.' }),
    instance: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique URI that identifies the specific occurrence of the problem.',
      }),
    ),
    invalidFields: Schema.optionalKey(
      Schema.Array(InvalidFieldSchema).annotate({
        description: 'Detailed explanation of each validation error, when applicable.',
      }),
    ),
    requestId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique reference for the request, essentially the same as `pspReference`.',
      }),
    ),
    response: Schema.optionalKey(
      JSONObjectSchema.annotate({ description: 'JSON response payload.' }),
    ),
    status: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP status code.',
    }),
    title: Schema.String.annotate({
      description: 'A short, human-readable summary of the problem type.',
    }),
    type: Schema.String.annotate({
      description:
        'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'detail',
        'errorCode',
        'instance',
        'invalidFields',
        'requestId',
        'response',
        'status',
        'title',
        'type',
      ].includes(key),
    ),
  ),
)

export type RestServiceError = Schema.Schema.Type<typeof RestServiceErrorSchema>

export const RevealPinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    encryptedKey: Schema.String.annotate({
      description:
        'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
    }),
    paymentInstrumentId: Schema.String.annotate({
      description:
        'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['encryptedKey', 'paymentInstrumentId'].includes(key)),
  ),
)

export type RevealPinRequest = Schema.Schema.Type<typeof RevealPinRequestSchema>

export const RevealPinResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    encryptedPinBlock: Schema.String.annotate({
      description:
        'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
    }),
    token: Schema.String.annotate({
      description: 'The 16-digit token that you need to extract the `encryptedPinBlock`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['encryptedPinBlock', 'token'].includes(key)),
  ),
)

export type RevealPinResponse = Schema.Schema.Type<typeof RevealPinResponseSchema>

export const RiskScoresSchema = Schema.StructWithRest(
  Schema.Struct({
    mastercard: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Transaction risk score provided by Mastercard. Values provided by Mastercard range between 0 (lowest risk) to 998 (highest risk).',
      }),
    ),
    visa: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Transaction risk score provided by Visa. Values provided by Visa range between 01 (lowest risk) to 99 (highest risk).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['mastercard', 'visa'].includes(key)),
  ),
)

export type RiskScores = Schema.Schema.Type<typeof RiskScoresSchema>

export const RiskScoresRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(RiskScoresSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type RiskScoresRestriction = Schema.Schema.Type<typeof RiskScoresRestrictionSchema>

export const SameAmountRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type SameAmountRestriction = Schema.Schema.Type<typeof SameAmountRestrictionSchema>

export const SameCounterpartyRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type SameCounterpartyRestriction = Schema.Schema.Type<
  typeof SameCounterpartyRestrictionSchema
>

export const SearchRegisteredDevicesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(DeviceSchema).annotate({
        description: 'Contains a list of registered SCA devices and their corresponding details.',
      }),
    ),
    itemsTotal: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total amount of registered SCA devices that match the query parameters.',
      }),
    ),
    link: Schema.optionalKey(
      LinkSchema.annotate({ description: 'Contains links to the list pages.' }),
    ),
    pagesTotal: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The total amount of list pages.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'itemsTotal', 'link', 'pagesTotal'].includes(key)),
  ),
)

export type SearchRegisteredDevicesResponse = Schema.Schema.Type<
  typeof SearchRegisteredDevicesResponseSchema
>

export const SourceAccountTypesRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(Schema.Literals(['balanceAccount', 'businessAccount'])).annotate({
        description: 'The list of source account types to be evaluated.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type SourceAccountTypesRestriction = Schema.Schema.Type<
  typeof SourceAccountTypesRestrictionSchema
>

export const TimeOfDaySchema = Schema.StructWithRest(
  Schema.Struct({
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The end time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
      }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The start time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['endTime', 'startTime'].includes(key)),
  ),
)

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const TimeOfDayRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(TimeOfDaySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type TimeOfDayRestriction = Schema.Schema.Type<typeof TimeOfDayRestrictionSchema>

export const TokenRequestorsRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type TokenRequestorsRestriction = Schema.Schema.Type<typeof TokenRequestorsRestrictionSchema>

export const TotalAmountRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      AmountSchema.annotate({ description: 'The amount value and currency.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type TotalAmountRestriction = Schema.Schema.Type<typeof TotalAmountRestrictionSchema>

export const TransactionRuleEntityKeySchema = Schema.StructWithRest(
  Schema.Struct({
    entityReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the resource.' }),
    ),
    entityType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The type of resource.\n\nPossible values: **balancePlatform**, **paymentInstrumentGroup**, **accountHolder**, **balanceAccount**, or **paymentInstrument**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['entityReference', 'entityType'].includes(key)),
  ),
)

export type TransactionRuleEntityKey = Schema.Schema.Type<typeof TransactionRuleEntityKeySchema>

export const TransactionRuleIntervalSchema = Schema.StructWithRest(
  Schema.Struct({
    dayOfMonth: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'The day of month, used when the `duration.unit` is **months**. If not provided, by default, this is set to **1**, the first day of the month.',
      }),
    ),
    dayOfWeek: Schema.optionalKey(
      Schema.Literals([
        'friday',
        'monday',
        'saturday',
        'sunday',
        'thursday',
        'tuesday',
        'wednesday',
      ]).annotate({
        description:
          'The day of week, used when the `duration.unit` is **weeks**. If not provided, by default, this is set to **monday**.\n\nPossible values: **sunday**, **monday**, **tuesday**, **wednesday**, **thursday**, **friday**.',
      }),
    ),
    duration: Schema.optionalKey(
      DurationSchema.annotate({
        description:
          'The duration, which you can specify in hours, days, weeks, or months. The maximum duration is 90 days or an equivalent in other units. Required when the `type` is **rolling** or **sliding**.',
      }),
    ),
    timeOfDay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The time of day, in **hh:mm:ss** format, used when the `duration.unit` is **hours**. If not provided, by default, this is set to **00:00:00**.',
      }),
    ),
    timeZone: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For example, **Europe/Amsterdam**. By default, this is set to **UTC**.',
      }),
    ),
    type: Schema.Literals([
      'daily',
      'lifetime',
      'monthly',
      'perTransaction',
      'rolling',
      'sliding',
      'weekly',
    ]).annotate({
      description:
        'The [type of interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) during which the rule conditions and limits apply, and how often counters are reset.\n\nPossible values:\n  * **perTransaction**: conditions are evaluated and the counters are reset for every transaction.\n * **daily**: the counters are reset daily at 00:00:00 CET.\n * **weekly**: the counters are reset every Monday at 00:00:00 CET. \n * **monthly**: the counters reset every first day of the month at 00:00:00 CET. \n * **lifetime**: conditions are applied to the lifetime of the payment instrument.\n * **rolling**: conditions are applied and the counters are reset based on a `duration`. If the reset date and time are not provided, Adyen applies the default reset time similar to fixed intervals. For example, if the duration is every two weeks, the counter resets every third Monday at 00:00:00 CET.\n * **sliding**: conditions are applied and the counters are reset based on the current time and a `duration` that you specify.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['dayOfMonth', 'dayOfWeek', 'duration', 'timeOfDay', 'timeZone', 'type'].includes(key),
    ),
  ),
)

export type TransactionRuleInterval = Schema.Schema.Type<typeof TransactionRuleIntervalSchema>

export const WalletProviderAccountScoreRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type WalletProviderAccountScoreRestriction = Schema.Schema.Type<
  typeof WalletProviderAccountScoreRestrictionSchema
>

export const WalletProviderDeviceScoreSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type WalletProviderDeviceScore = Schema.Schema.Type<typeof WalletProviderDeviceScoreSchema>

export const WalletProviderDeviceTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    operation: Schema.String.annotate({
      description: 'Defines how the condition must be evaluated.',
    }),
    value: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'CARD',
          'MOBILE_PHONE',
          'OTHER',
          'PC',
          'TABLET_OR_EREADER',
          'UNKNOWN',
          'WATCH_OR_WRISTBAND',
          'WEARABLE',
        ]),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['operation', 'value'].includes(key)),
  ),
)

export type WalletProviderDeviceType = Schema.Schema.Type<typeof WalletProviderDeviceTypeSchema>

export const TransactionRuleRestrictionsSchema = Schema.StructWithRest(
  Schema.Struct({
    activeNetworkTokens: Schema.optionalKey(
      ActiveNetworkTokensRestrictionSchema.annotate({
        description:
          "The total number of tokens that a card can have across different kinds of digital wallets on the user's phones, watches, or other wearables.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.",
      }),
    ),
    brandVariants: Schema.optionalKey(
      BrandVariantsRestrictionSchema.annotate({
        description:
          'List of card brand variants and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    counterpartyBank: Schema.optionalKey(
      CounterpartyBankRestrictionSchema.annotate({
        description:
          'Contains a list of counterparty financial institutions and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    counterpartyTypes: Schema.optionalKey(
      CounterpartyTypesRestrictionSchema.annotate({
        description:
          'Contains a list of counterparty types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **bankAccount**\n- **card**\n- **transferInstrument**',
      }),
    ),
    countries: Schema.optionalKey(
      CountriesRestrictionSchema.annotate({
        description:
          'List of countries and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    dayOfWeek: Schema.optionalKey(
      DayOfWeekRestrictionSchema.annotate({
        description:
          'List of week days and the operation. Supported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    differentCurrencies: Schema.optionalKey(
      DifferentCurrenciesRestrictionSchema.annotate({
        description:
          'Compares the currency of the payment against the currency of the payment instrument, and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
      }),
    ),
    entryModes: Schema.optionalKey(
      EntryModesRestrictionSchema.annotate({
        description:
          'List of point-of-sale entry modes and the operation..\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    internationalTransaction: Schema.optionalKey(
      InternationalTransactionRestrictionSchema.annotate({
        description:
          'Indicates whether transaction is an international transaction and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
      }),
    ),
    matchingTransactions: Schema.optionalKey(
      MatchingTransactionsRestrictionSchema.annotate({
        description:
          'The number of transactions and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      }),
    ),
    matchingValues: Schema.optionalKey(
      MatchingValuesRestrictionSchema.annotate({
        description:
          'Checks if a user has recently made multiple transfers with the specified values.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **allMatch**.\n\nSupported value inputs:\n- **merchantId** and **acquirerId**\n- **amount** and **currency**\n- **merchantName**.',
      }),
    ),
    mccs: Schema.optionalKey(
      MccsRestrictionSchema.annotate({
        description:
          'List of merchant category codes (MCCs) and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    merchantNames: Schema.optionalKey(
      MerchantNamesRestrictionSchema.annotate({
        description:
          'List of names that will be compared to the merchant name according to the matching type.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    merchants: Schema.optionalKey(
      MerchantsRestrictionSchema.annotate({
        description:
          'List of merchant ID and acquirer ID pairs, and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    processingTypes: Schema.optionalKey(
      ProcessingTypesRestrictionSchema.annotate({
        description:
          'List of processing types and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    riskScores: Schema.optionalKey(
      RiskScoresRestrictionSchema.annotate({
        description:
          'Risk scores provided by specific sources. The same operation applies to all scores.\n\nCurrent sources available: **visa**, **mastercard**\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      }),
    ),
    sameAmountRestriction: Schema.optionalKey(
      SameAmountRestrictionSchema.annotate({
        description:
          'Checks if a user has recently sent the same amount of funds in multiple transfers.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **equals**.',
      }),
    ),
    sameCounterpartyRestriction: Schema.optionalKey(
      SameCounterpartyRestrictionSchema.annotate({
        description:
          'Checks if a user has recently made multiple transfers to the same counterparty.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operations: **equals**.',
      }),
    ),
    sourceAccountTypes: Schema.optionalKey(
      SourceAccountTypesRestrictionSchema.annotate({
        description:
          'Contains a list of source account types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **businessAccount**.',
      }),
    ),
    timeOfDay: Schema.optionalKey(
      TimeOfDayRestrictionSchema.annotate({
        description:
          'A start and end time in a time-only ISO-8601 extended offset format. Supported operations: **equals**, **notEquals**.',
      }),
    ),
    tokenRequestors: Schema.optionalKey(
      TokenRequestorsRestrictionSchema.annotate({
        description:
          'List of token requestor IDs and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
      }),
    ),
    totalAmount: Schema.optionalKey(
      TotalAmountRestrictionSchema.annotate({
        description:
          'The total amount and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      }),
    ),
    walletProviderAccountScore: Schema.optionalKey(
      WalletProviderAccountScoreRestrictionSchema.annotate({
        description:
          'Checks the wallet account score.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      }),
    ),
    walletProviderDeviceScore: Schema.optionalKey(
      WalletProviderDeviceScoreSchema.annotate({
        description:
          'Wallet Provider Device Score and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
      }),
    ),
    walletProviderDeviceType: Schema.optionalKey(
      WalletProviderDeviceTypeSchema.annotate({
        description:
          'Wallet Provider Device Type and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **MOBILE_PHONE**\n- **TABLET_OR_EREADER**\n- **WATCH_OR_WRISTBAND**\n- **WEARABLE**\n\n- **CARD**\n- **PC**\n- **OTHER**\n- **UNKNOWN**\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'activeNetworkTokens',
        'brandVariants',
        'counterpartyBank',
        'counterpartyTypes',
        'countries',
        'dayOfWeek',
        'differentCurrencies',
        'entryModes',
        'internationalTransaction',
        'matchingTransactions',
        'matchingValues',
        'mccs',
        'merchantNames',
        'merchants',
        'processingTypes',
        'riskScores',
        'sameAmountRestriction',
        'sameCounterpartyRestriction',
        'sourceAccountTypes',
        'timeOfDay',
        'tokenRequestors',
        'totalAmount',
        'walletProviderAccountScore',
        'walletProviderDeviceScore',
        'walletProviderDeviceType',
      ].includes(key),
    ),
  ),
)

export type TransactionRuleRestrictions = Schema.Schema.Type<
  typeof TransactionRuleRestrictionsSchema
>

export const TransactionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    aggregationLevel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
      }),
    ),
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Your description for the transaction rule.' }),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
      }),
    ),
    entityKey: TransactionRuleEntityKeySchema.annotate({
      description: 'The type and unique identifier of the resource to which the rule applies.',
    }),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the transaction rule.' }),
    ),
    interval: TransactionRuleIntervalSchema.annotate({
      description:
        'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
    }),
    outcomeType: Schema.optionalKey(
      Schema.Literals(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']).annotate({
        description:
          'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
      }),
    ),
    overridesRule: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
      }),
    ),
    purpose: Schema.optionalKey(
      Schema.Literals(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']).annotate({
        description:
          "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
      }),
    ),
    reference: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'Your reference for the transaction rule.' }),
    requestType: Schema.optionalKey(
      Schema.Literals(['authentication', 'authorization', 'bankTransfer', 'tokenization']).annotate(
        {
          description:
            'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
        },
      ),
    ),
    ruleRestrictions: TransactionRuleRestrictionsSchema.annotate({
      description:
        'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
    }),
    score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description:
          'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
      }),
    ),
    type: Schema.Literals(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']).annotate({
      description:
        'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'aggregationLevel',
        'description',
        'endDate',
        'entityKey',
        'id',
        'interval',
        'outcomeType',
        'overridesRule',
        'purpose',
        'reference',
        'requestType',
        'ruleRestrictions',
        'score',
        'startDate',
        'status',
        'type',
      ].includes(key),
    ),
  ),
)

export type TransactionRule = Schema.Schema.Type<typeof TransactionRuleSchema>

export const TransactionRuleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    aggregationLevel: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
      }),
    ),
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Your description for the transaction rule.' }),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
      }),
    ),
    entityKey: TransactionRuleEntityKeySchema.annotate({
      description: 'The type and unique identifier of the resource to which the rule applies.',
    }),
    interval: TransactionRuleIntervalSchema.annotate({
      description:
        'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
    }),
    outcomeType: Schema.optionalKey(
      Schema.Literals(['enforceSCA', 'hardBlock', 'scoreBased', 'timedBlock']).annotate({
        description:
          'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
      }),
    ),
    overridesRule: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
      }),
    ),
    purpose: Schema.optionalKey(
      Schema.Literals(['compliance', 'fraud', 'internalPolicy', 'policy', 'system']).annotate({
        description:
          "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
      }),
    ),
    reference: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({ description: 'Your reference for the transaction rule.' }),
    requestType: Schema.optionalKey(
      Schema.Literals(['authentication', 'authorization', 'bankTransfer', 'tokenization']).annotate(
        {
          description:
            'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
        },
      ),
    ),
    ruleRestrictions: TransactionRuleRestrictionsSchema.annotate({
      description:
        'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
    }),
    score: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description:
          'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
      }),
    ),
    type: Schema.Literals(['allowList', 'blockList', 'bypass', 'maxUsage', 'velocity']).annotate({
      description:
        'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'aggregationLevel',
        'description',
        'endDate',
        'entityKey',
        'interval',
        'outcomeType',
        'overridesRule',
        'purpose',
        'reference',
        'requestType',
        'ruleRestrictions',
        'score',
        'startDate',
        'status',
        'type',
      ].includes(key),
    ),
  ),
)

export type TransactionRuleInfo = Schema.Schema.Type<typeof TransactionRuleInfoSchema>

export const TransactionRuleResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionRule: Schema.optionalKey(
      TransactionRuleSchema.annotate({ description: 'The transaction rule.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionRule'].includes(key)),
  ),
)

export type TransactionRuleResponse = Schema.Schema.Type<typeof TransactionRuleResponseSchema>

export const TransactionRulesResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    transactionRules: Schema.optionalKey(
      Schema.Array(TransactionRuleSchema).annotate({ description: 'List of transaction rules.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['transactionRules'].includes(key)),
  ),
)

export type TransactionRulesResponse = Schema.Schema.Type<typeof TransactionRulesResponseSchema>

export const USInstantPayoutAddressRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies that you must provide complete street addresses for the party and counterParty for transactions greater than USD 3000.',
      }),
    ),
    type: Schema.Literal('usInstantPayoutAddressRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usInstantPayoutAddressRequirement')))
      .annotate({ description: '**usInstantPayoutAddressRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'type'].includes(key)),
  ),
)

export type USInstantPayoutAddressRequirement = Schema.Schema.Type<
  typeof USInstantPayoutAddressRequirementSchema
>

export const USInternationalAchAddressRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies that you must provide a complete street address for International ACH (IAT) transactions.',
      }),
    ),
    type: Schema.Literal('usInternationalAchAddressRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usInternationalAchAddressRequirement')))
      .annotate({ description: '**usInternationalAchAddressRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'type'].includes(key)),
  ),
)

export type USInternationalAchAddressRequirement = Schema.Schema.Type<
  typeof USInternationalAchAddressRequirementSchema
>

export const USInternationalAchPriorityRequirementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies that transactions deemed to be International ACH (IAT) per OFAC/NACHA rules cannot have fast priority.',
      }),
    ),
    type: Schema.Literal('usInternationalAchPriorityRequirement')
      .pipe(Schema.withDecodingDefault(Effect.succeed('usInternationalAchPriorityRequirement')))
      .annotate({ description: '**usInternationalAchPriorityRequirement**' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'type'].includes(key)),
  ),
)

export type USInternationalAchPriorityRequirement = Schema.Schema.Type<
  typeof USInternationalAchPriorityRequirementSchema
>

export const TransferRouteSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.Literals([
        'bank',
        'card',
        'grants',
        'interest',
        'internal',
        'issuedCard',
        'migration',
        'platformPayment',
        'topUp',
        'upgrade',
      ]).annotate({
        description:
          ' The type of transfer.\n\n Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
      }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.',
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']).annotate({
        description:
          'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Possible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      }),
    ),
    requirements: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = AdditionalBankIdentificationRequirementSchema
            const M1 = Schema.Struct({
              type: Schema.Literal('additionalBankIdentificationRequirement'),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AddressRequirementSchema
            const M1 = Schema.Struct({ type: Schema.Literal('addressRequirement') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AmountMinMaxRequirementSchema
            const M1 = Schema.Struct({ type: Schema.Literal('amountMinMaxRequirement') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = AmountNonZeroDecimalsRequirementSchema
            const M1 = Schema.Struct({ type: Schema.Literal('amountNonZeroDecimalsRequirement') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = BankAccountIdentificationTypeRequirementSchema
            const M1 = Schema.Struct({
              type: Schema.Literal('bankAccountIdentificationTypeRequirement'),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = IbanAccountIdentificationRequirementSchema
            const M1 = Schema.Struct({
              type: Schema.Literal('ibanAccountIdentificationRequirement'),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = PaymentInstrumentRequirementSchema
            const M1 = Schema.Struct({ type: Schema.Literal('paymentInstrumentRequirement') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = USInstantPayoutAddressRequirementSchema
            const M1 = Schema.Struct({ type: Schema.Literal('usInstantPayoutAddressRequirement') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = USInternationalAchAddressRequirementSchema
            const M1 = Schema.Struct({
              type: Schema.Literal('usInternationalAchAddressRequirement'),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = USInternationalAchPriorityRequirementSchema
            const M1 = Schema.Struct({
              type: Schema.Literal('usInternationalAchPriorityRequirement'),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'A set of rules defined by clearing houses and banking partners. Your transfer request must adhere to these rules to ensure successful initiation of transfer. Based on the priority, one or more requirements may be returned. Each requirement is defined with a `type` and `description`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['category', 'country', 'currency', 'priority', 'requirements'].includes(key),
    ),
  ),
)

export type TransferRoute = Schema.Schema.Type<typeof TransferRouteSchema>

export const TransferRouteRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    balanceAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\nRequired if `counterparty` is **transferInstrumentId**.',
      }),
    ),
    balancePlatform: Schema.String.annotate({
      description:
        'The unique identifier assigned to the balance platform associated with the account holder.',
    }),
    category: Schema.Literal('bank').annotate({
      description:
        ' The type of transfer. Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
    }),
    counterparty: Schema.optionalKey(
      CounterpartySchema.annotate({
        description:
          'The recipient of the funds transfer. A bank account or a transfer instrument.',
      }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.\n > Either `counterparty` or `country` field must be provided in a transfer route request.',
      }),
    ),
    currency: Schema.String.annotate({
      description:
        'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
    }),
    priorities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      ).annotate({
        description:
          'The list of priorities for the bank transfer. Priorities set the speed at which the transfer is sent and the fees that you have to pay. Multiple values can be provided.\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balanceAccountId',
        'balancePlatform',
        'category',
        'counterparty',
        'country',
        'currency',
        'priorities',
      ].includes(key),
    ),
  ),
)

export type TransferRouteRequest = Schema.Schema.Type<typeof TransferRouteRequestSchema>

export const TransferRouteResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    transferRoutes: Schema.optionalKey(
      Schema.Array(TransferRouteSchema).annotate({
        description:
          'List of available priorities for a transfer, along with requirements. Use this information to initiate a transfer.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['transferRoutes'].includes(key))),
)

export type TransferRouteResponse = Schema.Schema.Type<typeof TransferRouteResponseSchema>

export const UpdateNetworkTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literals(['active', 'suspended', 'closed']).annotate({
        description:
          'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type UpdateNetworkTokenRequest = Schema.Schema.Type<typeof UpdateNetworkTokenRequestSchema>

export const UpdatePaymentInstrumentSchema = Schema.StructWithRest(
  Schema.Struct({
    additionalBankAccountIdentifications: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = IbanAccountIdentificationSchema
            const M1 = Schema.Struct({ type: Schema.Literal('iban') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
        jsonSchemaDeprecated: true,
      }),
    ),
    balanceAccountId: Schema.String.annotate({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
    bankAccount: Schema.optionalKey(
      BankAccountDetailsSchema.annotate({
        description:
          'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
      }),
    ),
    card: Schema.optionalKey(
      CardSchema.annotate({
        description:
          'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ).annotate({
        description: 'Your description for the payment instrument, maximum 300 characters.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of the payment instrument.' }),
    issuingCountryCode: Schema.String.annotate({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
    paymentInstrumentGroupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ).annotate({
        description: 'Your reference for the payment instrument, maximum 150 characters.',
      }),
    ),
    replacedById: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument that replaced this payment instrument.',
      }),
    ),
    replacementOfId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'closed', 'inactive', 'suspended']).annotate({
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
      }),
    ),
    statusComment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
      }),
    ),
    statusReason: Schema.optionalKey(
      Schema.Literals([
        'accountClosure',
        'damaged',
        'endOfLife',
        'expired',
        'lost',
        'other',
        'stolen',
        'suspectedFraud',
        'transactionRule',
      ]).annotate({
        description:
          'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
      }),
    ),
    type: Schema.Literals(['bankAccount', 'card']).annotate({
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additionalBankAccountIdentifications',
        'balanceAccountId',
        'bankAccount',
        'card',
        'description',
        'id',
        'issuingCountryCode',
        'paymentInstrumentGroupId',
        'reference',
        'replacedById',
        'replacementOfId',
        'status',
        'statusComment',
        'statusReason',
        'type',
      ].includes(key),
    ),
  ),
)

export type UpdatePaymentInstrument = Schema.Schema.Type<typeof UpdatePaymentInstrumentSchema>

export const UpdateSweepConfigurationV2Schema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.optionalKey(
      Schema.Literals(['bank', 'internal', 'platformPayment']).annotate({
        description:
          'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
      }),
    ),
    counterparty: Schema.optionalKey(
      SweepCounterpartySchema.annotate({
        description:
          'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier of the sweep.',
        readOnly: true,
      }),
    ),
    priorities: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire']),
      ).annotate({
        description:
          'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
      }),
    ),
    reason: Schema.optionalKey(
      Schema.Literals([
        'accountHierarchyNotActive',
        'amountLimitExceeded',
        'approved',
        'counterpartyAccountBlocked',
        'counterpartyAccountClosed',
        'counterpartyAccountNotFound',
        'counterpartyAddressRequired',
        'counterpartyBankTimedOut',
        'counterpartyBankUnavailable',
        'directDebitNotSupported',
        'error',
        'notEnoughBalance',
        'refusedByCounterpartyBank',
        'routeNotFound',
        'transferInstrumentDoesNotExist',
        'unknown',
      ]).annotate({ description: 'The reason for disabling the sweep.', readOnly: true }),
    ),
    reasonDetail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The human readable reason for disabling the sweep.',
        readOnly: true,
      }),
    ),
    reference: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({ description: 'Your reference for the sweep configuration.' }),
    ),
    referenceForBeneficiary: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description:
          'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      }),
    ),
    schedule: Schema.optionalKey(
      SweepScheduleSchema.annotate({
        description:
          'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description:
          'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
      }),
    ),
    sweepAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    targetAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
      }),
    ),
    triggerAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
      }),
    ),
    type: Schema.Literals(['pull', 'push'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('push')))
      .annotate({
        description:
          'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'category',
        'counterparty',
        'currency',
        'description',
        'id',
        'priorities',
        'reason',
        'reasonDetail',
        'reference',
        'referenceForBeneficiary',
        'schedule',
        'status',
        'sweepAmount',
        'targetAmount',
        'triggerAmount',
        'type',
      ].includes(key),
    ),
  ),
)

export type UpdateSweepConfigurationV2 = Schema.Schema.Type<typeof UpdateSweepConfigurationV2Schema>

export const AmountDTOSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
})

export type AmountDTO = Schema.Schema.Type<typeof AmountDTOSchema>

export const AmountUpdateSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
      }),
  ),
})

export type AmountUpdate = Schema.Schema.Type<typeof AmountUpdateSchema>

export const ScaEntityTypeSchema = Schema.Literals([
  'accountHolder',
  'legalEntity',
  'paymentInstrument',
])

export type ScaEntityType = Schema.Schema.Type<typeof ScaEntityTypeSchema>

export const AssociationStatusSchema = Schema.Literals(['pendingApproval', 'active'])

export type AssociationStatus = Schema.Schema.Type<typeof AssociationStatusSchema>

export const ApproveAssociationRequestSchema = Schema.Struct({
  entityId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.annotate({
    description:
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    jsonSchemaExamples: ['accountHolder'],
  }),
  scaDeviceIds: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 30, {
        expected: 'a string of 30 characters',
      }),
    ),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(5))
    .annotate({
      description: 'List of device ids associated to the entity that will be approved.',
    }),
  status: AssociationStatusSchema.annotate({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    jsonSchemaExamples: ['active'],
  }),
})

export type ApproveAssociationRequest = Schema.Schema.Type<typeof ApproveAssociationRequestSchema>

export const AssociationSchema = Schema.Struct({
  entityId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.annotate({
    description:
      'The type of entity you are associating the device with. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    jsonSchemaExamples: ['accountHolder'],
  }),
  scaDeviceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 30, {
      expected: 'a string of 30 characters',
    }),
  ).annotate({
    description: 'The unique identifier for the SCA device.',
    jsonSchemaExamples: ['BSDR11111111111A1AAA1AAAAA1AA1'],
  }),
  status: AssociationStatusSchema.annotate({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    jsonSchemaExamples: ['pendingApproval'],
  }),
})

export type Association = Schema.Schema.Type<typeof AssociationSchema>

export const ApproveAssociationResponseSchema = Schema.Struct({
  scaAssociations: Schema.Array(AssociationSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The list of associations.' }),
})

export type ApproveAssociationResponse = Schema.Schema.Type<typeof ApproveAssociationResponseSchema>

export const ApproveTransferLimitRequestSchema = Schema.Struct({
  transferLimitIds: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isMaxLength(2147483647))
    .annotate({
      description:
        'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
    }),
})

export type ApproveTransferLimitRequest = Schema.Schema.Type<
  typeof ApproveTransferLimitRequestSchema
>

export const ScaDeviceTypeSchema = Schema.Literals(['browser', 'ios', 'android'])

export type ScaDeviceType = Schema.Schema.Type<typeof ScaDeviceTypeSchema>

export const AssociationListingSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the association was created.' }),
  entityId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.annotate({
    description:
      'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    jsonSchemaExamples: ['accountHolder'],
  }),
  scaDeviceId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 30, {
      expected: 'a string of 30 characters',
    }),
  ).annotate({
    description: 'The unique identifier of the SCA device.',
    jsonSchemaExamples: ['BSDR11111111111A1AAA1AAAAA1AA1'],
  }),
  scaDeviceName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The human-readable name for the SCA device that was registered.' }),
  ),
  scaDeviceType: ScaDeviceTypeSchema.annotate({
    description: 'The type of the device.',
    jsonSchemaExamples: ['browser'],
  }),
  status: AssociationStatusSchema.annotate({
    description:
      'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
    jsonSchemaExamples: ['pendingApproval'],
  }),
})

export type AssociationListing = Schema.Schema.Type<typeof AssociationListingSchema>

export const AuthorisedCardUsersSchema = Schema.Struct({
  legalEntityIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
    }),
  ),
})

export type AuthorisedCardUsers = Schema.Schema.Type<typeof AuthorisedCardUsersSchema>

export const ScheduledPayoutFrequencySchema = Schema.String

export type ScheduledPayoutFrequency = Schema.Schema.Type<typeof ScheduledPayoutFrequencySchema>

export const BalanceAccountConfigurationSchema = Schema.Struct({
  balanceAccountId: Schema.String.annotate({
    description:
      'The unique identifier of the balance account to which you apply the payout schedule.',
  }),
  balancePlatformPayoutScheduleId: Schema.String.annotate({
    description:
      'The unique identifier of the balance platform payout schedule that is applied to the balance account.',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time when the payout schedule was created.' }),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Specifies whether the payout schedule is active.' }),
  ),
  frequency: Schema.optionalKey(
    ScheduledPayoutFrequencySchema.annotate({
      description:
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
    }),
  ),
  frequencyValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the payout schedule for the balance account.',
    }),
  ),
  maxPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      }),
  ),
  minPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Your reference for the payout schedule. This reference does not appear on statements of payouts initiated by the payout schedule.',
    }),
  ),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the payout and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    }),
  ),
  retainedAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      }),
  ),
  salesDayClosingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      jsonSchemaDeprecated: true,
    }),
  ),
  transferInstrumentId: Schema.String.annotate({
    description:
      'The unique identifier of the transfer instrument to which the funds are paid out.',
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the payout schedule was updated.' }),
  ),
})

export type BalanceAccountConfiguration = Schema.Schema.Type<
  typeof BalanceAccountConfigurationSchema
>

export const BalanceAccountConfigurationRequestSchema = Schema.Struct({
  balancePlatformPayoutScheduleId: Schema.String.annotate({
    description:
      'The unique identifier of the payout schedule that is applied to the balance account.',
  }),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Literals(['daily', 'weekly', 'weekdays', 'monthly']).annotate({
      description:
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
    }),
  ),
  frequencyValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    }),
  ),
  maxPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      }),
  ),
  minPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
      }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant reference that will be shown only in the schedule.',
    }),
  ),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    }),
  ),
  retainedAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      }),
  ),
  salesDayClosingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      jsonSchemaDeprecated: true,
    }),
  ),
  transferInstrumentId: Schema.String.annotate({
    description:
      'The unique identifier of the transfer instrument to which the funds are paid out.',
  }),
})

export type BalanceAccountConfigurationRequest = Schema.Schema.Type<
  typeof BalanceAccountConfigurationRequestSchema
>

export const BalanceAccountConfigurationUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Literals(['daily', 'weekly', 'weekdays', 'monthly']).annotate({
      description:
        'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
    }),
  ),
  frequencyValue: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
      description:
        'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
    }),
  ),
  maxPayoutAmount: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    }),
  ),
  minPayoutAmount: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The merchant reference that will be shown only in the schedule.',
    }),
  ),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
    }),
  ),
  retainedAmount: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    }),
  ),
  salesDayClosingTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
      jsonSchemaDeprecated: true,
    }),
  ),
  transferInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the transfer instrument to which the funds are paid out.',
    }),
  ),
})

export type BalanceAccountConfigurationUpdate = Schema.Schema.Type<
  typeof BalanceAccountConfigurationUpdateSchema
>

export const BalanceAccountConfigurationsSchema = Schema.Struct({
  balanceAccountPayoutSchedules: Schema.Array(BalanceAccountConfigurationSchema).annotate({
    description: 'Contains a list of the Balance Account payout schedules.',
  }),
  link: LinkSchema.annotate({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
})

export type BalanceAccountConfigurations = Schema.Schema.Type<
  typeof BalanceAccountConfigurationsSchema
>

export const BalancePlatformConfigurationSchema = Schema.Struct({
  automaticApplication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether this payout schedule is automatically applied to new balance accounts.',
    }),
  ),
  balancePlatformId: Schema.String.annotate({
    description: 'The balance platform to which the payout schedule applies.',
  }),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country to which the payout schedule applies.',
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date when the payout schedule was created.' }),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for the payout schedule.',
    }),
  ),
  defaultDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default description for payouts initiated by this payout schedule.',
    }),
  ),
  defaultFrequency: Schema.optionalKey(
    ScheduledPayoutFrequencySchema.annotate({
      description: 'The default frequency of payouts initiated by this payout schedule.',
    }),
  ),
  defaultFrequencyValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The default value for date of the month or day of the week when payouts are initiated. Allowed only if `defaultFrequency` is **monthly** or **weekly**.\n\nPossible values if `defaultFrequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `defaultFrequency` is **weekly**: **[1 - 5]**.',
    }),
  ),
  defaultReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Your internal default reference for the payout schedule.When the payout schedule is applied to a balance account, this reference is also used for that payout schedule.',
    }),
  ),
  defaultReferenceForBeneficiary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default reference for beneficiary for payouts initiated by this payout schedule.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the payout schedule is enabled immediately after it is created.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the payout schedule for your balance platform.',
    }),
  ),
  maxPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**, which means that there is no maximum limit.',
      }),
  ),
  minPayoutAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**.',
      }),
  ),
  payoutScheduleDescription: Schema.String.annotate({
    description:
      "The type of payout schedule. This type indicates how fast funds are paid out to your user.\n\nPossible values:\n- **Standard**: The funds arrive in your user's transfer instrument two days after the funds are settled.\n- **Accelerated**: The funds arrive to your user's transfer instrument the day after the funds are settled.",
  }),
  retainedAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds that must remain available in a balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
      }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the payout schedule was updated.' }),
  ),
  userSettlementDelay: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The default [settlement delay](https://docs.adyen.com/platforms/settle-funds/#settlement-delay) for this payout schedule.',
  }),
  userSettlementTime: Schema.String.annotate({
    description:
      "The time when the payout funds are settled in your user's transfer instrument. For example, 11:30:00.",
  }),
  userSettlementTimeZone: Schema.String.annotate({
    description: 'The timezone of the `userSettlementTime`.',
  }),
})

export type BalancePlatformConfiguration = Schema.Schema.Type<
  typeof BalancePlatformConfigurationSchema
>

export const BalancePlatformConfigurationsSchema = Schema.Struct({
  balancePlatformPayoutSchedules: Schema.Array(BalancePlatformConfigurationSchema).annotate({
    description: 'Contains a list of the payout schedules configured in your balance platform.',
  }),
})

export type BalancePlatformConfigurations = Schema.Schema.Type<
  typeof BalancePlatformConfigurationsSchema
>

export const SettingStatusSchema = Schema.String

export type SettingStatus = Schema.Schema.Type<typeof SettingStatusSchema>

export const TargetSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
  }),
  type: Schema.Literals(['balanceAccount', 'accountHolder', 'balancePlatform']).annotate({
    description:
      'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
  }),
})

export type Target = Schema.Schema.Type<typeof TargetSchema>

export const SettingTypeSchema = Schema.Literal('balance')

export type SettingType = Schema.Schema.Type<typeof SettingTypeSchema>

export const WebhookSettingSchema = Schema.Struct({
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
  }),
  id: Schema.String.annotate({ description: 'The unique identifier of the webhook setting.' }),
  status: SettingStatusSchema.annotate({
    description:
      'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  }),
  target: TargetSchema.annotate({
    description: 'The resource about whose balance change you want to get notified.',
  }),
  type: SettingTypeSchema.annotate({ description: 'The type of the webhook setting.' }),
})

export type WebhookSetting = Schema.Schema.Type<typeof WebhookSettingSchema>

export const ConditionSchema = Schema.Struct({
  balanceType: Schema.Literals(['balance', 'available', 'pending', 'reserved']).annotate({
    description:
      'Define the type of balance about which you want to get notified. Possible values:\n\n* **available**: the balance available for use.\n\n* **balance**: the sum of transactions that have already been settled.\n\n* **pending**: the sum of transactions that will be settled in the future.\n\n* **reserved**: the balance currently held in reserve.',
  }),
  conditionType: Schema.Literals([
    'greaterThan',
    'greaterThanOrEqual',
    'lessThan',
    'lessThanOrEqual',
  ]).annotate({
    description:
      'Define when you want to get notified about a balance change. Possible values:\n\n* **greaterThan**: the balance in the account(s) exceeds the specified `value`.\n\n* **greaterThanOrEqual**: the balance in the account(s) reaches or exceeds the specified `value`.\n\n* **lessThan**: the balance in the account(s) drops below the specified `value`.\n\n* **lessThanOrEqual**: the balance in the account(s) reaches to drops below the specified `value`.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The value limit in the specified balance type and currency, in minor units.',
    }),
})

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const BalanceWebhookSettingSchema = (() => {
  const M0 = WebhookSettingSchema
  const M1 = Schema.Struct({
    conditions: Schema.optionalKey(
      Schema.Array(ConditionSchema).annotate({
        description:
          'The list of settings and criteria for triggering the [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BalanceWebhookSetting = Schema.Schema.Type<typeof BalanceWebhookSettingSchema>

export const BalanceWebhookSettingInfoSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(ConditionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(20))
      .annotate({
        description:
          'The array of conditions a balance change must meet for Adyen to send the webhook.',
      }),
  ),
  currency: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description:
      'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  }),
  target: TargetSchema.annotate({
    description:
      'The type and ID of the resource about whose balance changes you want to be notified.',
  }),
  type: Schema.Literal('balance').annotate({
    description: 'The type of the webhook you are configuring. Set to **balance**.',
  }),
})

export type BalanceWebhookSettingInfo = Schema.Schema.Type<typeof BalanceWebhookSettingInfoSchema>

export const TargetUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['balanceAccount', 'accountHolder', 'balancePlatform']).annotate({
      description:
        'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
    }),
  ),
})

export type TargetUpdate = Schema.Schema.Type<typeof TargetUpdateSchema>

export const BalanceWebhookSettingInfoUpdateSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(ConditionSchema).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
    ).annotate({
      description:
        'The array of conditions a balance change must meet for Adyen to send the webhook.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
    }),
  ),
  target: Schema.optionalKey(
    TargetUpdateSchema.annotate({
      description:
        'The type and ID of the resource about whose balance changes you want to be notified.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('balance').annotate({
      description: 'The type of the webhook you are configuring. Set to **balance**.',
    }),
  ),
})

export type BalanceWebhookSettingInfoUpdate = Schema.Schema.Type<
  typeof BalanceWebhookSettingInfoUpdateSchema
>

export const BeginScaDeviceRegistrationRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
  }),
  sdkOutput: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
  }),
})

export type BeginScaDeviceRegistrationRequest = Schema.Schema.Type<
  typeof BeginScaDeviceRegistrationRequestSchema
>

export const ScaDeviceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the SCA device you are registering.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
  }),
  type: ScaDeviceTypeSchema.annotate({
    description:
      'Type of device registered. \n\nPossible values: **ios**, **android**, **browser**. ',
  }),
}).annotate({
  description:
    'A resource that contains information about a device, including its unique ID, name, and type.',
})

export type ScaDevice = Schema.Schema.Type<typeof ScaDeviceSchema>

export const BeginScaDeviceRegistrationResponseSchema = Schema.Struct({
  scaDevice: Schema.optionalKey(ScaDeviceSchema),
  sdkInput: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20000, {
        expected: 'a string of at most 20000 characters',
      }),
    ).annotate({
      description:
        'A string that you must pass to the authentication SDK to continue with the registration process.',
    }),
  ),
})

export type BeginScaDeviceRegistrationResponse = Schema.Schema.Type<
  typeof BeginScaDeviceRegistrationResponseSchema
>

export const TopUpCounterpartySchema = Schema.Struct({
  transferInstrumentId: Schema.String.annotate({
    description:
      'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) that is funding the top-up. ',
  }),
})

export type TopUpCounterparty = Schema.Schema.Type<typeof TopUpCounterpartySchema>

export const TopUpAmountSchema = Schema.Struct({
  fixed: Schema.optionalKey(
    AmountDTOSchema.annotate({
      description: 'The fixed amount with which you want to top up the balance account.',
    }),
  ),
  target: Schema.optionalKey(
    AmountDTOSchema.annotate({
      description: 'The target balance for the balance account that the top-up must achieve.',
    }),
  ),
})

export type TopUpAmount = Schema.Schema.Type<typeof TopUpAmountSchema>

export const ScheduleTypeSchema = Schema.Literals(['weekdays', 'weekly', 'monthly'])

export type ScheduleType = Schema.Schema.Type<typeof ScheduleTypeSchema>

export const ScheduleSchema = Schema.Struct({
  type: ScheduleTypeSchema.annotate({
    description:
      'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
  }),
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const TriggerSchema = Schema.Struct({
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description:
        'Contains the details about the schedule that determines when the top up is executed.',
    }),
  ),
  threshold: AmountDTOSchema.annotate({
    description:
      'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
  }),
})

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const CreateRecurringTopUpSchema = Schema.Struct({
  counterparty: TopUpCounterpartySchema.annotate({
    description: 'The details about the counterparty that is funding the top-up. ',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description:
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
  }),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    }),
  ),
  topUpAmount: TopUpAmountSchema.annotate({
    description:
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  }),
  trigger: TriggerSchema.annotate({
    description:
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  }),
})

export type CreateRecurringTopUp = Schema.Schema.Type<typeof CreateRecurringTopUpSchema>

export const ScaExemptionSchema = Schema.Literals([
  'setByPlatform',
  'initialLimit',
  'lowerLimit',
  'notRegulated',
  'alreadyPerformed',
]).annotate({
  description:
    "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
})

export type ScaExemption = Schema.Schema.Type<typeof ScaExemptionSchema>

export const CreateScaInformationSchema = Schema.Struct({
  exemption: Schema.optionalKey(
    ScaExemptionSchema.annotate({
      description:
        "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
    }),
  ),
  scaOnApproval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to initiate Strong Customer Authentication (SCA) later, during approval, or immediately after you submit this request. Possible values:\n* **true**: you can initiate SCA later, during approval, for all pending transfer limits.\n* **false** (default): you initiate SCA immediately after submitting the transfer limit request.',
    }),
  ),
})

export type CreateScaInformation = Schema.Schema.Type<typeof CreateScaInformationSchema>

export const ScopeSchema = Schema.Literals(['perDay', 'perTransaction']).annotate({
  description:
    'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
})

export type Scope = Schema.Schema.Type<typeof ScopeSchema>

export const TransferTypeSchema = Schema.Literals(['instant', 'all']).annotate({
  description:
    'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
})

export type TransferType = Schema.Schema.Type<typeof TransferTypeSchema>

export const CreateTransferLimitRequestSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
  }),
  endsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your reference for the transfer limit.' }),
  ),
  scaInformation: Schema.optionalKey(
    CreateScaInformationSchema.annotate({
      description: 'Information for the Strong Customer Authentication (SCA)',
    }),
  ),
  scope: ScopeSchema.annotate({
    description:
      'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  }),
  startsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
    }),
  ),
  transferType: TransferTypeSchema.annotate({
    description:
      'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  }),
})

export type CreateTransferLimitRequest = Schema.Schema.Type<typeof CreateTransferLimitRequestSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const ExecutionResultSchema = Schema.Literals(['failed', 'succeeded', 'skipped'])

export type ExecutionResult = Schema.Schema.Type<typeof ExecutionResultSchema>

export const FinishScaDeviceRegistrationRequestSchema = Schema.Struct({
  sdkOutput: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
  }),
})

export type FinishScaDeviceRegistrationRequest = Schema.Schema.Type<
  typeof FinishScaDeviceRegistrationRequestSchema
>

export const FinishScaDeviceRegistrationResponseSchema = Schema.Struct({
  scaDevice: Schema.optionalKey(ScaDeviceSchema),
})

export type FinishScaDeviceRegistrationResponse = Schema.Schema.Type<
  typeof FinishScaDeviceRegistrationResponseSchema
>

export const LimitStatusSchema = Schema.Literals([
  'active',
  'inactive',
  'pendingSCA',
  'scheduled',
]).annotate({
  description:
    'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
})

export type LimitStatus = Schema.Schema.Type<typeof LimitStatusSchema>

export const ListAssociationsResponseSchema = Schema.Struct({
  _links: LinkSchema.annotate({
    description: 'A list of hyperlinks to resources related to this response.',
  }),
  data: Schema.Array(AssociationListingSchema).annotate({
    description: 'Contains a list of associations and their corresponding details.',
  }),
  itemsTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of items available.',
    jsonSchemaExamples: [1],
  }),
  pagesTotal: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of pages available.',
    jsonSchemaExamples: [1],
  }),
})

export type ListAssociationsResponse = Schema.Schema.Type<typeof ListAssociationsResponseSchema>

export const MandatePartyIdentificationSchema = Schema.Struct({
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full name of the entity that owns the bank account.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.',
    }),
  ),
})

export type MandatePartyIdentification = Schema.Schema.Type<typeof MandatePartyIdentificationSchema>

export const MandateAccountIdentificationSchema = Schema.Struct({ type: Schema.String })

export type MandateAccountIdentification = Schema.Schema.Type<
  typeof MandateAccountIdentificationSchema
>

export const MandateBankAccountSchema = Schema.Struct({
  accountHolder: MandatePartyIdentificationSchema.annotate({
    description: 'Contains information about the owner of the counterparty bank account.',
  }),
  accountIdentification: MandateAccountIdentificationSchema.annotate({
    description:
      'Contains the bank account details of the counterparty. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
  }),
})

export type MandateBankAccount = Schema.Schema.Type<typeof MandateBankAccountSchema>

export const MandateStatusSchema = Schema.Literals(['pending', 'approved', 'cancelled'])

export type MandateStatus = Schema.Schema.Type<typeof MandateStatusSchema>

export const MandateTypeSchema = Schema.Literal('bacs')

export type MandateType = Schema.Schema.Type<typeof MandateTypeSchema>

export const MandateSchema = Schema.Struct({
  balanceAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the balance account linked to the payment instrument.',
    }),
  ),
  counterparty: Schema.optionalKey(
    MandateBankAccountSchema.annotate({
      description: 'Contains information to identify the counterparty.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the mandate was created.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the mandate.' }),
  ),
  paymentInstrumentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the payment instrument linked to the mandate.',
    }),
  ),
  status: Schema.optionalKey(
    MandateStatusSchema.annotate({
      description:
        'The status of the mandate.\n\nPossible values: **pending**, **approved**, **cancelled**.',
    }),
  ),
  type: Schema.optionalKey(
    MandateTypeSchema.annotate({ description: 'The type of mandate. Possible value: **bacs**.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date when the mandate was updated.' }),
  ),
})

export type Mandate = Schema.Schema.Type<typeof MandateSchema>

export const ListMandatesResponseSchema = Schema.Struct({
  link: LinkSchema.annotate({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
  mandates: Schema.Array(MandateSchema).annotate({
    description: 'Contains a list of the mandates.',
  }),
})

export type ListMandatesResponse = Schema.Schema.Type<typeof ListMandatesResponseSchema>

export const MandateUpdateSchema = Schema.Struct({
  paymentInstrumentId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of the payment instrument linked to the mandate.',
    }),
  ),
})

export type MandateUpdate = Schema.Schema.Type<typeof MandateUpdateSchema>

export const PayoutScheduleExecutionDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable reason for why execution was not successful if applicable.',
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason Code for why execution was not successful if applicable.',
    }),
  ),
  transferId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the transfer from executing the payout.' }),
  ),
})

export type PayoutScheduleExecutionDetails = Schema.Schema.Type<
  typeof PayoutScheduleExecutionDetailsSchema
>

export const PayoutScheduleExecutionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the payout execution.' }),
  ),
  result: Schema.optionalKey(
    ExecutionResultSchema.annotate({
      description:
        'The status of the payout execution.\n\nPossible values:\n- **succeeded**: The payout was sent successfully.\n- **failed**: The payout could not be sent because an error occurred.\n- **skipped**: The payout was not triggered as expected.',
    }),
  ),
  resultDetails: Schema.optionalKey(
    PayoutScheduleExecutionDetailsSchema.annotate({
      description: 'Contains information about the result of the payout execution.',
    }),
  ),
  triggeredAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the payout execution was initiated.' }),
  ),
})

export type PayoutScheduleExecution = Schema.Schema.Type<typeof PayoutScheduleExecutionSchema>

export const PayoutScheduleExecutionsSchema = Schema.Struct({
  payoutScheduleExecutions: Schema.Array(PayoutScheduleExecutionSchema).annotate({
    description: 'Contains a list of executions of the payout schedule.',
  }),
})

export type PayoutScheduleExecutions = Schema.Schema.Type<typeof PayoutScheduleExecutionsSchema>

export const PayoutSweepExecutionDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable reason for why the sweep execution was not successful, if applicable.',
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason code for why the sweep execution was not successful, if applicable.',
    }),
  ),
  sweepConfigurationDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the sweep configuration was disabled.',
    }),
  ),
  transferId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the transfer created by the sweep execution, if applicable.',
    }),
  ),
})

export type PayoutSweepExecutionDetails = Schema.Schema.Type<
  typeof PayoutSweepExecutionDetailsSchema
>

export const PayoutSweepExecutionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the sweep execution.' }),
  ),
  result: Schema.optionalKey(
    ExecutionResultSchema.annotate({
      description:
        'The outcome of the sweep execution.\n\nPossible results:\n- **succeeded**: The sweep payout was completed successfully.\n- **failed**: The sweep payout was not completed due to an error.\n- **skipped**: The sweep payout was not triggered as expected.',
    }),
  ),
  resultDetails: Schema.optionalKey(
    PayoutSweepExecutionDetailsSchema.annotate({
      description: 'Details about the outcome of the sweep execution.',
    }),
  ),
  triggeredAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the execution was triggered.' }),
  ),
})

export type PayoutSweepExecution = Schema.Schema.Type<typeof PayoutSweepExecutionSchema>

export const PayoutSweepExecutionsSchema = Schema.Struct({
  link: LinkSchema.annotate({
    description: 'Contains links to the next and previous page whenever applicable.',
  }),
  sweepExecutions: Schema.Array(PayoutSweepExecutionSchema).annotate({
    description: 'Contains a list of executions of the sweep configuration.',
  }),
})

export type PayoutSweepExecutions = Schema.Schema.Type<typeof PayoutSweepExecutionsSchema>

export const RecurringTopUpSchema = Schema.Struct({
  counterparty: TopUpCounterpartySchema.annotate({
    description: 'The details about the counterparty that is funding the top-up. ',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description:
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier of the top up.',
    readOnly: true,
  }),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    }),
  ),
  topUpAmount: TopUpAmountSchema.annotate({
    description:
      'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  }),
  trigger: TriggerSchema.annotate({
    description:
      'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  }),
})

export type RecurringTopUp = Schema.Schema.Type<typeof RecurringTopUpSchema>

export const TopUpAmountUpdateSchema = Schema.Struct({
  fixed: Schema.optionalKey(
    Schema.Union([AmountUpdateSchema, Schema.Null]).annotate({
      description: 'The fixed amount with which you want to top up the balance account.',
    }),
  ),
  target: Schema.optionalKey(
    Schema.Union([AmountUpdateSchema, Schema.Null]).annotate({
      description: 'The target balance for the balance account that the top-up must achieve.',
    }),
  ),
})

export type TopUpAmountUpdate = Schema.Schema.Type<typeof TopUpAmountUpdateSchema>

export const ScheduleUpdateSchema = Schema.Struct({
  type: Schema.optionalKey(
    ScheduleTypeSchema.annotate({
      description:
        'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
    }),
  ),
})

export type ScheduleUpdate = Schema.Schema.Type<typeof ScheduleUpdateSchema>

export const TriggerUpdateSchema = Schema.Struct({
  schedule: Schema.optionalKey(
    Schema.Union([ScheduleUpdateSchema, Schema.Null]).annotate({
      description:
        'Contains the details about the schedule that determines when the top up is executed.',
    }),
  ),
  threshold: Schema.optionalKey(
    AmountUpdateSchema.annotate({
      description:
        'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
    }),
  ),
})

export type TriggerUpdate = Schema.Schema.Type<typeof TriggerUpdateSchema>

export const RecurringTopUpUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    }),
  ),
  referenceForBeneficiary: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ),
    ).annotate({
      description:
        ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['active', 'inactive'])).annotate({
      description:
        'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
    }),
  ),
  topUpAmount: Schema.optionalKey(
    TopUpAmountUpdateSchema.annotate({
      description:
        'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
    }),
  ),
  trigger: Schema.optionalKey(
    TriggerUpdateSchema.annotate({
      description:
        'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
    }),
  ),
})

export type RecurringTopUpUpdate = Schema.Schema.Type<typeof RecurringTopUpUpdateSchema>

export const RecurringTopUpsResultSchema = Schema.Struct({
  link: LinkSchema,
  recurringTopUps: Schema.Array(RecurringTopUpSchema),
})

export type RecurringTopUpsResult = Schema.Schema.Type<typeof RecurringTopUpsResultSchema>

export const RemoveAssociationRequestSchema = Schema.Struct({
  entityId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The unique identifier of the entity.' }),
  entityType: ScaEntityTypeSchema.annotate({
    description:
      'The type of the entity.  \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    jsonSchemaExamples: ['accountHolder'],
  }),
  scaDeviceIds: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 30, {
        expected: 'a string of 30 characters',
      }),
    ),
  )
    .check(Schema.isMinLength(0), Schema.isMaxLength(5))
    .annotate({
      description: 'A list of device ids associated with the entity that should be removed.',
    }),
})

export type RemoveAssociationRequest = Schema.Schema.Type<typeof RemoveAssociationRequestSchema>

export const ScaEntitySchema = Schema.Struct({
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'The unique identifier of the entity.',
    jsonSchemaExamples: ['AH9999Z99Z999999ZZZZ9999Z'],
  }),
  type: ScaEntityTypeSchema.annotate({
    description:
      'The type of the entity that you are associating with the SCA device. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
    jsonSchemaExamples: ['accountHolder'],
  }),
})

export type ScaEntity = Schema.Schema.Type<typeof ScaEntitySchema>

export const ScaStatusSchema = Schema.Literals(['notPerformed', 'pending', 'performed']).annotate({
  description:
    'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
})

export type ScaStatus = Schema.Schema.Type<typeof ScaStatusSchema>

export const ScaInformationSchema = Schema.Struct({
  exemption: Schema.optionalKey(
    ScaExemptionSchema.annotate({
      description:
        "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
    }),
  ),
  status: ScaStatusSchema.annotate({
    description:
      'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
  }),
})

export type ScaInformation = Schema.Schema.Type<typeof ScaInformationSchema>

export const SubmitScaAssociationRequestSchema = Schema.Struct({
  entities: Schema.Array(ScaEntitySchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(5))
    .annotate({ description: 'The list of entities to be associated.' }),
})

export type SubmitScaAssociationRequest = Schema.Schema.Type<
  typeof SubmitScaAssociationRequestSchema
>

export const SubmitScaAssociationResponseSchema = Schema.Struct({
  scaAssociations: Schema.Array(AssociationSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'List of associations created to the entities and their statuses.' }),
})

export type SubmitScaAssociationResponse = Schema.Schema.Type<
  typeof SubmitScaAssociationResponseSchema
>

export const SummarySchema = Schema.Struct({
  legalEntityId: Schema.String.annotate({
    description: 'The unique identifier of the legal entity.',
  }),
  taxYears: Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
    description: 'The tax years for which the legal entity has a tax form.',
  }),
})

export type Summary = Schema.Schema.Type<typeof SummarySchema>

export const TaxFormSummaryResponseSchema = Schema.Struct({
  data: Schema.Array(SummarySchema).annotate({
    description:
      'A list of tax form summaries, where each summary consists of the legal entity and the tax years in which the legal entity has a tax form.',
  }),
})

export type TaxFormSummaryResponse = Schema.Schema.Type<typeof TaxFormSummaryResponseSchema>

export const TransferLimitSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description:
      'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
  }),
  endsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier of the transfer limit.' }),
  limitStatus: LimitStatusSchema.annotate({
    description:
      'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
  }),
  reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Your reference for the transfer limit.' }),
  ),
  scaInformation: Schema.optionalKey(
    ScaInformationSchema.annotate({
      description: 'Information for the Strong Customer Authentication (SCA)',
    }),
  ),
  scope: ScopeSchema.annotate({
    description:
      'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  }),
  startsAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
  }),
  transferType: TransferTypeSchema.annotate({
    description:
      'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  }),
}).annotate({ description: 'The transfer limit configured to regulate outgoing transfers.' })

export type TransferLimit = Schema.Schema.Type<typeof TransferLimitSchema>

export const TransferLimitListResponseSchema = Schema.Struct({
  transferLimits: Schema.Array(TransferLimitSchema).annotate({
    description: 'List of available transfer limits.',
  }),
})

export type TransferLimitListResponse = Schema.Schema.Type<typeof TransferLimitListResponseSchema>

export const UKLocalMandateAccountIdentificationSchema = (() => {
  const M0 = MandateAccountIdentificationSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({
        description: 'The 8-digit bank account number, without separators or whitespace.',
      }),
    ),
    sortCode: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 6, {
          expected: 'a string of 6 characters',
        }),
      ).annotate({
        description:
          'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('ukLocal'))).annotate({
      description: '**ukLocal**',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UKLocalMandateAccountIdentification = Schema.Schema.Type<
  typeof UKLocalMandateAccountIdentificationSchema
>

export const WebhookSettingsSchema = Schema.Struct({
  webhookSettings: Schema.optionalKey(
    Schema.Array(WebhookSettingSchema).annotate({ description: 'The list of webhook settings.' }),
  ),
})

export type WebhookSettings = Schema.Schema.Type<typeof WebhookSettingsSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const ClientKeySecurityScheme = { type: 'apiKey', name: 'clientKey', in: 'query' }

export const DeleteTransactionRulesTransactionRuleIdSuccess200Example = {
  summary: 'Transaction rule deleted',
  description: 'Example response for successfully deleting a transaction rule',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: {
      entityReference: 'PG3227C223222C5GXR3M5592Q',
      entityType: 'paymentInstrumentGroup',
    },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'myRule12345',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    type: 'velocity',
    id: 'TR3227C223222C5GXT3DD5VCF',
  },
}
export const Generic400Example = {
  summary: 'Response code - 400 Bad request',
  value: {
    type: 'https://docs.adyen.com/errors/general/bad-request',
    title: 'Bad request',
    status: 400,
    detail: 'Empty input which would have resulted in a null result.',
    errorCode: '00_400',
  },
}
export const Generic401Example = {
  summary: 'Response code - 401 Unauthorized',
  value: {
    type: 'https://docs.adyen.com/errors/security/unauthorized',
    title: 'Unauthorized',
    status: 401,
    detail: 'Not authorized to access this service.',
    errorCode: '00_401',
  },
}
export const Generic403Example = {
  summary: 'Response code - 403 Forbidden.',
  value: {
    type: 'https://docs.adyen.com/errors/security/unauthorized',
    title: 'Forbidden',
    status: 403,
    detail: 'Not the right permission to access this service.',
    errorCode: '00_403',
  },
}
export const Generic404Example = {
  summary: 'Response code 404 - Not found',
  value: {
    type: 'https://docs.adyen.com/errors/general/not-found',
    title: 'Not found',
    status: 404,
    detail: 'Service not found.',
    errorCode: '00_404',
  },
}
export const Generic422Example = {
  summary: 'Response code - 422 Unprocessable Entity.',
  value: {
    type: 'https://docs.adyen.com/errors/general/invalid-field-value',
    title: 'Invalid Payment Instrument information provided',
    status: 422,
    detail: 'The balanceAccountId can only be changed when the status is Inactive or Requested',
    requestId: '1W1UI15PLVGC9V8O',
    errorCode: '30_031',
  },
}
export const Generic500Example = {
  summary: 'Response code - 500 Internal Server Error',
  value: {
    type: 'https://docs.adyen.com/errors/general/internal',
    title: 'An internal error happened',
    status: 500,
    detail: 'Unrecoverable error while trying to create payment instrument',
    requestId: '1WAF555PLWNTLYOQ',
    errorCode: '00_500',
  },
}
export const Generic503Example = {
  summary: 'Response code - 503 Internal Server Error',
  value: {
    type: 'https://docs.adyen.com/errors/general/processing-error',
    title: 'Error processing request',
    status: 500,
    detail: 'Error while determining the payment instrument workflow',
    requestId: '1W1UHY5O2CONU4R7',
    errorCode: '99_500',
  },
}
export const GetAccountHoldersIdBalanceAccountsSuccess200Example = {
  summary: 'List of balance accounts retrieved',
  description:
    'Example response when retrieving a list of balance accounts under an account holder',
  value: {
    balanceAccounts: [
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CTDNB66W2Z',
        status: 'active',
      },
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CTDQPM6W2H',
        status: 'active',
      },
      {
        accountHolderId: 'AH32272223222B5CTBMZT6W2V',
        defaultCurrencyCode: 'EUR',
        description: 'S. Hopper - Main Account',
        reference: 'YOUR_REFERENCE-X173L',
        timeZone: 'Europe/Amsterdam',
        id: 'BA32272223222B5CVF5J63LMW',
        status: 'active',
      },
    ],
    hasNext: true,
    hasPrevious: false,
  },
}
export const GetAccountHoldersIdSuccess200Example = {
  summary: 'Account holder retrieved',
  description: 'Example response when retrieving an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
    reference: 'S.Eller-001',
    capabilities: {
      receiveFromPlatformPayments: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToTransferInstrument: {
        enabled: true,
        requested: true,
        allowed: false,
        transferInstruments: [
          {
            enabled: true,
            requested: true,
            allowed: false,
            id: 'SE322KH223222F5GXZFNM3BGP',
            verificationStatus: 'pending',
          },
        ],
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222C5GXQXF658WB',
    status: 'active',
  },
}
export const GetAccountHoldersIdTaxFormsSuccess200Example = {
  summary: 'Tax form retrieved for an account holder',
  description: 'Example response when retrieving a tax form for an account holder',
  value: {
    content: 'JVBERi0xLjcKJcfsj6IKJSVJbnZvY2F0aW9uOiBwYXRoL2dzd2luNjQuZXhlIC1kRGlzcGxh',
    contentType: 'application/pdf',
  },
}
export const GetBalanceAccountsBalanceAccountIdSweepsSuccess200Example = {
  summary: 'Sweeps under a balance account retrieved',
  description: 'Example response when retrieving sweeps under a balance account',
  value: {
    hasNext: false,
    hasPrevious: false,
    sweeps: [
      {
        id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
        schedule: { type: 'daily' },
        status: 'active',
        targetAmount: { currency: 'EUR', value: 0 },
        triggerAmount: { currency: 'EUR', value: 0 },
        type: 'push',
        counterparty: { balanceAccountId: 'BA32272223222B5FTD2KR6TJD' },
        currency: 'EUR',
      },
    ],
  },
}
export const GetBalanceAccountsBalanceAccountIdSweepsSweepIdSuccess200Example = {
  summary: 'Sweep retrieved',
  description: 'Example response when retrieving a sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    schedule: { type: 'daily' },
    status: 'active',
    targetAmount: { currency: 'EUR', value: 0 },
    triggerAmount: { currency: 'EUR', value: 0 },
    type: 'push',
    counterparty: { balanceAccountId: 'BA32272223222B5FTD2KR6TJD' },
    currency: 'EUR',
  },
}
export const GetBalanceAccountsIdPaymentInstrumentsSuccess200Example = {
  summary: 'List of payment instruments retrieved',
  description:
    'Example response when retrieving a list of payment instruments under a balance account',
  value: {
    hasNext: true,
    hasPrevious: false,
    paymentInstruments: [
      {
        balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
        issuingCountryCode: 'GB',
        status: 'active',
        type: 'card',
        card: {
          brand: 'mc',
          brandVariant: 'mc',
          cardholderName: 'name',
          formFactor: 'virtual',
          bin: '555544',
          expiration: { month: '12', year: '2022' },
          lastFour: '2357',
          number: '************2357',
        },
        id: 'PI32272223222B59M5TM658DT',
      },
      {
        balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
        issuingCountryCode: 'GB',
        status: 'active',
        type: 'card',
        card: {
          brand: 'mc',
          brandVariant: 'mc',
          cardholderName: 'name',
          formFactor: 'virtual',
          bin: '555544',
          expiration: { month: '01', year: '2023' },
          lastFour: '8331',
          number: '************8331',
        },
        id: 'PI32272223222B59PXDGQDLSF',
      },
    ],
  },
}
export const GetBalanceAccountsIdSuccess200Example = {
  summary: 'Balance account details retrieved',
  description: 'Example response for retrieving a balance account',
  value: {
    accountHolderId: 'AH32272223222B59K6RTQBFNZ',
    defaultCurrencyCode: 'EUR',
    timeZone: 'Europe/Amsterdam',
    balances: [
      { available: 0, balance: 0, currency: 'EUR', reserved: 0, pending: 0, pendingAvailable: 0 },
    ],
    id: 'BA3227C223222B5BLP6JQC3FD',
    status: 'active',
  },
}
export const GetBalancePlatformsIdAccountHoldersSuccess200Example = {
  summary: 'List of account holders retrieved',
  description:
    'Example response when retrieving a list of account holders under a balance platform',
  value: {
    accountHolders: [
      {
        description: 'Test-305',
        legalEntityId: 'LE3227C223222D5D8S5S33M4M',
        reference: 'LegalEntity internal error test',
        id: 'AH32272223222B5GFSNSXFFL9',
        status: 'active',
      },
      {
        description: 'Test-751',
        legalEntityId: 'LE3227C223222D5D8S5TT3SRX',
        reference: 'LegalEntity internal error test',
        id: 'AH32272223222B5GFSNVGFFM7',
        status: 'active',
      },
      {
        description: 'Explorer Holder',
        legalEntityId: 'LE3227C223222D5D8S5TT3SRX',
        reference: 'Account from the Explorer Holder',
        id: 'AH32272223222B5GFWNRFFVR6',
        status: 'active',
      },
    ],
    hasNext: true,
    hasPrevious: true,
  },
}
export const GetBalancePlatformsIdSuccess200Example = {
  summary: 'Balance platform retrieved',
  description: 'Example response when retrieving a balance platform',
  value: { id: 'YOUR_BALANCE_PLATFORM', status: 'Active' },
}
export const GetCardordersIdItemsSuccess200Example = {
  summary: 'Item list of a specific card order retrieved',
  description: 'Example response for retrieving the item list of a specific card order',
  value: {
    data: [
      {
        card: { status: 'shipped' },
        cardOrderItemId: 'UNIQUE_CARD_ORDER_ITEM_ID',
        paymentInstrumentId: 'UNIQUE_PAYMENT_INSTRUMENT_ID',
        pin: { status: 'produced' },
        shippingMethod: 'Cardholder Post Basic National',
      },
    ],
    hasNext: false,
    hasPrevious: false,
  },
}
export const GetCardordersSuccess200Example = {
  summary: 'List of card orders retrieved',
  description: 'Example response for retrieving a paginated list of card orders',
  value: {
    cardOrders: [
      {
        beginDate: '2022-12-05T00:00:00+01:00',
        cardManufacturingProfileId: 'UNIQUE_CARD_MANUFACTURER_PROFILE_ID',
        endDate: '2022-12-06T00:00:00+01:00',
        id: 'UNIQUE_CARD_ORDER_ID',
        lockDate: '2023-04-14T16:43:02+02:00',
        serviceCenter: 'IDEMIA Sittard',
        status: 'closed',
      },
    ],
    hasNext: true,
    hasPrevious: false,
  },
}
export const GetPaymentInstrumentGroupsIdSuccess200Example = {
  summary: 'Payment instrument group retrieved',
  description: 'Example response when retrieving a payment instrument group',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    txVariant: 'mc',
    id: 'PG3227C223222B5CMD3FJFKGZ',
  },
}
export const GetPaymentInstrumentGroupsIdTransactionRulesSuccess200Example = {
  summary: 'Transaction rules for a payment instrument group retrieved',
  description:
    'Example response when retrieving a list of transaction rules applied to a payment instrument group',
  value: {
    transactionRules: [
      {
        aggregationLevel: 'paymentInstrument',
        description: 'Up to 1000 EUR per card for the last 12 hours',
        entityKey: {
          entityReference: 'PG3227C223222C5GXR3M5592Q',
          entityType: 'paymentInstrumentGroup',
        },
        interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
        outcomeType: 'hardBlock',
        reference: 'YOUR_REFERENCE_2918A',
        requestType: 'authorization',
        ruleRestrictions: {
          totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
        },
        status: 'inactive',
        type: 'velocity',
        id: 'TR3227C223222C5GXR3XP596N',
      },
      {
        aggregationLevel: 'paymentInstrument',
        description: 'NL only',
        entityKey: {
          entityReference: 'PG3227C223222C5GXR3M5592Q',
          entityType: 'paymentInstrumentGroup',
        },
        interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
        outcomeType: 'hardBlock',
        reference: 'myRule12345',
        requestType: 'authorization',
        ruleRestrictions: {
          totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
        },
        status: 'inactive',
        type: 'velocity',
        id: 'TR3227C223222C5GXR3WC595H',
      },
    ],
  },
}
export const GetPaymentInstrumentsIdRevealSuccess200Example = {
  summary: "Get the card's primary account number (PAN)",
  description: 'Example response for getting the card PAN',
  value: { cvc: '123', expiration: { month: '02', year: '2026' }, pan: '5555444411209883' },
}
export const GetPaymentInstrumentsIdSuccess200Example = {
  summary: 'Payment instruments retrieved',
  description:
    'Example response for retrieving payment instruments associated with a balance account',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'active',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '3548',
      number: '************3548',
    },
    id: 'PI32272223222B5CMD3MQ3HXX',
  },
}
export const GetPaymentInstrumentsIdTransactionRulesSuccess200Example = {
  summary: 'Transaction rules for a payment instrument retrieved',
  description:
    'Example response when retrieving a list of transaction rules applied to a payment instrument',
  value: {
    transactionRules: [
      {
        description: 'Only allow point-of-sale transactions',
        entityKey: {
          entityReference: 'PI3227C223222B5FN65FN5NS9',
          entityType: 'paymentInstrument',
        },
        interval: { timeZone: 'UTC', type: 'perTransaction' },
        outcomeType: 'hardBlock',
        reference: 'YOUR_REFERENCE_4F7346',
        requestType: 'authorization',
        ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
        startDate: '2022-08-02T16:07:00.851374+02:00',
        status: 'active',
        type: 'blockList',
        id: 'TR32272223222B5GFSGFLFCHM',
      },
      {
        description: 'Set the maximum number of active network tokens to one for this card',
        entityKey: {
          entityReference: 'PI3227C223222B5FN65FN5NS9',
          entityType: 'paymentInstrument',
        },
        interval: { timeZone: 'UTC', type: 'perTransaction' },
        outcomeType: 'hardBlock',
        reference: 'myRule123',
        requestType: 'authorization',
        ruleRestrictions: { activeNetworkTokens: { operation: 'greaterThanOrEqualTo', value: 1 } },
        startDate: '2022-10-03T14:48:28.999314+02:00',
        status: 'active',
        type: 'blockList',
        id: 'TR32272223222C5GQJ93L7J8Z',
      },
    ],
  },
}
export const GetPublicKeySuccess200Example = {
  summary: 'Response with public key',
  value: { publicKey: 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMII...', publicKeyExpiryDate: '2023-12-12' },
}
export const GetTransactionRulesTransactionRuleIdSuccess200Example = {
  summary: 'Transaction rules retrieved',
  description: 'Example response when retrieving a transaction rule',
  value: {
    transactionRule: {
      description: 'Only allow point-of-sale transactions',
      entityKey: { entityReference: 'PI3227C223222B5FN65FN5NS9', entityType: 'paymentInstrument' },
      interval: { timeZone: 'UTC', type: 'perTransaction' },
      outcomeType: 'hardBlock',
      reference: 'YOUR_REFERENCE_4F7346',
      requestType: 'authorization',
      ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
      startDate: '2022-08-02T16:07:00.851374+02:00',
      status: 'active',
      type: 'blockList',
      id: 'TR32272223222B5GFSGFLFCHM',
    },
  },
}
export const PatchAccountHoldersIdRequestAccountHolderCapabilityExample = {
  summary: 'Request account holder capability',
  description: 'Example request for the `receivePayments` capability for an account holder',
  value: {
    description: 'Account holder used for international payments and payouts',
    reference: 'S.Eller-001',
    capabilities: { receivePayments: { requested: true } },
  },
}
export const PatchAccountHoldersIdRequestAccountHolderCapability200Example = {
  summary: 'Account holder capability requested',
  description:
    'Example response for requesting the `receivePayments` capability for an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222F5GKQZZ9DS99',
    reference: 'S.Eller-001',
    capabilities: {
      receivePayments: {
        enabled: false,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222C5GKR23686TF',
    status: 'active',
  },
}
export const PatchAccountHoldersIdUpdateAccountHolderStatusExample = {
  summary: 'Deactivate an account holder',
  description: 'Example request for permanently deactivating an account holder',
  value: { status: 'closed' },
}
export const PatchAccountHoldersIdUpdateAccountHolderStatus200Example = {
  summary: 'Account holder deactivated',
  description: 'Example response for permanently deactivating an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222F5GKQZZ9DS99',
    reference: 'S.Eller-001',
    id: 'AH3227C223222C5GKR23686TF',
    status: 'closed',
  },
}
export const PatchBalanceAccountsBalanceAccountIdSweepsSweepIdUpdateSweepStatusExample = {
  summary: 'Update the status of a sweep',
  description: 'Example request for updating a sweep',
  value: { status: 'inactive' },
}
export const PatchBalanceAccountsBalanceAccountIdSweepsSweepIdUpdateSweepStatus200Example = {
  summary: 'Sweep status updated',
  description: 'Example response for updating a sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'inactive',
  },
}
export const PatchBalanceAccountsIdUpdateBalanceAccountExample = {
  summary: 'Update the time zone of a balance account',
  description: 'Example request for updating a balance account',
  value: { timeZone: 'Europe/Amsterdam' },
}
export const PatchBalanceAccountsIdUpdateBalanceAccount200Example = {
  summary: 'Time zone of a balance account updated',
  description: 'Example response for updating a balance account',
  value: {
    accountHolderId: 'AH32272223222B5GFSNVGFFM7',
    defaultCurrencyCode: 'EUR',
    timeZone: 'Europe/Amsterdam',
    balances: [{ available: 0, balance: 0, currency: 'EUR', reserved: 0 }],
    id: 'BA32272223222B59K6ZXHBFN6',
    status: 'active',
  },
}
export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentBalanceAccountExample = {
  summary: 'Update the balance account linked to a payment instrument',
  description: 'Example request for updating the balance account of a payment instrument',
  value: { balanceAccountId: 'BA32272223222B5CM82WL892M' },
}
export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentBalanceAccount200Example = {
  summary: 'Balance account updated',
  description: 'Example response for updating the balance account linked to a payment instrument',
  value: {
    balanceAccountId: 'BA32272223222B5CM82WL892M',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'inactive',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '5785',
      number: '************5785',
    },
    id: 'PI3227C223222B5CMD278FKGS',
  },
}
export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentStatusExample = {
  summary: 'Update the status of a payment instrument',
  description: 'Example request for updating the status of a payment instrument',
  value: { status: 'suspended' },
}
export const PatchPaymentInstrumentsIdUpdatePaymentInstrumentStatus200Example = {
  summary: 'Payment instrument status updated',
  description: 'Example response for updating the status of a payment instrument',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'GB',
    status: 'suspended',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      expiration: { month: '01', year: '2024' },
      lastFour: '5785',
      number: '************5785',
    },
    id: 'PI3227C223222B5CMD278FKGS',
  },
}
export const PatchTransactionRulesTransactionRuleIdUpdateTransactionRuleStatusExample = {
  summary: 'Update the interval of transaction rule',
  description: 'Example request for updating the interval of a transaction rule',
  value: {
    description: 'Allow only point-of-sale transactions',
    reference: 'YOUR_REFERENCE_4F7346',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    status: 'inactive',
    interval: { type: 'weekly' },
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    type: 'blockList',
  },
}
export const PatchTransactionRulesTransactionRuleIdUpdateTransactionRuleStatus200Example = {
  summary: 'Transaction rule status updated',
  description: 'Example response for successfully updating the status of a transaction rule',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: {
      entityReference: 'PG3227C223222C5GXR3M5592Q',
      entityType: 'paymentInstrumentGroup',
    },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_2918A',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    startDate: '2022-11-17T00:07:09.10057663+01:00',
    status: 'inactive',
    type: 'velocity',
    id: 'TR3227C223222C5GXR3XP596N',
  },
}
export const PostAccountHoldersCreateAccountHolderExample = {
  summary: 'Create an account holder',
  description: 'Example request for creating an account holder',
  value: {
    description: 'Account holder used for international payments and payouts',
    reference: 'S.Eller-001',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
  },
}
export const PostAccountHoldersCreateAccountHolder200Example = {
  summary: 'Response for creating an account holder',
  description: 'Example response for creating an account holder',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    description: 'Account holder used for international payments and payouts',
    legalEntityId: 'LE322JV223222D5GG42KN6869',
    reference: 'S.Eller-001',
    capabilities: {
      receiveFromPlatformPayments: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      receiveFromBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToBalanceAccount: {
        enabled: true,
        requested: true,
        allowed: false,
        verificationStatus: 'pending',
      },
      sendToTransferInstrument: {
        enabled: true,
        requested: true,
        allowed: false,
        requestedSettings: { interval: 'daily', maxAmount: { currency: 'EUR', value: 0 } },
        verificationStatus: 'pending',
      },
    },
    id: 'AH3227C223222H5J4DCLW9VBV',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPullExample = {
  summary: 'Create a sweep to pull funds in to a balance account',
  description: 'Example request for creating a pull sweep',
  value: {
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPull200Example = {
  summary: 'Sweep of pull type created',
  description: 'Example response for creating a pull sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'balance' },
    type: 'pull',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushExample = {
  summary: 'Create a sweep to push funds out of a balance account',
  description: 'Example request for creating a push sweep',
  value: {
    counterparty: { balanceAccountId: 'BA32278887611B5FTD2KR6TJD' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPush200Example = {
  summary: 'Sweep of push type created',
  description: 'Example response for creating a push sweep',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN5',
    counterparty: { balanceAccountId: 'BA32278887611B5FTD2KR6TJD' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushPrioritiesExample = {
  summary: 'Create a sweep to push funds out of a balance account with set priorities',
  description: 'Example request for creating a push sweep with priorities',
  value: {
    counterparty: { transferInstrumentId: 'SE322JV223222J5HGLCGF2WDV' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    priorities: ['fast', 'instant'],
    category: 'bank',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
}
export const PostBalanceAccountsBalanceAccountIdSweepsCreateSweepPushPriorities200Example = {
  summary: 'Sweep of push type with priorities created',
  description: 'Example response for creating a push sweep with priorities',
  value: {
    id: 'SWPC4227C224555B5FTD2NT2JV4WN9',
    counterparty: { transferInstrumentId: 'SE322JV223222J5HGLCGF2WDV' },
    triggerAmount: { currency: 'EUR', value: 50000 },
    currency: 'EUR',
    priorities: ['fast', 'instant'],
    category: 'bank',
    schedule: { type: 'weekly' },
    type: 'push',
    status: 'active',
  },
}
export const PostBalanceAccountsCreateBalanceAccountExample = {
  summary: 'Create a balance account',
  description: 'Example request for creating a balance account',
  value: {
    accountHolderId: 'AH32272223222C5GXTD343TKP',
    description: 'S.Hopper - Main balance account',
  },
}
export const PostBalanceAccountsCreateBalanceAccount200Example = {
  summary: 'Create a balance account',
  description: 'Example request for creating a balance account',
  value: {
    accountHolderId: 'AH32272223222C5GXTD343TKP',
    defaultCurrencyCode: 'EUR',
    description: 'S.Hopper - Main balance account',
    timeZone: 'Europe/Amsterdam',
    balances: [{ available: 0, balance: 0, currency: 'EUR', reserved: 0 }],
    id: 'BA3227C223222H5J4DCGQ9V9L',
    status: 'active',
  },
}
export const PostBalanceAccountsCreateBalanceAccountCADExample = {
  summary: 'Create a balance account - CAD default currency',
  description: 'Example request for creating a balance account with CAD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'CAD Balance Account',
    defaultCurrencyCode: 'CAD',
    timeZone: 'America/Toronto',
  },
}
export const PostBalanceAccountsCreateBalanceAccountCAD200Example = {
  summary: 'Create a balance account - CAD default currency',
  description: 'Example request for creating a balance account with CAD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'CAD',
    description: 'CAD Balance Account',
    timeZone: 'America/Toronto',
    balances: [{ available: 0, balance: 0, currency: 'CAD', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
}
export const PostBalanceAccountsCreateBalanceAccountGBPExample = {
  summary: 'Create a balance account - GBP default currency',
  description: 'Example request for creating a balance account with GBP as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'GBP Balance Account',
    defaultCurrencyCode: 'GBP',
    timeZone: 'Europe/London',
  },
}
export const PostBalanceAccountsCreateBalanceAccountGBP200Example = {
  summary: 'Create a balance account - GBP default currency',
  description: 'Example request for creating a balance account with GBP as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'GBP',
    description: 'GBP Balance Account',
    timeZone: 'Europe/London',
    balances: [{ available: 0, balance: 0, currency: 'GBP', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
}
export const PostBalanceAccountsCreateBalanceAccountUSDExample = {
  summary: 'Create a balance account - USD default currency',
  description: 'Example request for creating a balance account with USD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    description: 'USD Balance Account',
    defaultCurrencyCode: 'USD',
    timeZone: 'America/Chicago',
  },
}
export const PostBalanceAccountsCreateBalanceAccountUSD200Example = {
  summary: 'Create a balance account - USD default currency',
  description: 'Example request for creating a balance account with USD as the default currency.',
  value: {
    accountHolderId: 'AH0000000000000000000001',
    defaultCurrencyCode: 'USD',
    description: 'USD Balance Account',
    timeZone: 'America/Chicago',
    balances: [{ available: 0, balance: 0, currency: 'USD', pending: 0, reserved: 0 }],
    id: 'BA0000000000000000000001',
    status: 'active',
  },
}
export const PostPaymentInstrumentGroupsCreatePaymentInstrumentGroupsExample = {
  summary: 'Create a payment instrument group',
  description: 'Example request for creating a payment instrument group',
  value: { balancePlatform: 'YOUR_BALANCE_PLATFORM', txVariant: 'mc' },
}
export const PostPaymentInstrumentGroupsCreatePaymentInstrumentGroups200Example = {
  summary: 'Create a payment instrument group',
  description: 'Example request for creating a payment instrument group',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    txVariant: 'mc',
    id: 'PG32272223222H5J4DCRVC9DH',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNLExample = {
  summary: 'Create a business account in NL',
  description: 'Example request for creating a business account in NL',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'NL',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNL200Example = {
  summary: 'Business account in NL created',
  description: 'Example response for creating a business account in NL',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'NL',
    status: 'active',
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    bankAccount: { formFactor: 'physical', type: 'iban', iban: 'NL20ADYB2017000035' },
    id: 'PI322LJ223222B5DJS7CD9LWL',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNLDELocalIBANExample = {
  summary: 'Create a local IBAN in DE (first create an NL business account)',
  description: 'Example request for creating a local IBAN in DE',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'DE',
    bankAccount: { formFactor: 'virtual' },
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNLDELocalIBAN200Example = {
  summary: 'Virtual business account in DE (local IBAN) created',
  description: 'Example response for creating a local IBAN business account in DE',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'DE',
    status: 'active',
    type: 'bankAccount',
    bankAccount: { type: 'iban', iban: 'DE20100190002300001206', formFactor: 'virtual' },
    id: 'PI3227C223226C5JW49ZHBQMS',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNLFRLocalIBANExample = {
  summary: 'Create a local IBAN in FR (first create an NL business account)',
  description: 'Example request for creating a local IBAN in FR',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'FR',
    bankAccount: { formFactor: 'virtual' },
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountNLFRLocalIBAN200Example = {
  summary: 'Virtual business account in FR (local IBAN) created',
  description: 'Example response for creating a local IBAN business account in FR',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'FR',
    status: 'active',
    type: 'bankAccount',
    bankAccount: { type: 'iban', iban: 'FR7621733712350230000110741', formFactor: 'virtual' },
    id: 'PI3227C223226C5JW49ZAHSYD',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountUKExample = {
  summary: 'Create a business account in the UK',
  description: 'Example request for creating a business account in the UK',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA328R4223227F5KMH9NJB2S4',
    issuingCountryCode: 'GB',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountUK200Example = {
  summary: 'Business account in the UK created',
  description: 'Example response for creating a business account in the UK',
  value: {
    balanceAccountId: 'BA328R4223227F5KMH9NJB2S4',
    description: 'YOUR_DESCRIPTION',
    issuingCountryCode: 'GB',
    status: 'active',
    type: 'bankAccount',
    bankAccount: {
      accountNumber: '20010731',
      formFactor: 'physical',
      iban: 'GB68ADYX04295720010731',
      sortCode: '042957',
      type: 'ukLocal',
    },
    id: 'PI328Q9223227F5KMH9P92MDG',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountUSExample = {
  summary: 'Create a business account in the US',
  description: 'Example request for creating a business account in the US',
  value: {
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'US',
  },
}
export const PostPaymentInstrumentsCreateBusinessAccountUS200Example = {
  summary: 'Business account in the US created',
  description: 'Example response for creating a business account in the US',
  value: {
    balanceAccountId: 'BA3227C223222B5CTBLR8BWJB',
    issuingCountryCode: 'US',
    status: 'active',
    type: 'bankAccount',
    description: 'YOUR_DESCRIPTION',
    bankAccount: {
      accountNumber: '333720756',
      accountType: 'checking',
      formFactor: 'physical',
      routingNumber: '210000210',
      type: 'usLocal',
    },
    id: 'PI322LJ223222B5DJS7CD9LWL',
  },
}
export const PostPaymentInstrumentsCreatePhysicalCardExample = {
  summary: 'Create a physical card',
  description: 'Example request for creating a physical card',
  value: {
    type: 'card',
    issuingCountryCode: 'NL',
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S.Hopper - Main card',
    status: 'inactive',
    card: {
      formFactor: 'physical',
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Sam Hopper',
      deliveryContact: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          stateOrProvince: 'NH',
          line1: 'Brannan Street',
          line2: '274',
          postalCode: '1020CD',
        },
        name: { firstName: 'Sam', lastName: 'Hopper' },
      },
      configuration: { configurationProfileId: 'CP123AB45678C91ABCD2ABCDE' },
    },
  },
}
export const PostPaymentInstrumentsCreatePhysicalCard200Example = {
  summary: 'Physical card created',
  description: 'Example response for creating a physical card',
  value: {
    balanceAccountId: 'BA32272223222B59CZ3T52DKZ',
    description: 'S. Hopper - Main card',
    issuingCountryCode: 'NL',
    status: 'inactive',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Sam Hopper',
      formFactor: 'physical',
      number: '************5785',
      bin: '555544',
      expiration: { month: '08', year: '2024' },
      lastFour: '2765',
      authentication: { password: '******', phone: { number: '+123456789', type: 'mobile' } },
      deliveryContact: {
        address: {
          city: 'Amsterdam',
          country: 'NL',
          stateOrProvince: 'NH',
          line1: 'Brannan Street',
          line2: '274',
          postalCode: '1020CD',
        },
        name: { firstName: 'Sam', lastName: 'Hopper' },
      },
      configuration: { configurationProfileId: 'CP123AB45678C91ABCD2ABCDE' },
    },
    id: 'PI3227C223222B5BPCMFXD2XG',
  },
}
export const PostPaymentInstrumentsCreateVirtualCardExample = {
  summary: 'Create a virtual card',
  description: 'Example request for creating a virtual card',
  value: {
    type: 'card',
    description: 'My test card',
    balanceAccountId: 'BA3227C223222B5FG88S28BGN',
    issuingCountryCode: 'NL',
    card: {
      cardholderName: 'Simon Hopper',
      brand: 'mc',
      brandVariant: 'mcdebit',
      formFactor: 'virtual',
    },
  },
}
export const PostPaymentInstrumentsCreateVirtualCard200Example = {
  summary: 'Virtual card created',
  description: 'Example response for creating a virtual card',
  value: {
    balanceAccountId: 'BA3227C223222B5FG88S28BGN',
    description: 'My test card',
    issuingCountryCode: 'NL',
    status: 'active',
    type: 'card',
    card: {
      brand: 'mc',
      brandVariant: 'mcdebit',
      cardholderName: 'Simon Hopper',
      formFactor: 'virtual',
      bin: '555544',
      cvc: '136',
      expiration: { month: '11', year: '2025' },
      lastFour: '3703',
      number: '5555444411213703',
    },
    id: 'PI32272223222C5GXTDWH3TTN',
  },
}
export const PostPinsChangeRequestPinChangeExample = {
  summary: 'Request a PIN change',
  value: {
    paymentInstrumentId: 'PI6789678967896789',
    encryptedKey: '75989E8881284D10153ABACF022EEA09F5...',
    encryptedPinBlock: '63E5060591EF65F48DD1D4FECD0FECD5',
    token: '5555341244441115',
  },
}
export const PostPinsChangeRequestPinChange200Example = {
  summary: 'Request completed',
  value: { status: 'completed' },
}
export const PostPinsRevealRequestPinBlockExample = {
  summary: 'Request a PIN block',
  value: {
    paymentInstrumentId: 'PI3227C223222B5BPCMFXD2XG',
    encryptedKey: '75989E8881284D10153ABACF022EEA09F5...',
  },
}
export const PostPinsRevealRequestPinBlock200Example = {
  summary: 'Response with encrypted PIN block',
  value: { encryptedPinBlock: '63E5060591EF65F48DD1D4FECD0FECD5', token: '5555341244441115' },
}
export const PostTransactionRulesCreateTransactionRuleAllowPosExample = {
  summary: 'Allow only point-of-sale transactions',
  description: 'Example request to allow only point-of-sale transactions',
  value: {
    description: 'Allow only point-of-sale transactions',
    reference: 'YOUR_REFERENCE_4F7346',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    status: 'active',
    interval: { type: 'perTransaction' },
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    type: 'blockList',
  },
}
export const PostTransactionRulesCreateTransactionRuleAllowPos200Example = {
  summary: 'Transaction rule to allow only point-of-sale transactions',
  description: 'Example response for allowing only point-of-sale transactions',
  value: {
    description: 'Allow only point-of-sale transactions',
    entityKey: { entityReference: 'PI3227C223222B5FG88SB8BHR', entityType: 'paymentInstrument' },
    interval: { timeZone: 'UTC', type: 'perTransaction' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_4F7346',
    requestType: 'authorization',
    ruleRestrictions: { processingTypes: { operation: 'noneMatch', value: ['pos'] } },
    startDate: '2023-06-29T22:34:36.173226192+02:00',
    status: 'active',
    type: 'blockList',
    id: 'TR3227C223222H5J4D9ML9V4D',
  },
}
export const PostTransactionRulesCreateTransactionRuleIncreaseScoreExample = {
  summary: 'Increase the score of a card',
  description: 'Example request to increase the score of a card',
  value: {
    description: 'Assign score if more than 500 EUR in 2 hours',
    entityKey: { entityType: 'paymentInstrument', entityReference: 'PI3227C223222B5FG88SB8BHR' },
    interval: { type: 'sliding', duration: { value: 2, unit: 'hours' } },
    outcomeType: 'scoreBased',
    reference: 'myRule11789',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 50000 } },
    },
    score: 20,
    type: 'velocity',
  },
}
export const PostTransactionRulesCreateTransactionRuleIncreaseScore200Example = {
  summary: 'Transaction rule for increasing the score of a card',
  description: 'Example response to increase the score of a card',
  value: {
    description: 'Assign score if more than 500 EUR in 2 hours',
    entityKey: { entityReference: 'PI3227C223222B5FG88SB8BHR', entityType: 'paymentInstrument' },
    interval: { duration: { unit: 'hours', value: 2 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'scoreBased',
    reference: 'myRule11789',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 50000 } },
    },
    score: 20,
    status: 'inactive',
    type: 'velocity',
    id: 'TR3227C223222H5J4D9S39V59',
  },
}
export const PostTransactionRulesCreateTransactionRuleLimitSlidingExample = {
  summary: 'Limit total amount in the last 12 hours',
  description: 'Example request to limit the total amount in a sliding interval',
  value: {
    description: 'Up to 1000 EUR per card for the last 12 hours',
    reference: 'YOUR_REFERENCE_2918A',
    status: 'active',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    aggregationLevel: 'paymentInstrument',
    interval: { type: 'sliding', duration: { value: 12, unit: 'hours' } },
    outcomeType: 'hardBlock',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { value: 100000, currency: 'EUR' } },
    },
    type: 'velocity',
  },
}
export const PostTransactionRulesCreateTransactionRuleLimitSliding200Example = {
  summary: 'Transaction rule for limiting total amount in the last 12 hours',
  description: 'Example response to limit the total amount in a sliding interval',
  value: {
    aggregationLevel: 'paymentInstrument',
    description: 'Up to 1000 EUR per card for the last 12 hours',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    interval: { duration: { unit: 'hours', value: 12 }, timeZone: 'UTC', type: 'sliding' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_2918A',
    requestType: 'authorization',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 100000 } },
    },
    startDate: '2023-06-29T22:39:06.887628679+02:00',
    status: 'active',
    type: 'velocity',
    id: 'TR32272223222H5J4D9Z8C97H',
  },
}
export const PostTransactionRulesCreateTransactionRuleLimitTransactionExample = {
  summary: 'Limit international payments',
  description: 'Example request to limit total amount of international transactions',
  value: {
    description: 'Up to 50 EUR international transactions',
    reference: 'YOUR_REFERENCE_B2634',
    status: 'active',
    entityKey: { entityType: 'balanceAccount', entityReference: 'BA3227C223222B5FN65355NR3' },
    interval: { type: 'daily' },
    outcomeType: 'hardBlock',
    ruleRestrictions: {
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 5000 } },
      internationalTransaction: { operation: 'equals', value: true },
    },
    type: 'velocity',
  },
}
export const PostTransactionRulesCreateTransactionRuleLimitTransaction200Example = {
  summary: 'Transaction rule for limiting international payments',
  description: 'Example response to limit total amount of international transactions',
  value: {
    description: 'Up to 50 EUR international transactions',
    entityKey: { entityReference: 'BA3227C223222B5FN65355NR3', entityType: 'balanceAccount' },
    interval: { timeOfDay: '00:00:00', timeZone: 'UTC', type: 'daily' },
    outcomeType: 'hardBlock',
    reference: 'YOUR_REFERENCE_B2634',
    requestType: 'authorization',
    ruleRestrictions: {
      internationalTransaction: { operation: 'equals', value: true },
      totalAmount: { operation: 'greaterThan', value: { currency: 'EUR', value: 5000 } },
    },
    startDate: '2023-06-29T22:39:54.068487152+02:00',
    status: 'active',
    type: 'velocity',
    id: 'TR3227C223222H5J4DB2X9V65',
  },
}
export const PostTransferRoutesCalculateTransferRoutesCalculateExample = {
  summary: 'Calculate transfer routes',
  description: 'Example request for calculating transfer routes',
  value: {
    balancePlatform: 'YOUR_BALANCE_PLATFORM',
    currency: 'USD',
    category: 'bank',
    counterparty: {
      bankAccount: { accountIdentification: { type: 'iban', iban: 'NL91ABNA0417164300' } },
    },
  },
}
export const PostTransferRoutesCalculateTransferRoutesCalculate200Example = {
  summary: 'Response for calculating transfer routes',
  description: 'Example response for calculating transfer routes',
  value: {
    transferRoutes: [
      {
        country: 'NL',
        currency: 'USD',
        priority: 'crossBorder',
        requirements: [
          {
            description: 'Amount of transfer must be at least 100, and no greater than 99999999999',
            max: 99999999999,
            min: 100,
            type: 'amountMinMaxRequirement',
          },
          {
            description: 'Country, street and city is required.',
            requiredAddressFields: ['line1', 'city', 'country'],
            type: 'addressRequirement',
          },
          {
            description: 'Bank account identification type must be iban or numberAndBic',
            bankAccountIdentificationTypes: ['iban', 'numberAndBic'],
            type: 'bankAccountIdentificationTypeRequirement',
          },
          {
            issuingCountryCode: 'NL',
            paymentInstrumentType: 'BankAccount',
            type: 'paymentInstrumentRequirement',
          },
        ],
      },
      {
        country: 'NL',
        currency: 'USD',
        priority: 'wire',
        requirements: [
          {
            description: 'Amount of transfer must be at least 100, and no greater than 99999999999',
            max: 99999999999,
            min: 100,
            type: 'amountMinMaxRequirement',
          },
          {
            description: 'Country, street and city is required.',
            requiredAddressFields: ['line1', 'city', 'country'],
            type: 'addressRequirement',
          },
          {
            description: 'Bank account identification type must be iban or numberAndBic',
            bankAccountIdentificationTypes: ['iban', 'numberAndBic'],
            type: 'bankAccountIdentificationTypeRequirement',
          },
          {
            issuingCountryCode: 'NL',
            paymentInstrumentType: 'BankAccount',
            type: 'paymentInstrumentRequirement',
          },
        ],
      },
    ],
  },
}
export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationIbanExample = {
  summary: 'Validate an IBAN',
  value: { accountIdentification: { type: 'iban', iban: '1001001234' } },
}
export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationIban422Example =
  {
    summary: 'Invalid IBAN details',
    value: {
      type: 'https://docs.adyen.com/errors/validation',
      title: 'Invalid bank account identification details provided',
      detail: 'Provided IBAN is incorrect',
      status: 422,
      invalidFields: [{ name: 'iban', value: '1001001234', message: 'Invalid IBAN.' }],
      errorCode: '33_01',
    },
  }
export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationUsExample = {
  summary: 'Validate a US bank account',
  value: {
    accountIdentification: {
      type: 'usLocal',
      accountNumber: '12345JHDhjkf67890',
      accountType: 'checking',
      routingNumber: '121000567',
    },
  },
}
export const PostValidateBankAccountIdentificationValidateBankAccountIdentificationUs422Example = {
  summary: 'Invalid US bank account details',
  value: {
    type: 'https://docs.adyen.com/errors/validation',
    title: 'Invalid bank account identification details provided',
    detail: 'Provided account number and the routing number are incorrect',
    status: 422,
    invalidFields: [
      { name: 'accountNumber', value: '12345JHDhjkf67890', message: 'Invalid account number.' },
      { name: 'routingNumber', value: '121000567', message: 'Invalid routing number.' },
    ],
    errorCode: '33_01',
  },
}

export const postAccountHoldersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountHolderInfoSchema),
  response: Schema.toStandardSchemaV1(AccountHolderSchema),
})

export const getAccountHoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountHolderSchema),
})

export const patchAccountHoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AccountHolderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountHolderSchema),
})

export const getAccountHoldersIdBalanceAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBalanceAccountsResponseSchema),
})

export const getAccountHoldersIdTaxFormsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      formType: Schema.Literals(['US1099k', 'US1099nec']),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      legalEntityId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaxFormResponseSchema),
})

export const getAccountHoldersIdTransactionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRulesResponseSchema),
})

export const getAccountHoldersIdTaxFormSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ formType: Schema.String })),
  response: Schema.toStandardSchemaV1(TaxFormSummaryResponseSchema),
})

export const postBalanceAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BalanceAccountInfoSchema),
  response: Schema.toStandardSchemaV1(BalanceAccountSchema),
})

export const getBalanceAccountsBalanceAccountIdSweepsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BalanceSweepConfigurationsResponseSchema),
})

export const postBalanceAccountsBalanceAccountIdSweepsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateSweepConfigurationV2Schema),
  response: Schema.toStandardSchemaV1(SweepConfigurationV2Schema),
})

export const getBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SweepConfigurationV2Schema),
})

export const deleteBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
  ),
})

export const patchBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSweepConfigurationV2Schema),
  response: Schema.toStandardSchemaV1(SweepConfigurationV2Schema),
})

export const getBalanceAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BalanceAccountSchema),
})

export const patchBalanceAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BalanceAccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BalanceAccountSchema),
})

export const getBalanceAccountsIdPaymentInstrumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPaymentInstrumentsResponseSchema),
})

export const getBalanceAccountsIdTransactionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRulesResponseSchema),
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BalanceAccountConfigurationsSchema),
})

export const postBalanceAccountsBalanceAccountIdPayoutSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  json: Schema.toStandardSchemaV1(BalanceAccountConfigurationRequestSchema),
  response: Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema),
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema),
})

export const deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
  ),
})

export const patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BalanceAccountConfigurationUpdateSchema),
  response: Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema),
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10)),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayoutScheduleExecutionsSchema),
})

export const getBalanceAccountsBalanceAccountIdRecurringTopUpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecurringTopUpsResultSchema),
})

export const postBalanceAccountsBalanceAccountIdRecurringTopUpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateRecurringTopUpSchema),
  response: Schema.toStandardSchemaV1(RecurringTopUpSchema),
})

export const deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
  ),
})

export const patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RecurringTopUpUpdateSchema),
  response: Schema.toStandardSchemaV1(RecurringTopUpSchema),
})

export const getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayoutSweepExecutionsSchema),
})

export const getBalanceAccountsIdTransferLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(ScopeSchema),
      transferType: Schema.optionalKey(TransferTypeSchema),
      status: Schema.optionalKey(LimitStatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferLimitListResponseSchema),
})

export const postBalanceAccountsIdTransferLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema),
  response: Schema.toStandardSchemaV1(TransferLimitSchema),
})

export const postBalanceAccountsIdTransferLimitsApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ApproveTransferLimitRequestSchema),
})

export const getBalanceAccountsIdTransferLimitsCurrentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(ScopeSchema),
      transferType: Schema.optionalKey(TransferTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferLimitListResponseSchema),
})

export const getBalanceAccountsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TransferLimitSchema),
})

export const deleteBalanceAccountsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
  ),
})

export const getBalancePlatformsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BalancePlatformSchema),
})

export const getBalancePlatformsIdAccountHoldersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAccountHoldersResponseSchema),
})

export const getBalancePlatformsIdTransactionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRulesResponseSchema),
})

export const getBalancePlatformsBalancePlatformIdPayoutSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balancePlatformId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.optionalKey(Schema.String),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BalancePlatformConfigurationsSchema),
})

export const getBalancePlatformsBalancePlatformIdPayoutSchedulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balancePlatformId: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BalancePlatformConfigurationSchema),
})

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSettingsSchema),
})

export const postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(BalanceWebhookSettingInfoSchema),
  response: Schema.toStandardSchemaV1(WebhookSettingSchema),
})

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        balancePlatformId: Schema.String,
        webhookId: Schema.String,
        settingId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(WebhookSettingSchema),
  })

export const deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        balancePlatformId: Schema.String,
        webhookId: Schema.String,
        settingId: Schema.String,
      }),
    ),
  })

export const patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        balancePlatformId: Schema.String,
        webhookId: Schema.String,
        settingId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(BalanceWebhookSettingInfoUpdateSchema),
    response: Schema.toStandardSchemaV1(WebhookSettingSchema),
  })

export const getBalancePlatformsIdTransferLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope: Schema.optionalKey(ScopeSchema),
      transferType: Schema.optionalKey(TransferTypeSchema),
      status: Schema.optionalKey(LimitStatusSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferLimitListResponseSchema),
})

export const postBalancePlatformsIdTransferLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema),
  response: Schema.toStandardSchemaV1(TransferLimitSchema),
})

export const getBalancePlatformsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TransferLimitSchema),
})

export const deleteBalancePlatformsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
  ),
})

export const getCardordersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      cardManufacturingProfileId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      txVariantCode: Schema.optionalKey(Schema.String),
      createdSince: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdUntil: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lockedSince: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lockedUntil: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      serviceCenter: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedGetCardOrderResponseSchema),
})

export const getCardordersIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedGetCardOrderItemResponseSchema),
})

export const getGrantAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CapitalGrantAccountSchema),
})

export const getGrantOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ accountHolderId: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantOffersSchema),
})

export const getGrantOffersGrantOfferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ grantOfferId: Schema.String })),
  response: Schema.toStandardSchemaV1(GrantOfferSchema),
})

export const getNetworkTokensNetworkTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkTokenId: Schema.String })),
  response: Schema.toStandardSchemaV1(GetNetworkTokenResponseSchema),
})

export const patchNetworkTokensNetworkTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ networkTokenId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateNetworkTokenRequestSchema),
})

export const postPaymentInstrumentGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentInstrumentGroupInfoSchema),
  response: Schema.toStandardSchemaV1(PaymentInstrumentGroupSchema),
})

export const getPaymentInstrumentGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentInstrumentGroupSchema),
})

export const getPaymentInstrumentGroupsIdTransactionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRulesResponseSchema),
})

export const postPaymentInstrumentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentInstrumentInfoSchema),
  response: Schema.toStandardSchemaV1(PaymentInstrumentSchema),
})

export const postPaymentInstrumentsRevealHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentInstrumentRevealRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentInstrumentRevealResponseSchema),
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentInstrumentSchema),
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PaymentInstrumentUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UpdatePaymentInstrumentSchema),
})

export const getPaymentInstrumentsIdNetworkTokenActivationDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NetworkTokenActivationDataResponseSchema),
})

export const postPaymentInstrumentsIdNetworkTokenActivationDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(NetworkTokenActivationDataRequestSchema),
  response: Schema.toStandardSchemaV1(NetworkTokenActivationDataResponseSchema),
})

export const getPaymentInstrumentsIdNetworkTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListNetworkTokensResponseSchema),
})

export const getPaymentInstrumentsIdRevealHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentInstrumentRevealInfoSchema),
})

export const getPaymentInstrumentsIdTransactionRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRulesResponseSchema),
})

export const getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
  response: Schema.toStandardSchemaV1(AuthorisedCardUsersSchema),
})

export const postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthorisedCardUsersSchema),
})

export const deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
})

export const patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
  json: Schema.toStandardSchemaV1(AuthorisedCardUsersSchema),
})

export const postPinsChangeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PinChangeRequestSchema),
  response: Schema.toStandardSchemaV1(PinChangeResponseSchema),
})

export const postPinsRevealHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RevealPinRequestSchema),
  response: Schema.toStandardSchemaV1(RevealPinResponseSchema),
})

export const getPublicKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      purpose: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicKeyResponseSchema),
})

export const getRegisteredDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentInstrumentId: Schema.String,
      pageNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchRegisteredDevicesResponseSchema),
})

export const postRegisteredDevicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterSCARequestSchema),
  response: Schema.toStandardSchemaV1(RegisterSCAResponseSchema),
})

export const postRegisteredDevicesDeviceIdAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(AssociationInitiateRequestSchema),
  response: Schema.toStandardSchemaV1(AssociationInitiateResponseSchema),
})

export const patchRegisteredDevicesDeviceIdAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(AssociationFinaliseRequestSchema),
  response: Schema.toStandardSchemaV1(AssociationFinaliseResponseSchema),
})

export const deleteRegisteredDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
})

export const patchRegisteredDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RegisterSCARequestSchema),
  response: Schema.toStandardSchemaV1(RegisterSCAFinalResponseSchema),
})

export const postTransactionRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionRuleInfoSchema),
  response: Schema.toStandardSchemaV1(TransactionRuleSchema),
})

export const getTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRuleResponseSchema),
})

export const deleteTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
  response: Schema.toStandardSchemaV1(TransactionRuleSchema),
})

export const patchTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionRuleId: Schema.String })),
  json: Schema.toStandardSchemaV1(TransactionRuleInfoSchema),
  response: Schema.toStandardSchemaV1(TransactionRuleSchema),
})

export const postTransferRoutesCalculateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransferRouteRequestSchema),
  response: Schema.toStandardSchemaV1(TransferRouteResponseSchema),
})

export const postValidateBankAccountIdentificationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BankAccountIdentificationValidationRequestSchema),
})

export const getMandatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      balanceAccountId: Schema.optionalKey(Schema.String),
      paymentInstrumentId: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMandatesResponseSchema),
})

export const getMandatesMandateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String })),
  response: Schema.toStandardSchemaV1(MandateSchema),
})

export const patchMandatesMandateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String })),
  json: Schema.toStandardSchemaV1(MandateUpdateSchema),
})

export const postMandatesMandateIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mandateId: Schema.String })),
})

export const getScaAssociationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entityType: ScaEntityTypeSchema,
      entityId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10)),
      pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAssociationsResponseSchema),
})

export const deleteScaAssociationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'www-authenticate': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RemoveAssociationRequestSchema),
})

export const patchScaAssociationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'www-authenticate': Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20000, {
          expected: 'a string of at most 20000 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApproveAssociationRequestSchema),
  response: Schema.toStandardSchemaV1(ApproveAssociationResponseSchema),
})

export const postScaDevicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BeginScaDeviceRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(BeginScaDeviceRegistrationResponseSchema),
})

export const deleteScaDevicesDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 30, {
          expected: 'a string of 30 characters',
        }),
      ),
    }),
  ),
})

export const patchScaDevicesDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 30, {
          expected: 'a string of 30 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(FinishScaDeviceRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(FinishScaDeviceRegistrationResponseSchema),
})

export const postScaDevicesDeviceIdScaAssociationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 30, {
          expected: 'a string of 30 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitScaAssociationRequestSchema),
  response: Schema.toStandardSchemaV1(SubmitScaAssociationResponseSchema),
})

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

export const AmountSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
})

export type Amount = typeof AmountSchema.infer

export const CapabilitySettingsSchema = type({
  'amountPerIndustry?': type({ '[string]': AmountSchema }).describe(''),
  'authorizedCardUsers?': type('boolean').describe(''),
  'fundingSource?': type("'credit' | 'debit' | 'prepaid'").array().describe(''),
  'interval?': type("'daily' | 'monthly' | 'weekly'").describe(''),
  'maxAmount?': AmountSchema.describe(''),
  '+': 'reject',
})

export type CapabilitySettings = typeof CapabilitySettingsSchema.infer

export const CapabilityProblemEntityRecursiveSchema = type({
  'documents?': type('string[]').describe(
    'List of document IDs to which the verification errors related to the capabilities correspond to.',
  ),
  'id?': type('string').describe('The ID of the entity.'),
  'type?': type("'BankAccount' | 'Document' | 'LegalEntity'").describe(
    'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
  ),
  '+': 'reject',
})

export type CapabilityProblemEntityRecursive = typeof CapabilityProblemEntityRecursiveSchema.infer

export const CapabilityProblemEntitySchema = type({
  'documents?': type('string[]').describe(
    'List of document IDs to which the verification errors related to the capabilities correspond to.',
  ),
  'id?': type('string').describe('The ID of the entity.'),
  'owner?': CapabilityProblemEntityRecursiveSchema.describe(
    'Contains details about the owner of the entity that has an error.',
  ),
  'type?': type("'BankAccount' | 'Document' | 'LegalEntity'").describe(
    'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
  ),
  '+': 'reject',
})

export type CapabilityProblemEntity = typeof CapabilityProblemEntitySchema.infer

export const RemediatingActionSchema = type({
  'code?': type('string').describe('The remediating action code.'),
  'message?': type('string').describe(
    'A description of how you can resolve the verification error.',
  ),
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
    .describe('Contains the capabilities that the verification error applies to.'),
  'code?': type('string').describe('The verification error code.'),
  'message?': type('string').describe('A description of the error.'),
  'type?': type("'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus'").describe(
    'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
  ),
  'remediatingActions?': type(RemediatingActionSchema)
    .array()
    .describe('Contains the actions that you can take to resolve the verification error.'),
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
    .describe('Contains the capabilities that the verification error applies to.'),
  'code?': type('string').describe('The verification error code.'),
  'message?': type('string').describe('A description of the error.'),
  'remediatingActions?': type(RemediatingActionSchema)
    .array()
    .describe('Contains the actions that you can take to resolve the verification error.'),
  'subErrors?': type(VerificationErrorRecursiveSchema)
    .array()
    .describe('Contains more granular information about the verification error.'),
  'type?': type("'dataMissing' | 'dataReview' | 'invalidInput' | 'pendingStatus'").describe(
    'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
  ),
  '+': 'reject',
})

export type VerificationError = typeof VerificationErrorSchema.infer

export const CapabilityProblemSchema = type({
  'entity?': CapabilityProblemEntitySchema.describe(
    'Contains the type of the entity and the corresponding ID.',
  ),
  'verificationErrors?': type(VerificationErrorSchema)
    .array()
    .describe('Contains information about the verification error.'),
  '+': 'reject',
})

export type CapabilityProblem = typeof CapabilityProblemSchema.infer

export const AccountSupportingEntityCapabilitySchema = type({
  'allowed?': type('boolean').describe(
    'Indicates whether the supporting entity capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
  ),
  'allowedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
  ),
  'id?': type('string').describe('The ID of the supporting entity.'),
  'requested?': type('boolean').describe(
    'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
  ),
  'requestedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'verificationStatus?': type("'invalid' | 'pending' | 'rejected' | 'valid'").describe(
    'The status of the verification checks for the supporting entity capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
  ),
  '+': 'reject',
})

export type AccountSupportingEntityCapability = typeof AccountSupportingEntityCapabilitySchema.infer

export const AccountHolderCapabilitySchema = type({
  'allowed?': type('boolean').describe(
    'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
  ),
  'allowedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'allowedSettings?': CapabilitySettingsSchema.describe(
    'A JSON object containing the settings that are allowed for the account holder.',
  ),
  'enabled?': type('boolean').describe(
    'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
  ),
  'problems?': type(CapabilityProblemSchema)
    .array()
    .describe('Contains verification errors and the actions that you can take to resolve them.'),
  'requested?': type('boolean').describe(
    'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
  ),
  'requestedLevel?': type("'high' | 'low' | 'medium' | 'notApplicable'").describe(
    'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
  ),
  'requestedSettings?': CapabilitySettingsSchema.describe(
    'A JSON object containing the settings that were requested for the account holder.',
  ),
  'transferInstruments?': type(AccountSupportingEntityCapabilitySchema)
    .array()
    .describe('Contains the status of the transfer instruments associated with this capability. '),
  'verificationStatus?': type("'invalid' | 'pending' | 'rejected' | 'valid'").describe(
    'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
  ),
  '+': 'reject',
})

export type AccountHolderCapability = typeof AccountHolderCapabilitySchema.infer

export const AddressSchema = type({
  city: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The name of the city. Maximum length: 3000 characters.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  houseNumberOrName: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('The number or name of the house. Maximum length: 3000 characters.'),
  postalCode: type('string').describe(
    'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
  ),
  street: type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    ),
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const PhoneSchema = type({
  number: type('string').describe(
    'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
  ),
  type: type("'landline' | 'mobile'").describe(
    'Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n',
  ),
  '+': 'reject',
})

export type Phone = typeof PhoneSchema.infer

export const ContactDetailsSchema = type({
  address: AddressSchema.describe('The address of the account holder.'),
  email: type('string').describe('The email address of the account holder.'),
  phone: PhoneSchema.describe('The phone number of the account holder.'),
  'webAddress?': type('string').describe("The URL of the account holder's website."),
  '+': 'reject',
})

export type ContactDetails = typeof ContactDetailsSchema.infer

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
    .describe('The names of the capabilities to be disallowed.'),
  'entityIds?': type('string[]').describe(
    'The unique identifiers of the bank account(s) that the deadline applies to',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that verification is due by before capabilities are disallowed.'),
  '+': 'reject',
})

export type VerificationDeadline = typeof VerificationDeadlineSchema.infer

export const AccountHolderSchema = type({
  'balancePlatform?': type('string').describe(
    'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
  ),
  'capabilities?': type({ '[string]': AccountHolderCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'contactDetails?': ContactDetailsSchema.describe('Contact details of the account holder.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the account holder.'),
  id: type('string').describe('The unique identifier of the account holder.'),
  legalEntityId: type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountHolderCode?': type('string').describe(
    'The unique identifier of the migrated account holder in the classic integration.',
  ),
  'primaryBalanceAccount?': type('string').describe(
    "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the account holder.'),
  'status?': type("'active' | 'closed' | 'suspended'").describe(
    'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
  ),
  'timeZone?': type('string').describe(
    'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  'verificationDeadlines?': type(VerificationDeadlineSchema)
    .array()
    .describe(
      'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
    ),
  '+': 'reject',
})

export type AccountHolder = typeof AccountHolderSchema.infer

export const AccountHolderInfoSchema = type({
  'balancePlatform?': type('string').describe(
    'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
  ),
  'capabilities?': type({ '[string]': AccountHolderCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'contactDetails?': ContactDetailsSchema.describe('Contact details of the account holder.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the account holder.'),
  legalEntityId: type('string').describe(
    'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountHolderCode?': type('string').describe(
    'The unique identifier of the migrated account holder in the classic integration.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the account holder.'),
  'timeZone?': type('string').describe(
    'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  '+': 'reject',
})

export type AccountHolderInfo = typeof AccountHolderInfoSchema.infer

export const AccountHolderUpdateRequestSchema = type({
  'balancePlatform?': type('string').describe(
    'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
  ),
  'capabilities?': type({ '[string]': AccountHolderCapabilitySchema }).describe(
    'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
  ),
  'contactDetails?': ContactDetailsSchema.describe('Contact details of the account holder.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the account holder.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountHolderCode?': type('string').describe(
    'The unique identifier of the migrated account holder in the classic integration.',
  ),
  'primaryBalanceAccount?': type('string').describe(
    "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the account holder.'),
  'status?': type("'active' | 'closed' | 'suspended'").describe(
    'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
  ),
  'timeZone?': type('string').describe(
    'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  'verificationDeadlines?': type(VerificationDeadlineSchema)
    .array()
    .describe(
      'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
    ),
  '+': 'reject',
})

export type AccountHolderUpdateRequest = typeof AccountHolderUpdateRequestSchema.infer

export const ActiveNetworkTokensRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of tokens.',
  ),
  '+': 'reject',
})

export type ActiveNetworkTokensRestriction = typeof ActiveNetworkTokensRestrictionSchema.infer

export const AdditionalBankIdentificationSchema = type({
  'code?': type('string').describe('The value of the additional bank identification.'),
  'type?': type("'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'").describe(
    'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
  ),
  '+': 'reject',
})

export type AdditionalBankIdentification = typeof AdditionalBankIdentificationSchema.infer

export const AdditionalBankIdentificationRequirementSchema = type({
  'additionalBankIdentificationType?': type(
    "'auBsbCode' | 'caRoutingNumber' | 'gbSortCode' | 'usRoutingNumber'",
  ).describe(
    'The type of additional bank identification, depending on the country.\n\nPossible values:\n\n * **auBsbCode**: The 6-digit [Australian Bank State Branch (BSB) code](https://en.wikipedia.org/wiki/Bank_state_branch), without separators or spaces.\n * **caRoutingNumber**: The 9-digit [Canadian routing number](https://en.wikipedia.org/wiki/Routing_number_(Canada)), in EFT format, without separators or spaces.\n * **gbSortCode**: The 6-digit [UK sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or spaces\n * **usRoutingNumber**: The 9-digit [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or spaces.',
  ),
  'description?': type('string').describe(
    'The description of the additional bank identification requirement.',
  ),
  type: type("'additionalBankIdentificationRequirement'").describe(
    '**additionalBankIdentificationRequirement**',
  ),
  '+': 'reject',
})

export type AdditionalBankIdentificationRequirement =
  typeof AdditionalBankIdentificationRequirementSchema.infer

export const AddressRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies the required address related fields for a particular route.',
  ),
  'requiredAddressFields?': type("'city' | 'country' | 'line1' | 'postalCode' | 'stateOrProvince'")
    .array()
    .describe('List of address fields.'),
  type: type("'addressRequirement'").describe('**addressRequirement**'),
  '+': 'reject',
})

export type AddressRequirement = typeof AddressRequirementSchema.infer

export const AmountMinMaxRequirementSchema = type({
  'description?': type('string').describe('Specifies the eligible amounts for a particular route.'),
  'max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum amount.'),
  'min?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minimum amount.'),
  type: type("'amountMinMaxRequirement'").describe('**amountMinMaxRequirement**'),
  '+': 'reject',
})

export type AmountMinMaxRequirement = typeof AmountMinMaxRequirementSchema.infer

export const AmountNonZeroDecimalsRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies for which routes the amount in a transfer request must have no non-zero decimal places, so the transfer can only be processed if the amount consists of round numbers.',
  ),
  type: type("'amountNonZeroDecimalsRequirement'").describe('**amountNonZeroDecimalsRequirement**'),
  '+': 'reject',
})

export type AmountNonZeroDecimalsRequirement = typeof AmountNonZeroDecimalsRequirementSchema.infer

export const AssociationDelegatedAuthenticationDataSchema = type({
  sdkOutput: type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'A base64-encoded block with the data required to authenticate the request. You obtain this information by using our authentication SDK.',
    ),
  '+': 'reject',
})

export type AssociationDelegatedAuthenticationData =
  typeof AssociationDelegatedAuthenticationDataSchema.infer

export const AssociationFinaliseRequestSchema = type({
  ids: type('string[]').describe(
    'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
  ),
  strongCustomerAuthentication: AssociationDelegatedAuthenticationDataSchema.describe(
    'Contains authentication information required to associate the resource with the SCA device.',
  ),
  type: type("'PaymentInstrument'").describe(
    'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
  ),
  '+': 'reject',
})

export type AssociationFinaliseRequest = typeof AssociationFinaliseRequestSchema.infer

export const AssociationFinaliseResponseSchema = type({
  'deviceId?': type('string').describe(
    'The unique identifier of the SCA device you associated with a resource.',
  ),
  'ids?': type('string[]').describe(
    'The list of unique identifiers of the resources that you associated with the SCA device.',
  ),
  type: type("'PAYMENT_INSTRUMENT'").describe(
    'The type of resource that you associated with the SCA device.',
  ),
  '+': 'reject',
})

export type AssociationFinaliseResponse = typeof AssociationFinaliseResponseSchema.infer

export const AssociationInitiateRequestSchema = type({
  ids: type('string[]').describe(
    'The list of unique identifiers of the resources that you are associating with the SCA device.\n\nMaximum: 5 strings.',
  ),
  type: type("'PaymentInstrument'").describe(
    'The type of resource that you are associating with the SCA device.\n\nPossible value: **PaymentInstrument**',
  ),
  '+': 'reject',
})

export type AssociationInitiateRequest = typeof AssociationInitiateRequestSchema.infer

export const AssociationInitiateResponseSchema = type({
  'sdkInput?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'A string that you must pass to the authentication SDK to continue with the association process.',
    ),
  '+': 'reject',
})

export type AssociationInitiateResponse = typeof AssociationInitiateResponseSchema.infer

export const AuthenticationSchema = type({
  'email?': type('string').describe('The email address where the one-time password (OTP) is sent.'),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
    ),
  'phone?': PhoneSchema.describe(
    'The phone number where the one-time password (OTP) is sent.\n\nThis object must have:\n\n* A `type` set to **mobile**.\n\n* A `number` with a valid country code.\n\n* A `number` with more than 4 digits, excluding the country code.\n\n>Make sure to verify that the card user owns the phone number.',
  ),
  '+': 'reject',
})

export type Authentication = typeof AuthenticationSchema.infer

export const BRLocalAccountIdentificationSchema = type({
  accountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The bank account number, without separators or whitespace.'),
  bankCode: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('The 3-digit bank code, with leading zeros.'),
  branchNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The bank account branch number, without separators or whitespace.'),
  'ispb?': type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('The 8-digit ISPB, with leading zeros.'),
  type: type("'brLocal'").describe('**brLocal**'),
  '+': 'reject',
})

export type BRLocalAccountIdentification = typeof BRLocalAccountIdentificationSchema.infer

export const BalanceSchema = type({
  available: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The balance available for use.'),
  balance: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sum of the transactions that have already been settled.'),
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
  ),
  'pending?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The sum of the transactions that will be settled in the future.'),
  'pendingAvailable?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The balance that will become the available balance after the pending balance is settled.\n\nThe pending available balance is equal to the lower of the following:\n- The `pending` balance\n- The `pending` balance plus the `available` balance.',
    ),
  reserved: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The balance currently held in reserve.'),
  '+': 'reject',
})

export type Balance = typeof BalanceSchema.infer

export const PlatformPaymentConfigurationSchema = type({
  'salesDayClosingTime?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe(
    'Specifies at what time a sales day ends for this account.\n\nPossible values: Time in **"HH:MM"** format. **HH** ranges from **00** to **07**. **MM** must be **00**.\n\nDefault value: **"00:00"**.',
  ),
  'settlementDelayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Specifies after how many business days the funds in a settlement batch are made available in this balance account. Requires Custom Sales Day Payout to be enabled for your balance account. Contact your account manager or implementation manager to enable this.\n\nPossible values: **1** to **20**, or **null**.\n\nDefault value: **null**.',
  ),
  '+': 'reject',
})

export type PlatformPaymentConfiguration = typeof PlatformPaymentConfigurationSchema.infer

export const BalanceAccountSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
  ),
  'balances?': type(BalanceSchema)
    .array()
    .describe('List of balances with the amount and currency.'),
  'defaultCurrencyCode?': type('string').describe(
    'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    ),
  id: type('string').describe('The unique identifier of the balance account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountCode?': type('string').describe(
    'The unique identifier of the account of the migrated account holder in the classic integration.',
  ),
  'platformPaymentConfiguration?': PlatformPaymentConfigurationSchema.describe(
    'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the balance account, maximum 150 characters.'),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the balance account, set to **active** by default. \n',
  ),
  'timeZone?': type('string').describe(
    'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  '+': 'reject',
})

export type BalanceAccount = typeof BalanceAccountSchema.infer

export const BalanceAccountBaseSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
  ),
  'defaultCurrencyCode?': type('string').describe(
    'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    ),
  id: type('string').describe('The unique identifier of the balance account.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountCode?': type('string').describe(
    'The unique identifier of the account of the migrated account holder in the classic integration.',
  ),
  'platformPaymentConfiguration?': PlatformPaymentConfigurationSchema.describe(
    'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the balance account, maximum 150 characters.'),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the balance account, set to **active** by default. \n',
  ),
  'timeZone?': type('string').describe(
    'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  '+': 'reject',
})

export type BalanceAccountBase = typeof BalanceAccountBaseSchema.infer

export const BalanceAccountInfoSchema = type({
  accountHolderId: type('string').describe(
    'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
  ),
  'defaultCurrencyCode?': type('string').describe(
    'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'migratedAccountCode?': type('string').describe(
    'The unique identifier of the account of the migrated account holder in the classic integration.',
  ),
  'platformPaymentConfiguration?': PlatformPaymentConfigurationSchema.describe(
    'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the balance account, maximum 150 characters.'),
  'timeZone?': type('string').describe(
    'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  '+': 'reject',
})

export type BalanceAccountInfo = typeof BalanceAccountInfoSchema.infer

export const BalanceAccountUpdateRequestSchema = type({
  'accountHolderId?': type('string').describe(
    'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'A human-readable description of the balance account. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
    ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
  ),
  'platformPaymentConfiguration?': PlatformPaymentConfigurationSchema.describe(
    'Contains key-value pairs to configure the sales day closing time and settlement delay for a balance account.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference to the balance account.'),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the balance account. Payment instruments linked to the balance account can only be used if the balance account status is **active**.\n\nPossible values: **active**, **closed**, **suspended**.',
  ),
  'timeZone?': type('string').describe(
    'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
  ),
  '+': 'reject',
})

export type BalanceAccountUpdateRequest = typeof BalanceAccountUpdateRequestSchema.infer

export const BalancePlatformSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description of the balance platform.'),
  id: type('string').describe('The unique identifier of the balance platform.'),
  'status?': type('string').describe(
    'The status of the balance platform.\n\nPossible values: **Active**, **Inactive**, **Closed**, **Suspended**.',
  ),
  '+': 'reject',
})

export type BalancePlatform = typeof BalancePlatformSchema.infer

export const SweepCounterpartySchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the destination or source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\n\n > If you are updating the counterparty from a transfer instrument to a balance account, set `transferInstrumentId` to **null**.',
  ),
  'merchantAccount?': type('string').describe(
    'The merchant account that will be the source of funds.\n\nYou can only use this parameter with sweeps of `type` **pull** and if you are processing payments with Adyen.',
  ),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the destination or source [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) depending on the sweep `type`\n\n. To set up automated top-up sweeps to balance accounts in your [marketplace](https://docs.adyen.com/marketplaces/top-up-balance-account/#before-you-begin) or [platform](https://docs.adyen.com/platforms/top-up-balance-account/#before-you-begin), use this parameter in combination with a `merchantAccount` and a sweep `type` of **pull**.\n\nTop-up sweeps start a direct debit request from the source transfer instrument. Contact Adyen Support to enable this feature.> If you are updating the counterparty from a balance account to a transfer instrument, set `balanceAccountId` to **null**.',
  ),
  '+': 'reject',
})

export type SweepCounterparty = typeof SweepCounterpartySchema.infer

export const SweepScheduleSchema = type({
  'cronExpression?': type('string').describe(
    'A [cron expression](https://en.wikipedia.org/wiki/Cron#CRON_expression) that is used to set the sweep schedule. The schedule uses the time zone of the balance account. \nFor example, **30 17 * * MON** schedules a sweep every Monday at 17:30.\n\nThe expression must have five values separated by a single space in the following order:\n\n* Minute: **0-59**\n\n* Hour: **0-23**\n\n* Day of the month: **1-31**\n\n* Month: **1-12** or **JAN-DEC**\n\n* Day of the week: **0-7** (0 and 7 are Sunday) or **MON-SUN**.\n\nThe following non-standard characters are supported: **&ast;**, **L**, **#**, **W** and **/**. See [crontab guru](https://crontab.guru/) for more examples.\n\nRequired when `type` is **cron**.\n',
  ),
  type: type("'daily' | 'weekly' | 'monthly' | 'balance' | 'cron'").describe(
    'The schedule type.\n\nPossible values:\n\n* **cron**: push out funds based on a `cronExpression`.\n\n* **daily**: push out funds daily at 07:00 AM CET.\n\n* **weekly**: push out funds every Monday at 07:00 AM CET.\n\n* **monthly**: push out funds every first of the month at 07:00 AM CET.\n\n* **balance**: execute the sweep instantly if the `triggerAmount` is reached.\n',
  ),
  '+': 'reject',
})

export type SweepSchedule = typeof SweepScheduleSchema.infer

export const SweepConfigurationV2Schema = type({
  'category?': type("'bank' | 'internal' | 'platformPayment'").describe(
    'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
  ),
  counterparty: SweepCounterpartySchema.describe(
    'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  ),
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
  ),
  'description?': type('string').describe(
    "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
  ),
  id: type('string').describe('The unique identifier of the sweep.'),
  'priorities?': type("'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'")
    .array()
    .describe(
      'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    ),
  'reason?': type(
    "'accountHierarchyNotActive' | 'amountLimitExceeded' | 'approved' | 'counterpartyAccountBlocked' | 'counterpartyAccountClosed' | 'counterpartyAccountNotFound' | 'counterpartyAddressRequired' | 'counterpartyBankTimedOut' | 'counterpartyBankUnavailable' | 'directDebitNotSupported' | 'error' | 'notEnoughBalance' | 'refusedByCounterpartyBank' | 'routeNotFound' | 'transferInstrumentDoesNotExist' | 'unknown'",
  ).describe('The reason for disabling the sweep.'),
  'reasonDetail?': type('string').describe('The human readable reason for disabling the sweep.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Your reference for the sweep configuration.'),
  'referenceForBeneficiary?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    ),
  schedule: SweepScheduleSchema.describe(
    'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
  ),
  'sweepAmount?': AmountSchema.describe(
    'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'targetAmount?': AmountSchema.describe(
    'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'triggerAmount?': AmountSchema.describe(
    'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  ),
  'type?': type("'pull' | 'push'").describe(
    'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
  ),
  '+': 'reject',
})

export type SweepConfigurationV2 = typeof SweepConfigurationV2Schema.infer

export const BalanceSweepConfigurationsResponseSchema = type({
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  sweeps: type(SweepConfigurationV2Schema)
    .array()
    .describe('List of sweeps associated with the balance account.'),
  '+': 'reject',
})

export type BalanceSweepConfigurationsResponse =
  typeof BalanceSweepConfigurationsResponseSchema.infer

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

export const BankAccountSchema = type({
  accountIdentification: type(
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
                              type(
                                type(AULocalAccountIdentificationSchema).and({ type: "'auLocal'" }),
                              ).or(
                                type(BRLocalAccountIdentificationSchema).and({ type: "'brLocal'" }),
                              ),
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
    .describe(
      'Contains the bank account details. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
    ),
  '+': 'reject',
})

export type BankAccount = typeof BankAccountSchema.infer

export const BankAccountDetailsSchema = type({
  'accountNumber?': type('string').describe(
    'The bank account number, without separators or whitespace.',
  ),
  'accountType?': type('string').describe(
    'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
  ),
  'branchNumber?': type('string').describe(
    'The bank account branch number, without separators or whitespace',
  ),
  'formFactor?': type('string').describe(
    'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
  ),
  'iban?': type('string').describe(
    'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
  ),
  'routingNumber?': type('string').describe(
    'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
  ),
  'sortCode?': type('string').describe(
    'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
  ),
  type: type('string').describe('**iban** or **usLocal** or **ukLocal**'),
  '+': 'reject',
})

export type BankAccountDetails = typeof BankAccountDetailsSchema.infer

export const BankAccountIdentificationTypeRequirementSchema = type({
  'bankAccountIdentificationTypes?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe('List of bank account identification types: eg.; [iban , numberAndBic]'),
  'description?': type('string').describe(
    'Specifies the bank account details for a particular route per required field in this object depending on the country of the bank account and the currency of the transfer.',
  ),
  type: type("'bankAccountIdentificationTypeRequirement'").describe(
    '**bankAccountIdentificationTypeRequirement**',
  ),
  '+': 'reject',
})

export type BankAccountIdentificationTypeRequirement =
  typeof BankAccountIdentificationTypeRequirementSchema.infer

export const BankAccountIdentificationValidationRequestSchema = type({
  accountIdentification: type(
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
                              type(
                                type(AULocalAccountIdentificationSchema).and({ type: "'auLocal'" }),
                              ).or(
                                type(BRLocalAccountIdentificationSchema).and({ type: "'brLocal'" }),
                              ),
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
    .describe('Bank account identification.'),
  '+': 'reject',
})

export type BankAccountIdentificationValidationRequest =
  typeof BankAccountIdentificationValidationRequestSchema.infer

export const BankAccountModelSchema = type({
  'formFactor?': type("'physical' | 'unknown' | 'virtual' | null").describe(
    'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
  ),
  '+': 'reject',
})

export type BankAccountModel = typeof BankAccountModelSchema.infer

export const BankIdentificationSchema = type({
  'country?': type('string').describe(
    'Two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.',
  ),
  'identification?': type('string').describe('The bank identification code.'),
  'identificationType?': type("'bic' | 'iban' | 'routingNumber' | 'sortCode'").describe(
    'The type of the identification.\n\nPossible values: **iban**, **routingNumber**, **sortCode**, **bic**.',
  ),
  '+': 'reject',
})

export type BankIdentification = typeof BankIdentificationSchema.infer

export const BrandVariantsRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('string[]').describe(
    'List of card brand variants.\n\nPossible values: \n\n- **mc**, **mccredit**, **mccommercialcredit_b2b**, **mcdebit**, **mcbusinessdebit**, **mcbusinessworlddebit**, **mcprepaid**, **mcmaestro**\n\n - **visa**, **visacredit**, **visadebit**, **visaprepaid**.\n\nYou can specify a rule for a generic variant. For example, to create a rule for all Mastercard payment instruments, use **mc**. The rule is applied to all payment instruments under **mc**, such as **mcbusinessdebit** and **mcdebit**.\n\n',
  ),
  '+': 'reject',
})

export type BrandVariantsRestriction = typeof BrandVariantsRestrictionSchema.infer

export const BulkAddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  'company?': type('string').describe('The name of the company.'),
  country: type('string').describe(
    'The two-character ISO-3166-1 alpha-2 country code. For example, **US**.',
  ),
  'email?': type('string').describe('The email address.'),
  'houseNumberOrName?': type('string').describe('The house number or name.'),
  'line1?': type('string').describe(
    'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
  ),
  'line2?': type('string').describe(
    'Additional information about the delivery address. For example, an apartment number.',
  ),
  'line3?': type('string').describe('Additional information about the delivery address.'),
  'mobile?': type('string').describe('The full telephone number.'),
  'name?': type('string').describe(
    'The recipient’s name (person or contact), for example ‘John Doe’.',
  ),
  'postalCode?': type('string').describe(
    'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
  ),
  'street?': type('string').describe('The streetname of the house.'),
  '+': 'reject',
})

export type BulkAddress = typeof BulkAddressSchema.infer

export const CapitalBalanceSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  fee: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Fee amount.'),
  principal: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Principal amount.'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total amount. A sum of principal amount and fee amount.'),
  '+': 'reject',
})

export type CapitalBalance = typeof CapitalBalanceSchema.infer

export const GrantLimitSchema = type({
  'amount?': AmountSchema.describe('The amount available on the grant account.'),
  '+': 'reject',
})

export type GrantLimit = typeof GrantLimitSchema.infer

export const CapitalGrantAccountSchema = type({
  'balances?': type(CapitalBalanceSchema).array().describe('The balances of the grant account.'),
  'fundingBalanceAccountId?': type('string').describe(
    'The unique identifier of the balance account used to fund the grant.',
  ),
  'id?': type('string').describe('The identifier of the grant account.'),
  'limits?': type(GrantLimitSchema).array().describe('The limits of the grant account.'),
  '+': 'reject',
})

export type CapitalGrantAccount = typeof CapitalGrantAccountSchema.infer

export const CardConfigurationSchema = type({
  'activation?': type('string').describe(
    'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
  ),
  'activationUrl?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
    ),
  'bulkAddress?': BulkAddressSchema.describe(
    'Overrides the shipment bulk address defined in the card configuration profile.',
  ),
  'cardImageId?': type('string').describe(
    'The unique identifier of the card image. This image is printed on the full front of the card.',
  ),
  'carrier?': type('string').describe(
    'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
  ),
  'carrierImageId?': type('string').describe(
    'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
  ),
  configurationProfileId: type('string').describe(
    'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
  ),
  'currency?': type('string').describe(
    'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
  ),
  'envelope?': type('string').describe(
    'Overrides the envelope design ID defined in the card configuration profile. ',
  ),
  'insert?': type('string').describe(
    'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
  ),
  'language?': type('string').describe(
    'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code of the card. For example, **en**.',
  ),
  'logoImageId?': type('string').describe(
    'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
  ),
  'pinMailer?': type('string').describe(
    'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
  ),
  'printLine?': type('string').describe(
    'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
  ),
  'shipmentMethod?': type('string').describe(
    'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
  ),
  '+': 'reject',
})

export type CardConfiguration = typeof CardConfigurationSchema.infer

export const DeliveryAddressSchema = type({
  'city?': type('string').describe('The name of the city.'),
  country: type('string').describe(
    "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
  ),
  'line1?': type('string').describe(
    'The name of the street. Do not include the number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **Simon Carmiggeltstraat**.',
  ),
  'line2?': type('string').describe(
    'The number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **6-50**.',
  ),
  'line3?': type('string').describe('Additional information about the delivery address.'),
  'postalCode?': type('string').describe(
    'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
  ),
  'stateOrProvince?': type('string').describe(
    'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
  ),
  '+': 'reject',
})

export type DeliveryAddress = typeof DeliveryAddressSchema.infer

export const NameSchema = type({
  firstName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The first name.'),
  lastName: type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('The last name.'),
  '+': 'reject',
})

export type Name = typeof NameSchema.infer

export const PhoneNumberSchema = type({
  'phoneCountryCode?': type('string').describe(
    'The two-character ISO-3166-1 alpha-2 country code of the phone number.\nFor example, **US** or **NL**.',
  ),
  'phoneNumber?': type('string').describe(
    'The phone number.\nThe inclusion of the phone number country code is not necessary.',
  ),
  'phoneType?': type("'Fax' | 'Landline' | 'Mobile' | 'SIP'").describe(
    'The type of the phone number.\nPossible values: **Landline**, **Mobile**, **SIP**, **Fax**.',
  ),
  '+': 'reject',
})

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const DeliveryContactSchema = type({
  address: DeliveryAddressSchema.describe('The address of the contact.'),
  'company?': type('string').describe('The company name of the contact.'),
  'email?': type('string').describe('The email address of the contact.'),
  'fullPhoneNumber?': type('string').describe(
    'The full phone number of the contact provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
  ),
  name: NameSchema.describe('The name of the contact.'),
  'phoneNumber?': PhoneNumberSchema.describe('The phone number of the contact.'),
  'webAddress?': type('string').describe("The URL of the contact's website."),
  '+': 'reject',
})

export type DeliveryContact = typeof DeliveryContactSchema.infer

export const ExpirySchema = type({
  'month?': type('string').describe('The month in which the card will expire.'),
  'year?': type('string').describe('The year in which the card will expire.'),
  '+': 'reject',
})

export type Expiry = typeof ExpirySchema.infer

export const CardSchema = type({
  'authentication?': AuthenticationSchema.describe(
    "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
  ),
  'bin?': type('string').describe('The bank identification number (BIN) of the card number.'),
  brand: type('string').describe(
    'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
  ),
  brandVariant: type('string').describe(
    'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
  ),
  cardholderName: type('string')
    .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
    .describe('The name of the cardholder.\n Maximum length: 26 characters.'),
  'configuration?': CardConfigurationSchema.describe(
    'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
  ),
  'cvc?': type('string').describe(
    'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
  ),
  'deliveryContact?': DeliveryContactSchema.describe(
    'The delivery contact (name and address) for physical card delivery.',
  ),
  'expiration?': ExpirySchema.describe('The expiration date of the card.'),
  formFactor: type("'physical' | 'unknown' | 'virtual'").describe(
    'The form factor of the card.\nPossible values: **virtual**, **physical**.',
  ),
  'lastFour?': type('string').describe('Last last four digits of the card number.'),
  'number?': type('string').describe(
    'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
  ),
  'threeDSecure?': type('string').describe(
    'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
  ),
  'usage?': type('string').describe(
    'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
  ),
  '+': 'reject',
})

export type Card = typeof CardSchema.infer

export const CardInfoSchema = type({
  'authentication?': AuthenticationSchema.describe(
    "Contains the card user's password and mobile phone number. This is required when you issue cards that can be used to make online payments within the EEA and the UK, or can be added to digital wallets. Refer to [3D Secure and digital wallets](https://docs.adyen.com/issuing/3d-secure-and-wallets) for more information.",
  ),
  brand: type('string').describe(
    'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
  ),
  brandVariant: type('string').describe(
    'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
  ),
  cardholderName: type('string')
    .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters'))
    .describe('The name of the cardholder.\n Maximum length: 26 characters.'),
  'configuration?': CardConfigurationSchema.describe(
    'Contains information about the configuration profile for your cards. The configuration profile consists of settings required when creating a physical or a virtual card. You identify a configuration profile with its `configurationProfileId`.\n\nWhen you provide this field in a request, you can override the settings of an existing configuration profile.\n\nReach out to your Adyen contact to get the values that you can send in this object.',
  ),
  'deliveryContact?': DeliveryContactSchema.describe(
    'The delivery contact (name and address) for physical card delivery.',
  ),
  formFactor: type("'physical' | 'unknown' | 'virtual'").describe(
    'The form factor of the card.\nPossible values: **virtual**, **physical**.',
  ),
  'threeDSecure?': type('string').describe(
    'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
  ),
  'usage?': type('string').describe(
    'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
  ),
  '+': 'reject',
})

export type CardInfo = typeof CardInfoSchema.infer

export const CardOrderSchema = type({
  'beginDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the card order is created.'),
  'cardManufacturingProfileId?': type('string').describe(
    'The unique identifier of the card manufacturer profile.',
  ),
  'closedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the card order processing ends.'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when you manually closed the card order.\n\nCard orders are automatically closed by the end of the day it was created. If you manually closed it beforehand, the closing date is shown as the `endDate`.',
  ),
  'id?': type('string').describe('The unique identifier of the card order.'),
  'lockDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the card order processing begins.'),
  'serviceCenter?': type('string').describe('The service center.'),
  'status?': type("'closed' | 'open'").describe(
    'The status of the card order.\n\nPossible values: **Open**, **Closed**.',
  ),
  '+': 'reject',
})

export type CardOrder = typeof CardOrderSchema.infer

export const CardOrderItemDeliveryStatusSchema = type({
  'errorMessage?': type('string').describe('An error message.'),
  'status?': type(
    "'created' | 'delivered' | 'notApplicable' | 'processing' | 'produced' | 'rejected' | 'shipped' | 'unknown'",
  ).describe('The status of the PIN delivery.'),
  'trackingNumber?': type('string').describe('The tracking number of the PIN delivery.'),
  '+': 'reject',
})

export type CardOrderItemDeliveryStatus = typeof CardOrderItemDeliveryStatusSchema.infer

export const CardOrderItemSchema = type({
  'balancePlatform?': type('string').describe('The unique identifier of the balance platform.'),
  'card?': CardOrderItemDeliveryStatusSchema.describe(
    'The status of the card delivery.\n\nPossible values: **created**, **rejected**, **processing**, **produced**, **shipped**, **delivered**, **notApplicable**, **unknown**. ',
  ),
  'cardOrderItemId?': type('string').describe('The unique identifier of the card order item.'),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
  ),
  'id?': type('string').describe('The ID of the resource.'),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the payment instrument related to the card order item.',
  ),
  'pin?': CardOrderItemDeliveryStatusSchema.describe(
    'Contains information about the status of the PIN delivery.',
  ),
  'shippingMethod?': type('string').describe(
    'The shipping method used to deliver the card or the PIN.',
  ),
  '+': 'reject',
})

export type CardOrderItem = typeof CardOrderItemSchema.infer

export const CounterpartySchema = type({
  'bankAccount?': BankAccountSchema.describe('Contains information about the bank account.'),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
  ),
  '+': 'reject',
})

export type Counterparty = typeof CounterpartySchema.infer

export const CounterpartyBankRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(BankIdentificationSchema)
    .array()
    .describe('The list of counterparty bank institutions to be evaluated.'),
  '+': 'reject',
})

export type CounterpartyBankRestriction = typeof CounterpartyBankRestrictionSchema.infer

export const CounterpartyTypesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type("'balanceAccount' | 'bankAccount' | 'card' | 'transferInstrument'")
    .array()
    .describe('The list of counterparty types to be evaluated.'),
  '+': 'reject',
})

export type CounterpartyTypesRestriction = typeof CounterpartyTypesRestrictionSchema.infer

export const CountriesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('string[]').describe(
    'List of two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes.',
  ),
  '+': 'reject',
})

export type CountriesRestriction = typeof CountriesRestrictionSchema.infer

export const CreateSweepConfigurationV2Schema = type({
  'category?': type("'bank' | 'internal' | 'platformPayment'").describe(
    'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
  ),
  counterparty: SweepCounterpartySchema.describe(
    'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  ),
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
  ),
  'description?': type('string').describe(
    "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
  ),
  'priorities?': type("'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'")
    .array()
    .describe(
      'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    ),
  'reason?': type(
    "'accountHierarchyNotActive' | 'amountLimitExceeded' | 'approved' | 'counterpartyAccountBlocked' | 'counterpartyAccountClosed' | 'counterpartyAccountNotFound' | 'counterpartyAddressRequired' | 'counterpartyBankTimedOut' | 'counterpartyBankUnavailable' | 'directDebitNotSupported' | 'error' | 'notEnoughBalance' | 'refusedByCounterpartyBank' | 'routeNotFound' | 'transferInstrumentDoesNotExist' | 'unknown'",
  ).describe('The reason for disabling the sweep.'),
  'reasonDetail?': type('string').describe('The human readable reason for disabling the sweep.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Your reference for the sweep configuration.'),
  'referenceForBeneficiary?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    ),
  schedule: SweepScheduleSchema.describe(
    'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
  ),
  'sweepAmount?': AmountSchema.describe(
    'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'targetAmount?': AmountSchema.describe(
    'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'triggerAmount?': AmountSchema.describe(
    'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  ),
  'type?': type("'pull' | 'push'").describe(
    'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
  ),
  '+': 'reject',
})

export type CreateSweepConfigurationV2 = typeof CreateSweepConfigurationV2Schema.infer

export const DayOfWeekRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(
    "'friday' | 'monday' | 'saturday' | 'sunday' | 'thursday' | 'tuesday' | 'wednesday'",
  )
    .array()
    .describe(
      'List of days of the week.\n\nPossible values: **monday**, **tuesday**, **wednesday**, **thursday**, **friday**, **saturday**, **sunday**.\n\n',
    ),
  '+': 'reject',
})

export type DayOfWeekRestriction = typeof DayOfWeekRestrictionSchema.infer

export const DelegatedAuthenticationDataSchema = type({
  sdkOutput: type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'A base64-encoded block with the data required to register the SCA device. You obtain this information by using our authentication SDK.',
    ),
  '+': 'reject',
})

export type DelegatedAuthenticationData = typeof DelegatedAuthenticationDataSchema.infer

export const DeviceSchema = type({
  'id?': type('string').describe('The unique identifier of the SCA device.'),
  'name?': type('string').describe(
    'The name of the SCA device. You can show this name to your user to help them identify the device.',
  ),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the payment instrument that is associated with the SCA device.',
  ),
  'type?': type("'ios' | 'android' | 'browser'").describe(
    'The type of device.\n\nPossible values: **ios**, **android**, **browser**.',
  ),
  '+': 'reject',
})

export type Device = typeof DeviceSchema.infer

export const PhoneInfoSchema = type({
  'hashedNumber?': type('string').describe(
    'The hashed value of the phone number used to provision the network token.',
  ),
  'lastFourDigits?': type('string').describe(
    'The last four digits of the phone number used to provision the network token.',
  ),
  'number?': type('string').describe(
    'The full phone number of the device used to provision the network token.',
  ),
  '+': 'reject',
})

export type PhoneInfo = typeof PhoneInfoSchema.infer

export const DeviceInfoSchema = type({
  'formFactor?': type('string').describe('The type of device used to provision the network token.'),
  'osName?': type('string').describe(
    'The operating system of the device used to provision the network token.',
  ),
  'phone?': PhoneInfoSchema.describe(
    'The information about the phone number of the device used to provision the the network token. This object is conditionally returned and is available for up to 24 hours after the provisioning request (access to this field requires a specific user role, please contact your Adyen representative to request permission).',
  ),
  '+': 'reject',
})

export type DeviceInfo = typeof DeviceInfoSchema.infer

export const DifferentCurrenciesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('boolean').describe(
    'Checks the currency of the payment against the currency of the payment instrument.\n\nPossible values:\n\n- **true**: The currency of the payment is different from the currency of the payment instrument.\n\n- **false**: The currencies are the same.\n\n',
  ),
  '+': 'reject',
})

export type DifferentCurrenciesRestriction = typeof DifferentCurrenciesRestrictionSchema.infer

export const DurationSchema = type({
  'unit?': type("'days' | 'hours' | 'minutes' | 'months' | 'weeks'").describe(
    'The unit of time. You can only use **minutes** and **hours** if the `interval.type` is **sliding**.\n\nPossible values: **minutes**, **hours**, **days**, **weeks**, or **months**',
  ),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time by the unit. For example, 5 days.\n\nThe maximum duration is 90 days or an equivalent in other units. For example, 3 months.',
  ),
  '+': 'reject',
})

export type Duration = typeof DurationSchema.infer

export const EntryModesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(
    "'barcode' | 'chip' | 'cof' | 'contactless' | 'magstripe' | 'manual' | 'ocr' | 'server' | 'unknown'",
  )
    .array()
    .describe(
      'List of point-of-sale entry modes.\n\nPossible values: **barcode**, **chip**, **cof**, **contactless**, **magstripe**, **manual**, **ocr**, **server**.\n\n',
    ),
  '+': 'reject',
})

export type EntryModesRestriction = typeof EntryModesRestrictionSchema.infer

export const FeeSchema = type({
  amount: AmountSchema.describe('Contains the fee amount.'),
  '+': 'reject',
})

export type Fee = typeof FeeSchema.infer

export const NetworkTokenRequestorSchema = type({
  'id?': type('string').describe('The id of the network token requestor.'),
  'name?': type('string').describe('The name of the network token requestor.'),
  '+': 'reject',
})

export type NetworkTokenRequestor = typeof NetworkTokenRequestorSchema.infer

export const NetworkTokenSchema = type({
  'brandVariant?': type('string').describe(
    'The card brand variant of the payment instrument associated with the network token. For example, **mc_prepaid_mrw**.',
  ),
  'creationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date and time when the network token was created, in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) extended format. For example, **2025-03-19T10:15:30+01:00**..',
  ),
  'device?': DeviceInfoSchema.describe(
    'Contains information about the device used to provision the network token.',
  ),
  'id?': type('string').describe('The unique identifier of the network token.'),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the payment instrument to which this network token belongs to.',
  ),
  'status?': type("'active' | 'inactive' | 'suspended' | 'closed'").describe(
    'The status of the network token. Possible values: **active**, **inactive**, **suspended**, **closed**.',
  ),
  'tokenLastFour?': type('string').describe('The last four digits of the network token `id`.'),
  'tokenRequestor?': NetworkTokenRequestorSchema.describe(
    'The token requestor is an entity who requested tokenization of the card for secure payments.',
  ),
  'type?': type('string').describe('The type of network token. For example, **wallet**, **cof**.'),
  '+': 'reject',
})

export type NetworkToken = typeof NetworkTokenSchema.infer

export const GetNetworkTokenResponseSchema = type({
  token: NetworkTokenSchema.describe('The details of the network token.'),
  '+': 'reject',
})

export type GetNetworkTokenResponse = typeof GetNetworkTokenResponseSchema.infer

export const GetTaxFormResponseSchema = type({
  content: type('string').describe('The content of the tax form in Base64 format.'),
  'contentType?': type("'application/pdf'").describe(
    'The content type of the tax form.\n\nPossible values:\n*  **application/pdf**\n\n',
  ),
  '+': 'reject',
})

export type GetTaxFormResponse = typeof GetTaxFormResponseSchema.infer

export const RepaymentTermSchema = type({
  estimatedDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The estimated term for repaying the grant, in days.',
  ),
  'maximumDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum term for repaying the grant, in days. Only applies when `contractType` is **loan**.',
  ),
  '+': 'reject',
})

export type RepaymentTerm = typeof RepaymentTermSchema.infer

export const ThresholdRepaymentSchema = type({
  amount: AmountSchema.describe('The amount to be repaid on a 30-day basis.'),
  '+': 'reject',
})

export type ThresholdRepayment = typeof ThresholdRepaymentSchema.infer

export const RepaymentSchema = type({
  basisPoints: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The repayment that is deducted daily from incoming net volume, in [basis points](https://www.investopedia.com/terms/b/basispoint.asp).',
  ),
  'term?': RepaymentTermSchema.describe(
    'An object containing the details of the configuration for repayment term.',
  ),
  'threshold?': ThresholdRepaymentSchema.describe(
    'An object containing the details of the 30-day repayment threshold.',
  ),
  '+': 'reject',
})

export type Repayment = typeof RepaymentSchema.infer

export const GrantOfferSchema = type({
  accountHolderId: type('string').describe(
    'The identifier of the account holder to which the grant is offered.',
  ),
  'amount?': AmountSchema.describe('The principal amount of the grant.'),
  'contractType?': type("'cashAdvance' | 'loan'").describe(
    'The contract type of the grant offer. Possible value: **cashAdvance**, **loan**.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date of the grant offer validity period.'),
  'fee?': FeeSchema.describe('Details of the fee configuration.'),
  'id?': type('string').describe('The unique identifier of the grant offer.'),
  'repayment?': RepaymentSchema.describe('Details of the repayment configuration.'),
  'startsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting date of the grant offer validity period.'),
  '+': 'reject',
})

export type GrantOffer = typeof GrantOfferSchema.infer

export const GrantOffersSchema = type({
  grantOffers: type(GrantOfferSchema).array().describe('A list of available grant offers.'),
  '+': 'reject',
})

export type GrantOffers = typeof GrantOffersSchema.infer

export const HrefSchema = type({ 'href?': 'string' })

export type Href = typeof HrefSchema.infer

export const IbanAccountIdentificationRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies the allowed prefixes for the international bank account number as defined in the ISO-13616 standard.',
  ),
  'ibanPrefixes?': type('string[]').describe(
    'Contains the list of allowed prefixes for international bank accounts. For example: NL, US, UK.',
  ),
  type: type("'ibanAccountIdentificationRequirement'").describe(
    '**ibanAccountIdentificationRequirement**',
  ),
  '+': 'reject',
})

export type IbanAccountIdentificationRequirement =
  typeof IbanAccountIdentificationRequirementSchema.infer

export const InternationalTransactionRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('boolean').describe(
    'Boolean indicating whether transaction is an international transaction.\n\nPossible values:\n\n- **true**: The transaction is an international transaction.\n\n- **false**: The transaction is a domestic transaction.\n\n',
  ),
  '+': 'reject',
})

export type InternationalTransactionRestriction =
  typeof InternationalTransactionRestrictionSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const JSONObjectSchema = type({})

export type JSONObject = typeof JSONObjectSchema.infer

export const LinkSchema = type({
  'first?': HrefSchema.describe('The link to the first page of the list.'),
  'last?': HrefSchema.describe('The link to the last page of the list.'),
  'next?': HrefSchema.describe('The link to the next page of the list.'),
  'previous?': HrefSchema.describe('The link to the previous page of the list.'),
  'self?': HrefSchema.describe('The link to the list page you are currently viewing.'),
})

export type Link = typeof LinkSchema.infer

export const ListNetworkTokensResponseSchema = type({
  'networkTokens?': type(NetworkTokenSchema).array().describe('List of network tokens.'),
  '+': 'reject',
})

export type ListNetworkTokensResponse = typeof ListNetworkTokensResponseSchema.infer

export const MatchingTransactionsRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of transactions.',
  ),
  '+': 'reject',
})

export type MatchingTransactionsRestriction = typeof MatchingTransactionsRestrictionSchema.infer

export const MatchingValuesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type("'acquirerId' | 'amount' | 'currency' | 'merchantId' | 'merchantName'").array(),
  '+': 'reject',
})

export type MatchingValuesRestriction = typeof MatchingValuesRestrictionSchema.infer

export const MccsRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type('string[]').describe('List of merchant category codes (MCCs).'),
  '+': 'reject',
})

export type MccsRestriction = typeof MccsRestrictionSchema.infer

export const MerchantAcquirerPairSchema = type({
  'acquirerId?': type('string').describe('The acquirer ID.'),
  'merchantId?': type('string').describe('The merchant identification number (MID).'),
  '+': 'reject',
})

export type MerchantAcquirerPair = typeof MerchantAcquirerPairSchema.infer

export const StringMatchSchema = type({
  'operation?': type("'contains' | 'endsWith' | 'isEqualTo' | 'startsWith'").describe(
    'The type of string matching operation. Possible values:  **startsWith**, **endsWith**, **isEqualTo**, **contains**,',
  ),
  'value?': type('string').describe('The string to be matched.'),
  '+': 'reject',
})

export type StringMatch = typeof StringMatchSchema.infer

export const MerchantNamesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(StringMatchSchema).array(),
  '+': 'reject',
})

export type MerchantNamesRestriction = typeof MerchantNamesRestrictionSchema.infer

export const MerchantsRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(MerchantAcquirerPairSchema)
    .array()
    .describe('List of merchant ID and acquirer ID pairs.'),
  '+': 'reject',
})

export type MerchantsRestriction = typeof MerchantsRestrictionSchema.infer

export const NetworkTokenActivationDataRequestSchema = type({
  'sdkOutput?': type('string').describe(
    "A block of data automatically generated by Adyen's SDK for network token provisioning. This `sdkOutput` is required to create provisioning data for the network token.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
  ),
  '+': 'reject',
})

export type NetworkTokenActivationDataRequest = typeof NetworkTokenActivationDataRequestSchema.infer

export const NetworkTokenActivationDataResponseSchema = type({
  'sdkInput?': type('string').describe(
    "A block of data that contains the activation data for a network token. This `sdkInput` is required to initialize Adyen's SDK for network token provisioning.\n\nFor more information, see the repositories for Adyen's SDKs for network token provisioning:\n* [Adyen Apple Pay Provisioning SDK](https://github.com/Adyen/adyen-apple-pay-provisioning-ios).\n* [Adyen Google Wallet Provisioning SDK](https://github.com/Adyen/adyen-issuing-android)",
  ),
  '+': 'reject',
})

export type NetworkTokenActivationDataResponse =
  typeof NetworkTokenActivationDataResponseSchema.infer

export const PaginatedAccountHoldersResponseSchema = type({
  accountHolders: type(AccountHolderSchema).array().describe('List of account holders.'),
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  '+': 'reject',
})

export type PaginatedAccountHoldersResponse = typeof PaginatedAccountHoldersResponseSchema.infer

export const PaginatedBalanceAccountsResponseSchema = type({
  balanceAccounts: type(BalanceAccountBaseSchema).array().describe('List of balance accounts.'),
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  '+': 'reject',
})

export type PaginatedBalanceAccountsResponse = typeof PaginatedBalanceAccountsResponseSchema.infer

export const PaginatedGetCardOrderItemResponseSchema = type({
  data: type(CardOrderItemSchema)
    .array()
    .describe('List of card order items in the card order batch.'),
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  '+': 'reject',
})

export type PaginatedGetCardOrderItemResponse = typeof PaginatedGetCardOrderItemResponseSchema.infer

export const PaginatedGetCardOrderResponseSchema = type({
  'cardOrders?': type(CardOrderSchema)
    .array()
    .describe('Contains objects with information about card orders.'),
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  '+': 'reject',
})

export type PaginatedGetCardOrderResponse = typeof PaginatedGetCardOrderResponseSchema.infer

export const PaymentInstrumentSchema = type({
  'additionalBankAccountIdentifications?': type(
    type(IbanAccountIdentificationSchema).and({ type: "'iban'" }),
  )
    .array()
    .describe(
      'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
    ),
  balanceAccountId: type('string').describe(
    'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
  ),
  'bankAccount?': BankAccountDetailsSchema.describe(
    'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
  ),
  'card?': CardSchema.describe(
    'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the payment instrument, maximum 300 characters.'),
  id: type('string').describe('The unique identifier of the payment instrument.'),
  issuingCountryCode: type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
  ),
  'paymentInstrumentGroupId?': type('string').describe(
    'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment instrument, maximum 150 characters.'),
  'replacedById?': type('string').describe(
    'The unique identifier of the payment instrument that replaced this payment instrument.',
  ),
  'replacementOfId?': type('string').describe(
    'The unique identifier of the payment instrument that is replaced by this payment instrument.',
  ),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
  ),
  'statusComment?': type('string').describe(
    'The status comment provides additional information for the statusReason of the payment instrument.',
  ),
  'statusReason?': type(
    "'accountClosure' | 'damaged' | 'endOfLife' | 'expired' | 'lost' | 'other' | 'stolen' | 'suspectedFraud' | 'transactionRule'",
  ).describe(
    'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
  ),
  type: type("'bankAccount' | 'card'").describe(
    'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
  ),
  '+': 'reject',
})

export type PaymentInstrument = typeof PaymentInstrumentSchema.infer

export const PaginatedPaymentInstrumentsResponseSchema = type({
  hasNext: type('boolean').describe('Indicates whether there are more items on the next page.'),
  hasPrevious: type('boolean').describe(
    'Indicates whether there are more items on the previous page.',
  ),
  paymentInstruments: type(PaymentInstrumentSchema)
    .array()
    .describe('List of payment instruments associated with the balance account.'),
  '+': 'reject',
})

export type PaginatedPaymentInstrumentsResponse =
  typeof PaginatedPaymentInstrumentsResponseSchema.infer

export const PaymentInstrumentGroupSchema = type({
  balancePlatform: type('string').describe(
    'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the payment instrument group.'),
  'id?': type('string').describe('The unique identifier of the payment instrument group.'),
  'properties?': type({ '[string]': 'string' }).describe(
    'Properties of the payment instrument group.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment instrument group.'),
  txVariant: type('string').describe('The tx variant of the payment instrument group.'),
  '+': 'reject',
})

export type PaymentInstrumentGroup = typeof PaymentInstrumentGroupSchema.infer

export const PaymentInstrumentGroupInfoSchema = type({
  balancePlatform: type('string').describe(
    'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the payment instrument group belongs.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the payment instrument group.'),
  'properties?': type({ '[string]': 'string' }).describe(
    'Properties of the payment instrument group.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment instrument group.'),
  txVariant: type('string').describe('The tx variant of the payment instrument group.'),
  '+': 'reject',
})

export type PaymentInstrumentGroupInfo = typeof PaymentInstrumentGroupInfoSchema.infer

export const PaymentInstrumentInfoSchema = type({
  balanceAccountId: type('string').describe(
    'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
  ),
  'bankAccount?': BankAccountModelSchema.describe('Contains the business account details.'),
  'card?': CardInfoSchema.describe(
    'Contains information about the card. Required when you create a payment instrument of `type` **card**.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the payment instrument, maximum 300 characters.'),
  issuingCountryCode: type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
  ),
  'paymentInstrumentGroupId?': type('string').describe(
    'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment instrument, maximum 150 characters.'),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
  ),
  'statusComment?': type('string').describe(
    'The status comment provides additional information for the statusReason of the payment instrument.',
  ),
  'statusReason?': type(
    "'accountClosure' | 'damaged' | 'endOfLife' | 'expired' | 'lost' | 'other' | 'stolen' | 'suspectedFraud' | 'transactionRule'",
  ).describe(
    'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
  ),
  type: type("'bankAccount' | 'card'").describe(
    'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
  ),
  '+': 'reject',
})

export type PaymentInstrumentInfo = typeof PaymentInstrumentInfoSchema.infer

export const PaymentInstrumentRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies the requirements for the payment instrument that need to be included in the request for a particular route.',
  ),
  'issuingCountryCode?': type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
  ),
  'issuingCountryCodes?': type('string[]').describe(
    'The two-character ISO-3166-1 alpha-2 country code list for payment instruments.',
  ),
  'onlyForCrossBalancePlatform?': type('boolean').describe(
    'Specifies if the requirement only applies to transfers to another balance platform.',
  ),
  'paymentInstrumentType?': type("'BankAccount' | 'Card'").describe(
    'The type of the payment instrument. For example, "BankAccount" or "Card".',
  ),
  type: type("'paymentInstrumentRequirement'").describe('**paymentInstrumentRequirement**'),
  '+': 'reject',
})

export type PaymentInstrumentRequirement = typeof PaymentInstrumentRequirementSchema.infer

export const PaymentInstrumentRevealInfoSchema = type({
  cvc: type('string').describe('The CVC2 value of the card.'),
  expiration: ExpirySchema.describe('The expiration date of the card.'),
  pan: type('string').describe('The primary account number (PAN) of the card.'),
  '+': 'reject',
})

export type PaymentInstrumentRevealInfo = typeof PaymentInstrumentRevealInfoSchema.infer

export const PaymentInstrumentRevealRequestSchema = type({
  encryptedKey: type('string').describe(
    'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
  ),
  paymentInstrumentId: type('string').describe(
    'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
  ),
  '+': 'reject',
})

export type PaymentInstrumentRevealRequest = typeof PaymentInstrumentRevealRequestSchema.infer

export const PaymentInstrumentRevealResponseSchema = type({
  encryptedData: type('string').describe('The data encrypted using the `encryptedKey`.'),
  '+': 'reject',
})

export type PaymentInstrumentRevealResponse = typeof PaymentInstrumentRevealResponseSchema.infer

export const PaymentInstrumentUpdateRequestSchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the balance account associated with this payment instrument.\n>You can only change the balance account ID if the payment instrument has **inactive** status.',
  ),
  'card?': CardInfoSchema.describe(
    'Object that contains information about the card payment instrument.',
  ),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
  ),
  'statusComment?': type('string').describe(
    'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
  ),
  'statusReason?': type(
    "'accountClosure' | 'damaged' | 'endOfLife' | 'expired' | 'lost' | 'other' | 'stolen' | 'suspectedFraud' | 'transactionRule'",
  ).describe(
    'The reason for updating the status of the payment instrument.\n\nPossible values: **lost**, **stolen**, **damaged**, **suspectedFraud**, **expired**, **endOfLife**, **accountClosure**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
  ),
  '+': 'reject',
})

export type PaymentInstrumentUpdateRequest = typeof PaymentInstrumentUpdateRequestSchema.infer

export const PinChangeRequestSchema = type({
  encryptedKey: type('string').describe(
    'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
  ),
  encryptedPinBlock: type('string').describe(
    'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
  ),
  paymentInstrumentId: type('string').describe(
    'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
  ),
  token: type('string').describe(
    'The 16-digit token that you used to generate the `encryptedPinBlock`.',
  ),
  '+': 'reject',
})

export type PinChangeRequest = typeof PinChangeRequestSchema.infer

export const PinChangeResponseSchema = type({
  status: type("'completed' | 'pending' | 'unavailable'").describe(
    'The status of the request for PIN change.\n\nPossible values: **completed**, **pending**, **unavailable**.',
  ),
  '+': 'reject',
})

export type PinChangeResponse = typeof PinChangeResponseSchema.infer

export const ProcessingTypesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(
    "'atmWithdraw' | 'balanceInquiry' | 'ecommerce' | 'moto' | 'pos' | 'recurring' | 'token' | 'unknown'",
  )
    .array()
    .describe(
      'List of processing types.\n\nPossible values: **atmWithdraw**, **balanceInquiry**, **ecommerce**, **moto**, **pos**, **recurring**, **token**.\n\n',
    ),
  '+': 'reject',
})

export type ProcessingTypesRestriction = typeof ProcessingTypesRestrictionSchema.infer

export const PublicKeyResponseSchema = type({
  publicKey: type('string').describe(
    'The public key you need for encrypting a symmetric session key.',
  ),
  publicKeyExpiryDate: type('string').describe('The expiry date of the public key.'),
  '+': 'reject',
})

export type PublicKeyResponse = typeof PublicKeyResponseSchema.infer

export const RegisterSCAFinalResponseSchema = type({
  'success?': type('boolean').describe('Specifies if the registration was initiated successfully.'),
  '+': 'reject',
})

export type RegisterSCAFinalResponse = typeof RegisterSCAFinalResponseSchema.infer

export const RegisterSCARequestSchema = type({
  'name?': type('string').describe(
    'The name of the SCA device that you are registering. You can use it to help your users identify the device.\n\nIf you do not specify a `name`, Adyen automatically generates one.',
  ),
  paymentInstrumentId: type('string').describe(
    'The unique identifier of the payment instrument for which you are registering the SCA device.',
  ),
  strongCustomerAuthentication: DelegatedAuthenticationDataSchema.describe(
    'Contains information required to register the SCA device.',
  ),
  '+': 'reject',
})

export type RegisterSCARequest = typeof RegisterSCARequestSchema.infer

export const RegisterSCAResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the SCA device you are registering.'),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the payment instrument for which you are registering the SCA device.',
  ),
  'sdkInput?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'A string that you must pass to the authentication SDK to continue with the registration process.',
    ),
  'success?': type('boolean').describe('Specifies if the registration was initiated successfully.'),
  '+': 'reject',
})

export type RegisterSCAResponse = typeof RegisterSCAResponseSchema.infer

export const RestServiceErrorSchema = type({
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  errorCode: type('string').describe('A code that identifies the problem type.'),
  'instance?': type('string').describe(
    'A unique URI that identifies the specific occurrence of the problem.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Detailed explanation of each validation error, when applicable.'),
  'requestId?': type('string').describe(
    'A unique reference for the request, essentially the same as `pspReference`.',
  ),
  'response?': JSONObjectSchema.describe('JSON response payload.'),
  status: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  type: type('string').describe(
    'A URI that identifies the problem type, pointing to human-readable documentation on this problem type.',
  ),
  '+': 'reject',
})

export type RestServiceError = typeof RestServiceErrorSchema.infer

export const RevealPinRequestSchema = type({
  encryptedKey: type('string').describe(
    'The symmetric session key that you encrypted with the [public key](https://docs.adyen.com/api-explorer/balanceplatform/2/get/publicKey) that you received from Adyen.',
  ),
  paymentInstrumentId: type('string').describe(
    'The unique identifier of the payment instrument, which is the card for which you are managing the PIN.',
  ),
  '+': 'reject',
})

export type RevealPinRequest = typeof RevealPinRequestSchema.infer

export const RevealPinResponseSchema = type({
  encryptedPinBlock: type('string').describe(
    'The encrypted [PIN block](https://www.pcisecuritystandards.org/glossary/pin-block).',
  ),
  token: type('string').describe(
    'The 16-digit token that you need to extract the `encryptedPinBlock`.',
  ),
  '+': 'reject',
})

export type RevealPinResponse = typeof RevealPinResponseSchema.infer

export const RiskScoresSchema = type({
  'mastercard?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transaction risk score provided by Mastercard. Values provided by Mastercard range between 0 (lowest risk) to 998 (highest risk).',
  ),
  'visa?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Transaction risk score provided by Visa. Values provided by Visa range between 01 (lowest risk) to 99 (highest risk).',
  ),
  '+': 'reject',
})

export type RiskScores = typeof RiskScoresSchema.infer

export const RiskScoresRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': RiskScoresSchema,
  '+': 'reject',
})

export type RiskScoresRestriction = typeof RiskScoresRestrictionSchema.infer

export const SameAmountRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': 'boolean',
  '+': 'reject',
})

export type SameAmountRestriction = typeof SameAmountRestrictionSchema.infer

export const SameCounterpartyRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': 'boolean',
  '+': 'reject',
})

export type SameCounterpartyRestriction = typeof SameCounterpartyRestrictionSchema.infer

export const SearchRegisteredDevicesResponseSchema = type({
  'data?': type(DeviceSchema)
    .array()
    .describe('Contains a list of registered SCA devices and their corresponding details.'),
  'itemsTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total amount of registered SCA devices that match the query parameters.',
  ),
  'link?': LinkSchema.describe('Contains links to the list pages.'),
  'pagesTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total amount of list pages.',
  ),
  '+': 'reject',
})

export type SearchRegisteredDevicesResponse = typeof SearchRegisteredDevicesResponseSchema.infer

export const SourceAccountTypesRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type("'balanceAccount' | 'businessAccount'")
    .array()
    .describe('The list of source account types to be evaluated.'),
  '+': 'reject',
})

export type SourceAccountTypesRestriction = typeof SourceAccountTypesRestrictionSchema.infer

export const TimeOfDaySchema = type({
  'endTime?': type('string').describe(
    'The end time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
  ),
  'startTime?': type('string').describe(
    'The start time in a time-only ISO-8601 extended offset format. For example: **08:00:00+02:00**, **22:30:00-03:00**.\n\n',
  ),
  '+': 'reject',
})

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const TimeOfDayRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': TimeOfDaySchema,
  '+': 'reject',
})

export type TimeOfDayRestriction = typeof TimeOfDayRestrictionSchema.infer

export const TokenRequestorsRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': 'string[]',
  '+': 'reject',
})

export type TokenRequestorsRestriction = typeof TokenRequestorsRestrictionSchema.infer

export const TotalAmountRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': AmountSchema.describe('The amount value and currency.'),
  '+': 'reject',
})

export type TotalAmountRestriction = typeof TotalAmountRestrictionSchema.infer

export const TransactionRuleEntityKeySchema = type({
  'entityReference?': type('string').describe('The unique identifier of the resource.'),
  'entityType?': type('string').describe(
    'The type of resource.\n\nPossible values: **balancePlatform**, **paymentInstrumentGroup**, **accountHolder**, **balanceAccount**, or **paymentInstrument**.',
  ),
  '+': 'reject',
})

export type TransactionRuleEntityKey = typeof TransactionRuleEntityKeySchema.infer

export const TransactionRuleIntervalSchema = type({
  'dayOfMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The day of month, used when the `duration.unit` is **months**. If not provided, by default, this is set to **1**, the first day of the month.',
  ),
  'dayOfWeek?': type(
    "'friday' | 'monday' | 'saturday' | 'sunday' | 'thursday' | 'tuesday' | 'wednesday'",
  ).describe(
    'The day of week, used when the `duration.unit` is **weeks**. If not provided, by default, this is set to **monday**.\n\nPossible values: **sunday**, **monday**, **tuesday**, **wednesday**, **thursday**, **friday**.',
  ),
  'duration?': DurationSchema.describe(
    'The duration, which you can specify in hours, days, weeks, or months. The maximum duration is 90 days or an equivalent in other units. Required when the `type` is **rolling** or **sliding**.',
  ),
  'timeOfDay?': type('string').describe(
    'The time of day, in **hh:mm:ss** format, used when the `duration.unit` is **hours**. If not provided, by default, this is set to **00:00:00**.',
  ),
  'timeZone?': type('string').describe(
    'The [time zone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For example, **Europe/Amsterdam**. By default, this is set to **UTC**.',
  ),
  type: type(
    "'daily' | 'lifetime' | 'monthly' | 'perTransaction' | 'rolling' | 'sliding' | 'weekly'",
  ).describe(
    'The [type of interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) during which the rule conditions and limits apply, and how often counters are reset.\n\nPossible values:\n  * **perTransaction**: conditions are evaluated and the counters are reset for every transaction.\n * **daily**: the counters are reset daily at 00:00:00 CET.\n * **weekly**: the counters are reset every Monday at 00:00:00 CET. \n * **monthly**: the counters reset every first day of the month at 00:00:00 CET. \n * **lifetime**: conditions are applied to the lifetime of the payment instrument.\n * **rolling**: conditions are applied and the counters are reset based on a `duration`. If the reset date and time are not provided, Adyen applies the default reset time similar to fixed intervals. For example, if the duration is every two weeks, the counter resets every third Monday at 00:00:00 CET.\n * **sliding**: conditions are applied and the counters are reset based on the current time and a `duration` that you specify.',
  ),
  '+': 'reject',
})

export type TransactionRuleInterval = typeof TransactionRuleIntervalSchema.infer

export const WalletProviderAccountScoreRestrictionSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WalletProviderAccountScoreRestriction =
  typeof WalletProviderAccountScoreRestrictionSchema.infer

export const WalletProviderDeviceScoreSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type WalletProviderDeviceScore = typeof WalletProviderDeviceScoreSchema.infer

export const WalletProviderDeviceTypeSchema = type({
  operation: type('string').describe('Defines how the condition must be evaluated.'),
  'value?': type(
    "'CARD' | 'MOBILE_PHONE' | 'OTHER' | 'PC' | 'TABLET_OR_EREADER' | 'UNKNOWN' | 'WATCH_OR_WRISTBAND' | 'WEARABLE'",
  ).array(),
  '+': 'reject',
})

export type WalletProviderDeviceType = typeof WalletProviderDeviceTypeSchema.infer

export const TransactionRuleRestrictionsSchema = type({
  'activeNetworkTokens?': ActiveNetworkTokensRestrictionSchema.describe(
    "The total number of tokens that a card can have across different kinds of digital wallets on the user's phones, watches, or other wearables.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.",
  ),
  'brandVariants?': BrandVariantsRestrictionSchema.describe(
    'List of card brand variants and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'counterpartyBank?': CounterpartyBankRestrictionSchema.describe(
    'Contains a list of counterparty financial institutions and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'counterpartyTypes?': CounterpartyTypesRestrictionSchema.describe(
    'Contains a list of counterparty types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **bankAccount**\n- **card**\n- **transferInstrument**',
  ),
  'countries?': CountriesRestrictionSchema.describe(
    'List of countries and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'dayOfWeek?': DayOfWeekRestrictionSchema.describe(
    'List of week days and the operation. Supported operations: **anyMatch**, **noneMatch**.',
  ),
  'differentCurrencies?': DifferentCurrenciesRestrictionSchema.describe(
    'Compares the currency of the payment against the currency of the payment instrument, and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
  ),
  'entryModes?': EntryModesRestrictionSchema.describe(
    'List of point-of-sale entry modes and the operation..\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'internationalTransaction?': InternationalTransactionRestrictionSchema.describe(
    'Indicates whether transaction is an international transaction and specifies the operation.\n\nSupported operations: **equals**, **notEquals**.',
  ),
  'matchingTransactions?': MatchingTransactionsRestrictionSchema.describe(
    'The number of transactions and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  ),
  'matchingValues?': MatchingValuesRestrictionSchema.describe(
    'Checks if a user has recently made multiple transfers with the specified values.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **allMatch**.\n\nSupported value inputs:\n- **merchantId** and **acquirerId**\n- **amount** and **currency**\n- **merchantName**.',
  ),
  'mccs?': MccsRestrictionSchema.describe(
    'List of merchant category codes (MCCs) and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'merchantNames?': MerchantNamesRestrictionSchema.describe(
    'List of names that will be compared to the merchant name according to the matching type.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'merchants?': MerchantsRestrictionSchema.describe(
    'List of merchant ID and acquirer ID pairs, and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'processingTypes?': ProcessingTypesRestrictionSchema.describe(
    'List of processing types and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'riskScores?': RiskScoresRestrictionSchema.describe(
    'Risk scores provided by specific sources. The same operation applies to all scores.\n\nCurrent sources available: **visa**, **mastercard**\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  ),
  'sameAmountRestriction?': SameAmountRestrictionSchema.describe(
    'Checks if a user has recently sent the same amount of funds in multiple transfers.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operation: **equals**.',
  ),
  'sameCounterpartyRestriction?': SameCounterpartyRestrictionSchema.describe(
    'Checks if a user has recently made multiple transfers to the same counterparty.\n\nTo use this restriction, you must:\n\n- Set the rule `type` to **velocity**.\n\n- Specify a time `interval`.\n\n- Specify a number of `matchingTransactions`.\n\nSupported operations: **equals**.',
  ),
  'sourceAccountTypes?': SourceAccountTypesRestrictionSchema.describe(
    'Contains a list of source account types and how they must be evaluated.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **balanceAccount**\n- **businessAccount**.',
  ),
  'timeOfDay?': TimeOfDayRestrictionSchema.describe(
    'A start and end time in a time-only ISO-8601 extended offset format. Supported operations: **equals**, **notEquals**.',
  ),
  'tokenRequestors?': TokenRequestorsRestrictionSchema.describe(
    'List of token requestor IDs and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.',
  ),
  'totalAmount?': TotalAmountRestrictionSchema.describe(
    'The total amount and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  ),
  'walletProviderAccountScore?': WalletProviderAccountScoreRestrictionSchema.describe(
    'Checks the wallet account score.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  ),
  'walletProviderDeviceScore?': WalletProviderDeviceScoreSchema.describe(
    'Wallet Provider Device Score and the operation.\n\nSupported operations: **equals**, **notEquals**, **greaterThanOrEqualTo**, **greaterThan**, **lessThanOrEqualTo**, **lessThan**.',
  ),
  'walletProviderDeviceType?': WalletProviderDeviceTypeSchema.describe(
    'Wallet Provider Device Type and the operation.\n\nSupported operations: **anyMatch**, **noneMatch**.\n\nSupported value inputs:\n- **MOBILE_PHONE**\n- **TABLET_OR_EREADER**\n- **WATCH_OR_WRISTBAND**\n- **WEARABLE**\n\n- **CARD**\n- **PC**\n- **OTHER**\n- **UNKNOWN**\n',
  ),
  '+': 'reject',
})

export type TransactionRuleRestrictions = typeof TransactionRuleRestrictionsSchema.infer

export const TransactionRuleSchema = type({
  'aggregationLevel?': type('string').describe(
    'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the transaction rule.'),
  'endDate?': type('string').describe(
    'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
  ),
  entityKey: TransactionRuleEntityKeySchema.describe(
    'The type and unique identifier of the resource to which the rule applies.',
  ),
  'id?': type('string').describe('The unique identifier of the transaction rule.'),
  interval: TransactionRuleIntervalSchema.describe(
    'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
  ),
  'outcomeType?': type("'enforceSCA' | 'hardBlock' | 'scoreBased' | 'timedBlock'").describe(
    'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
  ),
  'overridesRule?': type('string').describe(
    'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
  ),
  'purpose?': type("'compliance' | 'fraud' | 'internalPolicy' | 'policy' | 'system'").describe(
    "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
  ),
  reference: type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the transaction rule.'),
  'requestType?': type(
    "'authentication' | 'authorization' | 'bankTransfer' | 'tokenization'",
  ).describe(
    'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
  ),
  ruleRestrictions: TransactionRuleRestrictionsSchema.describe(
    'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
  ),
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
  ),
  'startDate?': type('string').describe(
    'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
  ),
  type: type("'allowList' | 'blockList' | 'bypass' | 'maxUsage' | 'velocity'").describe(
    'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
  ),
  '+': 'reject',
})

export type TransactionRule = typeof TransactionRuleSchema.infer

export const TransactionRuleInfoSchema = type({
  'aggregationLevel?': type('string').describe(
    'The level at which data must be accumulated, used in rules with `type` **velocity** or **maxUsage**. The level must be the [same or lower in hierarchy](https://docs.adyen.com/issuing/transaction-rules#accumulate-data) than the `entityKey`.\n\nIf not provided, by default, the rule will accumulate data at the **paymentInstrument** level.\n\nPossible values: **paymentInstrument**, **paymentInstrumentGroup**, **balanceAccount**, **accountHolder**, **balancePlatform**.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the transaction rule.'),
  'endDate?': type('string').describe(
    'The date when the rule will stop being evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided, the rule will be evaluated until the rule status is set to **inactive**.',
  ),
  entityKey: TransactionRuleEntityKeySchema.describe(
    'The type and unique identifier of the resource to which the rule applies.',
  ),
  interval: TransactionRuleIntervalSchema.describe(
    'The [time interval](https://docs.adyen.com/issuing/transaction-rules#time-intervals) when the rule conditions apply.',
  ),
  'outcomeType?': type("'enforceSCA' | 'hardBlock' | 'scoreBased' | 'timedBlock'").describe(
    'The [outcome](https://docs.adyen.com/issuing/transaction-rules#outcome) that will be applied when a transaction meets the conditions of the rule.\n\nPossible values:\n* **hardBlock** (default): the transaction is declined.\n* **scoreBased**: the transaction is assigned the `score` you specified. Adyen calculates the total score and if it exceeds 100, the transaction is declined. This value is not allowed when `requestType` is **bankTransfer**.\n\n* **enforceSCA**: your user is prompted to verify their identity using [3D Secure authentication](https://docs.adyen.com/issuing/3d-secure/). If the authentication fails or times out, the transaction is declined. This value is only allowed when `requestType` is **authentication**.',
  ),
  'overridesRule?': type('string').describe(
    'The `id` of the transaction rule you want to override or skip for the specified `entityKey`.',
  ),
  'purpose?': type("'compliance' | 'fraud' | 'internalPolicy' | 'policy' | 'system'").describe(
    "Specifies the reason for creating the rule.\n\nPossible values:\n* **fraud**: the rule is created to regulate fraudulent activity.\n* **policy**: the rule is created to ensure that the transaction adheres to your business' policies. For example, if your business has policies about the Merchant Category Codes (MCCs) allowed on a transaction, you can create a rule to block transactions that have specific MCCs.",
  ),
  reference: type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the transaction rule.'),
  'requestType?': type(
    "'authentication' | 'authorization' | 'bankTransfer' | 'tokenization'",
  ).describe(
    'Indicates the type of request to which the rule applies. If not provided, by default, this is set to **authorization**.\n\nPossible values: **authorization**, **authentication**, **tokenization**, **bankTransfer**.',
  ),
  ruleRestrictions: TransactionRuleRestrictionsSchema.describe(
    'Contains one or more objects that define the [rule conditions](https://docs.adyen.com/issuing/transaction-rules#conditions). Each object must have a value and an operation which determines how the values must be evaluated.\n\nFor example, a `countries` object can have a list of country codes **["US", "CA"]** in the `value` field and **anyMatch** in the `operation` field.',
  ),
  'score?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A positive or negative score applied to the transaction if it meets the conditions of the rule. Required when `outcomeType` is **scoreBased**.  The value must be between **-100** and **100**.',
  ),
  'startDate?': type('string').describe(
    'The date when the rule will start to be evaluated, in ISO 8601 extended offset date-time format. For example, **2025-03-19T10:15:30+01:00**.\n\nIf not provided when creating a transaction rule, the `startDate` is set to the date when the rule status is set to **active**. \n\n',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the transaction rule. If you provide a `startDate` in the request, the rule is automatically created \nwith an **active** status. \n\nPossible values: **active**, **inactive**.',
  ),
  type: type("'allowList' | 'blockList' | 'bypass' | 'maxUsage' | 'velocity'").describe(
    'The [type of rule](https://docs.adyen.com/issuing/transaction-rules#rule-types), which defines if a rule blocks transactions based on individual characteristics or accumulates data.\n\nPossible values:\n * **blockList**: decline a transaction when the conditions are met.\n * **maxUsage**: add the amount or number of transactions for the lifetime of a payment instrument, and then decline a transaction when the specified limits are met.\n * **velocity**: add the amount or number of transactions based on a specified time interval, and then decline a transaction when the specified limits are met.\n * **bypass**: bypass or skip a rule for the specified `entityKey`. Transactions processed to that entity are no longer evaluated by the bypassed rule.  You must provide the `id` of the rule to bypass in `overridesRule` and leave the `ruleRestrictions` object empty.\n',
  ),
  '+': 'reject',
})

export type TransactionRuleInfo = typeof TransactionRuleInfoSchema.infer

export const TransactionRuleResponseSchema = type({
  'transactionRule?': TransactionRuleSchema.describe('The transaction rule.'),
  '+': 'reject',
})

export type TransactionRuleResponse = typeof TransactionRuleResponseSchema.infer

export const TransactionRulesResponseSchema = type({
  'transactionRules?': type(TransactionRuleSchema).array().describe('List of transaction rules.'),
  '+': 'reject',
})

export type TransactionRulesResponse = typeof TransactionRulesResponseSchema.infer

export const USInstantPayoutAddressRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies that you must provide complete street addresses for the party and counterParty for transactions greater than USD 3000.',
  ),
  type: type("'usInstantPayoutAddressRequirement'").describe(
    '**usInstantPayoutAddressRequirement**',
  ),
  '+': 'reject',
})

export type USInstantPayoutAddressRequirement = typeof USInstantPayoutAddressRequirementSchema.infer

export const USInternationalAchAddressRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies that you must provide a complete street address for International ACH (IAT) transactions.',
  ),
  type: type("'usInternationalAchAddressRequirement'").describe(
    '**usInternationalAchAddressRequirement**',
  ),
  '+': 'reject',
})

export type USInternationalAchAddressRequirement =
  typeof USInternationalAchAddressRequirementSchema.infer

export const USInternationalAchPriorityRequirementSchema = type({
  'description?': type('string').describe(
    'Specifies that transactions deemed to be International ACH (IAT) per OFAC/NACHA rules cannot have fast priority.',
  ),
  type: type("'usInternationalAchPriorityRequirement'").describe(
    '**usInternationalAchPriorityRequirement**',
  ),
  '+': 'reject',
})

export type USInternationalAchPriorityRequirement =
  typeof USInternationalAchPriorityRequirementSchema.infer

export const TransferRouteSchema = type({
  'category?': type(
    "'bank' | 'card' | 'grants' | 'interest' | 'internal' | 'issuedCard' | 'migration' | 'platformPayment' | 'topUp' | 'upgrade'",
  ).describe(
    ' The type of transfer.\n\n Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
  ),
  'country?': type('string').describe(
    'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.',
  ),
  'currency?': type('string').describe(
    'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
  ),
  'priority?': type(
    "'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'",
  ).describe(
    'The priority for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. Possible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
  ),
  'requirements?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(AdditionalBankIdentificationRequirementSchema).and({
                        type: "'additionalBankIdentificationRequirement'",
                      }),
                    ).or(type(AddressRequirementSchema).and({ type: "'addressRequirement'" })),
                  ).or(
                    type(AmountMinMaxRequirementSchema).and({ type: "'amountMinMaxRequirement'" }),
                  ),
                ).or(
                  type(AmountNonZeroDecimalsRequirementSchema).and({
                    type: "'amountNonZeroDecimalsRequirement'",
                  }),
                ),
              ).or(
                type(BankAccountIdentificationTypeRequirementSchema).and({
                  type: "'bankAccountIdentificationTypeRequirement'",
                }),
              ),
            ).or(
              type(IbanAccountIdentificationRequirementSchema).and({
                type: "'ibanAccountIdentificationRequirement'",
              }),
            ),
          ).or(
            type(PaymentInstrumentRequirementSchema).and({
              type: "'paymentInstrumentRequirement'",
            }),
          ),
        ).or(
          type(USInstantPayoutAddressRequirementSchema).and({
            type: "'usInstantPayoutAddressRequirement'",
          }),
        ),
      ).or(
        type(USInternationalAchAddressRequirementSchema).and({
          type: "'usInternationalAchAddressRequirement'",
        }),
      ),
    ).or(
      type(USInternationalAchPriorityRequirementSchema).and({
        type: "'usInternationalAchPriorityRequirement'",
      }),
    ),
  )
    .array()
    .describe(
      'A set of rules defined by clearing houses and banking partners. Your transfer request must adhere to these rules to ensure successful initiation of transfer. Based on the priority, one or more requirements may be returned. Each requirement is defined with a `type` and `description`.',
    ),
  '+': 'reject',
})

export type TransferRoute = typeof TransferRouteSchema.infer

export const TransferRouteRequestSchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\nRequired if `counterparty` is **transferInstrumentId**.',
  ),
  balancePlatform: type('string').describe(
    'The unique identifier assigned to the balance platform associated with the account holder.',
  ),
  category: type("'bank'").describe(
    ' The type of transfer. Possible values:\n\n  - **bank**: Transfer to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id) or a bank account.\n',
  ),
  'counterparty?': CounterpartySchema.describe(
    'The recipient of the funds transfer. A bank account or a transfer instrument.',
  ),
  'country?': type('string').describe(
    'The two-character ISO-3166-1 alpha-2 country code of the counterparty. For example, **US** or **NL**.\n > Either `counterparty` or `country` field must be provided in a transfer route request.',
  ),
  currency: type('string').describe(
    'The three-character ISO currency code of transfer. For example, **USD** or **EUR**.',
  ),
  'priorities?': type("'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'")
    .array()
    .describe(
      'The list of priorities for the bank transfer. Priorities set the speed at which the transfer is sent and the fees that you have to pay. Multiple values can be provided.\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).',
    ),
  '+': 'reject',
})

export type TransferRouteRequest = typeof TransferRouteRequestSchema.infer

export const TransferRouteResponseSchema = type({
  'transferRoutes?': type(TransferRouteSchema)
    .array()
    .describe(
      'List of available priorities for a transfer, along with requirements. Use this information to initiate a transfer.',
    ),
  '+': 'reject',
})

export type TransferRouteResponse = typeof TransferRouteResponseSchema.infer

export const UpdateNetworkTokenRequestSchema = type({
  'status?': type("'active' | 'suspended' | 'closed'").describe(
    'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
  ),
  '+': 'reject',
})

export type UpdateNetworkTokenRequest = typeof UpdateNetworkTokenRequestSchema.infer

export const UpdatePaymentInstrumentSchema = type({
  'additionalBankAccountIdentifications?': type(
    type(IbanAccountIdentificationSchema).and({ type: "'iban'" }),
  )
    .array()
    .describe(
      'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
    ),
  balanceAccountId: type('string').describe(
    'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
  ),
  'bankAccount?': BankAccountDetailsSchema.describe(
    'Contains the business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
  ),
  'card?': CardSchema.describe(
    'Contains information about the card payment instrument. Returned when you create a payment instrument with `type` **card**.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Your description for the payment instrument, maximum 300 characters.'),
  id: type('string').describe('The unique identifier of the payment instrument.'),
  issuingCountryCode: type('string').describe(
    'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
  ),
  'paymentInstrumentGroupId?': type('string').describe(
    'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
  ),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Your reference for the payment instrument, maximum 150 characters.'),
  'replacedById?': type('string').describe(
    'The unique identifier of the payment instrument that replaced this payment instrument.',
  ),
  'replacementOfId?': type('string').describe(
    'The unique identifier of the payment instrument that is replaced by this payment instrument.',
  ),
  'status?': type("'active' | 'closed' | 'inactive' | 'suspended'").describe(
    'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
  ),
  'statusComment?': type('string').describe(
    'Comment for the status of the payment instrument.\n\nRequired if `statusReason` is **other**.',
  ),
  'statusReason?': type(
    "'accountClosure' | 'damaged' | 'endOfLife' | 'expired' | 'lost' | 'other' | 'stolen' | 'suspectedFraud' | 'transactionRule'",
  ).describe(
    'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
  ),
  type: type("'bankAccount' | 'card'").describe(
    'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
  ),
  '+': 'reject',
})

export type UpdatePaymentInstrument = typeof UpdatePaymentInstrumentSchema.infer

export const UpdateSweepConfigurationV2Schema = type({
  'category?': type("'bank' | 'internal' | 'platformPayment'").describe(
    'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
  ),
  'counterparty?': SweepCounterpartySchema.describe(
    'The destination or the source of the funds, depending on the sweep `type`.\n\nEither a `balanceAccountId`, `transferInstrumentId`, or `merchantAccount` is required.',
  ),
  'currency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
  ),
  'description?': type('string').describe(
    "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
  ),
  'id?': type('string').describe('The unique identifier of the sweep.'),
  'priorities?': type("'crossBorder' | 'fast' | 'instant' | 'internal' | 'regular' | 'wire'")
    .array()
    .describe(
      'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
    ),
  'reason?': type(
    "'accountHierarchyNotActive' | 'amountLimitExceeded' | 'approved' | 'counterpartyAccountBlocked' | 'counterpartyAccountClosed' | 'counterpartyAccountNotFound' | 'counterpartyAddressRequired' | 'counterpartyBankTimedOut' | 'counterpartyBankUnavailable' | 'directDebitNotSupported' | 'error' | 'notEnoughBalance' | 'refusedByCounterpartyBank' | 'routeNotFound' | 'transferInstrumentDoesNotExist' | 'unknown'",
  ).describe('The reason for disabling the sweep.'),
  'reasonDetail?': type('string').describe('The human readable reason for disabling the sweep.'),
  'reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe('Your reference for the sweep configuration.'),
  'referenceForBeneficiary?': type('string')
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
    ),
  'schedule?': SweepScheduleSchema.describe(
    'The schedule when the `triggerAmount` is evaluated. If the balance meets the threshold, funds are pushed out of or pulled in to the balance account.',
  ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
  ),
  'sweepAmount?': AmountSchema.describe(
    'The amount that must be pushed out or pulled in. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'targetAmount?': AmountSchema.describe(
    'The amount that must be available in the balance account after the sweep. You can configure either `sweepAmount` or `targetAmount`, not both.',
  ),
  'triggerAmount?': AmountSchema.describe(
    'The threshold amount that triggers the sweep. If not provided, by default, the amount is set to zero. The `triggerAmount` is evaluated according to the specified `schedule.type`.\n\n* For `type` **pull**, if the balance is less than or equal to the `triggerAmount`, funds are pulled in to the balance account.\n\n* For `type` **push**, if the balance is more than or equal to the `triggerAmount`, funds are pushed out of the balance account.',
  ),
  'type?': type("'pull' | 'push'").describe(
    'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
  ),
  '+': 'reject',
})

export type UpdateSweepConfigurationV2 = typeof UpdateSweepConfigurationV2Schema.infer

export const AmountDTOSchema = type({
  currency: type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
})

export type AmountDTO = typeof AmountDTOSchema.infer

export const AmountUpdateSchema = type({
  'currency?': type('string').describe(
    'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
  ),
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of the transaction, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    ),
})

export type AmountUpdate = typeof AmountUpdateSchema.infer

export const ScaEntityTypeSchema = type("'accountHolder' | 'legalEntity' | 'paymentInstrument'")

export type ScaEntityType = typeof ScaEntityTypeSchema.infer

export const AssociationStatusSchema = type("'pendingApproval' | 'active'")

export type AssociationStatus = typeof AssociationStatusSchema.infer

export const ApproveAssociationRequestSchema = type({
  entityId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The unique identifier of the entity.'),
  entityType: ScaEntityTypeSchema.describe(
    'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
  ),
  scaDeviceIds: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe('List of device ids associated to the entity that will be approved.'),
  status: AssociationStatusSchema.describe(
    'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
  ),
})

export type ApproveAssociationRequest = typeof ApproveAssociationRequestSchema.infer

export const AssociationSchema = type({
  entityId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The unique identifier of the entity.'),
  entityType: ScaEntityTypeSchema.describe(
    'The type of entity you are associating the device with. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
  ),
  scaDeviceId: type('string')
    .narrow((data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'))
    .describe('The unique identifier for the SCA device.'),
  status: AssociationStatusSchema.describe(
    'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
  ),
})

export type Association = typeof AssociationSchema.infer

export const ApproveAssociationResponseSchema = type({
  scaAssociations: type(type(AssociationSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The list of associations.'),
})

export type ApproveAssociationResponse = typeof ApproveAssociationResponseSchema.infer

export const ApproveTransferLimitRequestSchema = type({
  transferLimitIds: type('string[]')
    .and(type('1 <= unknown[] <= 2147483647'))
    .describe(
      'A list that includes the `transferLimitId` of all the pending transfer limits you want to approve.',
    ),
})

export type ApproveTransferLimitRequest = typeof ApproveTransferLimitRequestSchema.infer

export const ScaDeviceTypeSchema = type("'browser' | 'ios' | 'android'")

export type ScaDeviceType = typeof ScaDeviceTypeSchema.infer

export const AssociationListingSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the association was created.'),
  entityId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The unique identifier of the entity.'),
  entityType: ScaEntityTypeSchema.describe(
    'The type of the entity. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
  ),
  scaDeviceId: type('string')
    .narrow((data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'))
    .describe('The unique identifier of the SCA device.'),
  'scaDeviceName?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The human-readable name for the SCA device that was registered.'),
  scaDeviceType: ScaDeviceTypeSchema.describe('The type of the device.'),
  status: AssociationStatusSchema.describe(
    'The status of the association. \n\nPossible values: **active** or **pendingApproval**.',
  ),
})

export type AssociationListing = typeof AssociationListingSchema.infer

export const AuthorisedCardUsersSchema = type({
  'legalEntityIds?': type('string[]').describe(
    'The legal entity IDs of the authorized card users linked to the specified payment instrument.',
  ),
})

export type AuthorisedCardUsers = typeof AuthorisedCardUsersSchema.infer

export const ScheduledPayoutFrequencySchema = type('string')

export type ScheduledPayoutFrequency = typeof ScheduledPayoutFrequencySchema.infer

export const BalanceAccountConfigurationSchema = type({
  balanceAccountId: type('string').describe(
    'The unique identifier of the balance account to which you apply the payout schedule.',
  ),
  balancePlatformPayoutScheduleId: type('string').describe(
    'The unique identifier of the balance platform payout schedule that is applied to the balance account.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payout schedule was created.'),
  'currency?': type('string').describe(
    'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
  ),
  'description?': type('string').describe(
    'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
  ),
  'enabled?': type('boolean').describe('Specifies whether the payout schedule is active.'),
  'frequency?': ScheduledPayoutFrequencySchema.describe(
    'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
  ),
  'frequencyValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
  ),
  'id?': type('string').describe(
    'The unique identifier of the payout schedule for the balance account.',
  ),
  'maxPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'minPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'reference?': type('string').describe(
    'Your reference for the payout schedule. This reference does not appear on statements of payouts initiated by the payout schedule.',
  ),
  'referenceForBeneficiary?': type('string').describe(
    'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the payout and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
  ),
  'retainedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    ),
  'salesDayClosingTime?': type('string').describe(
    'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the transfer instrument to which the funds are paid out.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payout schedule was updated.'),
})

export type BalanceAccountConfiguration = typeof BalanceAccountConfigurationSchema.infer

export const BalanceAccountConfigurationRequestSchema = type({
  balancePlatformPayoutScheduleId: type('string').describe(
    'The unique identifier of the payout schedule that is applied to the balance account.',
  ),
  'currency?': type('string').describe(
    'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
  ),
  'description?': type('string').describe(
    'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
  ),
  'enabled?': type('boolean').describe(
    'Specifies whether the payout schedule is enabled immediately after it is created.',
  ),
  'frequency?': type("'daily' | 'weekly' | 'weekdays' | 'monthly'").describe(
    'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
  ),
  'frequencyValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
  ),
  'maxPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'minPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'reference?': type('string').describe(
    'The merchant reference that will be shown only in the schedule.',
  ),
  'referenceForBeneficiary?': type('string').describe(
    'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
  ),
  'retainedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    ),
  'salesDayClosingTime?': type('string').describe(
    'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
  ),
  transferInstrumentId: type('string').describe(
    'The unique identifier of the transfer instrument to which the funds are paid out.',
  ),
})

export type BalanceAccountConfigurationRequest =
  typeof BalanceAccountConfigurationRequestSchema.infer

export const BalanceAccountConfigurationUpdateSchema = type({
  'description?': type('string | null').describe(
    'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.\n\nDefault value: The `defaultDescription` from the balance platform schedule that you are applying.',
  ),
  'enabled?': type('boolean | null').describe(
    'Specifies whether the payout schedule is enabled immediately after it is created.',
  ),
  'frequency?': type("'daily' | 'weekly' | 'weekdays' | 'monthly'").describe(
    'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\nDefault value: The `defaultFrequency` from the balance platform schedule that you are applying.',
  ),
  'frequencyValue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.\n\nDefault value: The `defaultFrequencyValue` from the balance platform schedule that you are applying.',
  ),
  'maxPayoutAmount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'minPayoutAmount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**',
    ),
  'reference?': type('string | null').describe(
    'The merchant reference that will be shown only in the schedule.',
  ),
  'referenceForBeneficiary?': type('string | null').describe(
    'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.\n\nDefault value: The `defaultReferenceForBeneficiary` from the balance platform schedule that you are applying.',
  ),
  'retainedAmount?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    ),
  'salesDayClosingTime?': type('string').describe(
    'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:ss**',
  ),
  'transferInstrumentId?': type('string').describe(
    'The unique identifier of the transfer instrument to which the funds are paid out.',
  ),
})

export type BalanceAccountConfigurationUpdate = typeof BalanceAccountConfigurationUpdateSchema.infer

export const BalanceAccountConfigurationsSchema = type({
  balanceAccountPayoutSchedules: type(BalanceAccountConfigurationSchema)
    .array()
    .describe('Contains a list of the Balance Account payout schedules.'),
  link: LinkSchema.describe('Contains links to the next and previous page whenever applicable.'),
})

export type BalanceAccountConfigurations = typeof BalanceAccountConfigurationsSchema.infer

export const BalancePlatformConfigurationSchema = type({
  'automaticApplication?': type('boolean').describe(
    'Specifies whether this payout schedule is automatically applied to new balance accounts.',
  ),
  balancePlatformId: type('string').describe(
    'The balance platform to which the payout schedule applies.',
  ),
  'countryCode?': type('string').describe(
    'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country to which the payout schedule applies.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the payout schedule was created.'),
  'currency?': type('string').describe(
    'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for the payout schedule.',
  ),
  'defaultDescription?': type('string').describe(
    'The default description for payouts initiated by this payout schedule.',
  ),
  'defaultFrequency?': ScheduledPayoutFrequencySchema.describe(
    'The default frequency of payouts initiated by this payout schedule.',
  ),
  'defaultFrequencyValue?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The default value for date of the month or day of the week when payouts are initiated. Allowed only if `defaultFrequency` is **monthly** or **weekly**.\n\nPossible values if `defaultFrequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `defaultFrequency` is **weekly**: **[1 - 5]**.',
  ),
  'defaultReference?': type('string').describe(
    'Your internal default reference for the payout schedule.When the payout schedule is applied to a balance account, this reference is also used for that payout schedule.',
  ),
  'defaultReferenceForBeneficiary?': type('string').describe(
    'The default reference for beneficiary for payouts initiated by this payout schedule.',
  ),
  'enabled?': type('boolean').describe(
    'Specifies whether the payout schedule is enabled immediately after it is created.',
  ),
  'id?': type('string').describe(
    'The unique identifier of the payout schedule for your balance platform.',
  ),
  'maxPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The maximum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**, which means that there is no maximum limit.',
    ),
  'minPayoutAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minimum amount that can be paid out from balance accounts that use this payout schedule.\n\nDefault value: **0**.',
    ),
  payoutScheduleDescription: type('string').describe(
    "The type of payout schedule. This type indicates how fast funds are paid out to your user.\n\nPossible values:\n- **Standard**: The funds arrive in your user's transfer instrument two days after the funds are settled.\n- **Accelerated**: The funds arrive to your user's transfer instrument the day after the funds are settled.",
  ),
  'retainedAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The amount of funds that must remain available in a balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.\n\nDefault value: **0**',
    ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the payout schedule was updated.'),
  userSettlementDelay: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The default [settlement delay](https://docs.adyen.com/platforms/settle-funds/#settlement-delay) for this payout schedule.',
  ),
  userSettlementTime: type('string').describe(
    "The time when the payout funds are settled in your user's transfer instrument. For example, 11:30:00.",
  ),
  userSettlementTimeZone: type('string').describe('The timezone of the `userSettlementTime`.'),
})

export type BalancePlatformConfiguration = typeof BalancePlatformConfigurationSchema.infer

export const BalancePlatformConfigurationsSchema = type({
  balancePlatformPayoutSchedules: type(BalancePlatformConfigurationSchema)
    .array()
    .describe('Contains a list of the payout schedules configured in your balance platform.'),
})

export type BalancePlatformConfigurations = typeof BalancePlatformConfigurationsSchema.infer

export const SettingStatusSchema = type('string')

export type SettingStatus = typeof SettingStatusSchema.infer

export const TargetSchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    ),
  type: type("'balanceAccount' | 'accountHolder' | 'balancePlatform'").describe(
    'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
  ),
})

export type Target = typeof TargetSchema.infer

export const SettingTypeSchema = type("'balance'")

export type SettingType = typeof SettingTypeSchema.infer

export const WebhookSettingSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  id: type('string').describe('The unique identifier of the webhook setting.'),
  status: SettingStatusSchema.describe(
    'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  ),
  target: TargetSchema.describe(
    'The resource about whose balance change you want to get notified.',
  ),
  type: SettingTypeSchema.describe('The type of the webhook setting.'),
})

export type WebhookSetting = typeof WebhookSettingSchema.infer

export const ConditionSchema = type({
  balanceType: type("'balance' | 'available' | 'pending' | 'reserved'").describe(
    'Define the type of balance about which you want to get notified. Possible values:\n\n* **available**: the balance available for use.\n\n* **balance**: the sum of transactions that have already been settled.\n\n* **pending**: the sum of transactions that will be settled in the future.\n\n* **reserved**: the balance currently held in reserve.',
  ),
  conditionType: type(
    "'greaterThan' | 'greaterThanOrEqual' | 'lessThan' | 'lessThanOrEqual'",
  ).describe(
    'Define when you want to get notified about a balance change. Possible values:\n\n* **greaterThan**: the balance in the account(s) exceeds the specified `value`.\n\n* **greaterThanOrEqual**: the balance in the account(s) reaches or exceeds the specified `value`.\n\n* **lessThan**: the balance in the account(s) drops below the specified `value`.\n\n* **lessThanOrEqual**: the balance in the account(s) reaches to drops below the specified `value`.',
  ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value limit in the specified balance type and currency, in minor units.'),
})

export type Condition = typeof ConditionSchema.infer

export const BalanceWebhookSettingSchema = type(WebhookSettingSchema).and(
  type({
    'conditions?': type(ConditionSchema)
      .array()
      .describe(
        'The list of settings and criteria for triggering the [balance webhook](https://docs.adyen.com/api-explorer/balance-webhooks/latest/post/balanceAccount.balance.updated).',
      ),
  }),
)

export type BalanceWebhookSetting = typeof BalanceWebhookSettingSchema.infer

export const BalanceWebhookSettingInfoSchema = type({
  'conditions?': type(type(ConditionSchema).array())
    .and(type('0 <= unknown[] <= 20'))
    .describe('The array of conditions a balance change must meet for Adyen to send the webhook.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  status: type("'active' | 'inactive'").describe(
    'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  ),
  target: TargetSchema.describe(
    'The type and ID of the resource about whose balance changes you want to be notified.',
  ),
  type: type("'balance'").describe(
    'The type of the webhook you are configuring. Set to **balance**.',
  ),
})

export type BalanceWebhookSettingInfo = typeof BalanceWebhookSettingInfoSchema.infer

export const TargetUpdateSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "The unique identifier of the `target.type`. This can be the ID of your:\n\n* balance platform\n* account holder\n* account holder's balance account",
    ),
  'type?': type("'balanceAccount' | 'accountHolder' | 'balancePlatform'").describe(
    'The resource for which you want to receive notifications. Possible values:\n\n* **balancePlatform**: receive notifications about balance changes in your entire balance platform.\n\n* **accountHolder**: receive notifications about balance changes of a specific user.\n\n* **balanceAccount**: receive notifications about balance changes in a specific balance account.',
  ),
})

export type TargetUpdate = typeof TargetUpdateSchema.infer

export const BalanceWebhookSettingInfoUpdateSchema = type({
  'conditions?': type(type(type(ConditionSchema).array()).and(type('0 <= unknown[] <= 20')))
    .or('null')
    .describe('The array of conditions a balance change must meet for Adyen to send the webhook.'),
  'currency?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
  ),
  'target?': TargetUpdateSchema.describe(
    'The type and ID of the resource about whose balance changes you want to be notified.',
  ),
  'type?': type("'balance'").describe(
    'The type of the webhook you are configuring. Set to **balance**.',
  ),
})

export type BalanceWebhookSettingInfoUpdate = typeof BalanceWebhookSettingInfoUpdateSchema.infer

export const BeginScaDeviceRegistrationRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
    ),
  sdkOutput: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    ),
})

export type BeginScaDeviceRegistrationRequest = typeof BeginScaDeviceRegistrationRequestSchema.infer

export const ScaDeviceSchema = type({
  id: type('string').describe('The unique identifier of the SCA device you are registering.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the SCA device that you are registering. You can use it to help your users identify the device.',
    ),
  type: ScaDeviceTypeSchema.describe(
    'Type of device registered. \n\nPossible values: **ios**, **android**, **browser**. ',
  ),
}).describe(
  'A resource that contains information about a device, including its unique ID, name, and type.',
)

export type ScaDevice = typeof ScaDeviceSchema.infer

export const BeginScaDeviceRegistrationResponseSchema = type({
  'scaDevice?': ScaDeviceSchema,
  'sdkInput?': type('string')
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'A string that you must pass to the authentication SDK to continue with the registration process.',
    ),
})

export type BeginScaDeviceRegistrationResponse =
  typeof BeginScaDeviceRegistrationResponseSchema.infer

export const TopUpCounterpartySchema = type({
  transferInstrumentId: type('string').describe(
    'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) that is funding the top-up. ',
  ),
})

export type TopUpCounterparty = typeof TopUpCounterpartySchema.infer

export const TopUpAmountSchema = type({
  'fixed?': AmountDTOSchema.describe(
    'The fixed amount with which you want to top up the balance account.',
  ),
  'target?': AmountDTOSchema.describe(
    'The target balance for the balance account that the top-up must achieve.',
  ),
})

export type TopUpAmount = typeof TopUpAmountSchema.infer

export const ScheduleTypeSchema = type("'weekdays' | 'weekly' | 'monthly'")

export type ScheduleType = typeof ScheduleTypeSchema.infer

export const ScheduleSchema = type({
  type: ScheduleTypeSchema.describe(
    'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
  ),
})

export type Schedule = typeof ScheduleSchema.infer

export const TriggerSchema = type({
  'schedule?': ScheduleSchema.describe(
    'Contains the details about the schedule that determines when the top up is executed.',
  ),
  threshold: AmountDTOSchema.describe(
    'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
  ),
})

export type Trigger = typeof TriggerSchema.infer

export const CreateRecurringTopUpSchema = type({
  counterparty: TopUpCounterpartySchema.describe(
    'The details about the counterparty that is funding the top-up. ',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    ),
  'referenceForBeneficiary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
  ),
  topUpAmount: TopUpAmountSchema.describe(
    'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  ),
  trigger: TriggerSchema.describe(
    'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  ),
})

export type CreateRecurringTopUp = typeof CreateRecurringTopUpSchema.infer

export const ScaExemptionSchema = type(
  "'setByPlatform' | 'initialLimit' | 'lowerLimit' | 'notRegulated' | 'alreadyPerformed'",
).describe(
  "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
)

export type ScaExemption = typeof ScaExemptionSchema.infer

export const CreateScaInformationSchema = type({
  'exemption?': ScaExemptionSchema.describe(
    "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  ),
  'scaOnApproval?': type('boolean').describe(
    'Indicates whether to initiate Strong Customer Authentication (SCA) later, during approval, or immediately after you submit this request. Possible values:\n* **true**: you can initiate SCA later, during approval, for all pending transfer limits.\n* **false** (default): you initiate SCA immediately after submitting the transfer limit request.',
  ),
})

export type CreateScaInformation = typeof CreateScaInformationSchema.infer

export const ScopeSchema = type("'perDay' | 'perTransaction'").describe(
  'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
)

export type Scope = typeof ScopeSchema.infer

export const TransferTypeSchema = type("'instant' | 'all'").describe(
  'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
)

export type TransferType = typeof TransferTypeSchema.infer

export const CreateTransferLimitRequestSchema = type({
  amount: AmountSchema.describe(
    'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
  ),
  'endsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
  ),
  'reference?': type('string').describe('Your reference for the transfer limit.'),
  'scaInformation?': CreateScaInformationSchema.describe(
    'Information for the Strong Customer Authentication (SCA)',
  ),
  scope: ScopeSchema.describe(
    'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  ),
  'startsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
  ),
  transferType: TransferTypeSchema.describe(
    'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  ),
})

export type CreateTransferLimitRequest = typeof CreateTransferLimitRequestSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const ExecutionResultSchema = type("'failed' | 'succeeded' | 'skipped'")

export type ExecutionResult = typeof ExecutionResultSchema.infer

export const FinishScaDeviceRegistrationRequestSchema = type({
  sdkOutput: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
    ),
})

export type FinishScaDeviceRegistrationRequest =
  typeof FinishScaDeviceRegistrationRequestSchema.infer

export const FinishScaDeviceRegistrationResponseSchema = type({ 'scaDevice?': ScaDeviceSchema })

export type FinishScaDeviceRegistrationResponse =
  typeof FinishScaDeviceRegistrationResponseSchema.infer

export const LimitStatusSchema = type(
  "'active' | 'inactive' | 'pendingSCA' | 'scheduled'",
).describe(
  'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
)

export type LimitStatus = typeof LimitStatusSchema.infer

export const ListAssociationsResponseSchema = type({
  _links: LinkSchema.describe('A list of hyperlinks to resources related to this response.'),
  data: type(AssociationListingSchema)
    .array()
    .describe('Contains a list of associations and their corresponding details.'),
  itemsTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of items available.',
  ),
  pagesTotal: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of pages available.',
  ),
})

export type ListAssociationsResponse = typeof ListAssociationsResponseSchema.infer

export const MandatePartyIdentificationSchema = type({
  'fullName?': type('string').describe(
    'The full name of the entity that owns the bank account.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.',
  ),
})

export type MandatePartyIdentification = typeof MandatePartyIdentificationSchema.infer

export const MandateAccountIdentificationSchema = type({ type: 'string' })

export type MandateAccountIdentification = typeof MandateAccountIdentificationSchema.infer

export const MandateBankAccountSchema = type({
  accountHolder: MandatePartyIdentificationSchema.describe(
    'Contains information about the owner of the counterparty bank account.',
  ),
  accountIdentification: MandateAccountIdentificationSchema.describe(
    'Contains the bank account details of the counterparty. The fields required in this object depend on the country of the bank account and the currency of the transfer.',
  ),
})

export type MandateBankAccount = typeof MandateBankAccountSchema.infer

export const MandateStatusSchema = type("'pending' | 'approved' | 'cancelled'")

export type MandateStatus = typeof MandateStatusSchema.infer

export const MandateTypeSchema = type("'bacs'")

export type MandateType = typeof MandateTypeSchema.infer

export const MandateSchema = type({
  'balanceAccountId?': type('string').describe(
    'The unique identifier of the balance account linked to the payment instrument.',
  ),
  'counterparty?': MandateBankAccountSchema.describe(
    'Contains information to identify the counterparty.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the mandate was created.'),
  'id?': type('string').describe('The unique identifier of the mandate.'),
  'paymentInstrumentId?': type('string').describe(
    'The unique identifier of the payment instrument linked to the mandate.',
  ),
  'status?': MandateStatusSchema.describe(
    'The status of the mandate.\n\nPossible values: **pending**, **approved**, **cancelled**.',
  ),
  'type?': MandateTypeSchema.describe('The type of mandate. Possible value: **bacs**.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the mandate was updated.'),
})

export type Mandate = typeof MandateSchema.infer

export const ListMandatesResponseSchema = type({
  link: LinkSchema.describe('Contains links to the next and previous page whenever applicable.'),
  mandates: type(MandateSchema).array().describe('Contains a list of the mandates.'),
})

export type ListMandatesResponse = typeof ListMandatesResponseSchema.infer

export const MandateUpdateSchema = type({
  'paymentInstrumentId?': type('string | null').describe(
    'The unique identifier of the payment instrument linked to the mandate.',
  ),
})

export type MandateUpdate = typeof MandateUpdateSchema.infer

export const PayoutScheduleExecutionDetailsSchema = type({
  'reason?': type('string').describe(
    'Human readable reason for why execution was not successful if applicable.',
  ),
  'reasonCode?': type('string').describe(
    'Reason Code for why execution was not successful if applicable.',
  ),
  'transferId?': type('string').describe('The id of the transfer from executing the payout.'),
})

export type PayoutScheduleExecutionDetails = typeof PayoutScheduleExecutionDetailsSchema.infer

export const PayoutScheduleExecutionSchema = type({
  'id?': type('string').describe('The unique identifier of the payout execution.'),
  'result?': ExecutionResultSchema.describe(
    'The status of the payout execution.\n\nPossible values:\n- **succeeded**: The payout was sent successfully.\n- **failed**: The payout could not be sent because an error occurred.\n- **skipped**: The payout was not triggered as expected.',
  ),
  'resultDetails?': PayoutScheduleExecutionDetailsSchema.describe(
    'Contains information about the result of the payout execution.',
  ),
  'triggeredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payout execution was initiated.'),
})

export type PayoutScheduleExecution = typeof PayoutScheduleExecutionSchema.infer

export const PayoutScheduleExecutionsSchema = type({
  payoutScheduleExecutions: type(PayoutScheduleExecutionSchema)
    .array()
    .describe('Contains a list of executions of the payout schedule.'),
})

export type PayoutScheduleExecutions = typeof PayoutScheduleExecutionsSchema.infer

export const PayoutSweepExecutionDetailsSchema = type({
  'reason?': type('string').describe(
    'The human-readable reason for why the sweep execution was not successful, if applicable.',
  ),
  'reasonCode?': type('string').describe(
    'The reason code for why the sweep execution was not successful, if applicable.',
  ),
  'sweepConfigurationDisabled?': type('boolean').describe(
    'Indicates whether the sweep configuration was disabled.',
  ),
  'transferId?': type('string').describe(
    'The unique identifier of the transfer created by the sweep execution, if applicable.',
  ),
})

export type PayoutSweepExecutionDetails = typeof PayoutSweepExecutionDetailsSchema.infer

export const PayoutSweepExecutionSchema = type({
  'id?': type('string').describe('The unique identifier of the sweep execution.'),
  'result?': ExecutionResultSchema.describe(
    'The outcome of the sweep execution.\n\nPossible results:\n- **succeeded**: The sweep payout was completed successfully.\n- **failed**: The sweep payout was not completed due to an error.\n- **skipped**: The sweep payout was not triggered as expected.',
  ),
  'resultDetails?': PayoutSweepExecutionDetailsSchema.describe(
    'Details about the outcome of the sweep execution.',
  ),
  'triggeredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of when the execution was triggered.'),
})

export type PayoutSweepExecution = typeof PayoutSweepExecutionSchema.infer

export const PayoutSweepExecutionsSchema = type({
  link: LinkSchema.describe('Contains links to the next and previous page whenever applicable.'),
  sweepExecutions: type(PayoutSweepExecutionSchema)
    .array()
    .describe('Contains a list of executions of the sweep configuration.'),
})

export type PayoutSweepExecutions = typeof PayoutSweepExecutionsSchema.infer

export const RecurringTopUpSchema = type({
  counterparty: TopUpCounterpartySchema.describe(
    'The details about the counterparty that is funding the top-up. ',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    ),
  id: type('string').describe('The unique identifier of the top up.'),
  'referenceForBeneficiary?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
    .describe(
      ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    ),
  'status?': type("'active' | 'inactive'").describe(
    'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
  ),
  topUpAmount: TopUpAmountSchema.describe(
    'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  ),
  trigger: TriggerSchema.describe(
    'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  ),
})

export type RecurringTopUp = typeof RecurringTopUpSchema.infer

export const TopUpAmountUpdateSchema = type({
  'fixed?': type(AmountUpdateSchema)
    .or('null')
    .describe('The fixed amount with which you want to top up the balance account.'),
  'target?': type(AmountUpdateSchema)
    .or('null')
    .describe('The target balance for the balance account that the top-up must achieve.'),
})

export type TopUpAmountUpdate = typeof TopUpAmountUpdateSchema.infer

export const ScheduleUpdateSchema = type({
  'type?': ScheduleTypeSchema.describe(
    'The type of schedule at which the top up is executed.\n* **weekdays**: pull in funds Monday-Friday at 07:00 AM in the local timezone of the balance account.\n\n* **weekly**: pull in funds every Monday at 07:00 AM in the local timezone of the balance account.\n\n* **monthly**: pull in funds every first of the month at 07:00 AM in the local timezone of the balance account.\n* **null** (default): continuous monitoring.',
  ),
})

export type ScheduleUpdate = typeof ScheduleUpdateSchema.infer

export const TriggerUpdateSchema = type({
  'schedule?': type(ScheduleUpdateSchema)
    .or('null')
    .describe(
      'Contains the details about the schedule that determines when the top up is executed.',
    ),
  'threshold?': AmountUpdateSchema.describe(
    'The balance threshold that triggers the top-up. If the balance falls below this amount, a top-up is initiated.',
  ),
})

export type TriggerUpdate = typeof TriggerUpdateSchema.infer

export const RecurringTopUpUpdateSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'Your description for the recurring top-up.\n\nMaximum length is 140 characters. If you set a longer description, it will be cut off at 140 characters.',
    ),
  'referenceForBeneficiary?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
  )
    .or('null')
    .describe(
      ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
    ),
  'status?': type("'active' | 'inactive' | null").describe(
    'The status of the recurring top-up. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the top up is enabled and funds will be pulled in.\n\n * **inactive**: the top up is disabled and cannot be triggered. \n\n',
  ),
  'topUpAmount?': TopUpAmountUpdateSchema.describe(
    'The currency and value to be added to the balance account, specified in minor units. This can be a fixed amount or a target amount.',
  ),
  'trigger?': TriggerUpdateSchema.describe(
    'The condition that triggers the top-up. This can be a recurring schedule or a minimum balance threshold.',
  ),
})

export type RecurringTopUpUpdate = typeof RecurringTopUpUpdateSchema.infer

export const RecurringTopUpsResultSchema = type({
  link: LinkSchema,
  recurringTopUps: type(RecurringTopUpSchema).array(),
})

export type RecurringTopUpsResult = typeof RecurringTopUpsResultSchema.infer

export const RemoveAssociationRequestSchema = type({
  entityId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The unique identifier of the entity.'),
  entityType: ScaEntityTypeSchema.describe(
    'The type of the entity.  \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
  ),
  scaDeviceIds: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 5'))
    .describe('A list of device ids associated with the entity that should be removed.'),
})

export type RemoveAssociationRequest = typeof RemoveAssociationRequestSchema.infer

export const ScaEntitySchema = type({
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The unique identifier of the entity.'),
  type: ScaEntityTypeSchema.describe(
    'The type of the entity that you are associating with the SCA device. \n\nPossible values: **accountHolder**, **legalEntity** or **paymentInstrument**.',
  ),
})

export type ScaEntity = typeof ScaEntitySchema.infer

export const ScaStatusSchema = type("'notPerformed' | 'pending' | 'performed'").describe(
  'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
)

export type ScaStatus = typeof ScaStatusSchema.infer

export const ScaInformationSchema = type({
  'exemption?': ScaExemptionSchema.describe(
    "The type of exemption for Strong Customer Authentication (SCA). Possible values:\n* **lowerLimit**: the newly created limit is lower than the existing limit.\n* **notRegulated**: the limit is created in a country, region, or industry where it is not mandated by law to use SCA.\n* **setByPlatform**: you set a limit for one of your user's balance accounts, or for your balance platform.\n* **initialLimit**: there are no existing transfer limits set on the balance account or balance platform.\n* **alreadyPerformed**: you are confident about your user's identity and do not need to verify this using SCA.",
  ),
  status: ScaStatusSchema.describe(
    'The status of Strong Customer Authentication (SCA). Possible values:\n* **notPerformed**: the requester was unable to successfully authenticate the request using SCA, or has an SCA exemption.\n* **pending**: the request is pending SCA authentication.\n* **performed**: the request is successfully authenticated using SCA.',
  ),
})

export type ScaInformation = typeof ScaInformationSchema.infer

export const SubmitScaAssociationRequestSchema = type({
  entities: type(type(ScaEntitySchema).array())
    .and(type('0 <= unknown[] <= 5'))
    .describe('The list of entities to be associated.'),
})

export type SubmitScaAssociationRequest = typeof SubmitScaAssociationRequestSchema.infer

export const SubmitScaAssociationResponseSchema = type({
  scaAssociations: type(type(AssociationSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('List of associations created to the entities and their statuses.'),
})

export type SubmitScaAssociationResponse = typeof SubmitScaAssociationResponseSchema.infer

export const SummarySchema = type({
  legalEntityId: type('string').describe('The unique identifier of the legal entity.'),
  taxYears: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The tax years for which the legal entity has a tax form.'),
})

export type Summary = typeof SummarySchema.infer

export const TaxFormSummaryResponseSchema = type({
  data: type(SummarySchema)
    .array()
    .describe(
      'A list of tax form summaries, where each summary consists of the legal entity and the tax years in which the legal entity has a tax form.',
    ),
})

export type TaxFormSummaryResponse = typeof TaxFormSummaryResponseSchema.infer

export const TransferLimitSchema = type({
  amount: AmountSchema.describe(
    'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
  ),
  'endsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
  ),
  id: type('string').describe('The unique identifier of the transfer limit.'),
  limitStatus: LimitStatusSchema.describe(
    'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
  ),
  'reference?': type('string').describe('Your reference for the transfer limit.'),
  'scaInformation?': ScaInformationSchema.describe(
    'Information for the Strong Customer Authentication (SCA)',
  ),
  scope: ScopeSchema.describe(
    'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
  ),
  startsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
  ),
  transferType: TransferTypeSchema.describe(
    'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
  ),
}).describe('The transfer limit configured to regulate outgoing transfers.')

export type TransferLimit = typeof TransferLimitSchema.infer

export const TransferLimitListResponseSchema = type({
  transferLimits: type(TransferLimitSchema).array().describe('List of available transfer limits.'),
})

export type TransferLimitListResponse = typeof TransferLimitListResponseSchema.infer

export const UKLocalMandateAccountIdentificationSchema = type(
  MandateAccountIdentificationSchema,
).and(
  type({
    'accountNumber?': type('string')
      .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
      .describe('The 8-digit bank account number, without separators or whitespace.'),
    'sortCode?': type('string')
      .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
      .describe(
        'The 6-digit [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      ),
    'type?': type('string').describe('**ukLocal**'),
  }),
)

export type UKLocalMandateAccountIdentification =
  typeof UKLocalMandateAccountIdentificationSchema.infer

export const WebhookSettingsSchema = type({
  'webhookSettings?': type(WebhookSettingSchema).array().describe('The list of webhook settings.'),
})

export type WebhookSettings = typeof WebhookSettingsSchema.infer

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
  json: { '~standard': AccountHolderInfoSchema['~standard'] },
  response: { '~standard': AccountHolderSchema['~standard'] },
})

export const getAccountHoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AccountHolderSchema['~standard'] },
})

export const patchAccountHoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AccountHolderUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountHolderSchema['~standard'] },
})

export const getAccountHoldersIdBalanceAccountsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedBalanceAccountsResponseSchema['~standard'] },
})

export const getAccountHoldersIdTaxFormsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      formType: "'US1099k' | 'US1099nec'",
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'legalEntityId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetTaxFormResponseSchema['~standard'] },
})

export const getAccountHoldersIdTransactionRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransactionRulesResponseSchema['~standard'] },
})

export const getAccountHoldersIdTaxFormSummaryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ formType: 'string' })['~standard'] },
  response: { '~standard': TaxFormSummaryResponseSchema['~standard'] },
})

export const postBalanceAccountsHandler = defineHandler({
  json: { '~standard': BalanceAccountInfoSchema['~standard'] },
  response: { '~standard': BalanceAccountSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdSweepsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BalanceSweepConfigurationsResponseSchema['~standard'] },
})

export const postBalanceAccountsBalanceAccountIdSweepsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  json: { '~standard': CreateSweepConfigurationV2Schema['~standard'] },
  response: { '~standard': SweepConfigurationV2Schema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', sweepId: 'string' })['~standard'] },
  response: { '~standard': SweepConfigurationV2Schema['~standard'] },
})

export const deleteBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', sweepId: 'string' })['~standard'] },
})

export const patchBalanceAccountsBalanceAccountIdSweepsSweepIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', sweepId: 'string' })['~standard'] },
  json: { '~standard': UpdateSweepConfigurationV2Schema['~standard'] },
  response: { '~standard': SweepConfigurationV2Schema['~standard'] },
})

export const getBalanceAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BalanceAccountSchema['~standard'] },
})

export const patchBalanceAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BalanceAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': BalanceAccountSchema['~standard'] },
})

export const getBalanceAccountsIdPaymentInstrumentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPaymentInstrumentsResponseSchema['~standard'] },
})

export const getBalanceAccountsIdTransactionRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransactionRulesResponseSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'currency?': 'string',
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': BalanceAccountConfigurationsSchema['~standard'] },
})

export const postBalanceAccountsBalanceAccountIdPayoutSchedulesHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  json: { '~standard': BalanceAccountConfigurationRequestSchema['~standard'] },
  response: { '~standard': BalanceAccountConfigurationSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': BalanceAccountConfigurationSchema['~standard'] },
})

export const deleteBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', id: 'string' })['~standard'] },
})

export const patchBalanceAccountsBalanceAccountIdPayoutSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', id: 'string' })['~standard'] },
  json: { '~standard': BalanceAccountConfigurationUpdateSchema['~standard'] },
  response: { '~standard': BalanceAccountConfigurationSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdPayoutSchedulesIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'results?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10'),
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': PayoutScheduleExecutionsSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdRecurringTopUpsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': RecurringTopUpsResultSchema['~standard'] },
})

export const postBalanceAccountsBalanceAccountIdRecurringTopUpsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string' })['~standard'] },
  json: { '~standard': CreateRecurringTopUpSchema['~standard'] },
  response: { '~standard': RecurringTopUpSchema['~standard'] },
})

export const deleteBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', topUpId: 'string' })['~standard'] },
})

export const patchBalanceAccountsBalanceAccountIdRecurringTopUpsTopUpIdHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', topUpId: 'string' })['~standard'] },
  json: { '~standard': RecurringTopUpUpdateSchema['~standard'] },
  response: { '~standard': RecurringTopUpSchema['~standard'] },
})

export const getBalanceAccountsBalanceAccountIdSweepsSweepIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ balanceAccountId: 'string', sweepId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'results?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': PayoutSweepExecutionsSchema['~standard'] },
})

export const getBalanceAccountsIdTransferLimitsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'scope?': ScopeSchema,
      'transferType?': TransferTypeSchema,
      'status?': LimitStatusSchema,
    })['~standard'],
  },
  response: { '~standard': TransferLimitListResponseSchema['~standard'] },
})

export const postBalanceAccountsIdTransferLimitsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'www-authenticate?': 'string' })['~standard'] },
  json: { '~standard': CreateTransferLimitRequestSchema['~standard'] },
  response: { '~standard': TransferLimitSchema['~standard'] },
})

export const postBalanceAccountsIdTransferLimitsApproveHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'www-authenticate?': 'string' })['~standard'] },
  json: { '~standard': ApproveTransferLimitRequestSchema['~standard'] },
})

export const getBalanceAccountsIdTransferLimitsCurrentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'scope?': ScopeSchema, 'transferType?': TransferTypeSchema })['~standard'],
  },
  response: { '~standard': TransferLimitListResponseSchema['~standard'] },
})

export const getBalanceAccountsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', transferLimitId: 'string' })['~standard'] },
  response: { '~standard': TransferLimitSchema['~standard'] },
})

export const deleteBalanceAccountsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', transferLimitId: 'string' })['~standard'] },
})

export const getBalancePlatformsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BalancePlatformSchema['~standard'] },
})

export const getBalancePlatformsIdAccountHoldersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedAccountHoldersResponseSchema['~standard'] },
})

export const getBalancePlatformsIdTransactionRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransactionRulesResponseSchema['~standard'] },
})

export const getBalancePlatformsBalancePlatformIdPayoutSchedulesHandler = defineHandler({
  param: { '~standard': type({ balancePlatformId: 'string' })['~standard'] },
  query: { '~standard': type({ 'countryCode?': 'string', 'currency?': 'string' })['~standard'] },
  response: { '~standard': BalancePlatformConfigurationsSchema['~standard'] },
})

export const getBalancePlatformsBalancePlatformIdPayoutSchedulesIdHandler = defineHandler({
  param: { '~standard': type({ balancePlatformId: 'string', id: 'string' })['~standard'] },
  response: { '~standard': BalancePlatformConfigurationSchema['~standard'] },
})

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler = defineHandler({
  param: { '~standard': type({ balancePlatformId: 'string', webhookId: 'string' })['~standard'] },
  response: { '~standard': WebhookSettingsSchema['~standard'] },
})

export const postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsHandler = defineHandler({
  param: { '~standard': type({ balancePlatformId: 'string', webhookId: 'string' })['~standard'] },
  json: { '~standard': BalanceWebhookSettingInfoSchema['~standard'] },
  response: { '~standard': WebhookSettingSchema['~standard'] },
})

export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: {
      '~standard': type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': WebhookSettingSchema['~standard'] },
  })

export const deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: {
      '~standard': type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' })[
        '~standard'
      ],
    },
  })

export const patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdHandler =
  defineHandler({
    param: {
      '~standard': type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': BalanceWebhookSettingInfoUpdateSchema['~standard'] },
    response: { '~standard': WebhookSettingSchema['~standard'] },
  })

export const getBalancePlatformsIdTransferLimitsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'scope?': ScopeSchema,
      'transferType?': TransferTypeSchema,
      'status?': LimitStatusSchema,
    })['~standard'],
  },
  response: { '~standard': TransferLimitListResponseSchema['~standard'] },
})

export const postBalancePlatformsIdTransferLimitsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CreateTransferLimitRequestSchema['~standard'] },
  response: { '~standard': TransferLimitSchema['~standard'] },
})

export const getBalancePlatformsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', transferLimitId: 'string' })['~standard'] },
  response: { '~standard': TransferLimitSchema['~standard'] },
})

export const deleteBalancePlatformsIdTransferLimitsTransferLimitIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', transferLimitId: 'string' })['~standard'] },
})

export const getCardordersHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'cardManufacturingProfileId?': 'string',
      'status?': 'string',
      'txVariantCode?': 'string',
      'createdSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdUntil?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lockedSince?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lockedUntil?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'serviceCenter?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedGetCardOrderResponseSchema['~standard'] },
})

export const getCardordersIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PaginatedGetCardOrderItemResponseSchema['~standard'] },
})

export const getGrantAccountsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CapitalGrantAccountSchema['~standard'] },
})

export const getGrantOffersHandler = defineHandler({
  query: { '~standard': type({ accountHolderId: 'string' })['~standard'] },
  response: { '~standard': GrantOffersSchema['~standard'] },
})

export const getGrantOffersGrantOfferIdHandler = defineHandler({
  param: { '~standard': type({ grantOfferId: 'string' })['~standard'] },
  response: { '~standard': GrantOfferSchema['~standard'] },
})

export const getNetworkTokensNetworkTokenIdHandler = defineHandler({
  param: { '~standard': type({ networkTokenId: 'string' })['~standard'] },
  response: { '~standard': GetNetworkTokenResponseSchema['~standard'] },
})

export const patchNetworkTokensNetworkTokenIdHandler = defineHandler({
  param: { '~standard': type({ networkTokenId: 'string' })['~standard'] },
  json: { '~standard': UpdateNetworkTokenRequestSchema['~standard'] },
})

export const postPaymentInstrumentGroupsHandler = defineHandler({
  json: { '~standard': PaymentInstrumentGroupInfoSchema['~standard'] },
  response: { '~standard': PaymentInstrumentGroupSchema['~standard'] },
})

export const getPaymentInstrumentGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PaymentInstrumentGroupSchema['~standard'] },
})

export const getPaymentInstrumentGroupsIdTransactionRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransactionRulesResponseSchema['~standard'] },
})

export const postPaymentInstrumentsHandler = defineHandler({
  json: { '~standard': PaymentInstrumentInfoSchema['~standard'] },
  response: { '~standard': PaymentInstrumentSchema['~standard'] },
})

export const postPaymentInstrumentsRevealHandler = defineHandler({
  json: { '~standard': PaymentInstrumentRevealRequestSchema['~standard'] },
  response: { '~standard': PaymentInstrumentRevealResponseSchema['~standard'] },
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PaymentInstrumentSchema['~standard'] },
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PaymentInstrumentUpdateRequestSchema['~standard'] },
  response: { '~standard': UpdatePaymentInstrumentSchema['~standard'] },
})

export const getPaymentInstrumentsIdNetworkTokenActivationDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NetworkTokenActivationDataResponseSchema['~standard'] },
})

export const postPaymentInstrumentsIdNetworkTokenActivationDataHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NetworkTokenActivationDataRequestSchema['~standard'] },
  response: { '~standard': NetworkTokenActivationDataResponseSchema['~standard'] },
})

export const getPaymentInstrumentsIdNetworkTokensHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ListNetworkTokensResponseSchema['~standard'] },
})

export const getPaymentInstrumentsIdRevealHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PaymentInstrumentRevealInfoSchema['~standard'] },
})

export const getPaymentInstrumentsIdTransactionRulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TransactionRulesResponseSchema['~standard'] },
})

export const getPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: { '~standard': type({ paymentInstrumentId: 'string' })['~standard'] },
  response: { '~standard': AuthorisedCardUsersSchema['~standard'] },
})

export const postPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: { '~standard': type({ paymentInstrumentId: 'string' })['~standard'] },
  json: { '~standard': AuthorisedCardUsersSchema['~standard'] },
})

export const deletePaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: { '~standard': type({ paymentInstrumentId: 'string' })['~standard'] },
})

export const patchPaymentInstrumentsPaymentInstrumentIdAuthorisedCardUsersHandler = defineHandler({
  param: { '~standard': type({ paymentInstrumentId: 'string' })['~standard'] },
  json: { '~standard': AuthorisedCardUsersSchema['~standard'] },
})

export const postPinsChangeHandler = defineHandler({
  json: { '~standard': PinChangeRequestSchema['~standard'] },
  response: { '~standard': PinChangeResponseSchema['~standard'] },
})

export const postPinsRevealHandler = defineHandler({
  json: { '~standard': RevealPinRequestSchema['~standard'] },
  response: { '~standard': RevealPinResponseSchema['~standard'] },
})

export const getPublicKeyHandler = defineHandler({
  query: { '~standard': type({ 'purpose?': 'string', 'format?': 'string' })['~standard'] },
  response: { '~standard': PublicKeyResponseSchema['~standard'] },
})

export const getRegisteredDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      paymentInstrumentId: 'string',
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SearchRegisteredDevicesResponseSchema['~standard'] },
})

export const postRegisteredDevicesHandler = defineHandler({
  json: { '~standard': RegisterSCARequestSchema['~standard'] },
  response: { '~standard': RegisterSCAResponseSchema['~standard'] },
})

export const postRegisteredDevicesDeviceIdAssociationsHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: { '~standard': AssociationInitiateRequestSchema['~standard'] },
  response: { '~standard': AssociationInitiateResponseSchema['~standard'] },
})

export const patchRegisteredDevicesDeviceIdAssociationsHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: { '~standard': AssociationFinaliseRequestSchema['~standard'] },
  response: { '~standard': AssociationFinaliseResponseSchema['~standard'] },
})

export const deleteRegisteredDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ paymentInstrumentId: 'string' })['~standard'] },
})

export const patchRegisteredDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RegisterSCARequestSchema['~standard'] },
  response: { '~standard': RegisterSCAFinalResponseSchema['~standard'] },
})

export const postTransactionRulesHandler = defineHandler({
  json: { '~standard': TransactionRuleInfoSchema['~standard'] },
  response: { '~standard': TransactionRuleSchema['~standard'] },
})

export const getTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: { '~standard': type({ transactionRuleId: 'string' })['~standard'] },
  response: { '~standard': TransactionRuleResponseSchema['~standard'] },
})

export const deleteTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: { '~standard': type({ transactionRuleId: 'string' })['~standard'] },
  response: { '~standard': TransactionRuleSchema['~standard'] },
})

export const patchTransactionRulesTransactionRuleIdHandler = defineHandler({
  param: { '~standard': type({ transactionRuleId: 'string' })['~standard'] },
  json: { '~standard': TransactionRuleInfoSchema['~standard'] },
  response: { '~standard': TransactionRuleSchema['~standard'] },
})

export const postTransferRoutesCalculateHandler = defineHandler({
  json: { '~standard': TransferRouteRequestSchema['~standard'] },
  response: { '~standard': TransferRouteResponseSchema['~standard'] },
})

export const postValidateBankAccountIdentificationHandler = defineHandler({
  json: { '~standard': BankAccountIdentificationValidationRequestSchema['~standard'] },
})

export const getMandatesHandler = defineHandler({
  query: {
    '~standard': type({
      'balanceAccountId?': 'string',
      'paymentInstrumentId?': 'string',
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMandatesResponseSchema['~standard'] },
})

export const getMandatesMandateIdHandler = defineHandler({
  param: { '~standard': type({ mandateId: 'string' })['~standard'] },
  response: { '~standard': MandateSchema['~standard'] },
})

export const patchMandatesMandateIdHandler = defineHandler({
  param: { '~standard': type({ mandateId: 'string' })['~standard'] },
  json: { '~standard': MandateUpdateSchema['~standard'] },
})

export const postMandatesMandateIdCancelHandler = defineHandler({
  param: { '~standard': type({ mandateId: 'string' })['~standard'] },
})

export const getScaAssociationsHandler = defineHandler({
  query: {
    '~standard': type({
      entityType: ScaEntityTypeSchema,
      entityId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      pageSize: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
        ),
      pageNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ListAssociationsResponseSchema['~standard'] },
})

export const deleteScaAssociationsHandler = defineHandler({
  header: {
    '~standard': type({
      'www-authenticate': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters')),
    })['~standard'],
  },
  json: { '~standard': RemoveAssociationRequestSchema['~standard'] },
})

export const patchScaAssociationsHandler = defineHandler({
  header: {
    '~standard': type({
      'www-authenticate': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters')),
    })['~standard'],
  },
  json: { '~standard': ApproveAssociationRequestSchema['~standard'] },
  response: { '~standard': ApproveAssociationResponseSchema['~standard'] },
})

export const postScaDevicesHandler = defineHandler({
  json: { '~standard': BeginScaDeviceRegistrationRequestSchema['~standard'] },
  response: { '~standard': BeginScaDeviceRegistrationResponseSchema['~standard'] },
})

export const deleteScaDevicesDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    })['~standard'],
  },
})

export const patchScaDevicesDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': FinishScaDeviceRegistrationRequestSchema['~standard'] },
  response: { '~standard': FinishScaDeviceRegistrationResponseSchema['~standard'] },
})

export const postScaDevicesDeviceIdScaAssociationsHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('string').narrow(
        (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': SubmitScaAssociationRequestSchema['~standard'] },
  response: { '~standard': SubmitScaAssociationResponseSchema['~standard'] },
})

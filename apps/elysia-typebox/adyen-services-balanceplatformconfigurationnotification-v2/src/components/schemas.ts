import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.String({
      minLength: 3,
      maxLength: 3,
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { additionalProperties: false },
)

export const CapabilitySettingsSchema = t.Object(
  {
    amountPerIndustry: t.Optional(t.Record(t.String(), AmountSchema, { description: '' })),
    authorizedCardUsers: t.Optional(t.Boolean({ description: '' })),
    fundingSource: t.Optional(
      t.Array(t.UnionEnum(['credit', 'debit', 'prepaid'], { default: undefined }), {
        description: '',
      }),
    ),
    interval: t.Optional(
      t.UnionEnum(['daily', 'monthly', 'weekly'], { description: '', default: undefined }),
    ),
    maxAmount: t.Optional(AmountSchema),
  },
  { additionalProperties: false },
)

export const CapabilityProblemEntityRecursiveSchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the entity.' })),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity'], {
        description:
          'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemEntitySchema = t.Object(
  {
    documents: t.Optional(
      t.Array(t.String(), {
        description:
          'List of document IDs to which the verification errors related to the capabilities correspond to.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the entity.' })),
    owner: t.Optional(CapabilityProblemEntityRecursiveSchema),
    type: t.Optional(
      t.UnionEnum(['BankAccount', 'Document', 'LegalEntity'], {
        description:
          'Type of entity. \n\nPossible values: **LegalEntity**, **BankAccount**, **Document**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const RemediatingActionSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The remediating action code.' })),
    message: t.Optional(
      t.String({ description: 'A description of how you can resolve the verification error.' }),
    ),
  },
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
        { description: 'Contains the capabilities that the verification error applies to.' },
      ),
    ),
    code: t.Optional(t.String({ description: 'The verification error code.' })),
    message: t.Optional(t.String({ description: 'A description of the error.' })),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'], {
        description:
          'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
        default: undefined,
      }),
    ),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'Contains the actions that you can take to resolve the verification error.',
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
        { description: 'Contains the capabilities that the verification error applies to.' },
      ),
    ),
    code: t.Optional(t.String({ description: 'The verification error code.' })),
    message: t.Optional(t.String({ description: 'A description of the error.' })),
    remediatingActions: t.Optional(
      t.Array(RemediatingActionSchema, {
        description: 'Contains the actions that you can take to resolve the verification error.',
      }),
    ),
    subErrors: t.Optional(
      t.Array(VerificationErrorRecursiveSchema, {
        description: 'Contains more granular information about the verification error.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['dataMissing', 'dataReview', 'invalidInput', 'pendingStatus'], {
        description:
          'The type of error.\n\n\n\nPossible values:\n*  **invalidInput**\n*  **dataMissing**\n*  **pendingStatus**\n*  **dataReview**\n\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const CapabilityProblemSchema = t.Object(
  {
    entity: t.Optional(CapabilityProblemEntitySchema),
    verificationErrors: t.Optional(
      t.Array(VerificationErrorSchema, {
        description: 'Contains information about the verification error.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountSupportingEntityCapabilitySchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the supporting entity capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      }),
    ),
    allowedLevel: t.Optional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        default: undefined,
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the supporting entity.' })),
    requested: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      }),
    ),
    requestedLevel: t.Optional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        default: undefined,
      }),
    ),
    verificationStatus: t.Optional(
      t.UnionEnum(['invalid', 'pending', 'rejected', 'valid'], {
        description:
          'The status of the verification checks for the supporting entity capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderCapabilitySchema = t.Object(
  {
    allowed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is allowed. Adyen sets this to **true** if the verification is successful and the account holder is permitted to use the capability.',
      }),
    ),
    allowedLevel: t.Optional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The capability level that is allowed for the account holder.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        default: undefined,
      }),
    ),
    allowedSettings: t.Optional(CapabilitySettingsSchema),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is enabled. If **false**, the capability is temporarily disabled for the account holder.',
      }),
    ),
    problems: t.Optional(
      t.Array(CapabilityProblemSchema, {
        description:
          'Contains verification errors and the actions that you can take to resolve them.',
      }),
    ),
    requested: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the capability is requested. To check whether the account holder is permitted to use the capability, refer to the `allowed` field.',
      }),
    ),
    requestedLevel: t.Optional(
      t.UnionEnum(['high', 'low', 'medium', 'notApplicable'], {
        description:
          'The requested level of the capability. Some capabilities, such as those used in [card issuing](https://docs.adyen.com/issuing/add-capabilities#capability-levels), have different levels. Levels increase the capability, but also require additional checks and increased monitoring.\n\nPossible values: **notApplicable**, **low**, **medium**, **high**.',
        default: undefined,
      }),
    ),
    requestedSettings: t.Optional(CapabilitySettingsSchema),
    transferInstruments: t.Optional(
      t.Array(AccountSupportingEntityCapabilitySchema, {
        description:
          'Contains the status of the transfer instruments associated with this capability. ',
      }),
    ),
    verificationStatus: t.Optional(
      t.UnionEnum(['invalid', 'pending', 'rejected', 'valid'], {
        description:
          'The status of the verification checks for the capability.\n\nPossible values:\n\n* **pending**: Adyen is running the verification.\n\n* **invalid**: The verification failed. Check if the `errors` array contains more information.\n\n* **valid**: The verification has been successfully completed.\n\n* **rejected**: Adyen has verified the information, but found reasons to not allow the capability.\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddressSchema = t.Object(
  {
    city: t.String({
      maxLength: 3000,
      description: 'The name of the city. Maximum length: 3000 characters.',
    }),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n> If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    houseNumberOrName: t.String({
      maxLength: 3000,
      description: 'The number or name of the house. Maximum length: 3000 characters.',
    }),
    postalCode: t.String({
      description:
        'A maximum of five digits for an address in the US, or a maximum of ten characters for an address in all other countries.',
    }),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-character ISO 3166-2 state or province code. For example, **CA** in the US or **ON** in Canada.\n> Required for the US and Canada.',
      }),
    ),
    street: t.String({
      maxLength: 3000,
      description:
        'The name of the street. Maximum length: 3000 characters.\n> The house number should not be included in this field; it should be separately provided via `houseNumberOrName`.',
    }),
  },
  { additionalProperties: false },
)

export const PhoneSchema = t.Object(
  {
    number: t.String({
      description:
        'The full phone number provided as a single string. \nFor example, **"0031 6 11 22 33 44"**, **"+316/1122-3344"**, \n\n or **"(0031) 611223344"**.',
    }),
    type: t.UnionEnum(['landline', 'mobile'], {
      description: 'Type of phone number.\nPossible values: \n**Landline**, **Mobile**.\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ContactDetailsSchema = t.Object(
  {
    address: AddressSchema,
    email: t.String({ description: 'The email address of the account holder.' }),
    phone: PhoneSchema,
    webAddress: t.Optional(t.String({ description: "The URL of the account holder's website." })),
  },
  { additionalProperties: false, deprecated: true },
)

export const VerificationDeadlineSchema = t.Object(
  {
    capabilities: t.Array(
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
      { description: 'The names of the capabilities to be disallowed.' },
    ),
    entityIds: t.Optional(
      t.Array(t.String(), {
        description: 'The unique identifiers of the bank account(s) that the deadline applies to',
      }),
    ),
    expiresAt: t.Date({
      description: 'The date that verification is due by before capabilities are disallowed.',
    }),
  },
  { additionalProperties: false },
)

export const AccountHolderSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({
        description:
          'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
      }),
    ),
    capabilities: t.Optional(
      t.Record(t.String(), AccountHolderCapabilitySchema, {
        description:
          'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
      }),
    ),
    contactDetails: t.Optional(ContactDetailsSchema),
    description: t.Optional(
      t.String({ maxLength: 300, description: 'Your description for the account holder.' }),
    ),
    id: t.String({ description: 'The unique identifier of the account holder.' }),
    legalEntityId: t.String({
      description:
        'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) associated with the account holder. Adyen performs a verification process against the legal entity of the account holder.',
    }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountHolderCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the migrated account holder in the classic integration.',
      }),
    ),
    primaryBalanceAccount: t.Optional(
      t.String({
        description:
          "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
      }),
    ),
    reference: t.Optional(
      t.String({ maxLength: 150, description: 'Your reference for the account holder.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'suspended'], {
        description:
          'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
        default: undefined,
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
    verificationDeadlines: t.Optional(
      t.Array(VerificationDeadlineSchema, {
        description:
          'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderNotificationDataSchema = t.Object(
  {
    accountHolder: t.Optional(AccountHolderSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
  },
  { additionalProperties: false },
)

export const AccountHolderNotificationRequestSchema = t.Object(
  {
    data: AccountHolderNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.accountHolder.updated', 'balancePlatform.accountHolder.created'],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const AccountPayoutAutoApplicationWebhookDataSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account to which the payout schedule was unsuccessfully applied.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    balancePlatformPayoutScheduleId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance platform payout schedule that was unsuccessfully applied to the balance account.',
      }),
    ),
    reason: t.Optional(
      t.String({ description: 'The reason why the payout schedule could not be applied.' }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the transfer instrument linked to the balance account. This transfer instrument is the counterparty account for the payout schedule that was unsuccessfully applied.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AccountPayoutAutoApplicationNotificationRequestSchema = t.Object(
  {
    data: AccountPayoutAutoApplicationWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.balanceAccountPayoutScheduleAutoApplication.failed', {
      description: 'Type of webhook.',
    }),
  },
  { additionalProperties: false },
)

export const AccountPayoutConfigWebhookDataSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account to which the payout schedule was applied.',
      }),
    ),
    balanceAccountPayoutScheduleId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance platform payout schedule that was applied to the balance account.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for this schedule.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description used for all payouts initiated by this payout schedule.\n\nMaximum length: 140 characters. If your description is longer, it may be truncated.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Specifies whether the payout schedule is active.' }),
    ),
    frequency: t.Optional(
      t.String({
        description:
          'The frequency of payouts initiated by this payout schedule.\n\nPossible values:\n* daily\n* weekdays\n* weekly\n* monthly\n\n',
      }),
    ),
    frequencyValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The date of the month or day of the week when payouts are initiated. Allowed only if `frequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated on the last day of that month.\n\nPossible values if `frequency` is **weekly**: **[1 - 5]**.',
      }),
    ),
    maxPayoutAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum amount that can be paid out from balance accounts that use this payout schedule.',
      }),
    ),
    minPayoutAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The minimum amount that can be paid out from balance accounts that use this payout schedule.',
      }),
    ),
    reference: t.Optional(
      t.String({ description: 'Your internal reference of the payout schedule.' }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        description:
          'The reference for beneficiary used for all payouts initiated by this payout schedule. This reference is sent to the recipient of the transfer and is included in all webhooks related to the payout.\n\nSupported characters: **a-z**, **A-Z**, **0-9**, **-** and space. Spaces might be replaced with **-** if the recipient bank or payment infrastructure does not allow spaces.',
      }),
    ),
    retainedAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of funds that must remain available in the balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.',
      }),
    ),
    salesDayClosingTime: t.Optional(
      t.String({
        format: 'time',
        pattern: 'HH:mm:SS',
        description:
          'The time of day when the sales day is closed in balance account time zone. The sales day closing time can be between 00:00 to 07:00.\n\nFormat: **HH:mm:SS**',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the transfer instrument to which the funds are paid out.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AuthenticationSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'The email address where the one-time password (OTP) is sent.' }),
    ),
    password: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 30,
        description:
          'The password used for 3D Secure password-based authentication. The value must be between 1 to 30 characters and must only contain the following supported characters.\n\n* Characters between **a-z**, **A-Z**, and **0-9**\n\n* Special characters: **äöüßÄÖÜ+-*/ç%()=?!~#\'",;:$&àùòâôûáúó**',
      }),
    ),
    phone: t.Optional(PhoneSchema),
  },
  { additionalProperties: false },
)

export const BalanceSchema = t.Object(
  {
    available: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The balance available for use.',
    }),
    balance: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The sum of the transactions that have already been settled.',
    }),
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
    }),
    pending: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The sum of the transactions that will be settled in the future.',
      }),
    ),
    pendingAvailable: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The balance that will become the available balance after the pending balance is settled.\n\nThe pending available balance is equal to the lower of the following:\n- The `pending` balance\n- The `pending` balance plus the `available` balance.',
      }),
    ),
    reserved: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The balance currently held in reserve.',
    }),
  },
  { additionalProperties: false },
)

export const PlatformPaymentConfigurationSchema = t.Object(
  {
    salesDayClosingTime: t.Optional(
      t.String({
        format: 'time',
        description:
          'Specifies at what time a sales day ends for this account.\n\nPossible values: Time in **"HH:MM"** format. **HH** ranges from **00** to **07**. **MM** must be **00**.\n\nDefault value: **"00:00"**.',
      }),
    ),
    settlementDelayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies after how many business days the funds in a settlement batch are made available in this balance account. Requires Custom Sales Day Payout to be enabled for your balance account. Contact your account manager or implementation manager to enable this.\n\nPossible values: **1** to **20**, or **null**.\n\nDefault value: **null**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceAccountSchema = t.Object(
  {
    accountHolderId: t.String({
      description:
        'The unique identifier of the [account holder](https://docs.adyen.com/api-explorer/balanceplatform/latest/post/accountHolders#responses-200-id) associated with the balance account.',
    }),
    balances: t.Optional(
      t.Array(BalanceSchema, { description: 'List of balances with the amount and currency.' }),
    ),
    defaultCurrencyCode: t.Optional(
      t.String({
        description:
          'The default three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance account. This is the currency displayed on the Balance Account overview page in your Customer Area.\nThe default value is **EUR**.\n> After a balance account is created, you cannot change its default currency.',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'A human-readable description of the balance account, maximum 300 characters. You can use this parameter to distinguish between multiple balance accounts under an account holder.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the balance account.' }),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
      }),
    ),
    migratedAccountCode: t.Optional(
      t.String({
        description:
          'The unique identifier of the account of the migrated account holder in the classic integration.',
      }),
    ),
    platformPaymentConfiguration: t.Optional(PlatformPaymentConfigurationSchema),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the balance account, maximum 150 characters.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'inactive', 'suspended'], {
        description: 'The status of the balance account, set to **active** by default. \n',
        default: undefined,
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The time zone of the balance account. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the account holder if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceAccountNotificationDataSchema = t.Object(
  {
    balanceAccount: t.Optional(BalanceAccountSchema),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
  },
  { additionalProperties: false },
)

export const BalanceAccountNotificationRequestSchema = t.Object(
  {
    data: BalanceAccountNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.balanceAccount.updated', 'balancePlatform.balanceAccount.created'],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const BalancePlatformNotificationResponseSchema = t.Object(
  {
    notificationResponse: t.Optional(
      t.String({
        description:
          'Respond with any **2xx** HTTP status code to [accept the webhook](https://docs.adyen.com/development-resources/webhooks/#accept-webhooks).',
      }),
    ),
  },
  { additionalProperties: false },
)

export const BankAccountDetailsSchema = t.Object(
  {
    accountNumber: t.Optional(
      t.String({ description: 'The bank account number, without separators or whitespace.' }),
    ),
    accountType: t.Optional(
      t.String({
        description:
          'The bank account type.\n\nPossible values: **checking** or **savings**. Defaults to **checking**.',
        default: 'checking',
      }),
    ),
    branchNumber: t.Optional(
      t.String({ description: 'The bank account branch number, without separators or whitespace' }),
    ),
    formFactor: t.Optional(
      t.String({
        description:
          'Business accounts with a `formFactor` value of **physical** are business accounts issued under the central bank of that country. The default value is **physical** for NL, US, and UK business accounts. \n\nAdyen creates a local IBAN for business accounts when the `formFactor` value is set to **virtual**. The local IBANs that are supported are for DE and FR, which reference a physical NL account, with funds being routed through the central bank of NL.',
        default: 'physical',
      }),
    ),
    iban: t.Optional(
      t.String({
        description:
          'The international bank account number as defined in the [ISO-13616](https://www.iso.org/standard/81090.html) standard.',
      }),
    ),
    routingNumber: t.Optional(
      t.String({
        description:
          'The [routing number](https://en.wikipedia.org/wiki/ABA_routing_transit_number), without separators or whitespace.',
      }),
    ),
    sortCode: t.Optional(
      t.String({
        description:
          'The [sort code](https://en.wikipedia.org/wiki/Sort_code), without separators or whitespace.',
      }),
    ),
    type: t.String({ description: '**iban** or **usLocal** or **ukLocal**', default: 'iban' }),
  },
  { additionalProperties: false },
)

export const ResourceReferenceSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the resource.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the resource.' })),
    reference: t.Optional(t.String({ description: 'The reference for the resource.' })),
  },
  { additionalProperties: false },
)

export const BankScoreSignalTriggeredDataSchema = t.Object(
  {
    accountHolder: t.Optional(ResourceReferenceSchema),
    accountHolderStatus: t.Optional(t.String({ description: 'The status of the account holder.' })),
    automatedActions: t.Optional(
      t.Array(t.String(), {
        description:
          'The automated action(s) taken as a result of the score signals that were triggered.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    riskScore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The score of the identity resulting from the signal(s) that were triggered.',
      }),
    ),
    scoreSignalsTriggered: t.Optional(
      t.Array(t.String(), { description: 'The name(s) of the score signals that were triggered.' }),
    ),
    signalSourceTypes: t.Optional(
      t.Array(t.String(), { description: 'The type(s) of the score signals that were triggered.' }),
    ),
  },
  { additionalProperties: false },
)

export const BulkAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    company: t.Optional(t.String({ description: 'The name of the company.' })),
    country: t.String({
      description: 'The two-character ISO-3166-1 alpha-2 country code. For example, **US**.',
    }),
    email: t.Optional(t.String({ description: 'The email address.' })),
    houseNumberOrName: t.Optional(t.String({ description: 'The house number or name.' })),
    line1: t.Optional(
      t.String({
        description:
          'The name of the street and the number of the building.\n\nFor example: **Simon Carmiggeltstraat 6-50**.',
      }),
    ),
    line2: t.Optional(
      t.String({
        description:
          'Additional information about the delivery address. For example, an apartment number.',
      }),
    ),
    line3: t.Optional(
      t.String({ description: 'Additional information about the delivery address.' }),
    ),
    mobile: t.Optional(t.String({ description: 'The full telephone number.' })),
    name: t.Optional(
      t.String({
        description: 'The recipient’s name (person or contact), for example ‘John Doe’.',
      }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code.\n\nMaximum length:\n\n* 5 digits for addresses in the US.\n\n* 10 characters for all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The two-letter ISO 3166-2 state or province code.\n\nMaximum length: 2 characters for addresses in the US.',
      }),
    ),
    street: t.Optional(t.String({ description: 'The streetname of the house.' })),
  },
  { additionalProperties: false },
)

export const CardConfigurationSchema = t.Object(
  {
    activation: t.Optional(
      t.String({
        description:
          'The activation label attached to the card that contains the activation instructions.\n\nThis field overrides the activation label design ID defined in the card configuration profile.',
      }),
    ),
    activationUrl: t.Optional(
      t.String({
        maxLength: 255,
        description:
          "Your app's URL, if you want to activate cards through your app. For example, **my-app://ref1236a7d**. A QR code is created based on this URL, and is included in the carrier. Before you use this field, reach out to your Adyen contact to set up the QR code process. \n\nMaximum length: 255 characters.",
      }),
    ),
    bulkAddress: t.Optional(BulkAddressSchema),
    cardImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the card image. This image is printed on the full front of the card.',
      }),
    ),
    carrier: t.Optional(
      t.String({
        description:
          'The letter or packaging to which the card is attached.\n\nThis field overrides the carrier design ID defined in the card configuration profile. ',
      }),
    ),
    carrierImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the carrier image. This image is printed on the letter to which the card is attached.',
      }),
    ),
    configurationProfileId: t.String({
      description:
        'The unique identifier of the card configuration profile that contains the settings that are applied to the card. For example, the envelope and PIN mailer designs or the logistics company handling the shipment.\n\nYou can override some of the existing settings in the configuration profile by providing the corresponding fields in the `configuration` object. For example, send the `shipmentMethod` to override the logistics company defined in the card configuration profile.',
    }),
    currency: t.Optional(
      t.String({
        description:
          'The three-letter [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) currency code of the card. For example, **EUR**.\n\nThis field overrides the existing currency setting on the card configuration profile.',
      }),
    ),
    envelope: t.Optional(
      t.String({
        description: 'Overrides the envelope design ID defined in the card configuration profile. ',
      }),
    ),
    insert: t.Optional(
      t.String({
        description:
          'Any additional material, such as marketing material, that is shipped together with the card.\n\nThis field overrides the insert design ID defined in the card configuration profile.',
      }),
    ),
    language: t.Optional(
      t.String({
        description:
          'The two-letter [ISO-639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code of the card. For example, **en**.',
      }),
    ),
    logoImageId: t.Optional(
      t.String({
        description:
          'The unique identifier of the logo image. This image is printed on the partial front of the card, for example, a logo on the upper right corner.',
      }),
    ),
    pinMailer: t.Optional(
      t.String({
        description:
          'The letter on which the PIN of the card is printed.\n\nThis field overrides the PIN mailer design ID defined in the card configuration profile.',
      }),
    ),
    printLine: t.Optional(
      t.String({
        description:
          'Print Line.\n\nText printed on the physical card below the cardholder name. You provide the value, which can be up to 26 characters.',
      }),
    ),
    shipmentMethod: t.Optional(
      t.String({
        description:
          'The logistics company that ships the card.\n\nThis field overrides the logistics company defined in the card configuration profile.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeliveryAddressSchema = t.Object(
  {
    city: t.Optional(t.String({ description: 'The name of the city.' })),
    country: t.String({
      description:
        "The two-character ISO-3166-1 alpha-2 country code. For example, **US**.\n>If you don't know the country or are not collecting the country from the shopper, provide `country` as `ZZ`.",
    }),
    line1: t.Optional(
      t.String({
        description:
          'The name of the street. Do not include the number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **Simon Carmiggeltstraat**.',
      }),
    ),
    line2: t.Optional(
      t.String({
        description:
          'The number of the building.\n\nFor example, if the address is Simon Carmiggeltstraat 6-50, provide **6-50**.',
      }),
    ),
    line3: t.Optional(
      t.String({ description: 'Additional information about the delivery address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'The postal code.\nMaximum length:\n* 5 digits for an address in the US.\n* 10 characters for an address in all other countries.',
      }),
    ),
    stateOrProvince: t.Optional(
      t.String({
        description:
          'The state or province code, maximum 3 characters. For example, **CA** for California in the US or **ON** for Ontario in Canada.\n> Required for the US and Canada.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NameSchema = t.Object(
  {
    firstName: t.String({ maxLength: 80, description: 'The first name.' }),
    lastName: t.String({ maxLength: 80, description: 'The last name.' }),
  },
  { additionalProperties: false },
)

export const PhoneNumberSchema = t.Object(
  {
    phoneCountryCode: t.Optional(
      t.String({
        description:
          'The two-character ISO-3166-1 alpha-2 country code of the phone number.\nFor example, **US** or **NL**.',
      }),
    ),
    phoneNumber: t.Optional(
      t.String({
        description:
          'The phone number.\nThe inclusion of the phone number country code is not necessary.',
      }),
    ),
    phoneType: t.Optional(
      t.UnionEnum(['Fax', 'Landline', 'Mobile', 'SIP'], {
        description:
          'The type of the phone number.\nPossible values: **Landline**, **Mobile**, **SIP**, **Fax**.',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const DeliveryContactSchema = t.Object(
  {
    address: DeliveryAddressSchema,
    company: t.Optional(t.String({ description: 'The company name of the contact.' })),
    email: t.Optional(t.String({ description: 'The email address of the contact.' })),
    fullPhoneNumber: t.Optional(
      t.String({
        description:
          'The full phone number of the contact provided as a single string. It will be handled as a landline phone.\n**Examples:** "0031 6 11 22 33 44", "+316/1122-3344", "(0031) 611223344"',
      }),
    ),
    name: NameSchema,
    phoneNumber: t.Optional(PhoneNumberSchema),
    webAddress: t.Optional(t.String({ description: "The URL of the contact's website." })),
  },
  { additionalProperties: false },
)

export const ExpirySchema = t.Object(
  {
    month: t.Optional(t.String({ description: 'The month in which the card will expire.' })),
    year: t.Optional(t.String({ description: 'The year in which the card will expire.' })),
  },
  { additionalProperties: false },
)

export const CardSchema = t.Object(
  {
    authentication: t.Optional(AuthenticationSchema),
    bin: t.Optional(
      t.String({ description: 'The bank identification number (BIN) of the card number.' }),
    ),
    brand: t.String({
      description:
        'The brand of the physical or the virtual card.\nPossible values: **visa**, **mc**.',
    }),
    brandVariant: t.String({
      description:
        'The brand variant of the physical or the virtual card. For example, **visadebit** or **mcprepaid**.\n>Reach out to your Adyen contact to get the values relevant for your integration.',
    }),
    cardholderName: t.String({
      maxLength: 26,
      description: 'The name of the cardholder.\n Maximum length: 26 characters.',
    }),
    configuration: t.Optional(CardConfigurationSchema),
    cvc: t.Optional(
      t.String({
        description:
          'The CVC2 value of the card.\n> The CVC2 is not sent by default. This is only returned in the `POST` response for single-use virtual cards.',
      }),
    ),
    deliveryContact: t.Optional(DeliveryContactSchema),
    expiration: t.Optional(ExpirySchema),
    formFactor: t.UnionEnum(['physical', 'unknown', 'virtual'], {
      description: 'The form factor of the card.\nPossible values: **virtual**, **physical**.',
      default: undefined,
    }),
    lastFour: t.Optional(t.String({ description: 'Last last four digits of the card number.' })),
    number: t.Optional(
      t.String({
        description:
          'The primary account number (PAN) of the card.\n> The PAN is masked by default and returned only for single-use virtual cards.',
      }),
    ),
    threeDSecure: t.Optional(
      t.String({
        description:
          'The 3DS configuration of the physical or the virtual card. Possible values: **fullySupported**, **secureCorporate**.\n> Reach out to your Adyen contact to get the values relevant for your integration.',
      }),
    ),
    usage: t.Optional(
      t.String({
        description:
          'Specifies how many times the card can be used. Possible values: **singleUse**, **multiUse**.\n\n> Reach out to your Adyen contact to determine the value relevant for your integration.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const CardOrderItemDeliveryStatusSchema = t.Object(
  {
    errorMessage: t.Optional(t.String({ description: 'An error message.' })),
    status: t.Optional(
      t.UnionEnum(
        [
          'created',
          'delivered',
          'notApplicable',
          'processing',
          'produced',
          'rejected',
          'shipped',
          'unknown',
        ],
        { description: 'The status of the PIN delivery.', default: undefined },
      ),
    ),
    trackingNumber: t.Optional(
      t.String({ description: 'The tracking number of the PIN delivery.' }),
    ),
  },
  { additionalProperties: false },
)

export const CardOrderItemSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    card: t.Optional(CardOrderItemDeliveryStatusSchema),
    cardOrderItemId: t.Optional(
      t.String({ description: 'The unique identifier of the card order item.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    paymentInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument related to the card order item.',
      }),
    ),
    pin: t.Optional(CardOrderItemDeliveryStatusSchema),
    shippingMethod: t.Optional(
      t.String({ description: 'The shipping method used to deliver the card or the PIN.' }),
    ),
  },
  { additionalProperties: false },
)

export const CardOrderNotificationRequestSchema = t.Object(
  {
    data: CardOrderItemSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(['balancePlatform.cardorder.created', 'balancePlatform.cardorder.updated'], {
      description: 'Type of webhook.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const DeviceSchema = t.Object(
  {
    deviceId: t.Optional(
      t.String({
        description: 'The unique identifier of the device used for provisioning the network token.',
      }),
    ),
    formFactor: t.Optional(
      t.String({
        description:
          'The type of the device used for provisioning the network token.\n\nFor example, **phone**, **mobile_phone**, **watch**, **mobilephone_or_tablet**, etc',
      }),
    ),
    osName: t.Optional(
      t.String({
        description: 'The operating system of the device used for provisioning the network token.',
      }),
    ),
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

export const MandatePartyIdentificationSchema = t.Object(
  {
    fullName: t.Optional(
      t.String({
        description:
          'The full name of the entity that owns the bank account.\n\nSupported characters: [a-z] [A-Z] [0-9] , . ; : - — / \\ + & ! ? @ ( ) " \' and space.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const UKLocalMandateAccountIdentificationSchema = t.Object(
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

export const MandateBankAccountSchema = t.Object(
  {
    accountHolder: MandatePartyIdentificationSchema,
    accountIdentification: UKLocalMandateAccountIdentificationSchema,
  },
  { additionalProperties: false },
)

export const MandateSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account linked to the payment instrument.',
      }),
    ),
    counterparty: t.Optional(MandateBankAccountSchema),
    createdAt: t.Optional(t.Date({ description: 'The date when the mandate was created.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the mandate.' })),
    paymentInstrumentId: t.Optional(
      t.String({
        description: 'The unique identifier of the payment instrument linked to the mandate.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['approved', 'cancelled', 'pending'], {
        description:
          'The status of the mandate.\n\nPossible values: **pending**, **approved**, **cancelled**.',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.Literal('bacs', { description: 'The type of mandate. Possible value: **bacs**.' }),
    ),
    updatedAt: t.Optional(t.Date({ description: 'The date when the mandate was updated.' })),
  },
  { additionalProperties: false },
)

export const MandateNotificationDataSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    mandate: t.Optional(MandateSchema),
  },
  { additionalProperties: false },
)

export const MandateNotificationRequestSchema = t.Object(
  {
    data: MandateNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(['balancePlatform.mandate.created', 'balancePlatform.mandate.updated'], {
      description: 'Type of webhook.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const TokenAuthenticationSchema = t.Object(
  {
    method: t.Optional(
      t.String({
        description:
          'The method used to complete the authentication process.\n\nPossible values: **sms_OTP**, **email_OTP**.',
      }),
    ),
    result: t.Optional(t.String({ description: 'The result of the authentication process.' })),
  },
  { additionalProperties: false },
)

export const NetworkTokenRequestorSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The unique identifier of the network token requestor.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the network token requestor.' })),
  },
  { additionalProperties: false },
)

export const NetworkTokenRiskRuleDataSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the transaction rule.' })),
    id: t.Optional(t.String({ description: 'The unique identifier of the transaction rule.' })),
    outcomeType: t.Optional(t.String({ description: 'The outcome type of the transaction rule.' })),
    reference: t.Optional(t.String({ description: 'The reference for the transaction rule.' })),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The transaction score determined by the rule.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NetworkTokenRiskRuleSourceSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description: 'The unique identifier of the resource to which the transaction rule applies.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Indicates the type of resource for which the transaction rule is defined.\n\nPossible values:\n\n * **PaymentInstrumentGroup**\n\n* **PaymentInstrument**\n\n* **BalancePlatform**\n\n* **EntityUsageConfiguration**\n\n* **PlatformRule**: The transaction rule is a platform-wide rule imposed by Adyen.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const NetworkTokenTriggeredRiskRuleSchema = t.Object(
  {
    reason: t.Optional(t.String({ description: 'Explains why the transaction rule failed.' })),
    transactionRule: t.Optional(NetworkTokenRiskRuleDataSchema),
    transactionRuleSource: t.Optional(NetworkTokenRiskRuleSourceSchema),
  },
  { additionalProperties: false },
)

export const NetworkTokenTransactionRulesResultSchema = t.Object(
  {
    advice: t.Optional(t.String({ description: 'The advice given by the Risk analysis.' })),
    allHardBlockRulesPassed: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the transaction passed all rules with `outcomeType` **hardBlock**.',
      }),
    ),
    score: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The score of the Risk analysis.',
      }),
    ),
    triggeredTransactionRules: t.Optional(
      t.Array(NetworkTokenTriggeredRiskRuleSchema, {
        description:
          'Contains a list of all triggered transaction rules and the corresponding data.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ValidationFactsSchema = t.Object(
  {
    reasons: t.Optional(
      t.Array(t.String(), {
        description:
          'The reason for the `result` of the validations.\n\nThis field is only sent for `validationFacts.type` **walletValidation**, when `validationFacts.result` is **invalid**.',
      }),
    ),
    result: t.Optional(
      t.UnionEnum(['invalid', 'notApplicable', 'notValidated', 'valid'], {
        description:
          'The evaluation result of the validation facts.\n\nPossible values: **valid**, **invalid**, **notValidated**, **notApplicable**.',
        default: undefined,
      }),
    ),
    type: t.Optional(t.String({ description: 'The type of the validation fact.' })),
  },
  { additionalProperties: false },
)

export const WalletSchema = t.Object(
  {
    accountScore: t.Optional(
      t.String({
        description:
          'The confidence score of the wallet account, calculated by the wallet provider.\n\nA high score means that account is considered trustworthy. A low score means that the account is considered suspicious.\n\nPossible values: **1** to **5**.',
      }),
    ),
    device: t.Optional(DeviceSchema),
    deviceScore: t.Optional(
      t.String({
        description:
          'The confidence score of the device, calculated by the wallet provider.\n\nA high score means that device is considered trustworthy. A low score means that the device is considered suspicious.\n\nPossible values: **1** to **5**.',
      }),
    ),
    provisioningMethod: t.Optional(
      t.String({
        description:
          'The method used for provisioning the network token.\n\nPossible values: **push**, **manual**, **cof**, **unknown**.',
      }),
    ),
    recommendationReasons: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'accountCardTooNew',
            'accountHighRisk',
            'accountRecentlyChanged',
            'accountTooNew',
            'accountTooNewSinceLaunch',
            'cardholderPanAssociatedToAccountWithinThresholdDays',
            'changesMadeToAccountDataWithinThresholdDays',
            'deviceProvisioningLocationOutsideOfCardholdersWalletAccountHomeCountry',
            'deviceRecentlyLost',
            'encryptedPaymentInstrumentDataIsBeingPushedByTheIssuerToTheSameDeviceThatIssuerApplicationAuthenticatedButWithSuccessfulUpfrontAuthentication',
            'encryptedPaymentInstrumentDataIsBeingPushedByTheIssuerToTheSameDeviceThatIssuerApplicationAuthenticatedButWithoutAnyUpfrontAuthentication',
            'encryptedPaymentInstrumentDataIsPushedToADifferentDeviceThanTheOneThatIssuerApplicationAuthenticated',
            'encryptedPaymentInstrumentDataIsPushedToADifferentUserThanTheCardHolder',
            'hasSuspendedTokens',
            'inactiveAccount',
            'issuerDeferredIDVDecision',
            'issuerEncryptedPaymentInstrumentDataExpired',
            'lowAccountScore',
            'lowDeviceScore',
            'lowPhoneNumberScore',
            'numberOfActiveTokensGreaterThanThreshold',
            'numberOfActiveTokensOnAllDevicesIsGreaterThanThreshold',
            'numberOfDaysSinceDeviceWasLastReportedLostIsLessThanThresholdDays',
            'numberOfDevicesWithSameUseridWithTokenIsGreaterThanThreshold',
            'numberOfTransactionsInLast12MonthsLessThanThresholdNumber',
            'outSideHomeTerritory',
            'suspendedCardsInTheWALLETAccountIsGreaterThanThreshold',
            'suspiciousActivity',
            'theNumberOfProvisioningAttemptsAcrossAllCardsOnThisDeviceInTheLast24HoursExceedsTheThreshold',
            'theWALLETAccountIntoWhichTheCardIsBeingProvisionedContainDistinctNamesGreaterThanThreshold',
            'thisAccountHasNotHadActivityWithinThresholdPeriod',
            'tooManyDifferentCardholders',
            'tooManyRecentAttempts',
            'tooManyRecentTokens',
            'unableToAssess',
            'unknown',
            'userAccountWasCreatedWithinThresholdDays',
            'userDeviceReceivingEncryptedPaymentInstrumentDataIsDifferentThanTheOneThatIsProvisioningTheToken',
            'usersAccountOnDeviceLessThanThresholdDays',
            'walletAccountCreatedWithinThresholdDays',
            'walletAccountHolderNameOnFileDoesNotMatchCardholderEnteredName',
          ],
          { default: undefined },
        ),
        {
          description:
            'A list of risk indicators triggered at the time of provisioning the network token.\n\nSome example values of risk indicators are:\n\n* **accountTooNewSinceLaunch**\n* **tooManyRecentAttempts**\n* **lowDeviceScore**\n* **lowAccountScore**\n',
        },
      ),
    ),
    type: t.Optional(
      t.String({
        description:
          'The type of wallet that the network token is associated with.\n\nPossible values: **applePay**, **googlePay**, **garminPay**.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const NetworkTokenNotificationDataV2Schema = t.Object(
  {
    authentication: t.Optional(TokenAuthenticationSchema),
    authenticationApplied: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the authentication process was triggered during token provisioning.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    decision: t.Optional(
      t.String({
        description:
          'The decision about the network token provisioning.\n\nPossible values: **approved**, **declined**, **requiresAuthentication**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The unique identifier of the network token.' })),
    paymentInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument to which the network token is associated.',
      }),
    ),
    schemeRiskScore: t.Optional(
      t.String({
        description:
          'The confidence score of scheme, indicating the degree of risk associated with a token.\n\nA high score indicates a high level of risk. A low score indicates a low level of risk.\n\nPossible values for visa : **00** to **99**, a value of 00 signifies no score was provided by visa',
      }),
    ),
    status: t.Optional(t.String({ description: 'The status of the network token.' })),
    tokenLastFour: t.Optional(
      t.String({
        description:
          'The last four digits of the network token. Use this value to help your user to identify their network token.',
      }),
    ),
    tokenRequestor: t.Optional(NetworkTokenRequestorSchema),
    transactionRulesResult: t.Optional(NetworkTokenTransactionRulesResultSchema),
    type: t.Optional(
      t.String({
        description: 'The type of network token.\n\nPossible values: **wallet**, **cof**.',
      }),
    ),
    validationFacts: t.Optional(
      t.Array(ValidationFactsSchema, {
        description: 'The rules used to validate the request for provisioning the network token.',
      }),
    ),
    wallet: t.Optional(WalletSchema),
  },
  { additionalProperties: false },
)

export const NetworkTokenNotificationRequestSchema = t.Object(
  {
    data: NetworkTokenNotificationDataV2Schema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.networkToken.created', 'balancePlatform.networkToken.updated'],
      { description: 'The type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const PaymentInstrumentSchema = t.Object(
  {
    additionalBankAccountIdentifications: t.Optional(
      t.Array(IbanAccountIdentificationSchema, {
        description:
          'Contains optional, additional business account details. Returned when you create a payment instrument with `type` **bankAccount**.',
        deprecated: true,
      }),
    ),
    balanceAccountId: t.String({
      description:
        'The unique identifier of the [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/balanceAccounts__resParam_id) associated with the payment instrument.',
    }),
    bankAccount: t.Optional(BankAccountDetailsSchema),
    card: t.Optional(CardSchema),
    description: t.Optional(
      t.String({
        maxLength: 300,
        description: 'Your description for the payment instrument, maximum 300 characters.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the payment instrument.' }),
    issuingCountryCode: t.String({
      description:
        'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the payment instrument is issued. For example, **NL** or **US**.',
    }),
    paymentInstrumentGroupId: t.Optional(
      t.String({
        description:
          'The unique identifier of the [payment instrument group](https://docs.adyen.com/api-explorer/#/balanceplatform/v1/post/paymentInstrumentGroups__resParam_id) to which the payment instrument belongs.',
      }),
    ),
    reference: t.Optional(
      t.String({
        maxLength: 150,
        description: 'Your reference for the payment instrument, maximum 150 characters.',
      }),
    ),
    replacedById: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument that replaced this payment instrument.',
      }),
    ),
    replacementOfId: t.Optional(
      t.String({
        description:
          'The unique identifier of the payment instrument that is replaced by this payment instrument.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'closed', 'inactive', 'suspended'], {
        description:
          'The status of the payment instrument. If a status is not specified when creating a payment instrument, it is set to **active** by default. However, there can be exceptions for cards based on the `card.formFactor` and the `issuingCountryCode`. For example, when issuing physical cards in the US, the default status is **inactive**.\n\nPossible values: \n\n * **active**:  The payment instrument is active and can be used to make payments. \n\n * **inactive**: The payment instrument is inactive and cannot be used to make payments. \n\n * **suspended**: The payment instrument is suspended, either because it was stolen or lost. \n\n * **closed**: The payment instrument is permanently closed. This action cannot be undone. \n\n',
        default: undefined,
      }),
    ),
    statusComment: t.Optional(
      t.String({
        description:
          'The status comment provides additional information for the statusReason of the payment instrument.',
      }),
    ),
    statusReason: t.Optional(
      t.UnionEnum(
        [
          'accountClosure',
          'damaged',
          'endOfLife',
          'expired',
          'lost',
          'other',
          'stolen',
          'suspectedFraud',
          'transactionRule',
        ],
        {
          description:
            'The reason for the status of the payment instrument.\n\nPossible values: **accountClosure**, **damaged**, **endOfLife**, **expired**, **lost**, **stolen**, **suspectedFraud**, **transactionRule**, **other**.\nIf the reason is **other**, you must also send the `statusComment` parameter describing the status change.',
          default: undefined,
        },
      ),
    ),
    type: t.UnionEnum(['bankAccount', 'card'], {
      description: 'The type of payment instrument.\n\nPossible values: **card**, **bankAccount**.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PaymentInstrumentNotificationDataSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    paymentInstrument: t.Optional(PaymentInstrumentSchema),
  },
  { additionalProperties: false },
)

export const PaymentNotificationRequestSchema = t.Object(
  {
    data: PaymentInstrumentNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      ['balancePlatform.paymentInstrument.created', 'balancePlatform.paymentInstrument.updated'],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const PayoutScheduleBANotificationRequestSchema = t.Object(
  {
    data: AccountPayoutConfigWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balanceAccountPayoutSchedule.created',
        'balancePlatform.balanceAccountPayoutSchedule.updated',
        'balancePlatform.balanceAccountPayoutSchedule.deleted',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const PlatformPayoutConfigWebhookDataSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    balancePlatformPayoutScheduleId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance platform payout schedule that is applied to the balance account.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        description:
          'The two-letter [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country to which the payout schedule applies.',
      }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'The three-character [ISO code](https://docs.adyen.com/development-resources/currency-codes) of the currency used for the payout schedule.',
      }),
    ),
    defaultDescription: t.Optional(
      t.String({
        description: 'The default description for payouts initiated by this payout schedule.',
      }),
    ),
    defaultFrequency: t.Optional(
      t.String({
        description: 'The default frequency of payouts initiated by this payout schedule.',
      }),
    ),
    defaultFrequencyValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The default value for date of the month or day of the week when payouts are initiated. Allowed only if `defaultFrequency` is **monthly** or **weekly**.\n\nPossible values if `frequency` is **monthly**: **[1 - 31]**.\n* If your specified date happens on a weekend, the payout is initiated on the next business day.\n* If your specified date (**29**, **30**, or **31**) does not exist in a month, the payout is initiated  on the last day of that month.\n\nPossible values if `defaultFrequency` is **weekly**: **[1 - 5]**.',
      }),
    ),
    defaultReference: t.Optional(
      t.String({
        description:
          'Your internal default reference for the payout schedule.\n\nWhen the payout schedule is applied to a balance account, this reference is also used for that payout schedule, unless you specify a new reference.',
      }),
    ),
    defaultReferenceForBeneficiary: t.Optional(
      t.String({
        description:
          'The default reference for beneficiary for payouts initiated by this payout schedule.',
      }),
    ),
    maxPayoutAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The maximum amount that can be paid out from balance accounts that use this payout schedule.',
      }),
    ),
    minPayoutAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The minimum amount that can be paid out from balance accounts that use this payout schedule.',
      }),
    ),
    retainedAmount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The amount of funds that must remain available in a balance account after an execution of the payout schedule. If the funds in the balance account are less than the retained amount, the execution is not initiated.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutScheduleBPNotificationRequestSchema = t.Object(
  {
    data: PlatformPayoutConfigWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balancePlatformPayoutSchedule.created',
        'balancePlatform.balancePlatformPayoutSchedule.updated',
        'balancePlatform.balancePlatformPayoutSchedule.deleted',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const ResultDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.String({ description: 'The reason why the execution was not successful.' }),
    ),
    reasonCode: t.Optional(t.String({ description: 'The numeric code of the reason.' })),
    transferId: t.Optional(
      t.String({
        description: 'The unique identifier of the transfer created for this execution.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutStateWebhookDataSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account from which the payout is initiated.',
      }),
    ),
    balanceAccountPayoutScheduleId: t.Optional(
      t.String({ description: 'The unique identifier of the managed payout schedule.' }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    result: t.Optional(
      t.UnionEnum(['failed', 'skipped', 'succeeded'], {
        description: 'The result of the execution.',
        default: undefined,
      }),
    ),
    resultDetails: t.Optional(ResultDetailsSchema),
    triggeredAt: t.Optional(
      t.Date({ description: 'The timestamp of the moment when the execution was triggered.' }),
    ),
  },
  { additionalProperties: false },
)

export const PayoutScheduleStateNotificationRequestSchema = t.Object(
  {
    data: PayoutStateWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balanceAccountPayoutScheduleExecution.succeeded',
        'balancePlatform.balanceAccountPayoutScheduleExecution.failed',
        'balancePlatform.balanceAccountPayoutScheduleExecution.skipped',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const ResourceSchema = t.Object(
  {
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
  },
  { additionalProperties: false },
)

export const ScoreNotificationRequestSchema = t.Object(
  {
    data: BankScoreSignalTriggeredDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.score.triggered', { description: 'Type of webhook.' }),
  },
  { additionalProperties: false },
)

export const SweepCounterpartySchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the destination or source [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id).\n\n > If you are updating the counterparty from a transfer instrument to a balance account, set `transferInstrumentId` to **null**.',
      }),
    ),
    merchantAccount: t.Optional(
      t.String({
        description:
          'The merchant account that will be the source of funds.\n\nYou can only use this parameter with sweeps of `type` **pull** and if you are processing payments with Adyen.',
      }),
    ),
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the destination or source [transfer instrument](https://docs.adyen.com/api-explorer/legalentity/latest/post/transferInstruments#responses-200-id) depending on the sweep `type`\n\n. To set up automated top-up sweeps to balance accounts in your [marketplace](https://docs.adyen.com/marketplaces/top-up-balance-account/#before-you-begin) or [platform](https://docs.adyen.com/platforms/top-up-balance-account/#before-you-begin), use this parameter in combination with a `merchantAccount` and a sweep `type` of **pull**.\n\nTop-up sweeps start a direct debit request from the source transfer instrument. Contact Adyen Support to enable this feature.> If you are updating the counterparty from a balance account to a transfer instrument, set `balanceAccountId` to **null**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SweepScheduleSchema = t.Object(
  {
    cronExpression: t.Optional(
      t.String({
        description:
          'A [cron expression](https://en.wikipedia.org/wiki/Cron#CRON_expression) that is used to set the sweep schedule. The schedule uses the time zone of the balance account. \nFor example, **30 17 * * MON** schedules a sweep every Monday at 17:30.\n\nThe expression must have five values separated by a single space in the following order:\n\n* Minute: **0-59**\n\n* Hour: **0-23**\n\n* Day of the month: **1-31**\n\n* Month: **1-12** or **JAN-DEC**\n\n* Day of the week: **0-7** (0 and 7 are Sunday) or **MON-SUN**.\n\nThe following non-standard characters are supported: **&ast;**, **L**, **#**, **W** and **/**. See [crontab guru](https://crontab.guru/) for more examples.\n\nRequired when `type` is **cron**.\n',
      }),
    ),
    type: t.UnionEnum(['daily', 'weekly', 'monthly', 'balance', 'cron'], {
      description:
        'The schedule type.\n\nPossible values:\n\n* **cron**: push out funds based on a `cronExpression`.\n\n* **daily**: push out funds daily at 07:00 AM CET.\n\n* **weekly**: push out funds every Monday at 07:00 AM CET.\n\n* **monthly**: push out funds every first of the month at 07:00 AM CET.\n\n* **balance**: execute the sweep instantly if the `triggerAmount` is reached.\n',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const SweepConfigurationV2Schema = t.Object(
  {
    category: t.Optional(
      t.UnionEnum(['bank', 'internal', 'platformPayment'], {
        description:
          'The type of transfer that results from the sweep.\n\nPossible values:\n\n - **bank**: Sweep to a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).\n\n- **internal**: Transfer to another [balance account](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/post/balanceAccounts__resParam_id) within your platform.\n\nRequired when setting `priorities`.',
        default: undefined,
      }),
    ),
    counterparty: SweepCounterpartySchema,
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) in uppercase. For example, **EUR**.\n\nThe sweep currency must match any of the [balances currencies](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balanceAccounts/{id}__resParam_balances).',
    }),
    description: t.Optional(
      t.String({
        description:
          "The message that will be used in the sweep transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message will be cut off at 140 characters.",
      }),
    ),
    id: t.String({ description: 'The unique identifier of the sweep.' }),
    priorities: t.Optional(
      t.Array(
        t.UnionEnum(['crossBorder', 'fast', 'instant', 'internal', 'regular', 'wire'], {
          default: undefined,
        }),
        {
          description:
            'The list of priorities for the bank transfer. This sets the speed at which the transfer is sent and the fees that you have to pay. You can provide multiple priorities, ordered by your preference. Adyen will try to pay out using the priorities in the given order. If the first priority is not currently supported or enabled for your platform, the system will try the next one, and so on.\n\nThe request will be accepted as long as **at least one** of the provided priorities is valid (i.e., supported by Adyen and activated for your platform). For example, if you provide `["wire","regular"]`, and `wire` is not supported but `regular` is, the request will still be accepted and processed.\n\nPossible values:\n\n* **regular**: For normal, low-value transactions.\n\n* **fast**: A faster way to transfer funds, but the fees are higher. Recommended for high-priority, low-value transactions.\n\n* **wire**: The fastest way to transfer funds, but this has the highest fees. Recommended for high-priority, high-value transactions.\n\n* **instant**: For instant funds transfers within the United States and in [SEPA locations](https://www.ecb.europa.eu/paym/integration/retail/sepa/html/index.en.html).\n\n* **crossBorder**: For high-value transfers to a recipient in a different country.\n\n* **internal**: For transfers to an Adyen-issued business bank account (by bank account number/IBAN).\n\nSet `category` to **bank**. For more details, see optional priorities setup for [marketplaces](https://docs.adyen.com/marketplaces/payout-to-users/scheduled-payouts#optional-priorities-setup) or [platforms](https://docs.adyen.com/platforms/payout-to-users/scheduled-payouts#optional-priorities-setup).',
        },
      ),
    ),
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The reason for disabling the sweep.', default: undefined },
      ),
    ),
    reasonDetail: t.Optional(
      t.String({ description: 'The human readable reason for disabling the sweep.' }),
    ),
    reference: t.Optional(
      t.String({ maxLength: 80, description: 'Your reference for the sweep configuration.' }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          'The reference sent to or received from the counterparty. Only alphanumeric characters are allowed.',
      }),
    ),
    schedule: SweepScheduleSchema,
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description:
          'The status of the sweep. If not provided, by default, this is set to **active**.\n\nPossible values: \n\n * **active**:  the sweep is enabled and funds will be pulled in or pushed out based on the defined configuration. \n\n * **inactive**: the sweep is disabled and cannot be triggered. \n\n',
        default: undefined,
      }),
    ),
    sweepAmount: t.Optional(AmountSchema),
    targetAmount: t.Optional(AmountSchema),
    triggerAmount: t.Optional(AmountSchema),
    type: t.Optional(
      t.UnionEnum(['pull', 'push'], {
        description:
          'The direction of sweep, whether pushing out or pulling in funds to the balance account. If not provided, by default, this is set to **push**.\n\nPossible values:\n\n * **push**: _push out funds_ to a destination balance account or transfer instrument.\n\n * **pull**: _pull in funds_ from a source merchant account, transfer instrument, or balance account.',
        default: 'push',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SweepConfigurationNotificationDataSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account for which the sweep was configured.',
      }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    sweep: t.Optional(SweepConfigurationV2Schema),
  },
  { additionalProperties: false },
)

export const SweepConfigurationNotificationRequestSchema = t.Object(
  {
    data: SweepConfigurationNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balanceAccountSweep.created',
        'balancePlatform.balanceAccountSweep.updated',
        'balancePlatform.balanceAccountSweep.deleted',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const SweepResultDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        description: 'Human readable reason for why execution was not successful if applicable.',
      }),
    ),
    reasonCode: t.Optional(
      t.String({ description: 'Reason Code for why execution was not successful if applicable.' }),
    ),
    sweepConfigurationDisabled: t.Optional(
      t.Boolean({ description: 'Is true if the sweep configuration was disabled.' }),
    ),
    transferId: t.Optional(
      t.String({ description: 'The id of the transfer from executing the sweep.' }),
    ),
  },
  { additionalProperties: false },
)

export const SweepExecutionNotificationDataSchema = t.Object(
  {
    balanceAccountId: t.Optional(
      t.String({
        description:
          'The unique identifier of the balance account from which the sweep is initiated.',
      }),
    ),
    balanceAccountSweepId: t.Optional(
      t.String({ description: 'The unique identifier of the sweep configuration.' }),
    ),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    result: t.Optional(
      t.UnionEnum(['failed', 'skipped', 'succeeded'], {
        description:
          'The outcome of the sweep execution.\n\nPossible results:\n- **succeeded**: The sweep payout was completed successfully.\n- **failed**: The sweep payout was not completed due to an error.\n- **skipped**: The sweep payout was not triggered as expected.',
        default: undefined,
      }),
    ),
    resultDetails: t.Optional(SweepResultDetailsSchema),
    triggeredAt: t.Optional(
      t.Date({ description: 'The timestamp of when the execution was triggered.' }),
    ),
  },
  { additionalProperties: false },
)

export const SweepExecutionNotificationRequestSchema = t.Object(
  {
    data: SweepExecutionNotificationDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balanceAccountSweepExecution.succeeded',
        'balancePlatform.balanceAccountSweepExecution.skipped',
        'balancePlatform.balanceAccountSweepExecution.failed',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const WebhookTopUpCounterpartySchema = t.Object(
  {
    transferInstrumentId: t.Optional(
      t.String({
        description:
          'The unique identifier of the transfer instrument that is the source of the funds.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WebhookTopUpMandateSchema = t.Object(
  {
    creationDate: t.Optional(
      t.Date({
        description:
          'The date when the mandate was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      }),
    ),
    reference: t.Optional(t.String({ description: 'The unique identifier of the mandate.' })),
  },
  { additionalProperties: false },
)

export const WebhookAmountSchema = t.Object(
  {
    currency: t.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes).',
    }),
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes).',
    }),
  },
  { additionalProperties: false },
)

export const WebhookTopUpAmountSchema = t.Object(
  { fixedAmount: t.Optional(WebhookAmountSchema), targetAmount: t.Optional(WebhookAmountSchema) },
  { additionalProperties: false },
)

export const WebhookTopUpTriggerSchema = t.Object(
  {
    schedule: t.Optional(
      t.UnionEnum(['monthly', 'weekdays', 'weekly'], {
        description:
          'The schedule for recurring top-ups. Defines when the top-up should be triggered based on time.\n\nPossible values:\n\n* **weekly**: triggers the top-up once per week.\n\n* **monthly**: triggers the top-up once per month.\n\n* **weekdays**: triggers the top-up on weekdays only.',
        default: undefined,
      }),
    ),
    threshold: t.Optional(WebhookAmountSchema),
  },
  { additionalProperties: false },
)

export const WebhookTopUpConfigurationSchema = t.Object(
  {
    counterparty: WebhookTopUpCounterpartySchema,
    description: t.String({
      maxLength: 140,
      description:
        "The message that is used in the top-up transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message is cut off at 140 characters.",
    }),
    id: t.String({ description: 'The unique identifier of the recurring top-up configuration.' }),
    mandate: t.Optional(WebhookTopUpMandateSchema),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
      }),
    ),
    status: t.UnionEnum(['active', 'inactive'], {
      description:
        'The status of the top-up configuration.\n\nPossible values: \n\n * **active**: the top-up is enabled and funds are pulled in.\n\n * **inactive**: the top-up is disabled and cannot be triggered. \n\n',
      default: undefined,
    }),
    topUpAmount: WebhookTopUpAmountSchema,
    trigger: WebhookTopUpTriggerSchema,
  },
  { additionalProperties: false },
)

export const TopUpWebhookDataSchema = t.Object(
  {
    accountId: t.String({
      description:
        'The unique identifier of the balance account for which the recurring top-up is configured.',
    }),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    webhookTopUpConfiguration: WebhookTopUpConfigurationSchema,
  },
  { additionalProperties: false },
)

export const TopUpConfigurationEventRequestSchema = t.Object(
  {
    data: TopUpWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.UnionEnum(
      [
        'balancePlatform.balanceAccount.recurringTopUp.created',
        'balancePlatform.balanceAccount.recurringTopUp.deleted',
      ],
      { description: 'Type of webhook.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const WebhookTopUpConfigurationUpdatedSchema = t.Object(
  {
    counterparty: WebhookTopUpCounterpartySchema,
    description: t.String({
      maxLength: 140,
      description:
        "The message that is used in the top-up transfer's description body with a maximum length of 140 characters.\n\nIf the message is longer after replacing placeholders, the message is cut off at 140 characters.",
    }),
    disabledReason: t.Optional(
      t.String({
        description:
          'A machine-readable code identifying the reason the system deactivated the top-up configuration. This field is only populated when the status is `inactive`.\n\nPossible values:\n\n* **transferInstrumentDoesNotExist**\n* **directDebitNotSupported**\n* **accountHierarchyNotActive**\n* **mandateNotFound**\n* **mandateNotActive**\n* **directDebitAmountThresholdExceeded**\n* **topUpNotSupported**\n* **routeNotFound**\n* **counterpartyAccountBlocked**\n* **counterpartyAccountInvalid**\n* **unknown**',
      }),
    ),
    id: t.String({ description: 'The unique identifier of the recurring top-up configuration.' }),
    mandate: t.Optional(WebhookTopUpMandateSchema),
    reasonDetail: t.Optional(
      t.String({
        description:
          'A human-readable description providing the specific reason or context for why the configuration was disabled. This field is only populated when the status is `inactive`.',
      }),
    ),
    referenceForBeneficiary: t.Optional(
      t.String({
        maxLength: 80,
        description:
          ' A reference that is sent to the recipient. This reference is also sent in all webhooks related to the transfer, so you can use it to track statuses for both parties involved in the funds movement.\n\n Supported characters: **a-z**, **A-Z**, **0-9**.',
      }),
    ),
    status: t.UnionEnum(['active', 'inactive'], {
      description:
        'The status of the top-up configuration.\n\nPossible values: \n\n * **active**: the top-up is enabled and funds are pulled in.\n\n * **inactive**: the top-up is disabled and cannot be triggered. \n\n',
      default: undefined,
    }),
    topUpAmount: WebhookTopUpAmountSchema,
    trigger: WebhookTopUpTriggerSchema,
  },
  { additionalProperties: false },
)

export const TopUpUpdatedWebhookDataSchema = t.Object(
  {
    accountId: t.String({
      description:
        'The unique identifier of the balance account for which the recurring top-up is configured.',
    }),
    balancePlatform: t.Optional(
      t.String({ description: 'The unique identifier of the balance platform.' }),
    ),
    creationDate: t.Optional(
      t.Date({
        description:
          'The date and time when the event was triggered, in ISO 8601 extended format. For example, **2025-03-19T10:15:30+01:00**.',
      }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the resource.' })),
    webhookTopUpConfiguration: WebhookTopUpConfigurationUpdatedSchema,
  },
  { additionalProperties: false },
)

export const TopUpConfigurationUpdatedEventRequestSchema = t.Object(
  {
    data: TopUpUpdatedWebhookDataSchema,
    environment: t.String({
      description:
        'The environment from which the webhook originated.\n\nPossible values: **test**, **live**.',
    }),
    timestamp: t.Optional(t.Date({ description: 'When the event was queued.' })),
    type: t.Literal('balancePlatform.balanceAccount.recurringTopUp.updated', {
      description: 'Type of webhook.',
    }),
  },
  { additionalProperties: false },
)

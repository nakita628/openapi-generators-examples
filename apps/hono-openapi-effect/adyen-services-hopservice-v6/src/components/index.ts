import { Schema } from 'effect'

export const CollectInformationSchema = Schema.StructWithRest(
  Schema.Struct({
    bankDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
      }),
    ),
    businessDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
      }),
    ),
    individualDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
      }),
    ),
    legalArrangementDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
      }),
    ),
    pciQuestionnaire: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
      }),
    ),
    shareholderDetails: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bankDetails',
          'businessDetails',
          'individualDetails',
          'legalArrangementDetails',
          'pciQuestionnaire',
          'shareholderDetails',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CollectInformation' })

export type CollectInformation = Schema.Schema.Type<typeof CollectInformationSchema>

export const FieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full name of the property.' }),
    ),
    fieldName: Schema.optionalKey(
      Schema.Literals([
        'accountCode',
        'accountHolderCode',
        'accountHolderDetails',
        'accountNumber',
        'accountStateType',
        'accountStatus',
        'accountType',
        'address',
        'balanceAccount',
        'balanceAccountActive',
        'balanceAccountCode',
        'balanceAccountId',
        'bankAccount',
        'bankAccountCode',
        'bankAccountName',
        'bankAccountUUID',
        'bankBicSwift',
        'bankCity',
        'bankCode',
        'bankName',
        'bankStatement',
        'branchCode',
        'businessContact',
        'cardToken',
        'checkCode',
        'city',
        'companyRegistration',
        'constitutionalDocument',
        'controller',
        'country',
        'countryCode',
        'currency',
        'currencyCode',
        'dateOfBirth',
        'description',
        'destinationAccountCode',
        'document',
        'documentContent',
        'documentExpirationDate',
        'documentIssuerCountry',
        'documentIssuerState',
        'documentName',
        'documentNumber',
        'documentType',
        'doingBusinessAs',
        'drivingLicence',
        'drivingLicenceBack',
        'drivingLicenceFront',
        'drivingLicense',
        'email',
        'firstName',
        'formType',
        'fullPhoneNumber',
        'gender',
        'hopWebserviceUser',
        'houseNumberOrName',
        'iban',
        'idCard',
        'idCardBack',
        'idCardFront',
        'idNumber',
        'identityDocument',
        'individualDetails',
        'infix',
        'jobTitle',
        'lastName',
        'lastReviewDate',
        'legalArrangement',
        'legalArrangementCode',
        'legalArrangementEntity',
        'legalArrangementEntityCode',
        'legalArrangementLegalForm',
        'legalArrangementMember',
        'legalArrangementMembers',
        'legalArrangementName',
        'legalArrangementReference',
        'legalArrangementRegistrationNumber',
        'legalArrangementTaxNumber',
        'legalArrangementType',
        'legalBusinessName',
        'legalEntity',
        'legalEntityType',
        'linkedViasVirtualAccount',
        'logo',
        'merchantAccount',
        'merchantCategoryCode',
        'merchantHouseNumber',
        'merchantReference',
        'microDeposit',
        'name',
        'nationality',
        'originalReference',
        'ownerCity',
        'ownerCountryCode',
        'ownerDateOfBirth',
        'ownerHouseNumberOrName',
        'ownerName',
        'ownerPostalCode',
        'ownerState',
        'ownerStreet',
        'passport',
        'passportNumber',
        'payoutMethod',
        'payoutMethodCode',
        'payoutSchedule',
        'pciSelfAssessment',
        'personalData',
        'phoneCountryCode',
        'phoneNumber',
        'postalCode',
        'primaryCurrency',
        'reason',
        'registrationNumber',
        'returnUrl',
        'schedule',
        'shareholder',
        'shareholderCode',
        'shareholderCodeAndSignatoryCode',
        'shareholderCodeOrSignatoryCode',
        'shareholderType',
        'shareholderTypes',
        'shopperInteraction',
        'signatory',
        'signatoryCode',
        'socialSecurityNumber',
        'sourceAccountCode',
        'splitAccount',
        'splitConfigurationUUID',
        'splitCurrency',
        'splitValue',
        'splits',
        'stateOrProvince',
        'status',
        'stockExchange',
        'stockNumber',
        'stockTicker',
        'store',
        'storeDetail',
        'storeName',
        'storeReference',
        'street',
        'taxId',
        'tier',
        'tierNumber',
        'transferCode',
        'ultimateParentCompany',
        'ultimateParentCompanyAddressDetails',
        'ultimateParentCompanyAddressDetailsCountry',
        'ultimateParentCompanyBusinessDetails',
        'ultimateParentCompanyBusinessDetailsLegalBusinessName',
        'ultimateParentCompanyBusinessDetailsRegistrationNumber',
        'ultimateParentCompanyCode',
        'ultimateParentCompanyStockExchange',
        'ultimateParentCompanyStockNumber',
        'ultimateParentCompanyStockNumberOrStockTicker',
        'ultimateParentCompanyStockTicker',
        'unknown',
        'value',
        'verificationType',
        'virtualAccount',
        'visaNumber',
        'webAddress',
        'year',
      ]).annotate({ description: 'The type of the field.' }),
    ),
    shareholderCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'fieldName', 'shareholderCode'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FieldType' })

export type FieldType = Schema.Schema.Type<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The validation error code.' }),
    ),
    errorDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the validation error.' }),
    ),
    fieldType: Schema.optionalKey(
      FieldTypeSchema.annotate({ description: 'The type of error field.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorDescription', 'fieldType'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ErrorFieldType' })

export type ErrorFieldType = Schema.Schema.Type<typeof ErrorFieldTypeSchema>

export const ShowPagesSchema = Schema.StructWithRest(
  Schema.Struct({
    bankDetailsSummaryPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
      }),
    ),
    bankVerificationPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
      }),
    ),
    businessDetailsSummaryPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
      }),
    ),
    checksOverviewPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the checks overview page must be shown. Defaults to **false**.',
      }),
    ),
    individualDetailsSummaryPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
      }),
    ),
    legalArrangementsDetailsSummaryPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
      }),
    ),
    manualBankAccountPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
      }),
    ),
    shareholderDetailsSummaryPage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
      }),
    ),
    welcomePage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the welcome page must be shown. Defaults to **false**.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'bankDetailsSummaryPage',
          'bankVerificationPage',
          'businessDetailsSummaryPage',
          'checksOverviewPage',
          'individualDetailsSummaryPage',
          'legalArrangementsDetailsSummaryPage',
          'manualBankAccountPage',
          'shareholderDetailsSummaryPage',
          'welcomePage',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ShowPages' })

export type ShowPages = Schema.Schema.Type<typeof ShowPagesSchema>

export const GetOnboardingUrlRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    collectInformation: Schema.optionalKey(
      CollectInformationSchema.annotate({
        description:
          'Contains indicators whether the page should only collect information for specific [KYC checks](https://docs.adyen.com/classic-platforms/verification-checks). By default, the page collects information for all KYC checks that apply to the [legal entity type](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).',
      }),
    ),
    editMode: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if editing checks is allowed even if all the checks have passed.',
      }),
    ),
    mobileOAuthCallbackUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
      }),
    ),
    platformName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The platform name which will show up in the welcome page.',
      }),
    ),
    returnUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
      }),
    ),
    shopperLocale: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
      }),
    ),
    showPages: Schema.optionalKey(
      ShowPagesSchema.annotate({
        description:
          'Contains indicators whether specific pages must be shown to the account holder.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accountHolderCode',
          'collectInformation',
          'editMode',
          'mobileOAuthCallbackUrl',
          'platformName',
          'returnUrl',
          'shopperLocale',
          'showPages',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetOnboardingUrlRequest' })

export type GetOnboardingUrlRequest = Schema.Schema.Type<typeof GetOnboardingUrlRequestSchema>

export const GetOnboardingUrlResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description: 'Information about any invalid fields.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'pspReference', 'redirectUrl', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetOnboardingUrlResponse' })

export type GetOnboardingUrlResponse = Schema.Schema.Type<typeof GetOnboardingUrlResponseSchema>

export const GetPciUrlRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accountHolderCode: Schema.String.annotate({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    returnUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accountHolderCode', 'returnUrl'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetPciUrlRequest' })

export type GetPciUrlRequest = Schema.Schema.Type<typeof GetPciUrlRequestSchema>

export const GetPciUrlResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalidFields: Schema.optionalKey(
      Schema.Array(ErrorFieldTypeSchema).annotate({
        description: 'Information about any invalid fields.',
      }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: Schema.optionalKey(Schema.String.annotate({ description: 'The result code.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalidFields', 'pspReference', 'redirectUrl', 'resultCode'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'GetPciUrlResponse' })

export type GetPciUrlResponse = Schema.Schema.Type<typeof GetPciUrlResponseSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const PostGetOnboardingUrlGetOnboardingUrlExample = {
  summary: 'Get a hosted onboarding page link',
  description:
    'Returns a link to an Adyen-hosted onboarding page (HOP) that you can send to your account holder.',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    returnUrl: 'https://your.return-url.com/?submerchant=123',
  },
}
export const PostGetOnboardingUrlGetOnboardingUrl200Example = {
  summary: 'Hosted onboarding page link',
  description: 'Example response for requesting a hosted onboarding page link',
  value: {
    invalidFields: [],
    pspReference: '9115677600500127',
    resultCode: 'Success',
    redirectUrl: 'https://hop-test.adyen.com/hop/view/?token=<token>',
  },
}
export const PostGetPciQuestionnaireUrlGetPciQuestionnaireUrlExample = {
  summary: 'Get a PCI questionnaire link',
  description:
    'Returns a link to an Adyen-hosted PCI compliance questionnaire that you can send to your account holder.',
  value: {
    accountHolderCode: 'CODE_OF_ACCOUNT_HOLDER',
    returnUrl: 'https://your.return-url.com/?submerchant=123',
  },
}
export const PostGetPciQuestionnaireUrlGetPciQuestionnaireUrl200Example = {
  summary: 'Hosted onboarding page link',
  description: 'Example response for requesting a hosted onboarding page link',
  value: {
    invalidFields: [],
    pspReference: '8315748692943050',
    resultCode: 'Success',
    redirectUrl: 'https://hop-test.adyen.com/hop/pci/?token=<token>',
  },
}

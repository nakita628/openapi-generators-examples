import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CollectInformationSchema = type({
  'bankDetails?': type('boolean').describe(
    'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
  ),
  'businessDetails?': type('boolean').describe(
    'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
  ),
  'individualDetails?': type('boolean').describe(
    'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
  ),
  'legalArrangementDetails?': type('boolean').describe(
    'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
  ),
  'pciQuestionnaire?': type('boolean').describe(
    'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
  ),
  'shareholderDetails?': type('boolean').describe(
    'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
  ),
  '+': 'reject',
})

export type CollectInformation = typeof CollectInformationSchema.infer

export const FieldTypeSchema = type({
  'field?': type('string').describe('The full name of the property.'),
  'fieldName?': type
    .enumerated(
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
    )
    .describe('The type of the field.'),
  'shareholderCode?': type('string').describe(
    'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
  ),
  '+': 'reject',
})

export type FieldType = typeof FieldTypeSchema.infer

export const ErrorFieldTypeSchema = type({
  'errorCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The validation error code.',
  ),
  'errorDescription?': type('string').describe('A description of the validation error.'),
  'fieldType?': FieldTypeSchema.describe('The type of error field.'),
  '+': 'reject',
})

export type ErrorFieldType = typeof ErrorFieldTypeSchema.infer

export const ShowPagesSchema = type({
  'bankDetailsSummaryPage?': type('boolean').describe(
    'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
  ),
  'bankVerificationPage?': type('boolean').describe(
    "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
  ),
  'businessDetailsSummaryPage?': type('boolean').describe(
    "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
  ),
  'checksOverviewPage?': type('boolean').describe(
    'Indicates whether the checks overview page must be shown. Defaults to **false**.',
  ),
  'individualDetailsSummaryPage?': type('boolean').describe(
    "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
  ),
  'legalArrangementsDetailsSummaryPage?': type('boolean').describe(
    "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
  ),
  'manualBankAccountPage?': type('boolean').describe(
    "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
  ),
  'shareholderDetailsSummaryPage?': type('boolean').describe(
    "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
  ),
  'welcomePage?': type('boolean').describe(
    'Indicates whether the welcome page must be shown. Defaults to **false**.',
  ),
  '+': 'reject',
})

export type ShowPages = typeof ShowPagesSchema.infer

export const GetOnboardingUrlRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The account holder code you provided when you created the account holder.',
  ),
  'collectInformation?': CollectInformationSchema.describe(
    'Contains indicators whether the page should only collect information for specific [KYC checks](https://docs.adyen.com/classic-platforms/verification-checks). By default, the page collects information for all KYC checks that apply to the [legal entity type](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).',
  ),
  'editMode?': type('boolean').describe(
    'Indicates if editing checks is allowed even if all the checks have passed.',
  ),
  'mobileOAuthCallbackUrl?': type('string').describe(
    'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
  ),
  'platformName?': type('string').describe(
    'The platform name which will show up in the welcome page.',
  ),
  'returnUrl?': type('string').describe(
    "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
  ),
  'shopperLocale?': type('string').describe(
    'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
  ),
  'showPages?': ShowPagesSchema.describe(
    'Contains indicators whether specific pages must be shown to the account holder.',
  ),
  '+': 'reject',
})

export type GetOnboardingUrlRequest = typeof GetOnboardingUrlRequestSchema.infer

export const GetOnboardingUrlResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Information about any invalid fields.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'redirectUrl?': type('string').describe(
    'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetOnboardingUrlResponse = typeof GetOnboardingUrlResponseSchema.infer

export const GetPciUrlRequestSchema = type({
  accountHolderCode: type('string').describe(
    'The account holder code you provided when you created the account holder.',
  ),
  'returnUrl?': type('string').describe(
    'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
  ),
  '+': 'reject',
})

export type GetPciUrlRequest = typeof GetPciUrlRequestSchema.infer

export const GetPciUrlResponseSchema = type({
  'invalidFields?': type(ErrorFieldTypeSchema)
    .array()
    .describe('Information about any invalid fields.'),
  'pspReference?': type('string').describe(
    'The reference of a request. Can be used to uniquely identify the request.',
  ),
  'redirectUrl?': type('string').describe(
    'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
  ),
  'resultCode?': type('string').describe('The result code.'),
  '+': 'reject',
})

export type GetPciUrlResponse = typeof GetPciUrlResponseSchema.infer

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

export const postGetOnboardingUrlHandler = defineHandler({
  json: { '~standard': GetOnboardingUrlRequestSchema['~standard'] },
  response: { '~standard': GetOnboardingUrlResponseSchema['~standard'] },
})

export const postGetPciQuestionnaireUrlHandler = defineHandler({
  json: { '~standard': GetPciUrlRequestSchema['~standard'] },
  response: { '~standard': GetPciUrlResponseSchema['~standard'] },
})

import { Type, type Static } from 'typebox'

export const CollectInformationSchema = Type.Object(
  {
    bankDetails: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
      }),
    ),
    businessDetails: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
      }),
    ),
    individualDetails: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
      }),
    ),
    legalArrangementDetails: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
      }),
    ),
    pciQuestionnaire: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
      }),
    ),
    shareholderDetails: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
      }),
    ),
  },
  { ref: 'CollectInformation', additionalProperties: false },
)

export type CollectInformation = Static<typeof CollectInformationSchema>

export const FieldTypeSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'The full name of the property.' })),
    fieldName: Type.Optional(
      Type.Union(
        [
          Type.Literal('accountCode'),
          Type.Literal('accountHolderCode'),
          Type.Literal('accountHolderDetails'),
          Type.Literal('accountNumber'),
          Type.Literal('accountStateType'),
          Type.Literal('accountStatus'),
          Type.Literal('accountType'),
          Type.Literal('address'),
          Type.Literal('balanceAccount'),
          Type.Literal('balanceAccountActive'),
          Type.Literal('balanceAccountCode'),
          Type.Literal('balanceAccountId'),
          Type.Literal('bankAccount'),
          Type.Literal('bankAccountCode'),
          Type.Literal('bankAccountName'),
          Type.Literal('bankAccountUUID'),
          Type.Literal('bankBicSwift'),
          Type.Literal('bankCity'),
          Type.Literal('bankCode'),
          Type.Literal('bankName'),
          Type.Literal('bankStatement'),
          Type.Literal('branchCode'),
          Type.Literal('businessContact'),
          Type.Literal('cardToken'),
          Type.Literal('checkCode'),
          Type.Literal('city'),
          Type.Literal('companyRegistration'),
          Type.Literal('constitutionalDocument'),
          Type.Literal('controller'),
          Type.Literal('country'),
          Type.Literal('countryCode'),
          Type.Literal('currency'),
          Type.Literal('currencyCode'),
          Type.Literal('dateOfBirth'),
          Type.Literal('description'),
          Type.Literal('destinationAccountCode'),
          Type.Literal('document'),
          Type.Literal('documentContent'),
          Type.Literal('documentExpirationDate'),
          Type.Literal('documentIssuerCountry'),
          Type.Literal('documentIssuerState'),
          Type.Literal('documentName'),
          Type.Literal('documentNumber'),
          Type.Literal('documentType'),
          Type.Literal('doingBusinessAs'),
          Type.Literal('drivingLicence'),
          Type.Literal('drivingLicenceBack'),
          Type.Literal('drivingLicenceFront'),
          Type.Literal('drivingLicense'),
          Type.Literal('email'),
          Type.Literal('firstName'),
          Type.Literal('formType'),
          Type.Literal('fullPhoneNumber'),
          Type.Literal('gender'),
          Type.Literal('hopWebserviceUser'),
          Type.Literal('houseNumberOrName'),
          Type.Literal('iban'),
          Type.Literal('idCard'),
          Type.Literal('idCardBack'),
          Type.Literal('idCardFront'),
          Type.Literal('idNumber'),
          Type.Literal('identityDocument'),
          Type.Literal('individualDetails'),
          Type.Literal('infix'),
          Type.Literal('jobTitle'),
          Type.Literal('lastName'),
          Type.Literal('lastReviewDate'),
          Type.Literal('legalArrangement'),
          Type.Literal('legalArrangementCode'),
          Type.Literal('legalArrangementEntity'),
          Type.Literal('legalArrangementEntityCode'),
          Type.Literal('legalArrangementLegalForm'),
          Type.Literal('legalArrangementMember'),
          Type.Literal('legalArrangementMembers'),
          Type.Literal('legalArrangementName'),
          Type.Literal('legalArrangementReference'),
          Type.Literal('legalArrangementRegistrationNumber'),
          Type.Literal('legalArrangementTaxNumber'),
          Type.Literal('legalArrangementType'),
          Type.Literal('legalBusinessName'),
          Type.Literal('legalEntity'),
          Type.Literal('legalEntityType'),
          Type.Literal('linkedViasVirtualAccount'),
          Type.Literal('logo'),
          Type.Literal('merchantAccount'),
          Type.Literal('merchantCategoryCode'),
          Type.Literal('merchantHouseNumber'),
          Type.Literal('merchantReference'),
          Type.Literal('microDeposit'),
          Type.Literal('name'),
          Type.Literal('nationality'),
          Type.Literal('originalReference'),
          Type.Literal('ownerCity'),
          Type.Literal('ownerCountryCode'),
          Type.Literal('ownerDateOfBirth'),
          Type.Literal('ownerHouseNumberOrName'),
          Type.Literal('ownerName'),
          Type.Literal('ownerPostalCode'),
          Type.Literal('ownerState'),
          Type.Literal('ownerStreet'),
          Type.Literal('passport'),
          Type.Literal('passportNumber'),
          Type.Literal('payoutMethod'),
          Type.Literal('payoutMethodCode'),
          Type.Literal('payoutSchedule'),
          Type.Literal('pciSelfAssessment'),
          Type.Literal('personalData'),
          Type.Literal('phoneCountryCode'),
          Type.Literal('phoneNumber'),
          Type.Literal('postalCode'),
          Type.Literal('primaryCurrency'),
          Type.Literal('reason'),
          Type.Literal('registrationNumber'),
          Type.Literal('returnUrl'),
          Type.Literal('schedule'),
          Type.Literal('shareholder'),
          Type.Literal('shareholderCode'),
          Type.Literal('shareholderCodeAndSignatoryCode'),
          Type.Literal('shareholderCodeOrSignatoryCode'),
          Type.Literal('shareholderType'),
          Type.Literal('shareholderTypes'),
          Type.Literal('shopperInteraction'),
          Type.Literal('signatory'),
          Type.Literal('signatoryCode'),
          Type.Literal('socialSecurityNumber'),
          Type.Literal('sourceAccountCode'),
          Type.Literal('splitAccount'),
          Type.Literal('splitConfigurationUUID'),
          Type.Literal('splitCurrency'),
          Type.Literal('splitValue'),
          Type.Literal('splits'),
          Type.Literal('stateOrProvince'),
          Type.Literal('status'),
          Type.Literal('stockExchange'),
          Type.Literal('stockNumber'),
          Type.Literal('stockTicker'),
          Type.Literal('store'),
          Type.Literal('storeDetail'),
          Type.Literal('storeName'),
          Type.Literal('storeReference'),
          Type.Literal('street'),
          Type.Literal('taxId'),
          Type.Literal('tier'),
          Type.Literal('tierNumber'),
          Type.Literal('transferCode'),
          Type.Literal('ultimateParentCompany'),
          Type.Literal('ultimateParentCompanyAddressDetails'),
          Type.Literal('ultimateParentCompanyAddressDetailsCountry'),
          Type.Literal('ultimateParentCompanyBusinessDetails'),
          Type.Literal('ultimateParentCompanyBusinessDetailsLegalBusinessName'),
          Type.Literal('ultimateParentCompanyBusinessDetailsRegistrationNumber'),
          Type.Literal('ultimateParentCompanyCode'),
          Type.Literal('ultimateParentCompanyStockExchange'),
          Type.Literal('ultimateParentCompanyStockNumber'),
          Type.Literal('ultimateParentCompanyStockNumberOrStockTicker'),
          Type.Literal('ultimateParentCompanyStockTicker'),
          Type.Literal('unknown'),
          Type.Literal('value'),
          Type.Literal('verificationType'),
          Type.Literal('virtualAccount'),
          Type.Literal('visaNumber'),
          Type.Literal('webAddress'),
          Type.Literal('year'),
        ],
        { description: 'The type of the field.' },
      ),
    ),
    shareholderCode: Type.Optional(
      Type.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { ref: 'FieldType', additionalProperties: false },
)

export type FieldType = Static<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = Type.Object(
  {
    errorCode: Type.Optional(Type.Integer({ description: 'The validation error code.' })),
    errorDescription: Type.Optional(
      Type.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: Type.Optional(FieldTypeSchema),
  },
  { ref: 'ErrorFieldType', additionalProperties: false },
)

export type ErrorFieldType = Static<typeof ErrorFieldTypeSchema>

export const ShowPagesSchema = Type.Object(
  {
    bankDetailsSummaryPage: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
      }),
    ),
    bankVerificationPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
      }),
    ),
    businessDetailsSummaryPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
      }),
    ),
    checksOverviewPage: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the checks overview page must be shown. Defaults to **false**.',
      }),
    ),
    individualDetailsSummaryPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
      }),
    ),
    legalArrangementsDetailsSummaryPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
      }),
    ),
    manualBankAccountPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
      }),
    ),
    shareholderDetailsSummaryPage: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
      }),
    ),
    welcomePage: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the welcome page must be shown. Defaults to **false**.',
      }),
    ),
  },
  { ref: 'ShowPages', additionalProperties: false },
)

export type ShowPages = Static<typeof ShowPagesSchema>

export const GetOnboardingUrlRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    collectInformation: Type.Optional(CollectInformationSchema),
    editMode: Type.Optional(
      Type.Boolean({
        description: 'Indicates if editing checks is allowed even if all the checks have passed.',
      }),
    ),
    mobileOAuthCallbackUrl: Type.Optional(
      Type.String({
        description:
          'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
      }),
    ),
    platformName: Type.Optional(
      Type.String({ description: 'The platform name which will show up in the welcome page.' }),
    ),
    returnUrl: Type.Optional(
      Type.String({
        description:
          "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
      }),
    ),
    shopperLocale: Type.Optional(
      Type.String({
        description:
          'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
      }),
    ),
    showPages: Type.Optional(ShowPagesSchema),
  },
  { ref: 'GetOnboardingUrlRequest', additionalProperties: false },
)

export type GetOnboardingUrlRequest = Static<typeof GetOnboardingUrlRequestSchema>

export const GetOnboardingUrlResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, { description: 'Information about any invalid fields.' }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetOnboardingUrlResponse', additionalProperties: false },
)

export type GetOnboardingUrlResponse = Static<typeof GetOnboardingUrlResponseSchema>

export const GetPciUrlRequestSchema = Type.Object(
  {
    accountHolderCode: Type.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    returnUrl: Type.Optional(
      Type.String({
        description:
          'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
      }),
    ),
  },
  { ref: 'GetPciUrlRequest', additionalProperties: false },
)

export type GetPciUrlRequest = Static<typeof GetPciUrlRequestSchema>

export const GetPciUrlResponseSchema = Type.Object(
  {
    invalidFields: Type.Optional(
      Type.Array(ErrorFieldTypeSchema, { description: 'Information about any invalid fields.' }),
    ),
    pspReference: Type.Optional(
      Type.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: Type.Optional(Type.String({ description: 'The result code.' })),
  },
  { ref: 'GetPciUrlResponse', additionalProperties: false },
)

export type GetPciUrlResponse = Static<typeof GetPciUrlResponseSchema>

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

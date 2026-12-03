import * as z from 'zod'

export const CollectInformationSchema = z
  .strictObject({
    bankDetails: z
      .boolean()
      .meta({
        description:
          'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
      })
      .exactOptional(),
    businessDetails: z
      .boolean()
      .meta({
        description:
          'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
      })
      .exactOptional(),
    individualDetails: z
      .boolean()
      .meta({
        description:
          'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
      })
      .exactOptional(),
    legalArrangementDetails: z
      .boolean()
      .meta({
        description:
          'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
      })
      .exactOptional(),
    pciQuestionnaire: z
      .boolean()
      .meta({
        description:
          'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
      })
      .exactOptional(),
    shareholderDetails: z
      .boolean()
      .meta({
        description:
          'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CollectInformation' })

export type CollectInformation = z.infer<typeof CollectInformationSchema>

export const FieldTypeSchema = z
  .strictObject({
    field: z.string().meta({ description: 'The full name of the property.' }).exactOptional(),
    fieldName: z
      .enum([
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
      ])
      .meta({ description: 'The type of the field.' })
      .exactOptional(),
    shareholderCode: z
      .string()
      .meta({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'FieldType' })

export type FieldType = z.infer<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = z
  .strictObject({
    errorCode: z.int32().meta({ description: 'The validation error code.' }).exactOptional(),
    errorDescription: z
      .string()
      .meta({ description: 'A description of the validation error.' })
      .exactOptional(),
    fieldType: FieldTypeSchema.meta({ description: 'The type of error field.' }).exactOptional(),
  })
  .meta({ ref: 'ErrorFieldType' })

export type ErrorFieldType = z.infer<typeof ErrorFieldTypeSchema>

export const ShowPagesSchema = z
  .strictObject({
    bankDetailsSummaryPage: z
      .boolean()
      .meta({
        description:
          'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
      })
      .exactOptional(),
    bankVerificationPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    businessDetailsSummaryPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    checksOverviewPage: z
      .boolean()
      .meta({
        description:
          'Indicates whether the checks overview page must be shown. Defaults to **false**.',
      })
      .exactOptional(),
    individualDetailsSummaryPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    legalArrangementsDetailsSummaryPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    manualBankAccountPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    shareholderDetailsSummaryPage: z
      .boolean()
      .meta({
        description:
          "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
      })
      .exactOptional(),
    welcomePage: z
      .boolean()
      .meta({
        description: 'Indicates whether the welcome page must be shown. Defaults to **false**.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShowPages' })

export type ShowPages = z.infer<typeof ShowPagesSchema>

export const GetOnboardingUrlRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The account holder code you provided when you created the account holder.',
      }),
    collectInformation: CollectInformationSchema.meta({
      description:
        'Contains indicators whether the page should only collect information for specific [KYC checks](https://docs.adyen.com/classic-platforms/verification-checks). By default, the page collects information for all KYC checks that apply to the [legal entity type](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).',
    }).exactOptional(),
    editMode: z
      .boolean()
      .meta({
        description: 'Indicates if editing checks is allowed even if all the checks have passed.',
      })
      .exactOptional(),
    mobileOAuthCallbackUrl: z
      .string()
      .meta({
        description:
          'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
      })
      .exactOptional(),
    platformName: z
      .string()
      .meta({ description: 'The platform name which will show up in the welcome page.' })
      .exactOptional(),
    returnUrl: z
      .string()
      .meta({
        description:
          "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
      })
      .exactOptional(),
    shopperLocale: z
      .string()
      .meta({
        description:
          'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
      })
      .exactOptional(),
    showPages: ShowPagesSchema.meta({
      description:
        'Contains indicators whether specific pages must be shown to the account holder.',
    }).exactOptional(),
  })
  .meta({ ref: 'GetOnboardingUrlRequest' })

export type GetOnboardingUrlRequest = z.infer<typeof GetOnboardingUrlRequestSchema>

export const GetOnboardingUrlResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({ description: 'Information about any invalid fields.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetOnboardingUrlResponse' })

export type GetOnboardingUrlResponse = z.infer<typeof GetOnboardingUrlResponseSchema>

export const GetPciUrlRequestSchema = z
  .strictObject({
    accountHolderCode: z
      .string()
      .meta({
        description: 'The account holder code you provided when you created the account holder.',
      }),
    returnUrl: z
      .string()
      .meta({
        description:
          'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'GetPciUrlRequest' })

export type GetPciUrlRequest = z.infer<typeof GetPciUrlRequestSchema>

export const GetPciUrlResponseSchema = z
  .strictObject({
    invalidFields: z
      .array(ErrorFieldTypeSchema)
      .meta({ description: 'Information about any invalid fields.' })
      .exactOptional(),
    pspReference: z
      .string()
      .meta({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
      })
      .exactOptional(),
    resultCode: z.string().meta({ description: 'The result code.' }).exactOptional(),
  })
  .meta({ ref: 'GetPciUrlResponse' })

export type GetPciUrlResponse = z.infer<typeof GetPciUrlResponseSchema>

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

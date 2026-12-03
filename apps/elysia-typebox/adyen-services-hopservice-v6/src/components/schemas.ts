import { t } from 'elysia'

export const CollectInformationSchema = t.Object(
  {
    bankDetails: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
      }),
    ),
    businessDetails: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
      }),
    ),
    individualDetails: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
      }),
    ),
    legalArrangementDetails: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
      }),
    ),
    pciQuestionnaire: t.Optional(
      t.Boolean({
        description:
          'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
      }),
    ),
    shareholderDetails: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FieldTypeSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'The full name of the property.' })),
    fieldName: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the field.', default: undefined },
      ),
    ),
    shareholderCode: t.Optional(
      t.String({
        description:
          'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ErrorFieldTypeSchema = t.Object(
  {
    errorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The validation error code.',
      }),
    ),
    errorDescription: t.Optional(
      t.String({ description: 'A description of the validation error.' }),
    ),
    fieldType: t.Optional(FieldTypeSchema),
  },
  { additionalProperties: false },
)

export const ShowPagesSchema = t.Object(
  {
    bankDetailsSummaryPage: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
      }),
    ),
    bankVerificationPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
      }),
    ),
    businessDetailsSummaryPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
      }),
    ),
    checksOverviewPage: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the checks overview page must be shown. Defaults to **false**.',
      }),
    ),
    individualDetailsSummaryPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
      }),
    ),
    legalArrangementsDetailsSummaryPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
      }),
    ),
    manualBankAccountPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
      }),
    ),
    shareholderDetailsSummaryPage: t.Optional(
      t.Boolean({
        description:
          "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
      }),
    ),
    welcomePage: t.Optional(
      t.Boolean({
        description: 'Indicates whether the welcome page must be shown. Defaults to **false**.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetOnboardingUrlRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    collectInformation: t.Optional(CollectInformationSchema),
    editMode: t.Optional(
      t.Boolean({
        description: 'Indicates if editing checks is allowed even if all the checks have passed.',
      }),
    ),
    mobileOAuthCallbackUrl: t.Optional(
      t.String({
        description:
          'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
      }),
    ),
    platformName: t.Optional(
      t.String({ description: 'The platform name which will show up in the welcome page.' }),
    ),
    returnUrl: t.Optional(
      t.String({
        description:
          "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
      }),
    ),
    shopperLocale: t.Optional(
      t.String({
        description:
          'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
      }),
    ),
    showPages: t.Optional(ShowPagesSchema),
  },
  { additionalProperties: false },
)

export const GetOnboardingUrlResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Information about any invalid fields.' }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: t.Optional(
      t.String({
        description:
          'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
  },
  { additionalProperties: false },
)

export const GetPciUrlRequestSchema = t.Object(
  {
    accountHolderCode: t.String({
      description: 'The account holder code you provided when you created the account holder.',
    }),
    returnUrl: t.Optional(
      t.String({
        description:
          'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetPciUrlResponseSchema = t.Object(
  {
    invalidFields: t.Optional(
      t.Array(ErrorFieldTypeSchema, { description: 'Information about any invalid fields.' }),
    ),
    pspReference: t.Optional(
      t.String({
        description: 'The reference of a request. Can be used to uniquely identify the request.',
      }),
    ),
    redirectUrl: t.Optional(
      t.String({
        description:
          'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
      }),
    ),
    resultCode: t.Optional(t.String({ description: 'The result code.' })),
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

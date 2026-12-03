import { Elysia, t } from 'elysia'
import {
  AdditionalSettingsSchema,
  AdditionalSettingsResponseSchema,
  AddressSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AmountSchema,
  AndroidAppSchema,
  AndroidAppErrorSchema,
  AndroidAppsResponseSchema,
  AndroidCertificateSchema,
  AndroidCertificatesResponseSchema,
  ApiCredentialLinksSchema,
  BillingEntitiesResponseSchema,
  BillingEntitySchema,
  CardholderReceiptSchema,
  CertificateSearchResponseSchema,
  ClientCertificateRequestSchema,
  ClientCertificateWithChainSchema,
  CompanySchema,
  CompanyApiCredentialSchema,
  CompanyLinksSchema,
  CompanyUserSchema,
  ConfigurationSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateCompanyApiCredentialRequestSchema,
  CreateCompanyApiCredentialResponseSchema,
  CreateCompanyUserRequestSchema,
  CreateCompanyUserResponseSchema,
  CreateCompanyWebhookRequestSchema,
  CreateThemeRequestSchema,
  CreateThemeResponseSchema,
  CurrencySchema,
  CustomNotificationSchema,
  DataCenterSchema,
  DccSchema,
  DefaultErrorResponseEntitySchema,
  DisplayTextFieldSchema,
  DonationAmountSchema,
  DonationAmountUpdateSchema,
  DonationCampaignSchema,
  DonationCampaignNonprofitCauseSchema,
  DonationCampaignRequestSchema,
  DonationCampaignStatusSchema,
  DonationCampaignUpdateSchema,
  DonationFlowSchema,
  DonationTypeSchema,
  EventUrlSchema,
  ExternalTerminalActionSchema,
  FileSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  IdNameSchema,
  InPersonDonationSettingsSchema,
  InPersonDonationSettingsResponseSchema,
  InPersonDonationSettingsUpdateSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  KeySchema,
  KioskModeSettingsSchema,
  LinksSchema,
  LinksElementSchema,
  ListCompanyApiCredentialsResponseSchema,
  ListCompanyResponseSchema,
  ListCompanyUsersResponseSchema,
  ListDonationCampaignsResponseSchema,
  ListExternalTerminalActionsResponseSchema,
  ListMerchantResponseSchema,
  ListNonprofitsRequestSchema,
  ListNonprofitsResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LogoSchema,
  MerchantSchema,
  MerchantLinksSchema,
  MinorUnitsMonetaryValueSchema,
  MotoSchema,
  NameSchema,
  Name2Schema,
  NexoSchema,
  NonprofitSchema,
  NonprofitCauseSchema,
  NotificationSchema,
  NotificationUrlSchema,
  OfflineProcessingSchema,
  OnlineDonationSettingsSchema,
  OnlineDonationSettingsResponseSchema,
  OnlineDonationSettingsUpdateSchema,
  OpiSchema,
  OrderItemSchema,
  PaginationLinksSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PaymentSchema,
  ProfileSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  ReferencedSchema,
  RefundsSchema,
  ReprocessAndroidAppResponseSchema,
  RestServiceErrorSchema,
  SettingsSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  SupportedCardTypesSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalModelsResponseSchema,
  TerminalOrderSchema,
  TerminalOrderRequestSchema,
  TerminalOrdersResponseSchema,
  TerminalProductSchema,
  TerminalProductPriceSchema,
  TerminalProductsResponseSchema,
  TerminalSettingsSchema,
  TestCompanyWebhookRequestSchema,
  TestOutputSchema,
  TestWebhookResponseSchema,
  ThemeAssetSchema,
  ThemeModeSchema,
  ThemeSummarySchema,
  ThemeUpdateRequestSchema,
  ThemeWithAssetDetailsSchema,
  TimeoutsSchema,
  UnreferencedSchema,
  UpdateCompanyApiCredentialRequestSchema,
  UpdateCompanyUserRequestSchema,
  UpdateCompanyWebhookRequestSchema,
  UpdateThemeResponseSchema,
  UploadAndroidAppResponseSchema,
  UploadAndroidCertificateResponseSchema,
  UrlSchema,
  WebhookSchema,
  WebhookLinksSchema,
  WifiProfilesSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    AdditionalSettings: AdditionalSettingsSchema,
    AdditionalSettingsResponse: AdditionalSettingsResponseSchema,
    Address: AddressSchema,
    AllowedOrigin: AllowedOriginSchema,
    AllowedOriginsResponse: AllowedOriginsResponseSchema,
    Amount: AmountSchema,
    AndroidApp: AndroidAppSchema,
    AndroidAppError: AndroidAppErrorSchema,
    AndroidAppsResponse: AndroidAppsResponseSchema,
    AndroidCertificate: AndroidCertificateSchema,
    AndroidCertificatesResponse: AndroidCertificatesResponseSchema,
    ApiCredentialLinks: ApiCredentialLinksSchema,
    BillingEntitiesResponse: BillingEntitiesResponseSchema,
    BillingEntity: BillingEntitySchema,
    CardholderReceipt: CardholderReceiptSchema,
    CertificateSearchResponse: CertificateSearchResponseSchema,
    ClientCertificateRequest: ClientCertificateRequestSchema,
    ClientCertificateWithChain: ClientCertificateWithChainSchema,
    Company: CompanySchema,
    CompanyApiCredential: CompanyApiCredentialSchema,
    CompanyLinks: CompanyLinksSchema,
    CompanyUser: CompanyUserSchema,
    Configuration: ConfigurationSchema,
    Connectivity: ConnectivitySchema,
    Contact: ContactSchema,
    CreateCompanyApiCredentialRequest: CreateCompanyApiCredentialRequestSchema,
    CreateCompanyApiCredentialResponse: CreateCompanyApiCredentialResponseSchema,
    CreateCompanyUserRequest: CreateCompanyUserRequestSchema,
    CreateCompanyUserResponse: CreateCompanyUserResponseSchema,
    CreateCompanyWebhookRequest: CreateCompanyWebhookRequestSchema,
    CreateThemeRequest: CreateThemeRequestSchema,
    CreateThemeResponse: CreateThemeResponseSchema,
    Currency: CurrencySchema,
    CustomNotification: CustomNotificationSchema,
    DataCenter: DataCenterSchema,
    Dcc: DccSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    DisplayTextField: DisplayTextFieldSchema,
    DonationAmount: DonationAmountSchema,
    DonationAmountUpdate: DonationAmountUpdateSchema,
    DonationCampaign: DonationCampaignSchema,
    DonationCampaignNonprofitCause: DonationCampaignNonprofitCauseSchema,
    DonationCampaignRequest: DonationCampaignRequestSchema,
    DonationCampaignStatus: DonationCampaignStatusSchema,
    DonationCampaignUpdate: DonationCampaignUpdateSchema,
    DonationFlow: DonationFlowSchema,
    DonationType: DonationTypeSchema,
    EventUrl: EventUrlSchema,
    ExternalTerminalAction: ExternalTerminalActionSchema,
    File: FileSchema,
    GenerateApiKeyResponse: GenerateApiKeyResponseSchema,
    GenerateClientKeyResponse: GenerateClientKeyResponseSchema,
    GenerateHmacKeyResponse: GenerateHmacKeyResponseSchema,
    Gratuity: GratuitySchema,
    Hardware: HardwareSchema,
    HomeScreenSettings: HomeScreenSettingsSchema,
    IdName: IdNameSchema,
    InPersonDonationSettings: InPersonDonationSettingsSchema,
    InPersonDonationSettingsResponse: InPersonDonationSettingsResponseSchema,
    InPersonDonationSettingsUpdate: InPersonDonationSettingsUpdateSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    Key: KeySchema,
    KioskModeSettings: KioskModeSettingsSchema,
    Links: LinksSchema,
    LinksElement: LinksElementSchema,
    ListCompanyApiCredentialsResponse: ListCompanyApiCredentialsResponseSchema,
    ListCompanyResponse: ListCompanyResponseSchema,
    ListCompanyUsersResponse: ListCompanyUsersResponseSchema,
    ListDonationCampaignsResponse: ListDonationCampaignsResponseSchema,
    ListExternalTerminalActionsResponse: ListExternalTerminalActionsResponseSchema,
    ListMerchantResponse: ListMerchantResponseSchema,
    ListNonprofitsRequest: ListNonprofitsRequestSchema,
    ListNonprofitsResponse: ListNonprofitsResponseSchema,
    ListThemesResponse: ListThemesResponseSchema,
    ListWebhooksResponse: ListWebhooksResponseSchema,
    Localization: LocalizationSchema,
    Logo: LogoSchema,
    Merchant: MerchantSchema,
    MerchantLinks: MerchantLinksSchema,
    MinorUnitsMonetaryValue: MinorUnitsMonetaryValueSchema,
    Moto: MotoSchema,
    Name: NameSchema,
    Name2: Name2Schema,
    Nexo: NexoSchema,
    Nonprofit: NonprofitSchema,
    NonprofitCause: NonprofitCauseSchema,
    Notification: NotificationSchema,
    NotificationUrl: NotificationUrlSchema,
    OfflineProcessing: OfflineProcessingSchema,
    OnlineDonationSettings: OnlineDonationSettingsSchema,
    OnlineDonationSettingsResponse: OnlineDonationSettingsResponseSchema,
    OnlineDonationSettingsUpdate: OnlineDonationSettingsUpdateSchema,
    Opi: OpiSchema,
    OrderItem: OrderItemSchema,
    PaginationLinks: PaginationLinksSchema,
    Passcodes: PasscodesSchema,
    PayAtTable: PayAtTableSchema,
    Payment: PaymentSchema,
    Profile: ProfileSchema,
    ReceiptOptions: ReceiptOptionsSchema,
    ReceiptPrinting: ReceiptPrintingSchema,
    Referenced: ReferencedSchema,
    Refunds: RefundsSchema,
    ReprocessAndroidAppResponse: ReprocessAndroidAppResponseSchema,
    RestServiceError: RestServiceErrorSchema,
    Settings: SettingsSchema,
    ShippingLocation: ShippingLocationSchema,
    ShippingLocationsResponse: ShippingLocationsResponseSchema,
    Signature: SignatureSchema,
    Standalone: StandaloneSchema,
    StoreAndForward: StoreAndForwardSchema,
    SupportedCardTypes: SupportedCardTypesSchema,
    Surcharge: SurchargeSchema,
    TapToPay: TapToPaySchema,
    TerminalInstructions: TerminalInstructionsSchema,
    TerminalModelsResponse: TerminalModelsResponseSchema,
    TerminalOrder: TerminalOrderSchema,
    TerminalOrderRequest: TerminalOrderRequestSchema,
    TerminalOrdersResponse: TerminalOrdersResponseSchema,
    TerminalProduct: TerminalProductSchema,
    TerminalProductPrice: TerminalProductPriceSchema,
    TerminalProductsResponse: TerminalProductsResponseSchema,
    TerminalSettings: TerminalSettingsSchema,
    TestCompanyWebhookRequest: TestCompanyWebhookRequestSchema,
    TestOutput: TestOutputSchema,
    TestWebhookResponse: TestWebhookResponseSchema,
    ThemeAsset: ThemeAssetSchema,
    ThemeMode: ThemeModeSchema,
    ThemeSummary: ThemeSummarySchema,
    ThemeUpdateRequest: ThemeUpdateRequestSchema,
    ThemeWithAssetDetails: ThemeWithAssetDetailsSchema,
    Timeouts: TimeoutsSchema,
    Unreferenced: UnreferencedSchema,
    UpdateCompanyApiCredentialRequest: UpdateCompanyApiCredentialRequestSchema,
    UpdateCompanyUserRequest: UpdateCompanyUserRequestSchema,
    UpdateCompanyWebhookRequest: UpdateCompanyWebhookRequestSchema,
    UpdateThemeResponse: UpdateThemeResponseSchema,
    UploadAndroidAppResponse: UploadAndroidAppResponseSchema,
    UploadAndroidCertificateResponse: UploadAndroidCertificateResponseSchema,
    Url: UrlSchema,
    Webhook: WebhookSchema,
    WebhookLinks: WebhookLinksSchema,
    WifiProfiles: WifiProfilesSchema,
  })
  .get('/companies', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompaniesModel.getCompaniesQuery,
    response: {
      200: 'ListCompanyResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Account - company level'],
      summary: 'Get a list of company accounts',
      description:
        'Returns the list of company accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n* Management API—Account read',
      operationId: 'get-companies',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdParams,
    response: {
      200: 'Company',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Account - company level'],
      summary: 'Get a company account',
      description:
        'Returns the company account specified in the path. Your API credential must have access to the company account. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      operationId: 'get-companies-companyId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/androidApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdAndroidAppsParams,
    query: CompaniesModel.getCompaniesCompanyIdAndroidAppsQuery,
    response: {
      200: 'AndroidAppsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Get a list of Android apps',
      description:
        'Returns a list of the Android apps that are available for the company identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidApps',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/androidApps', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdAndroidAppsParams,
    response: {
      200: 'UploadAndroidAppResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Upload Android App',
      description:
        'Uploads an Android APK file to Adyen.\nThe maximum APK file size is 200 MB.\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      operationId: 'post-companies-companyId-androidApps',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/androidApps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdAndroidAppsIdParams,
    response: {
      200: 'AndroidApp',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Get Android app',
      description:
        'Returns the details of the Android app identified in the path. \nThese apps have been uploaded to Adyen and can be installed or uninstalled on Android payment terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidApps-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/androidApps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdAndroidAppsIdParams,
    response: {
      200: 'ReprocessAndroidAppResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Reprocess Android App',
      description:
        'Reuploads the Android app identified in the path. \nTo make this request, your API credential must have this [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n>By choosing to upload, install, or run any third-party applications on an Adyen payment terminal, you accept full responsibility and liability for any consequences of uploading, installing, or running any such applications.',
      operationId: 'patch-companies-companyId-androidApps-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/androidCertificates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdAndroidCertificatesParams,
    query: CompaniesModel.getCompaniesCompanyIdAndroidCertificatesQuery,
    response: {
      200: 'AndroidCertificatesResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Get a list of Android certificates',
      description:
        'Returns a list of the Android certificates that are available for the company identified in the path.\nTypically, these certificates enable running apps on Android payment terminals. The certificates in the list have been uploaded to Adyen and can be installed or uninstalled on Android terminals through [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Android files read\n* Management API—Android files read and write\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-androidCertificates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/androidCertificates', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdAndroidCertificatesParams,
    response: {
      200: 'UploadAndroidCertificateResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Android files - company level'],
      summary: 'Upload Android certificate',
      description:
        'Uploads an Android certificate file to Adyen.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n* Management API—Android files read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-androidCertificates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/apiCredentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdApiCredentialsParams,
    query: CompaniesModel.getCompaniesCompanyIdApiCredentialsQuery,
    response: {
      200: 'ListCompanyApiCredentialsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['API credentials - company level'],
      summary: 'Get a list of API credentials',
      description:
        'Returns the list of [API credentials](https://docs.adyen.com/development-resources/api-credentials) for the company account. The list is grouped into pages as defined by the query parameters.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/apiCredentials', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdApiCredentialsParams,
    body: 'CreateCompanyApiCredentialRequest',
    response: {
      200: 'CreateCompanyApiCredentialResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['API credentials - company level'],
      summary: 'Create an API credential.',
      description:
        "Creates an [API credential](https://docs.adyen.com/development-resources/api-credentials) for the company account identified in the path. In the request, you can specify which merchant accounts the new API credential will have access to, as well as its roles and allowed origins.\n\nThe response includes several types of authentication details:\n* [API key](https://docs.adyen.com/development-resources/api-authentication#api-key-authentication): used for API request authentication.\n* [Client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works): public key used for client-side authentication.\n* [Username and password](https://docs.adyen.com/development-resources/api-authentication#using-basic-authentication): used for basic authentication.\n\n> Make sure you store the API key securely in your system. You won't be able to retrieve it later.\n\nIf your API key is lost or compromised, you need to [generate a new API key](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      operationId: 'post-companies-companyId-apiCredentials',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/apiCredentials/:apiCredentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdApiCredentialsApiCredentialIdParams,
    response: {
      200: 'CompanyApiCredential',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['API credentials - company level'],
      summary: 'Get an API credential',
      description:
        'Returns the [API credential](https://docs.adyen.com/development-resources/api-credentials) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials-apiCredentialId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/apiCredentials/:apiCredentialId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdApiCredentialsApiCredentialIdParams,
    body: 'UpdateCompanyApiCredentialRequest',
    response: {
      200: 'CompanyApiCredential',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['API credentials - company level'],
      summary: 'Update an API credential.',
      description:
        "Changes the API credential's roles, merchant account access, or allowed origins. The request has the new values for the fields you want to change. The response contains the full updated API credential, including the new values from the request. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
      operationId: 'patch-companies-companyId-apiCredentials-apiCredentialId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsParams,
    response: {
      200: 'AllowedOriginsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Allowed origins - company level'],
      summary: 'Get a list of allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsParams,
      body: 'AllowedOrigin',
      response: {
        200: 'AllowedOrigin',
        400: 'RestServiceError',
        401: 'RestServiceError',
        403: 'RestServiceError',
        422: 'RestServiceError',
        500: 'RestServiceError',
      },
      detail: {
        tags: ['Allowed origins - company level'],
        summary: 'Create an allowed origin',
        description:
          "Adds a new [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) to the API credential's list of allowed origins.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write",
        operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .get(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams,
      response: {
        200: 'AllowedOrigin',
        400: 'RestServiceError',
        401: 'RestServiceError',
        403: 'RestServiceError',
        422: 'RestServiceError',
        500: 'RestServiceError',
      },
      detail: {
        tags: ['Allowed origins - company level'],
        summary: 'Get an allowed origin',
        description:
          'Returns the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
        operationId:
          'get-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-originId',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .delete(
    '/companies/:companyId/apiCredentials/:apiCredentialId/allowedOrigins/:originId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdParams,
      response: {
        204: t.Void(),
        400: 'RestServiceError',
        401: 'RestServiceError',
        403: 'RestServiceError',
        422: 'RestServiceError',
        500: 'RestServiceError',
      },
      detail: {
        tags: ['Allowed origins - company level'],
        summary: 'Delete an allowed origin',
        description:
          'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) identified in the path. As soon as an allowed origin is removed, we no longer accept client-side requests from that domain.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
        operationId:
          'delete-companies-companyId-apiCredentials-apiCredentialId-allowedOrigins-originId',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateApiKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyParams,
      response: {
        200: 'GenerateApiKeyResponse',
        400: 'RestServiceError',
        401: 'RestServiceError',
        403: 'RestServiceError',
        422: 'RestServiceError',
        500: 'RestServiceError',
      },
      detail: {
        tags: ['API key - company level'],
        summary: 'Generate new API key',
        description:
          'Returns a new API key for the API credential. You can use the new API key a few minutes after generating it. The old API key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
        operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-generateApiKey',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .post(
    '/companies/:companyId/apiCredentials/:apiCredentialId/generateClientKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyParams,
      response: {
        200: 'GenerateClientKeyResponse',
        400: 'RestServiceError',
        401: 'RestServiceError',
        403: 'RestServiceError',
        422: 'RestServiceError',
        500: 'RestServiceError',
      },
      detail: {
        tags: ['Client key - company level'],
        summary: 'Generate new client key',
        description:
          'Returns a new [client key](https://docs.adyen.com/development-resources/client-side-authentication#how-it-works) for the API credential identified in the path. You can use the new client key a few minutes after generating it. The old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
        operationId: 'post-companies-companyId-apiCredentials-apiCredentialId-generateClientKey',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .get('/companies/:companyId/billingEntities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdBillingEntitiesParams,
    query: CompaniesModel.getCompaniesCompanyIdBillingEntitiesQuery,
    response: {
      200: 'BillingEntitiesResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of billing entities',
      description:
        'Returns the billing entities of the company identified in the path and all merchant accounts belonging to the company.\nA billing entity is a legal entity where we charge orders to. An order for terminal products must contain the ID of a billing entity.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-billingEntities',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/merchants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdMerchantsParams,
    query: CompaniesModel.getCompaniesCompanyIdMerchantsQuery,
    response: {
      200: 'ListMerchantResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Account - company level'],
      summary: 'Get a list of merchant accounts',
      description:
        'Returns the list of merchant accounts under the company account specified in the path. The list only includes merchant accounts that your API credential has access to. The list is grouped into pages as defined by the query parameters. \n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Account read',
      operationId: 'get-companies-companyId-merchants',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/shippingLocations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdShippingLocationsParams,
    query: CompaniesModel.getCompaniesCompanyIdShippingLocationsQuery,
    response: {
      200: 'ShippingLocationsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of shipping locations',
      description:
        'Returns the shipping locations for the company identified in the path and all merchant accounts belonging to the company.\nA shipping location includes the address where orders can be delivered, and an ID which you need to specify when ordering terminal products.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-shippingLocations',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/shippingLocations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdShippingLocationsParams,
    body: 'ShippingLocation',
    response: {
      200: 'ShippingLocation',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Create a shipping location',
      description:
        'Creates a shipping location for the company identified in the path. A shipping location defines an address where orders can be delivered.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-shippingLocations',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalActions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalActionsParams,
    query: CompaniesModel.getCompaniesCompanyIdTerminalActionsQuery,
    response: {
      200: 'ListExternalTerminalActionsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal actions - company level'],
      summary: 'Get a list of terminal actions',
      description:
        "Returns the [terminal actions](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) that have been scheduled for the company identified in the path.The response doesn't include actions that are scheduled by Adyen.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'get-companies-companyId-terminalActions',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalActions/:actionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalActionsActionIdParams,
    response: {
      200: 'ExternalTerminalAction',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal actions - company level'],
      summary: 'Get terminal action',
      description:
        'Returns the details of the [terminal action](https://docs.adyen.com/point-of-sale/automating-terminal-management/terminal-actions-api) identified in the path.\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal actions read\n* Management API—Terminal actions read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalActions-actionId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalLogos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalLogosParams,
    query: CompaniesModel.getCompaniesCompanyIdTerminalLogosQuery,
    response: {
      200: 'Logo',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal settings - company level'],
      summary: 'Get the terminal logo',
      description:
        'Returns the logo that is configured for a specific payment terminal model at the company identified in the path. \n\nThe logo is returned as a Base64-encoded string. You need to Base64-decode the string to get the actual image file. \nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalLogos',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/terminalLogos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdTerminalLogosParams,
    query: CompaniesModel.patchCompaniesCompanyIdTerminalLogosQuery,
    body: 'Logo',
    response: {
      200: 'Logo',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal settings - company level'],
      summary: 'Update the terminal logo',
      description:
        'Updates the logo that is configured for a specific payment terminal model at the company identified in the path. You can update the logo for only one terminal model at a time.\nThis logo applies to all terminals of the specified model under the company, unless a different logo is configured at a lower level (merchant account, store, or individual terminal). \n* To change the logo, specify the image file as a Base64-encoded string.\n* To restore the logo inherited from the Adyen PSP level, specify an empty logo value.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-companies-companyId-terminalLogos',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalModels', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalModelsParams,
    response: {
      200: 'TerminalModelsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of terminal models',
      description:
        'Returns a list of payment terminal models that the company identified in the path has access to.\nThe response includes the terminal model ID, which can be used as a query parameter when getting a list of terminals or a list of products for ordering.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalModels',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalOrders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalOrdersParams,
    query: CompaniesModel.getCompaniesCompanyIdTerminalOrdersQuery,
    response: {
      200: 'TerminalOrdersResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of orders',
      description:
        'Returns a lists of terminal products orders for the company identified in the path.\nTo filter the list, use one or more of the query parameters.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalOrders',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalOrders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalOrdersParams,
    body: 'TerminalOrderRequest',
    response: {
      200: 'TerminalOrder',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Create an order',
      description:
        'Creates an order for payment terminal products for the company identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n>Requests to the Management API test endpoint do not create actual orders for test terminals. To order test terminals, you need to [submit a sales order](https://docs.adyen.com/point-of-sale/managing-terminals/order-terminals/#sales-order-steps) in your Customer Area.\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-terminalOrders',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalOrders/:orderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalOrdersOrderIdParams,
    response: {
      200: 'TerminalOrder',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get an order',
      description:
        'Returns the details of the terminal products order identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalOrders-orderId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/terminalOrders/:orderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdTerminalOrdersOrderIdParams,
    body: 'TerminalOrderRequest',
    response: {
      200: 'TerminalOrder',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Update an order',
      description:
        'Updates the terminal products order identified in the path.\nUpdating is only possible while the order has the status **Placed**.\n\nThe request body only needs to contain what you want to change. \nHowever, to update the products in the `items` array, you must provide the entire array. For example, if the array has three items:\n To remove one item, the array must include the remaining two items. Or to add one item, the array must include all four items.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'patch-companies-companyId-terminalOrders-orderId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalOrders/:orderId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalOrdersOrderIdCancelParams,
    response: {
      200: 'TerminalOrder',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Cancel an order',
      description:
        'Cancels the terminal products order identified in the path.\nCancelling is only possible while the order has the status **Placed**.\nTo cancel an order, make a POST call without a request body. The response returns the full order details, but with the status changed to **Cancelled**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'post-companies-companyId-terminalOrders-orderId-cancel',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalProducts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalProductsParams,
    query: CompaniesModel.getCompaniesCompanyIdTerminalProductsQuery,
    response: {
      200: 'TerminalProductsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal orders - company level'],
      summary: 'Get a list of terminal products',
      description:
        'Returns a country-specific list of payment terminal packages and parts that the company identified in the path has access to.\n \nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal ordering read\n* Management API—Terminal ordering read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalProducts',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalSettingsParams,
    response: {
      200: 'TerminalSettings',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal settings - company level'],
      summary: 'Get terminal settings',
      description:
        'Returns the payment terminal settings that are configured for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).',
      operationId: 'get-companies-companyId-terminalSettings',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/terminalSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdTerminalSettingsParams,
    body: 'TerminalSettings',
    response: {
      200: 'TerminalSettings',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Terminal settings - company level'],
      summary: 'Update terminal settings',
      description:
        "Updates payment terminal settings for the company identified in the path. These settings apply to all terminals under the company, unless different values are configured at a lower level (merchant account, store, or individual terminal).\n\n* To change a parameter value, include the full object that contains the parameter, even if you don't want to change all parameters in the object.\n* To restore a parameter value inherited from the Adyen PSP level, include the full object that contains the parameter, and specify an empty value for the parameter or omit the parameter.\n* Objects that are not included in the request are not updated.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Terminal settings read and write\n\nFor [sensitive terminal settings](https://docs.adyen.com/point-of-sale/automating-terminal-management/configure-terminals-api#sensitive-terminal-settings), your API credential must have the following role:\n* Management API—Terminal settings Advanced read and write\n\nIn the live environment, requests to this endpoint are subject to [rate limits](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).",
      operationId: 'patch-companies-companyId-terminalSettings',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdUsersParams,
    query: CompaniesModel.getCompaniesCompanyIdUsersQuery,
    response: {
      200: 'ListCompanyUsersResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Users - company level'],
      summary: 'Get a list of users',
      description:
        'Returns the list of users for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'get-companies-companyId-users',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdUsersParams,
    body: 'CreateCompanyUserRequest',
    response: {
      200: 'CreateCompanyUserResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Users - company level'],
      summary: 'Create a new user',
      description:
        'Creates the user for the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'post-companies-companyId-users',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdUsersUserIdParams,
    response: {
      200: 'CompanyUser',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Users - company level'],
      summary: 'Get user details',
      description:
        'Returns user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'get-companies-companyId-users-userId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdUsersUserIdParams,
    body: 'UpdateCompanyUserRequest',
    response: {
      200: 'CompanyUser',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      409: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Users - company level'],
      summary: 'Update user details',
      description:
        'Updates user details for the `userId` and the `companyId` identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Users read and write\n',
      operationId: 'patch-companies-companyId-users-userId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/webhooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdWebhooksParams,
    query: CompaniesModel.getCompaniesCompanyIdWebhooksQuery,
    response: {
      200: 'ListWebhooksResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'List all webhooks',
      description:
        'Lists all webhook configurations for the company account.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      operationId: 'get-companies-companyId-webhooks',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdWebhooksParams,
    body: 'CreateCompanyWebhookRequest',
    response: {
      200: 'Webhook',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Set up a webhook',
      description:
        'Subscribe to receive webhook notifications about events related to your company account. You can add basic authentication to make sure the data is secure.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdWebhooksWebhookIdParams,
    response: {
      200: 'Webhook',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Get a webhook',
      description:
        'Returns the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read\n* Management API—Webhooks read and write',
      operationId: 'get-companies-companyId-webhooks-webhookId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/companies/:companyId/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompaniesCompanyIdWebhooksWebhookIdParams,
    response: {
      204: t.Void(),
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Remove a webhook',
      description:
        'Remove the configuration for the webhook identified in the path.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'delete-companies-companyId-webhooks-webhookId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdWebhooksWebhookIdParams,
    body: 'UpdateCompanyWebhookRequest',
    response: {
      200: 'Webhook',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Update a webhook',
      description:
        'Make changes to the configuration of the webhook identified in the path. The request contains the new values you want to have in the webhook configuration. The response contains the full configuration for the webhook, which includes the new values from the request.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'patch-companies-companyId-webhooks-webhookId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/webhooks/:webhookId/generateHmac', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdWebhooksWebhookIdGenerateHmacParams,
    response: {
      200: 'GenerateHmacKeyResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Generate an HMAC key',
      description:
        'Returns an [HMAC key](https://en.wikipedia.org/wiki/HMAC) for the webhook identified in the path. This key allows you to check the integrity and the origin of the notifications you receive.By creating an HMAC key, you start receiving [HMAC-signed notifications](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures#enable-hmac-signatures) from Adyen. Find out more about how to [verify HMAC signatures](https://docs.adyen.com/development-resources/webhooks/verify-hmac-signatures).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks-webhookId-generateHmac',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/webhooks/:webhookId/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdWebhooksWebhookIdTestParams,
    body: 'TestCompanyWebhookRequest',
    response: {
      200: 'TestWebhookResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Webhooks - company level'],
      summary: 'Test a webhook',
      description:
        'Sends sample notifications to test if the webhook is set up correctly.\n\nWe send sample notifications for maximum 20 of the merchant accounts that the webhook is configured for. If the webhook is configured for more than 20 merchant accounts, use the `merchantIds` array to specify a subset of the merchant accounts for which to send test notifications.\n\nWe send four test notifications for each event code you choose. They cover success and failure scenarios for the hard-coded currencies EUR and GBP, regardless of the currencies configured in the merchant accounts. For custom notifications, we only send the specified custom notification.\n\nThe response describes the result of the test. The `status` field tells you if the test was successful or not. You can use the other response fields to troubleshoot unsuccessful tests.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Webhooks read and write',
      operationId: 'post-companies-companyId-webhooks-webhookId-test',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/campaignManagement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdCampaignManagementParams,
    body: 'DonationCampaignRequest',
    response: {
      200: 'DonationCampaign',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
      503: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Donation campaigns'],
      summary: 'Create a donation campaign',
      description:
        'Creates a new donation campaign, to give shoppers the option to donate to a nonprofit organization when making a payment. A campaign can be for online payments, in-person payments, or both online and in-person payments.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'post-companies-companyId-campaignManagement',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get(
    '/companies/:companyId/campaignManagement/accountHolders/:accountHolderId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdParams,
      query:
        CompaniesModel.getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQuery,
      response: {
        200: 'ListDonationCampaignsResponse',
        400: 'DefaultErrorResponseEntity',
        401: 'DefaultErrorResponseEntity',
        403: 'DefaultErrorResponseEntity',
        422: 'DefaultErrorResponseEntity',
        500: 'DefaultErrorResponseEntity',
        503: 'DefaultErrorResponseEntity',
      },
      detail: {
        tags: ['Donation campaigns'],
        summary: 'Get the donation campaigns for an account holder',
        description:
          'Returns a paginated list of donation campaigns associated with the account holder specified in the path. You can filter the list by campaign status.\n\nTo make this request, your API credential must have one of the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read\n* Management API—Campaign Management read and write',
        operationId: 'get-companies-companyId-campaignManagement-accountHolders-accountHolderId',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .delete('/companies/:companyId/campaignManagement/:donationCampaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompaniesCompanyIdCampaignManagementDonationCampaignIdParams,
    response: {
      204: t.Void(),
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
      503: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Donation campaigns'],
      summary: 'Delete a donation campaign',
      description:
        'Removes the donation campaign specified in the path. This request is only allowed if the campaign has the status **inactive**.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'delete-companies-companyId-campaignManagement-donationCampaignId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/campaignManagement/:donationCampaignId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdCampaignManagementDonationCampaignIdParams,
    body: 'DonationCampaignUpdate',
    response: {
      200: 'DonationCampaign',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
      503: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Donation campaigns'],
      summary: 'Update a donation campaign',
      description:
        'Updates the properties of the donation campaign specified in the path. Note the following restrictions: \n\n* You cannot use a PATCH request to update the campaign status. To activate or end a campaign, make a POST request to the `/campaignManagement/{campaignId}/status/{status}` endpoint.\n* You get a validation error if you add account holders that are not compatible with the nonprofit.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
      operationId: 'patch-companies-companyId-campaignManagement-donationCampaignId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post(
    '/companies/:companyId/campaignManagement/:donationCampaignId/status/:status',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CompaniesModel.postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusParams,
      response: {
        200: 'DonationCampaign',
        400: 'DefaultErrorResponseEntity',
        401: 'DefaultErrorResponseEntity',
        403: 'DefaultErrorResponseEntity',
        422: 'DefaultErrorResponseEntity',
        500: 'DefaultErrorResponseEntity',
        503: 'DefaultErrorResponseEntity',
      },
      detail: {
        tags: ['Donation campaigns'],
        summary: 'Activate or end a donation campaign',
        description:
          'Starts or stops the donation campaign specified in the path, by providing a path parameter. \nUse the path parameter **activate** to start an inactive campaign, or **end** to stop an active campaign. Other status transitions are not allowed.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—Campaign Management read and write',
        operationId: 'post-companies-companyId-campaignManagement-donationCampaignId-status-status',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .get('/companies/:companyId/clientCertificates', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdClientCertificatesParams,
    response: {
      200: 'CertificateSearchResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      429: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Client certificates - company level'],
      summary: 'Retrieve all valid client certificates for this company\n',
      description:
        'Retrieve all previously issued client certificates under this company account which are still valid (neither expired nor revoked).\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read\n',
      operationId: 'get-companies-companyId-clientCertificates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/clientCertificates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdClientCertificatesParams,
    body: 'ClientCertificateRequest',
    response: {
      201: 'ClientCertificateWithChain',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      429: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Client certificates - company level'],
      summary: 'Generate a client certificate\n',
      description:
        'Generates a client certificate for secure communication with Adyen using mutual TLS (mTLS). Provide a certificate signing request (CSR). Adyen signs it and returns the client certificate.\n\nThe CSR must be generated by a key pair that meets the following criteria:\n* Key ownership: the CSR must be signed by the associated private key.\n* Key type: RSA with a minimum key size of 2048 bits, or ECC with a minimum key size of 224 bits.\n\nA company account can have a maximum of 10 valid client certificates at a time.\n\nThe subject distinguished name (`subjectDN`) of the issued certificate is constructed by Adyen from the path `companyId` and the request `apiCredential`. The subject in your CSR is not used. The returned `subjectDN` has the format `UID={apiCredential}-Company.{companyId},CN={apiCredential}-Company.{companyId},O=Company.{companyId}`.\n\nTo make this request, your API credential must have the following [roles](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API - Client certificates read and write\n',
      operationId: 'post-companies-companyId-clientCertificates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/nonprofits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdNonprofitsParams,
    query: CompaniesModel.postCompaniesCompanyIdNonprofitsQuery,
    body: 'ListNonprofitsRequest',
    response: {
      200: 'ListNonprofitsResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
      503: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Donation campaigns'],
      summary: 'Get a list of nonprofits',
      description:
        'Returns a list of supported nonprofit organizations to choose from when creating a donation campaign. The list only contains nonprofits that are compatible with all the account holders specified in the request.',
      operationId: 'post-companies-companyId-nonprofits',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalThemes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalThemesParams,
    query: CompaniesModel.getCompaniesCompanyIdTerminalThemesQuery,
    response: {
      200: 'ListThemesResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'List terminal themes',
      description:
        'Returns a paginated list of terminal themes for the company specified in the path and all the associated merchant accounts. The response provides only the metadata of the themes. Assets (images and videos) are not included. To obtain the URLs for the assets of a specific theme, make a GET request to the `/companies/{companyId}/terminalThemes/{id}` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'get-companies-companyId-terminalThemes',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalThemes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalThemesParams,
    body: 'CreateThemeRequest',
    response: {
      201: 'CreateThemeResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Create a terminal theme',
      description:
        'Creates a terminal theme for the company specified in the path, to customize screens shown on Android payment terminals. This request only creates a basic theme with a name and a dark or light mode. We refer to this as the metadata of the theme. \n\nNext steps are to add terminal model-specific assets (images or videos) to the theme, and to apply (activate) the theme. \n\nThe theme name must be unique for the company account; other accounts can have a theme with the same name. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalThemes/unapply', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalThemesUnapplyParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Unapply a terminal theme',
      description:
        'Resets the theme assignment for the company specified in the path. The terminals under this company will switch to the default Adyen theme. However, if a custom theme is applied at a lower level (merchant account, store, or individual terminal) those terminals continue to use their current theme.\n\nThe theme itself remains unchanged and is not deleted. \n\nIf no custom theme is currently applied to the company, this request returns a **200 OK** response without error. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes-unapply',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/companies/:companyId/terminalThemes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesCompanyIdTerminalThemesIdParams,
    response: {
      200: 'ThemeWithAssetDetails',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Get a terminal theme',
      description:
        'Returns the details of the terminal theme specified in the path. The response includes the metadata of the theme and the content delivery network (CDN) URLs for all assets that have been added to the theme. \nThe URL for the logo of the theme will lead to the Adyen logo if the theme is not associated with the permission to customize terminal logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'get-companies-companyId-terminalThemes-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/companies/:companyId/terminalThemes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompaniesCompanyIdTerminalThemesIdParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Delete a terminal theme',
      description:
        'Deletes the terminal theme identified in the path. If the theme is currently in use, you must first deactivate it using a call to the `/companies/{companyId}/terminalThemes/unapply` endpoint before you can delete the theme. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'delete-companies-companyId-terminalThemes-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/companies/:companyId/terminalThemes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesCompanyIdTerminalThemesIdParams,
    body: 'ThemeUpdateRequest',
    response: {
      200: 'UpdateThemeResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Update the metadata of a terminal theme',
      description:
        'Changes the metadata, consisting of the name and dark or light mode, of the terminal theme specified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'patch-companies-companyId-terminalThemes-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalThemes/:id/apply', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdApplyParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Apply a terminal theme',
      description:
        'Applies the terminal theme specified by its ID to all Android terminals under this company, unless a different theme is applied at a lower level (merchant account, store, or individual terminal).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions):\n- Management API - Terminal themes read and write',
      operationId: 'post-companies-companyId-terminalThemes-id-apply',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/companies/:companyId/terminalThemes/:id/assets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsParams,
    query: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsQuery,
    body: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsBody,
    response: {
      201: 'ThemeAsset',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Add an asset to a terminal theme',
      description:
        "Adds an image or video (an 'asset') to a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\n\nAn asset is used for a specific screen type or screen element, and a specific Android terminal model. You must specify this using the query parameters `type` and `model`. The asset binary itself is uploaded as multipart/form-data with a single file part called `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\n\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** and **M450**, or 10 MB for all other `model` values.\n\nIf the theme already has an asset for the same combination of `type` and `model`, the request fails and you need to upload the new asset using the `/companies/{companyId}/terminalThemes/{id}/assets/replace` endpoint.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
      operationId: 'post-companies-companyId-terminalThemes-id-assets',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/companies/:companyId/terminalThemes/:id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompaniesCompanyIdTerminalThemesIdAssetsParams,
    query: CompaniesModel.deleteCompaniesCompanyIdTerminalThemesIdAssetsQuery,
    response: {
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Terminal themes - company level'],
      summary: 'Delete an asset from a terminal theme',
      description:
        'Deletes a single asset from a terminal theme owned by the company specified in the path. To identify the asset you want to remove, you must use the query parameters `type` and `model`.\n\nWhen the `type` is **logo**, deleting the asset is blocked if the theme owner is not allowed to edit logos. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write',
      operationId: 'delete-companies-companyId-terminalThemes-id-assets',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post(
    '/companies/:companyId/terminalThemes/:id/assets/replace',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsReplaceParams,
      query: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsReplaceQuery,
      body: CompaniesModel.postCompaniesCompanyIdTerminalThemesIdAssetsReplaceBody,
      response: {
        200: 'ThemeAsset',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        422: t.Void(),
        429: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Terminal themes - company level'],
        summary: 'Replace a theme asset',
        description:
          "Replaces an existing image or video (an 'asset') of a terminal theme owned by the company specified in the path. This endpoint is [rate limited](https://docs.adyen.com/point-of-sale/automating-terminal-management#rate-limits-in-the-live-environment).\\n\\n\"\nAn asset is used for a specific screen type or screen element, and a specific Android \nterminal model. You must specify this using the query parameters `type` and `model`. \nThe asset binary itself is uploaded as multipart/form-data with a single file part \ncalled `file`, which must declare one of the following supported Content-Type values:\n\n- **image/svg+xml**: only for the combination `type` **logo** with `model` **All**.\n- **video/mp4** or **video/quicktime**: for all `model` values except **All**.\n- **image/jpeg** (or **image/jpg**): for all `model` values except **All**.\n- **image/png**: for all `model` values except **All**.\n- **image/gif**: for all `model` values except **SFO1** and **M450**.\nThe maximum size of the asset depends on the terminal model: 100 MB for `model` **SFO1** \nand **M450**, or 10 MB for all other `model` values.\n\nYou can upload an asset using this endpoint if the theme already has an asset with the specified combination of `type` and `model`. If that is not the case, the request fails and you need to use the endpoint `/companies/{companyId}/terminalThemes/{id}/assets` instead.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#manage-api-permissions): \n- Management API - Terminal themes read and write",
        operationId: 'post-companies-companyId-terminalThemes-id-assets-replace',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )

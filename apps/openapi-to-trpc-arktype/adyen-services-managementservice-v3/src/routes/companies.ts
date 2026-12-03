import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdditionalSettingsSchema,
  AddressSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AndroidAppSchema,
  AndroidAppsResponseSchema,
  AndroidCertificatesResponseSchema,
  BillingEntitiesResponseSchema,
  CampaignStatusTransitionSchema,
  CardholderReceiptSchema,
  CertificateSearchResponseSchema,
  ClientCertificateWithChainSchema,
  CompanyApiCredentialSchema,
  CompanySchema,
  CompanyUserSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateCompanyApiCredentialResponseSchema,
  CreateCompanyUserResponseSchema,
  CreateThemeResponseSchema,
  CustomNotificationSchema,
  DccSchema,
  DonationCampaignSchema,
  ExternalTerminalActionSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  InPersonDonationSettingsSchema,
  InPersonDonationSettingsUpdateSchema,
  KioskModeSettingsSchema,
  LinksSchema,
  ListCompanyApiCredentialsResponseSchema,
  ListCompanyResponseSchema,
  ListCompanyUsersResponseSchema,
  ListDonationCampaignsResponseSchema,
  ListExternalTerminalActionsResponseSchema,
  ListMerchantResponseSchema,
  ListNonprofitsResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LogoSchema,
  MotoSchema,
  Name2Schema,
  NameSchema,
  NexoSchema,
  OfflineProcessingSchema,
  OnlineDonationSettingsSchema,
  OnlineDonationSettingsUpdateSchema,
  OpiSchema,
  OrderItemSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PaymentSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  ReprocessAndroidAppResponseSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalModelsResponseSchema,
  TerminalOrderSchema,
  TerminalOrdersResponseSchema,
  TerminalProductsResponseSchema,
  TerminalSettingsSchema,
  TestWebhookResponseSchema,
  ThemeAssetSchema,
  ThemeModeSchema,
  ThemeWithAssetDetailsSchema,
  TimeoutsSchema,
  UpdateThemeResponseSchema,
  UploadAndroidAppResponseSchema,
  UploadAndroidCertificateResponseSchema,
  WebhookSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListCompanyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(type({ companyId: 'string' }))
    .output(CompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidApps: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'packageName?': 'string',
        'versionCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AndroidAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidApps: t.procedure
    .input(type({ companyId: 'string' }))
    .output(UploadAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(type({ companyId: 'string', id: 'string' }))
    .output(AndroidAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(type({ companyId: 'string', id: 'string' }))
    .output(ReprocessAndroidAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'certificateName?': 'string',
      }),
    )
    .output(AndroidCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(type({ companyId: 'string' }))
    .output(UploadAndroidCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListCompanyApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      type({
        companyId: 'string',
        'allowedOrigins?': type('string[]').describe(
          'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
        ),
        'associatedMerchantAccounts?': type('string[]').describe(
          'List of merchant accounts that the API credential has access to.',
        ),
        'description?': type('string').describe('Description of the API credential.'),
        'roles?': type('string[]').describe(
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
        ),
      }),
    )
    .output(CreateCompanyApiCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string' }))
    .output(CompanyApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(
      type({
        companyId: 'string',
        apiCredentialId: 'string',
        'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
        'allowedOrigins?': type('string[]').describe(
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
        ),
        'associatedMerchantAccounts?': type('string[]').describe(
          'List of merchant accounts that the API credential has access to.',
        ),
        'description?': type('string').describe('Description of the API credential.'),
        'roles?': type('string[]').describe(
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
        ),
        'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
      }),
    )
    .output(CompanyApiCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string' }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      type({
        companyId: 'string',
        apiCredentialId: 'string',
        '_links?': LinksSchema.describe('References to resources linked to the allowed origin.'),
        domain: type('string').describe('Domain of the allowed origin.'),
        'id?': type('string').describe('Unique identifier of the allowed origin.'),
      }),
    )
    .output(AllowedOriginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string', originId: 'string' }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string', originId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string' }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(type({ companyId: 'string', apiCredentialId: 'string' }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdBillingEntities: t.procedure
    .input(type({ companyId: 'string', 'name?': 'string' }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdMerchants: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      type({
        companyId: 'string',
        'name?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      type({
        companyId: 'string',
        'address?': AddressSchema.describe('The address details of the shipping location.'),
        'contact?': ContactSchema.describe('The contact details for the shipping location.'),
        'id?': type('string').describe(
          'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
        ),
        'name?': type('string').describe('The unique name of the shipping location.'),
      }),
    )
    .output(ShippingLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActions: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': 'string',
        'type?': 'string',
      }),
    )
    .output(ListExternalTerminalActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActionsActionId: t.procedure
    .input(type({ companyId: 'string', actionId: 'string' }))
    .output(ExternalTerminalActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalLogos: t.procedure
    .input(type({ companyId: 'string', model: 'string' }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalLogos: t.procedure
    .input(
      type({
        companyId: 'string',
        model: 'string',
        'data?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 350000 || ctx.mustBe('at most 350000 characters'),
          )
          .describe(
            'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
          ),
      }),
    )
    .output(LogoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalModels: t.procedure
    .input(type({ companyId: 'string' }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      type({
        companyId: 'string',
        'customerOrderReference?': 'string',
        'status?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(TerminalOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      type({
        companyId: 'string',
        'billingEntityId?': type('string').describe(
          'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
        ),
        'customerOrderReference?': type('string').describe(
          'The merchant-defined purchase order reference.',
        ),
        'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
        'orderType?': type('string').describe('Type of order'),
        'shippingLocationId?': type('string').describe(
          'The identification of the shipping location to use for the order.',
        ),
        'taxId?': type('string').describe('The tax number of the billing entity.'),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(type({ companyId: 'string', orderId: 'string' }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(
      type({
        companyId: 'string',
        orderId: 'string',
        'billingEntityId?': type('string').describe(
          'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
        ),
        'customerOrderReference?': type('string').describe(
          'The merchant-defined purchase order reference.',
        ),
        'items?': type(OrderItemSchema).array().describe('The products included in the order.'),
        'orderType?': type('string').describe('Type of order'),
        'shippingLocationId?': type('string').describe(
          'The identification of the shipping location to use for the order.',
        ),
        'taxId?': type('string').describe('The tax number of the billing entity.'),
      }),
    )
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancel: t.procedure
    .input(type({ companyId: 'string', orderId: 'string' }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalProducts: t.procedure
    .input(
      type({
        companyId: 'string',
        country: 'string',
        'terminalModelId?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(TerminalProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalSettings: t.procedure
    .input(type({ companyId: 'string' }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalSettings: t.procedure
    .input(
      type({
        companyId: 'string',
        'cardholderReceipt?': type(CardholderReceiptSchema)
          .or('null')
          .describe('Settings to define the header of the shopper receipt.'),
        'connectivity?': type(ConnectivitySchema)
          .or('null')
          .describe('Settings for terminal connectivity features.'),
        'dcc?': type(DccSchema)
          .or('null')
          .describe('Settings for Dynamic Currency Conversion (DCC).'),
        'gratuities?': type(type(GratuitySchema).array())
          .or('null')
          .describe(
            'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
          ),
        'hardware?': type(HardwareSchema)
          .or('null')
          .describe('Settings for terminal hardware features.'),
        'homeScreen?': type(HomeScreenSettingsSchema)
          .or('null')
          .describe('Settings for the home screen.'),
        'kioskMode?': type(KioskModeSettingsSchema).or('null').describe('Settings for kiosk mode.'),
        'localization?': type(LocalizationSchema).or('null').describe('Settings for localization.'),
        'moto?': type(MotoSchema)
          .or('null')
          .describe('Settings for Mail Order/Telephone Order transactions.'),
        'nexo?': type(NexoSchema).or('null').describe('Settings for a Terminal API integration.'),
        'offlineProcessing?': type(OfflineProcessingSchema)
          .or('null')
          .describe(
            'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
          ),
        'opi?': type(OpiSchema)
          .or('null')
          .describe('Settings for an Oracle Payment Interface (OPI) integration.'),
        'passcodes?': type(PasscodesSchema)
          .or('null')
          .describe(
            'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
          ),
        'payAtTable?': type(PayAtTableSchema)
          .or('null')
          .describe(
            'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
          ),
        'payment?': type(PaymentSchema).or('null').describe('Settings for payment features.'),
        'receiptOptions?': type(ReceiptOptionsSchema)
          .or('null')
          .describe('Generic receipt settings.'),
        'receiptPrinting?': type(ReceiptPrintingSchema)
          .or('null')
          .describe(
            'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
          ),
        'refunds?': type(RefundsSchema).or('null').describe('Settings for refunds.'),
        'showCalculatedPercentageTippingAmount?': type('boolean | null').describe(
          'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
        ),
        'signature?': type(SignatureSchema)
          .or('null')
          .describe('Settings to skip signature, sign on display, or sign on receipt.'),
        'skipTipConfirmationOnTerminal?': type('boolean | null').describe(
          'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
        ),
        'standalone?': type(StandaloneSchema)
          .or('null')
          .describe(
            'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
          ),
        'storeAndForward?': type(StoreAndForwardSchema)
          .or('null')
          .describe(
            'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
          ),
        'surcharge?': type(SurchargeSchema)
          .or('null')
          .describe(
            'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
          ),
        'tapToPay?': type(TapToPaySchema).or('null').describe('Settings for Tap to Pay.'),
        'terminalInstructions?': type(TerminalInstructionsSchema)
          .or('null')
          .describe('Settings to define the behaviour of the payment terminal.'),
        'timeouts?': type(TimeoutsSchema)
          .or('null')
          .describe(
            'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
          ),
        'wifiProfiles?': type(WifiProfilesSchema)
          .or('null')
          .describe('Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.'),
      }),
    )
    .output(TerminalSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsers: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
      }),
    )
    .output(ListCompanyUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdUsers: t.procedure
    .input(
      type({
        companyId: 'string',
        'accountGroups?': type('string[]').describe(
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
        ),
        'associatedMerchantAccounts?': type('string[]').describe(
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
        ),
        email: type('string').describe('The email address of the user.'),
        'loginMethod?': type('string').describe(
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
        ),
        name: NameSchema.describe("The user's full name.\n\nAllowed length: 1—80 characters."),
        'roles?': type('string[]').describe(
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
        ),
        'timeZoneCode?': type('string').describe(
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
        ),
        username: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          ),
      }),
    )
    .output(CreateCompanyUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsersUserId: t.procedure
    .input(type({ companyId: 'string', userId: 'string' }))
    .output(CompanyUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdUsersUserId: t.procedure
    .input(
      type({
        companyId: 'string',
        userId: 'string',
        'accountGroups?': type('string[]').describe(
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
        ),
        'active?': type('boolean').describe('Indicates whether this user is active.'),
        'associatedMerchantAccounts?': type('string[]').describe(
          'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
        ),
        'email?': type('string').describe('The email address of the user.'),
        'loginMethod?': type('string').describe(
          'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
        ),
        'name?': Name2Schema.describe("The user's full name."),
        'roles?': type('string[]').describe(
          'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
        ),
        'timeZoneCode?': type('string').describe(
          'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
        ),
      }),
    )
    .output(CompanyUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooks: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooks: t.procedure
    .input(
      type({
        companyId: 'string',
        'acceptsExpiredCertificate?': type('boolean').describe(
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
        ),
        'acceptsSelfSignedCertificate?': type('boolean').describe(
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
        ),
        'acceptsUntrustedRootCertificate?': type('boolean').describe(
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
        ),
        active: type('boolean').describe(
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
        ),
        'additionalSettings?': AdditionalSettingsSchema.describe(
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        ),
        communicationFormat: type("'http' | 'json' | 'soap'").describe(
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        ),
        'description?': type('string').describe('Your description for this webhook configuration.'),
        'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        ),
        filterMerchantAccountType: type(
          "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
        ).describe(
          'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
        ),
        filterMerchantAccounts: type('string[]').describe(
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
        ),
        'networkType?': type("'local' | 'public'").describe(
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        ),
        'password?': type('string').describe('Password to access the webhook URL.'),
        'populateSoapActionHeader?': type('boolean').describe(
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
        ),
        type: type('string').describe(
          'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
        ),
        url: type('string').describe(
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Username to access the webhook URL.'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(type({ companyId: 'string', webhookId: 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(type({ companyId: 'string', webhookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(
      type({
        companyId: 'string',
        webhookId: 'string',
        'acceptsExpiredCertificate?': type('boolean').describe(
          'Indicates if expired SSL certificates are accepted. Default value: **false**.',
        ),
        'acceptsSelfSignedCertificate?': type('boolean').describe(
          'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
        ),
        'acceptsUntrustedRootCertificate?': type('boolean').describe(
          'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
        ),
        'active?': type('boolean').describe(
          'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
        ),
        'additionalSettings?': AdditionalSettingsSchema.describe(
          'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
        ),
        'communicationFormat?': type("'http' | 'json' | 'soap'").describe(
          'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
        ),
        'description?': type('string').describe('Your description for this webhook configuration.'),
        'encryptionProtocol?': type("'HTTP' | 'TLSv1.2' | 'TLSv1.3'").describe(
          'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
        ),
        'filterMerchantAccountType?': type(
          "'allAccounts' | 'excludeAccounts' | 'includeAccounts'",
        ).describe(
          'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
        ),
        'filterMerchantAccounts?': type('string[]').describe(
          'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
        ),
        'networkType?': type("'local' | 'public'").describe(
          'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
        ),
        'password?': type('string').describe('Password to access the webhook URL.'),
        'populateSoapActionHeader?': type('boolean').describe(
          'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
        ),
        'url?': type('string').describe(
          'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
        ),
        'username?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Username to access the webhook URL.'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(type({ companyId: 'string', webhookId: 'string' }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdTest: t.procedure
    .input(
      type({
        companyId: 'string',
        webhookId: 'string',
        'merchantIds?': type('string[]').describe(
          'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
        ),
        'notification?': CustomNotificationSchema.describe(
          'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
        ),
        'types?': type('string[]').describe(
          'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
        ),
      }),
    )
    .output(TestWebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagement: t.procedure
    .input(
      type({
        companyId: 'string',
        'accountHolderIds?': type('string[]').describe(
          'The unique identifiers of the account holders associated with the donation campaign.',
        ),
        'inPerson?': InPersonDonationSettingsSchema.describe(
          'The settings for in-person donations collected as part of the campaign.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the donation campaign.'),
        nonprofitCauseId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The unique identifier of the nonprofit cause that the campaign supports.'),
        'online?': OnlineDonationSettingsSchema.describe(
          'The settings for online donations collected as part of the campaign.',
        ),
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId: t.procedure
    .input(
      type({
        companyId: 'string',
        accountHolderId: 'string',
        'status?': 'string',
        'pageNumber?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListDonationCampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(type({ companyId: 'string', donationCampaignId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(
      type({
        companyId: 'string',
        donationCampaignId: 'string',
        'accountHolderIds?': type('string[] | null').describe(
          'The unique identifiers of the account holders associated with the donation campaign.',
        ),
        'inPerson?': type(InPersonDonationSettingsUpdateSchema)
          .or('null')
          .describe('The settings for in-person donations collected as part of the campaign.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The name of the donation campaign.'),
        'online?': type(OnlineDonationSettingsUpdateSchema)
          .or('null')
          .describe('The settings for online donations collected as part of the campaign.'),
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus: t.procedure
    .input(
      type({
        companyId: 'string',
        donationCampaignId: 'string',
        status: CampaignStatusTransitionSchema,
      }),
    )
    .output(DonationCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      type({
        companyId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The unique identifier of the company account.'),
      }),
    )
    .output(CertificateSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      type({
        companyId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The unique identifier of the company account.'),
        apiCredential: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
          ),
        certificateSigningRequest: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
          ),
      }),
    )
    .output(ClientCertificateWithChainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNonprofits: t.procedure
    .input(
      type({
        companyId: 'string',
        'searchTerm?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'pageNumber?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'goal?': 'string[]',
        accountHolderIds: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'The unique identifiers of the account holders to be included in a donation campaign.',
          ),
      }),
    )
    .output(ListNonprofitsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      type({
        companyId: 'string',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10000',
        'search?': 'string',
      }),
    )
    .output(ListThemesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      type({
        companyId: 'string',
        mode: ThemeModeSchema.describe(
          'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          ),
      }),
    )
    .output(CreateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesUnapply: t.procedure
    .input(type({ companyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(type({ companyId: 'string', id: 'string' }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(type({ companyId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(
      type({
        companyId: 'string',
        id: 'string',
        'mode?': type("'dark' | 'light'").describe(
          'The terminal display mode. Possible values: **dark**, **light**.',
        ),
        'name?': type('string | null').describe(
          'The name of the theme. Must be unique per account within the same company context.',
        ),
      }),
    )
    .output(UpdateThemeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdApply: t.procedure
    .input(type({ companyId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
    .input(
      type({
        companyId: 'string',
        id: 'string',
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    )
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
    .input(
      type({
        companyId: 'string',
        id: 'string',
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplace: t.procedure
    .input(
      type({
        companyId: 'string',
        id: 'string',
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    )
    .output(ThemeAssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

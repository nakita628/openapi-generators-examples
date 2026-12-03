import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCompanyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          packageName: Schema.optionalKey(Schema.String),
          versionCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AndroidAppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidApps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UploadAndroidAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AndroidAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdAndroidAppsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ReprocessAndroidAppResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          certificateName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AndroidCertificatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdAndroidCertificates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UploadAndroidCertificateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCompanyApiCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          allowedOrigins: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
            }),
          ),
          associatedMerchantAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of merchant accounts that the API credential has access to.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the API credential.' }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCompanyApiCredentialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyApiCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdApiCredentialsApiCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if the API credential is enabled.' }),
          ),
          allowedOrigins: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
            }),
          ),
          associatedMerchantAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of merchant accounts that the API credential has access to.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the API credential.' }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
            }),
          ),
          subjectDN: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The subject DN of the certificate issued by Adyen.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyApiCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedOriginsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          _links: Schema.optionalKey(
            LinksSchema.annotate({
              description: 'References to resources linked to the allowed origin.',
            }),
          ),
          domain: Schema.String.annotate({
            description: 'Domain of the allowed origin.',
            jsonSchemaExamples: ['https://adyen.com'],
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the allowed origin.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedOriginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedOriginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdBillingEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingEntitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdMerchants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMerchantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdShippingLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          address: Schema.optionalKey(
            AddressSchema.annotate({
              description: 'The address details of the shipping location.',
            }),
          ),
          contact: Schema.optionalKey(
            ContactSchema.annotate({
              description: 'The contact details for the shipping location.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the shipping location, for use as `shippingLocationId` when creating an order.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique name of the shipping location.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShippingLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          status: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListExternalTerminalActionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalActionsActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, actionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalTerminalActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, model: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          model: Schema.String,
          data: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 350000, {
                expected: 'a string of at most 350000 characters',
              }),
            ).annotate({
              description:
                'The image file, converted to a Base64-encoded string, of the logo to be shown on the terminal.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          customerOrderReference: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          billingEntityId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
            }),
          ),
          customerOrderReference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The merchant-defined purchase order reference.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(OrderItemSchema).annotate({
              description: 'The products included in the order.',
            }),
          ),
          orderType: Schema.optionalKey(Schema.String.annotate({ description: 'Type of order' })),
          shippingLocationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identification of the shipping location to use for the order.',
            }),
          ),
          taxId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax number of the billing entity.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          orderId: Schema.String,
          billingEntityId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identification of the billing entity to use for the order. \n\n > When ordering products in Brazil, you do not need to include the `billingEntityId` in the request.',
            }),
          ),
          customerOrderReference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The merchant-defined purchase order reference.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(OrderItemSchema).annotate({
              description: 'The products included in the order.',
            }),
          ),
          orderType: Schema.optionalKey(Schema.String.annotate({ description: 'Type of order' })),
          shippingLocationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The identification of the shipping location to use for the order.',
            }),
          ),
          taxId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The tax number of the billing entity.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          country: Schema.String,
          terminalModelId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          cardholderReceipt: Schema.optionalKey(
            Schema.NullOr(CardholderReceiptSchema).annotate({
              description: 'Settings to define the header of the shopper receipt.',
            }),
          ),
          connectivity: Schema.optionalKey(
            Schema.NullOr(ConnectivitySchema).annotate({
              description: 'Settings for terminal connectivity features.',
            }),
          ),
          dcc: Schema.optionalKey(
            Schema.NullOr(DccSchema).annotate({
              description: 'Settings for Dynamic Currency Conversion (DCC).',
            }),
          ),
          gratuities: Schema.optionalKey(
            Schema.NullOr(Schema.Array(GratuitySchema)).annotate({
              description:
                'Settings for tipping with or without predefined options to choose from. The maximum number of predefined options is four, or three plus the option to enter a custom tip.',
            }),
          ),
          hardware: Schema.optionalKey(
            Schema.NullOr(HardwareSchema).annotate({
              description: 'Settings for terminal hardware features.',
            }),
          ),
          homeScreen: Schema.optionalKey(
            Schema.NullOr(HomeScreenSettingsSchema).annotate({
              description: 'Settings for the home screen.',
            }),
          ),
          kioskMode: Schema.optionalKey(
            Schema.NullOr(KioskModeSettingsSchema).annotate({
              description: 'Settings for kiosk mode.',
            }),
          ),
          localization: Schema.optionalKey(
            Schema.NullOr(LocalizationSchema).annotate({
              description: 'Settings for localization.',
            }),
          ),
          moto: Schema.optionalKey(
            Schema.NullOr(MotoSchema).annotate({
              description: 'Settings for Mail Order/Telephone Order transactions.',
            }),
          ),
          nexo: Schema.optionalKey(
            Schema.NullOr(NexoSchema).annotate({
              description: 'Settings for a Terminal API integration.',
            }),
          ),
          offlineProcessing: Schema.optionalKey(
            Schema.NullOr(OfflineProcessingSchema).annotate({
              description:
                'Settings for EMV [offline payment](https://docs.adyen.com/point-of-sale/offline-payments) features.',
            }),
          ),
          opi: Schema.optionalKey(
            Schema.NullOr(OpiSchema).annotate({
              description: 'Settings for an Oracle Payment Interface (OPI) integration.',
            }),
          ),
          passcodes: Schema.optionalKey(
            Schema.NullOr(PasscodesSchema).annotate({
              description:
                'Settings for [passcodes](https://docs.adyen.com/point-of-sale/managing-terminals/menu-access?tab=manage_passcodes_with_an_api_call_2#manage-passcodes) features.',
            }),
          ),
          payAtTable: Schema.optionalKey(
            Schema.NullOr(PayAtTableSchema).annotate({
              description:
                'Settings for [Pay-at-table](https://docs.adyen.com/point-of-sale/pay-at-x) features.',
            }),
          ),
          payment: Schema.optionalKey(
            Schema.NullOr(PaymentSchema).annotate({
              description: 'Settings for payment features.',
            }),
          ),
          receiptOptions: Schema.optionalKey(
            Schema.NullOr(ReceiptOptionsSchema).annotate({
              description: 'Generic receipt settings.',
            }),
          ),
          receiptPrinting: Schema.optionalKey(
            Schema.NullOr(ReceiptPrintingSchema).annotate({
              description:
                'Transaction outcomes that you want the terminal to print a merchant receipt or a shopper receipt for.',
            }),
          ),
          refunds: Schema.optionalKey(
            Schema.NullOr(RefundsSchema).annotate({ description: 'Settings for refunds.' }),
          ),
          showCalculatedPercentageTippingAmount: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Show the tipping amount calculated from the percentage next to each tipping percentage option on the terminal screen, for example `10 % | 10 EUR` for a 100 EUR payment.',
            }),
          ),
          signature: Schema.optionalKey(
            Schema.NullOr(SignatureSchema).annotate({
              description: 'Settings to skip signature, sign on display, or sign on receipt.',
            }),
          ),
          skipTipConfirmationOnTerminal: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Skip the tip confirmation step of the Adyen payment app on the terminal. Set to **true** only if your own app that handles tipping is installed on the same terminal. If your app is not installed on the terminal, set to **false**.',
            }),
          ),
          standalone: Schema.optionalKey(
            Schema.NullOr(StandaloneSchema).annotate({
              description:
                'Settings for [standalone](https://docs.adyen.com/point-of-sale/standalone/standalone-build/set-up-standalone#set-up-standalone-using-an-api-call) features.',
            }),
          ),
          storeAndForward: Schema.optionalKey(
            Schema.NullOr(StoreAndForwardSchema).annotate({
              description:
                'Settings for store-and-forward offline payments. The `maxAmount`, `maxPayments`, and `supportedCardTypes` parameters must be configured, either in the request or inherited from a higher level in your account structure.',
            }),
          ),
          surcharge: Schema.optionalKey(
            Schema.NullOr(SurchargeSchema).annotate({
              description:
                'Settings for payment [surcharge](https://docs.adyen.com/point-of-sale/surcharge) features.',
            }),
          ),
          tapToPay: Schema.optionalKey(
            Schema.NullOr(TapToPaySchema).annotate({ description: 'Settings for Tap to Pay.' }),
          ),
          terminalInstructions: Schema.optionalKey(
            Schema.NullOr(TerminalInstructionsSchema).annotate({
              description: 'Settings to define the behaviour of the payment terminal.',
            }),
          ),
          timeouts: Schema.optionalKey(
            Schema.NullOr(TimeoutsSchema).annotate({
              description:
                'Settings for device [time-outs](https://docs.adyen.com/point-of-sale/pos-timeouts#device-time-out).',
            }),
          ),
          wifiProfiles: Schema.optionalKey(
            Schema.NullOr(WifiProfilesSchema).annotate({
              description: 'Remote Wi-Fi profiles for WPA and WPA2 PSK and EAP Wi-Fi networks.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCompanyUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          accountGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
            }),
          ),
          associatedMerchantAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) associated with this user.',
            }),
          ),
          email: Schema.String.annotate({ description: 'The email address of the user.' }),
          loginMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
            }),
          ),
          name: NameSchema.annotate({
            description: "The user's full name.\n\nAllowed length: 1—80 characters.",
          }),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
            }),
          ),
          timeZoneCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
            }),
          ),
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "The user's email address that will be their username. Must be the same as the one in the `email` field.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCompanyUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, userId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(CompanyUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          userId: Schema.String,
          accountGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether this user is active.' }),
          ),
          associatedMerchantAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [merchant accounts](https://docs.adyen.com/account/account-structure#merchant-accounts) to associate the user with.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: 'The email address of the user.' }),
          ),
          loginMethod: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The requested login method for the user. To use SSO, you must already have SSO configured with Adyen before creating the user.\n\nPossible values: **Email** or **SSO** ',
            }),
          ),
          name: Schema.optionalKey(Name2Schema.annotate({ description: "The user's full name." })),
          roles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [roles](https://docs.adyen.com/account/user-roles) for this user.',
            }),
          ),
          timeZoneCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the time zone of the user. For example, **Europe/Amsterdam**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          acceptsExpiredCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if expired SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          acceptsSelfSignedCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          acceptsUntrustedRootCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          active: Schema.Boolean.annotate({
            description:
              'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
          }),
          additionalSettings: Schema.optionalKey(
            AdditionalSettingsSchema.annotate({
              description:
                'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            }),
          ),
          communicationFormat: Schema.Literals(['http', 'json', 'soap']).annotate({
            description:
              'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
            jsonSchemaExamples: ['soap'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your description for this webhook configuration.',
            }),
          ),
          encryptionProtocol: Schema.optionalKey(
            Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
              description:
                'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
              jsonSchemaExamples: ['TLSv1.2'],
            }),
          ),
          filterMerchantAccountType: Schema.Literals([
            'allAccounts',
            'excludeAccounts',
            'includeAccounts',
          ]).annotate({
            description:
              'Shows how merchant accounts are filtered when configuring the webhook. \n\nPossible values:\n*  **allAccounts** : Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.\n*  **includeAccounts** : The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n*  **excludeAccounts** : The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n\n',
          }),
          filterMerchantAccounts: Schema.Array(Schema.String).annotate({
            description:
              'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
          }),
          networkType: Schema.optionalKey(
            Schema.Literals(['local', 'public']).annotate({
              description:
                'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
          ),
          populateSoapActionHeader: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
            }),
          ),
          type: Schema.String.annotate({
            description:
              'The type of webhook that is being created. Possible values are:\n\n- **standard**\n- **account-settings-notification**\n- **banktransfer-notification**\n- **boletobancario-notification**\n- **directdebit-notification**\n- **ach-notification-of-change-notification**\n- **direct-debit-notice-of-change-notification**\n- **pending-notification**\n- **ideal-notification**\n- **ideal-pending-notification**\n- **report-notification**\n- **rreq-notification**\n- **terminal-settings**\n- **terminal-boarding**\n\nFind out more about [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes) and [other types of webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#other-webhooks).',
          }),
          url: Schema.String.annotate({
            description:
              'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
            jsonSchemaExamples: ['http://www.adyen.com'],
          }),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Username to access the webhook URL.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          webhookId: Schema.String,
          acceptsExpiredCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if expired SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          acceptsSelfSignedCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if self-signed SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          acceptsUntrustedRootCertificate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if untrusted SSL certificates are accepted. Default value: **false**.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the webhook configuration is active. The field must be **true** for us to send webhooks about events related an account.',
            }),
          ),
          additionalSettings: Schema.optionalKey(
            AdditionalSettingsSchema.annotate({
              description:
                'Additional shopper and transaction information to be included in your [standard webhooks](https://docs.adyen.com/development-resources/webhooks/webhook-types/#event-codes). Find out more about the available [additional settings](https://docs.adyen.com/development-resources/webhooks/additional-settings).',
            }),
          ),
          communicationFormat: Schema.optionalKey(
            Schema.Literals(['http', 'json', 'soap']).annotate({
              description:
                'Format or protocol for receiving webhooks. Possible values:\n* **soap**\n* **http**\n* **json** ',
              jsonSchemaExamples: ['soap'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your description for this webhook configuration.',
            }),
          ),
          encryptionProtocol: Schema.optionalKey(
            Schema.Literals(['HTTP', 'TLSv1.2', 'TLSv1.3']).annotate({
              description:
                'SSL version to access the public webhook URL specified in the `url` field. Possible values:\n* **TLSv1.3**\n* **TLSv1.2**\n* **HTTP** - Only allowed on Test environment.\n\nIf not specified, the webhook will use `sslVersion`: **TLSv1.2**.',
              jsonSchemaExamples: ['TLSv1.2'],
            }),
          ),
          filterMerchantAccountType: Schema.optionalKey(
            Schema.Literals(['allAccounts', 'excludeAccounts', 'includeAccounts']).annotate({
              description:
                'Shows how merchant accounts are filtered when configuring the webhook. Possible values:\n* **includeAccounts**: The webhook is configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **excludeAccounts**: The webhook is not configured for the merchant accounts listed in `filterMerchantAccounts`.\n* **allAccounts**: Includes all merchant accounts, and does not require specifying `filterMerchantAccounts`.',
            }),
          ),
          filterMerchantAccounts: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of merchant account names that are included or excluded from receiving the webhook. Inclusion or exclusion is based on the value defined for `filterMerchantAccountType`.\n\nRequired if `filterMerchantAccountType` is either:\n* **includeAccounts**\n* **excludeAccounts**\n\nNot needed for `filterMerchantAccountType`: **allAccounts**.',
            }),
          ),
          networkType: Schema.optionalKey(
            Schema.Literals(['local', 'public']).annotate({
              description:
                'Network type for Terminal API notification webhooks. Possible values:\n* **public**\n* **local**\n\nDefault Value: **public**.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password to access the webhook URL.' }),
          ),
          populateSoapActionHeader: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if the SOAP action header needs to be populated. Default value: **false**.\n\nOnly applies if `communicationFormat`: **soap**.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Public URL where webhooks will be sent, for example **https://www.domain.com/webhook-endpoint**.',
              jsonSchemaExamples: ['http://www.adyen.com'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Username to access the webhook URL.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateHmacKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdWebhooksWebhookIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          webhookId: Schema.String,
          merchantIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of `merchantId` values for which test webhooks will be sent. The list can have a maximum of 20 `merchantId` values.\n\nIf not specified, we send sample notifications to all the merchant accounts that the webhook is configured for. If this is more than 20 merchant accounts, use this list to specify a subset of the merchant accounts for which to send test notifications.',
            }),
          ),
          notification: Schema.optionalKey(
            CustomNotificationSchema.annotate({
              description:
                'Custom test notification object. Required when the [`types`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_types) list contains **CUSTOM**.',
            }),
          ),
          types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of event codes for which to send test notifications. Only the webhook types below are supported. \n\nPossible values if webhook `type`: **standard**:\n\n* **AUTHORISATION**\n* **CHARGEBACK_REVERSED**\n* **ORDER_CLOSED**\n* **ORDER_OPENED**\n* **PAIDOUT_REVERSED**\n* **PAYOUT_THIRDPARTY**\n* **REFUNDED_REVERSED**\n* **REFUND_WITH_DATA**\n* **REPORT_AVAILABLE**\n* **CUSTOM** - set your custom notification fields in the [`notification`](https://docs.adyen.com/api-explorer/#/ManagementService/v1/post/companies/{companyId}/webhooks/{webhookId}/test__reqParam_notification) object.\n\nPossible values if webhook `type`: **banktransfer-notification**:\n\n* **PENDING**\n\nPossible values if webhook `type`: **report-notification**:\n\n* **REPORT_AVAILABLE**\n\nPossible values if webhook `type`: **ideal-notification**:\n\n* **AUTHORISATION**\n\nPossible values if webhook `type`: **pending-notification**:\n\n* **PENDING**\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestWebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          accountHolderIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The unique identifiers of the account holders associated with the donation campaign.',
            }),
          ),
          inPerson: Schema.optionalKey(
            InPersonDonationSettingsSchema.annotate({
              description:
                'The settings for in-person donations collected as part of the campaign.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The name of the donation campaign.' }),
          nonprofitCauseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The unique identifier of the nonprofit cause that the campaign supports.',
          }),
          online: Schema.optionalKey(
            OnlineDonationSettingsSchema.annotate({
              description: 'The settings for online donations collected as part of the campaign.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DonationCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          accountHolderId: Schema.String,
          status: Schema.optionalKey(Schema.String),
          pageNumber: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDonationCampaignsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ companyId: Schema.String, donationCampaignId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdCampaignManagementDonationCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          donationCampaignId: Schema.String,
          accountHolderIds: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'The unique identifiers of the account holders associated with the donation campaign.',
            }),
          ),
          inPerson: Schema.optionalKey(
            Schema.Union([InPersonDonationSettingsUpdateSchema, Schema.Null]).annotate({
              description:
                'The settings for in-person donations collected as part of the campaign.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The name of the donation campaign.' }),
          ),
          online: Schema.optionalKey(
            Schema.Union([OnlineDonationSettingsUpdateSchema, Schema.Null]).annotate({
              description: 'The settings for online donations collected as part of the campaign.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DonationCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          donationCampaignId: Schema.String,
          status: CampaignStatusTransitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DonationCampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The unique identifier of the company account.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdClientCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The unique identifier of the company account.' }),
          apiCredential: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              "The API Credential that you want to use this certificate with, in the format 'ws_*@Company.*'.\nNOTE: You must assign the DN on that specified API credential with the one from the generated client certificate. Accomplish this either through the Customer Area API Credential page or the PATCH endpoint for apiCredentials\n",
          }),
          certificateSigningRequest: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Certificate signing request. Must be a Base64-encoded DER string. Only the public key is enrolled; see the enroll operation for subject handling.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientCertificateWithChainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNonprofits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          searchTerm: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          goal: Schema.optionalKey(Schema.Array(Schema.String)),
          accountHolderIds: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'The unique identifiers of the account holders to be included in a donation campaign.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNonprofitsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          pageSize: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListThemesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          mode: ThemeModeSchema.annotate({
            description:
              'The terminal display mode. Possible values: **dark** for a dark screen background, or **light** for a light screen background.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'The name of the theme. Must be unique within the account specified in the path. Maximum 255 characters.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesUnapply: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ThemeWithAssetDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompaniesCompanyIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          id: Schema.String,
          mode: Schema.optionalKey(
            Schema.Literals(['dark', 'light']).annotate({
              description: 'The terminal display mode. Possible values: **dark**, **light**.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the theme. Must be unique per account within the same company context.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateThemeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ companyId: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          id: Schema.String,
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeAssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyIdTerminalThemesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          id: Schema.String,
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdTerminalThemesIdAssetsReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.String,
          id: Schema.String,
          type: Schema.Literals([
            'logo',
            'homeScreen',
            'idleScreen',
            'afterPaymentScreen',
            'shopperEngagementScreen',
          ]),
          model: Schema.Literals([
            'All',
            'SFO1',
            'M450',
            'S1F2',
            'S1E2L',
            'S1F2L',
            'S1F4Pro',
            'S1E4Pro',
            'S1U2',
            'S1U2M4',
            'LDN1',
            'AMS1',
            'P630',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeAssetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

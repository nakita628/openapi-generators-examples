import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CardholderReceiptSchema,
  ConnectivitySchema,
  DccSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  KioskModeSettingsSchema,
  ListStoresResponseSchema,
  LocalizationSchema,
  LogoSchema,
  MotoSchema,
  NexoSchema,
  OfflineProcessingSchema,
  OpiSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PaymentSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  StoreCreationWithMerchantCodeRequestSchema,
  StoreSchema,
  StoreSplitConfigurationSchema,
  SubMerchantDataSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalSettingsSchema,
  TimeoutsSchema,
  UpdatableAddressSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const storesRouter = t.router({
  getStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          reference: Schema.optionalKey(Schema.String),
          merchantId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStoresResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStores: t.procedure
    .input(Schema.toStandardSchemaV1(StoreCreationWithMerchantCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(StoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(StoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String,
          address: Schema.optionalKey(
            UpdatableAddressSchema.annotate({
              description:
                'The address of the store. It is not possible to update the country of the store.',
            }),
          ),
          businessLineIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the store.' }),
          ),
          externalReferenceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
            }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
            }),
          ),
          splitConfiguration: Schema.optionalKey(
            StoreSplitConfigurationSchema.annotate({
              description:
                'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'closed', 'inactive']).annotate({
              description:
                "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
            }),
          ),
          subMerchantData: Schema.optionalKey(
            SubMerchantDataSchema.annotate({
              description:
                'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String, model: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String,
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
  getStoresStoreIdTerminalSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeId: Schema.String,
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
  postStoresStoreIdTerminalThemesUnapply: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoresStoreIdTerminalThemesIdApply: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.String, id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

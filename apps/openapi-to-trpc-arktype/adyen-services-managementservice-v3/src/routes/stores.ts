import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference?': 'string',
        'merchantId?': 'string',
      }),
    )
    .output(ListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStores: t.procedure
    .input(StoreCreationWithMerchantCodeRequestSchema)
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreId: t.procedure
    .input(type({ storeId: 'string' }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreId: t.procedure
    .input(
      type({
        storeId: 'string',
        'address?': UpdatableAddressSchema.describe(
          'The address of the store. It is not possible to update the country of the store.',
        ),
        'businessLineIds?': type('string[]').describe(
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__resParam_id) that the store is associated with.',
        ),
        'description?': type('string').describe('The description of the store.'),
        'externalReferenceId?': type('string').describe(
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
        ),
        'phoneNumber?': type('string').describe(
          'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
        ),
        'splitConfiguration?': StoreSplitConfigurationSchema.describe(
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
        ),
        'status?': type("'active' | 'closed' | 'inactive'").describe(
          "The status of the store. Possible values are:\n\n- **active**: This value is assigned automatically when a store is created. \n- **inactive**: The maximum [transaction limits and number of Store-and-Forward transactions](https://docs.adyen.com/point-of-sale/determine-account-structure/configure-features#payment-features) for the store are set to 0. This blocks new transactions, but captures are still possible.\n- **closed**: The terminals of the store are reassigned to the merchant inventory, so they can't process payments.\n\nYou can change the status from **active** to **inactive**, and from **inactive** to **active** or **closed**. \nOnce **closed**, a store can't be reopened.",
        ),
        'subMerchantData?': SubMerchantDataSchema.describe(
          'The sub-merchant data relevant for registered payment facilitators transacting on standalone terminals.',
        ),
      }),
    )
    .output(StoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoresStoreIdTerminalLogos: t.procedure
    .input(type({ storeId: 'string', model: 'string' }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalLogos: t.procedure
    .input(
      type({
        storeId: 'string',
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
  getStoresStoreIdTerminalSettings: t.procedure
    .input(type({ storeId: 'string' }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStoresStoreIdTerminalSettings: t.procedure
    .input(
      type({
        storeId: 'string',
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
  postStoresStoreIdTerminalThemesUnapply: t.procedure
    .input(type({ storeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStoresStoreIdTerminalThemesIdApply: t.procedure
    .input(type({ storeId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

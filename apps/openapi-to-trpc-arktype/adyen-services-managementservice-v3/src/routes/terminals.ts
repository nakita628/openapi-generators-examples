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
  ListTerminalsResponseSchema,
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
  ScheduleTerminalActionsRequestSchema,
  ScheduleTerminalActionsResponseSchema,
  SignatureSchema,
  StandaloneSchema,
  StoreAndForwardSchema,
  SurchargeSchema,
  TapToPaySchema,
  TerminalInstructionsSchema,
  TerminalSettingsSchema,
  TimeoutsSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const terminalsRouter = t.router({
  getTerminals: t.procedure
    .input(
      type({
        'searchQuery?': 'string',
        'otpQuery?': 'string',
        'countries?': 'string',
        'merchantIds?': 'string',
        'storeIds?': 'string',
        'brandModels?': 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListTerminalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsScheduleActions: t.procedure
    .input(ScheduleTerminalActionsRequestSchema)
    .output(ScheduleTerminalActionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdReassign: t.procedure
    .input(
      type({
        terminalId: 'string',
        'companyId?': type('string').describe(
          'The unique identifier of the company account to which the terminal is reassigned.',
        ),
        'inventory?': type('boolean').describe(
          'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
        ),
        'merchantId?': type('string').describe(
          'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
        ),
        'storeId?': type('string').describe(
          'The unique identifier of the store to which the terminal is reassigned.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTerminalsTerminalIdTerminalLogos: t.procedure
    .input(type({ terminalId: 'string' }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalLogos: t.procedure
    .input(
      type({
        terminalId: 'string',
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
  getTerminalsTerminalIdTerminalSettings: t.procedure
    .input(type({ terminalId: 'string' }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalSettings: t.procedure
    .input(
      type({
        terminalId: 'string',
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
  postTerminalsTerminalIdTerminalThemesUnapply: t.procedure
    .input(type({ terminalId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdTerminalThemesIdApply: t.procedure
    .input(type({ terminalId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

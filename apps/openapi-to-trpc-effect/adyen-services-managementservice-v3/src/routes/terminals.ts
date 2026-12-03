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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchQuery: Schema.optionalKey(Schema.String),
          otpQuery: Schema.optionalKey(Schema.String),
          countries: Schema.optionalKey(Schema.String),
          merchantIds: Schema.optionalKey(Schema.String),
          storeIds: Schema.optionalKey(Schema.String),
          brandModels: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTerminalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsScheduleActions: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleTerminalActionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleTerminalActionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdReassign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminalId: Schema.String,
          companyId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the company account to which the terminal is reassigned.',
            }),
          ),
          inventory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Must be specified when reassigning terminals to a merchant account:\n\n- If set to **true**, reassigns terminals to the inventory of the merchant account and the terminals cannot process transactions.\n\n- If set to **false**, reassigns terminals directly to the merchant account and the terminals can process transactions.',
            }),
          ),
          merchantId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the merchant account to which the terminal is reassigned. When reassigning terminals to a merchant account, you must specify the `inventory` field.',
            }),
          ),
          storeId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the store to which the terminal is reassigned.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTerminalsTerminalIdTerminalLogos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminalId: Schema.String,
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
  getTerminalsTerminalIdTerminalSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTerminalsTerminalIdTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terminalId: Schema.String,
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
  postTerminalsTerminalIdTerminalThemesUnapply: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTerminalsTerminalIdTerminalThemesIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ terminalId: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

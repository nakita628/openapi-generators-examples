import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccelInfoSchema,
  AccelUpdateInfoSchema,
  AdditionalCommissionSchema,
  AdditionalSettingsSchema,
  AddressSchema,
  AffirmInfoSchema,
  AffirmUpdateInfoSchema,
  AfterpayTouchInfoSchema,
  AlipayPlusInfoSchema,
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  AmexInfoSchema,
  AncvInfoSchema,
  ApiCredentialSchema,
  ApplePayInfoSchema,
  ApplePayResponseInfoSchema,
  BcmcInfoSchema,
  BcmcUpdateInfoSchema,
  BillingEntitiesResponseSchema,
  BoncardInfoSchema,
  BoncardUpdateInfoSchema,
  CardholderReceiptSchema,
  CarnetInfoSchema,
  CartesBancairesInfoSchema,
  CartesBancairesUpdateInfoSchema,
  CashAppUpdateInfoSchema,
  ClearpayInfoSchema,
  CommissionSchema,
  ConnectivitySchema,
  ContactSchema,
  CreateApiCredentialResponseSchema,
  CreateMerchantRequestSchema,
  CreateMerchantResponseSchema,
  CreateThemeResponseSchema,
  CreateUserResponseSchema,
  CustomNotificationSchema,
  DccSchema,
  DinersInfoSchema,
  EbtInfoSchema,
  EbtUpdateInfoSchema,
  GenerateApiKeyResponseSchema,
  GenerateClientKeyResponseSchema,
  GenerateHmacKeyResponseSchema,
  GenericPmWithTdiInfoSchema,
  GenericPmWithTdiUpdateInfoSchema,
  GivexInfoSchema,
  GooglePayInfoSchema,
  GratuitySchema,
  HardwareSchema,
  HomeScreenSettingsSchema,
  JCBInfoSchema,
  KioskModeSettingsSchema,
  KlarnaInfoSchema,
  LinksSchema,
  ListMerchantApiCredentialsResponseSchema,
  ListMerchantResponseSchema,
  ListMerchantUsersResponseSchema,
  ListStoresResponseSchema,
  ListThemesResponseSchema,
  ListWebhooksResponseSchema,
  LocalizationSchema,
  LocalizedInformationSchema,
  LogoSchema,
  MealVoucherFRInfoSchema,
  MerchantSchema,
  MotoSchema,
  Name2Schema,
  NameSchema,
  NexoSchema,
  NyceInfoSchema,
  NyceUpdateInfoSchema,
  OfflineProcessingSchema,
  OpiSchema,
  OrderItemSchema,
  PasscodesSchema,
  PayAtTableSchema,
  PayByBankPlaidInfoSchema,
  PayByBankPlaidUpdateInfoSchema,
  PayMeInfoSchema,
  PayPalInfoSchema,
  PayToInfoSchema,
  PaymentMethodResponseSchema,
  PaymentMethodSchema,
  PaymentSchema,
  PayoutSettingsResponseSchema,
  PayoutSettingsSchema,
  PixInfoSchema,
  PulseInfoSchema,
  PulseUpdateInfoSchema,
  ReceiptOptionsSchema,
  ReceiptPrintingSchema,
  RefundsSchema,
  RequestActivationResponseSchema,
  SepaDirectDebitInfoSchema,
  SepaDirectDebitUpdateInfoSchema,
  ShippingLocationSchema,
  ShippingLocationsResponseSchema,
  SignatureSchema,
  SodexoInfoSchema,
  SofortInfoSchema,
  SplitConfigurationListSchema,
  SplitConfigurationLogicSchema,
  SplitConfigurationRuleSchema,
  SplitConfigurationSchema,
  SplitDccSchema,
  StandaloneSchema,
  StarInfoSchema,
  StarUpdateInfoSchema,
  StoreAndForwardSchema,
  StoreLocationSchema,
  StoreSchema,
  StoreSplitConfigurationSchema,
  SubMerchantDataSchema,
  SurchargeSchema,
  SvsInfoSchema,
  SwishInfoSchema,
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
  TicketInfoSchema,
  TimeoutsSchema,
  TwintInfoSchema,
  UpdatableAddressSchema,
  UpdateThemeResponseSchema,
  UserSchema,
  ValuelinkInfoSchema,
  VippsInfoSchema,
  WeChatPayInfoSchema,
  WeChatPayPosInfoSchema,
  WebhookSchema,
  WifiProfilesSchema,
} from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMerchantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchants: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMerchantRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMerchantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MerchantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(RequestActivationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMerchantApiCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          allowedOrigins: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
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
    .output(Schema.toStandardSchemaV1(CreateApiCredentialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
    .output(Schema.toStandardSchemaV1(ApiCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedOriginsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllowedOriginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          apiCredentialId: Schema.String,
          originId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, apiCredentialId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateClientKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdBillingEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingEntitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          storeId: Schema.optionalKey(Schema.String),
          businessLineId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          accel: Schema.optionalKey(
            AccelInfoSchema.annotate({ description: 'Details to provide if `type` is **accel**.' }),
          ),
          affirm: Schema.optionalKey(
            AffirmInfoSchema.annotate({
              description: 'Details to provide if `type` is **affirm**.',
            }),
          ),
          afterpayTouch: Schema.optionalKey(
            AfterpayTouchInfoSchema.annotate({
              description: 'Details to provide if `type` is **afterpaytouch**.',
            }),
          ),
          alipayPlus: Schema.optionalKey(
            AlipayPlusInfoSchema.annotate({
              description: 'Details to provide if `type` is **alipay_plus**.',
            }),
          ),
          amex: Schema.optionalKey(
            AmexInfoSchema.annotate({
              description:
                'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
            }),
          ),
          ancv: Schema.optionalKey(
            AncvInfoSchema.annotate({ description: 'Details to provide if `type` is **ancv**.' }),
          ),
          applePay: Schema.optionalKey(
            ApplePayInfoSchema.annotate({
              description: 'Details to provide if `type` is **applepay**.',
            }),
          ),
          bcmc: Schema.optionalKey(
            BcmcInfoSchema.annotate({
              description: 'Details to provide if `type` is **bcmc** (Bancontact).',
            }),
          ),
          boncard: Schema.optionalKey(
            BoncardInfoSchema.annotate({
              description: 'Details to provide if `type` is **boncard**.',
            }),
          ),
          businessLineId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
            }),
          ),
          carnet: Schema.optionalKey(
            CarnetInfoSchema.annotate({
              description: 'Details to provide if `type` is **carnet**.',
            }),
          ),
          cartesBancaires: Schema.optionalKey(
            CartesBancairesInfoSchema.annotate({
              description: 'Details to provide if `type` is **cartebancaire**.',
            }),
          ),
          clearpay: Schema.optionalKey(
            ClearpayInfoSchema.annotate({
              description: 'Details to provide if `type` is **clearpay**.',
            }),
          ),
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
            }),
          ),
          cup: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **cup** (China Union Pay).',
            }),
          ),
          currencies: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
            }),
          ),
          customRoutingFlags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of custom routing flags to route payment to the intended acquirer.',
            }),
          ),
          diners: Schema.optionalKey(
            DinersInfoSchema.annotate({
              description:
                'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
            }),
          ),
          discover: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description:
                'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
            }),
          ),
          ebt: Schema.optionalKey(
            EbtInfoSchema.annotate({ description: 'Details to provide if `type` is **ebt**.' }),
          ),
          eft_directdebit_CA: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
            }),
          ),
          eftpos_australia: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **eftpos_australia**.',
            }),
          ),
          girocard: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **girocard**.',
            }),
          ),
          givex: Schema.optionalKey(
            GivexInfoSchema.annotate({ description: 'Details to provide if `type` is **givex**.' }),
          ),
          googlePay: Schema.optionalKey(
            GooglePayInfoSchema.annotate({
              description: 'Details to provide if `type` is **googlepay**.',
            }),
          ),
          ideal: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **ideal**.',
            }),
          ),
          interac_card: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **interac_card**.',
            }),
          ),
          jcb: Schema.optionalKey(
            JCBInfoSchema.annotate({
              description:
                'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
            }),
          ),
          klarna: Schema.optionalKey(
            KlarnaInfoSchema.annotate({
              description:
                'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
            }),
          ),
          maestro: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description:
                'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
            }),
          ),
          maestro_usa: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description:
                'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
            }),
          ),
          mc: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **mc**.',
            }),
          ),
          mealVoucher_FR: Schema.optionalKey(
            MealVoucherFRInfoSchema.annotate({
              description: 'Details to provide if `type` is **mealVoucher_FR**.',
            }),
          ),
          nyce: Schema.optionalKey(
            NyceInfoSchema.annotate({ description: 'Details to provide if `type` is **nyce**.' }),
          ),
          paybybank_plaid: Schema.optionalKey(
            PayByBankPlaidInfoSchema.annotate({
              description: 'Details to provide if `type` is **paybybank_plaid**.',
            }),
          ),
          paybybank_plaid_ca: Schema.optionalKey(
            PayByBankPlaidInfoSchema.annotate({
              description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
            }),
          ),
          payme: Schema.optionalKey(
            PayMeInfoSchema.annotate({ description: 'Details to provide if `type` is **payme**.' }),
          ),
          paypal: Schema.optionalKey(
            PayPalInfoSchema.annotate({
              description: 'Details to provide if `type` is **paypal**.',
            }),
          ),
          payto: Schema.optionalKey(
            PayToInfoSchema.annotate({ description: 'Details to provide if `type` is **payto**.' }),
          ),
          pix: Schema.optionalKey(
            PixInfoSchema.annotate({ description: 'Details to provide if `type` is **pix**.' }),
          ),
          pulse: Schema.optionalKey(
            PulseInfoSchema.annotate({ description: 'Details to provide if `type` is **pulse**.' }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description:
                'Your reference for the payment method. Supported characters a-z, A-Z, 0-9.',
            }),
          ),
          sepadirectdebit: Schema.optionalKey(
            SepaDirectDebitInfoSchema.annotate({
              description: 'Details to provide if `type` is **sepadirectdebit**.',
            }),
          ),
          shopperInteraction: Schema.optionalKey(
            Schema.Literals(['eCommerce', 'pos', 'moto', 'contAuth']).annotate({
              description:
                'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
            }),
          ),
          sodexo: Schema.optionalKey(
            SodexoInfoSchema.annotate({
              description: 'Details to provide if `type` is **sodexo**.',
            }),
          ),
          sofort: Schema.optionalKey(
            SofortInfoSchema.annotate({
              description: 'Sofort details.',
              jsonSchemaDeprecated: true,
            }),
          ),
          star: Schema.optionalKey(
            StarInfoSchema.annotate({ description: 'Details to provide if `type` is **star**.' }),
          ),
          storeIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The unique identifier of the store for which to configure the payment method, if any.',
            }),
          ),
          svs: Schema.optionalKey(
            SvsInfoSchema.annotate({ description: 'Details to provide if `type` is **svs**.' }),
          ),
          swish: Schema.optionalKey(
            SwishInfoSchema.annotate({
              description:
                "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
            }),
          ),
          ticket: Schema.optionalKey(
            TicketInfoSchema.annotate({
              description: 'Details to provide if `type` is **ticket** (Edenred Brazil).',
            }),
          ),
          twint: Schema.optionalKey(
            TwintInfoSchema.annotate({ description: 'Details to provide if `type` is **twint**.' }),
          ),
          type: Schema.Literals([
            'abrapetite',
            'abrapetite_credit',
            'abrapetite_debit',
            'abrapetite_prepaid',
            'accel',
            'ach',
            'affirm',
            'afterpaytouch',
            'alelo',
            'alipay',
            'alipay_hk',
            'alipay_plus',
            'alipay_plus_alipay_cn',
            'alipay_plus_alipay_hk',
            'alipay_plus_dana',
            'alipay_plus_gcash',
            'alipay_plus_kakaopay',
            'alipay_plus_kplus',
            'alipay_plus_naverpay',
            'alipay_plus_rabbitlinepay',
            'alipay_plus_tosspay',
            'alipay_plus_touchngo',
            'alipay_plus_truemoney',
            'alipay_wap',
            'amex',
            'ancv',
            'applepay',
            'avancard',
            'avancard_credit',
            'avancard_debit',
            'banese_card',
            'banese_card_credit',
            'banese_card_debit',
            'banese_card_prepaid',
            'bcmc',
            'blik',
            'blik_pos',
            'boncard',
            'br_schemes',
            'carnet',
            'cartebancaire',
            'cashapp',
            'clearpay',
            'clicktopay',
            'cooper',
            'cooper_credit',
            'cooper_debit',
            'cooper_food_debit',
            'cooper_meal_debit',
            'cooper_prepaid',
            'cooper_private_credit',
            'cooper_retail_credit',
            'credtodos',
            'credtodos_private_credit',
            'credtodos_private_debit',
            'cup',
            'diners',
            'directdebit_GB',
            'discover',
            'ebanking_FI',
            'ebt',
            'eft_directdebit_CA',
            'eftpos_australia',
            'elo',
            'elocredit',
            'elodebit',
            'girocard',
            'givex',
            'googlepay',
            'green_card',
            'green_card_credit',
            'green_card_debit',
            'green_card_food_prepaid',
            'green_card_meal_prepaid',
            'green_card_prepaid',
            'hiper',
            'hipercard',
            'ideal',
            'interac_card',
            'jcb',
            'klarna',
            'klarna_account',
            'klarna_b2b',
            'klarna_paynow',
            'le_card',
            'le_card_credit',
            'le_card_debit',
            'maestro',
            'maestro_usa',
            'maxifrota',
            'maxifrota_prepaid',
            'mbway',
            'mc',
            'mcdebit',
            'mealVoucher_FR',
            'megaleve',
            'megaleve_credit',
            'megaleve_debit',
            'mobilepay',
            'multibanco',
            'nutricash',
            'nutricash_prepaid',
            'nyce',
            'onlineBanking_PL',
            'paybybank',
            'paybybank_plaid',
            'paybybank_plaid_ca',
            'payme',
            'payme_pos',
            'paynow',
            'paynow_pos',
            'paypal',
            'payto',
            'personal_card',
            'personal_card_credit',
            'personal_card_debit',
            'pix',
            'pulse',
            'romcard',
            'romcard_credit',
            'romcard_debit',
            'senff',
            'senff_credit',
            'sepadirectdebit',
            'sodexo',
            'star',
            'svs',
            'swish',
            'ticket',
            'todo_giftcard',
            'trustly',
            'twint',
            'twint_pos',
            'up_brazil',
            'up_brazil_credit',
            'up_brazil_debit',
            'up_brazil_prepaid',
            'vale_refeicao',
            'vale_refeicao_prepaid',
            'valuelink',
            'vegas_card',
            'vegas_card_credit',
            'vegas_card_debit',
            'vero_card',
            'vero_card_credit',
            'vero_card_debit',
            'vero_card_prepaid',
            'vipps',
            'visa',
            'visadebit',
            'vpay',
            'wechatpay',
            'wechatpay_pos',
            'wero',
          ]).annotate({
            description:
              'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
          }),
          valuelink: Schema.optionalKey(
            ValuelinkInfoSchema.annotate({
              description: 'Details to provide if `type` is **valuelink**.',
            }),
          ),
          vipps: Schema.optionalKey(
            VippsInfoSchema.annotate({ description: 'Details to provide if `type` is **vipps**.' }),
          ),
          visa: Schema.optionalKey(
            GenericPmWithTdiInfoSchema.annotate({
              description: 'Details to provide if `type` is **visa**.',
            }),
          ),
          wechatpay: Schema.optionalKey(
            WeChatPayInfoSchema.annotate({
              description: 'Details to provide if `type` is **wechatpay**.',
            }),
          ),
          wechatpay_pos: Schema.optionalKey(
            WeChatPayPosInfoSchema.annotate({
              description: 'Details to provide if `type` is **wechatpay_pos**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          paymentMethodId: Schema.String,
          accel: Schema.optionalKey(
            AccelUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **accel**.',
            }),
          ),
          affirm: Schema.optionalKey(
            AffirmUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **affirm**.',
            }),
          ),
          bcmc: Schema.optionalKey(
            BcmcUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **bcmc** (Bancontact).',
            }),
          ),
          boncard: Schema.optionalKey(
            BoncardUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **boncard**.',
            }),
          ),
          carnet: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **carnet**.',
            }),
          ),
          cartesBancaires: Schema.optionalKey(
            CartesBancairesUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **cartebancaire**.',
            }),
          ),
          cashapp: Schema.optionalKey(
            CashAppUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **cashapp**.',
            }),
          ),
          countries: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
            }),
          ),
          cup: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **cup** (China Union Pay).',
            }),
          ),
          currencies: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
            }),
          ),
          customRoutingFlags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Custom routing flags for acquirer routing.',
            }),
          ),
          diners: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description:
                'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
            }),
          ),
          discover: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description:
                'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
            }),
          ),
          ebt: Schema.optionalKey(
            EbtUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **ebt**.',
            }),
          ),
          eft_directdebit_CA: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
            }),
          ),
          eftpos_australia: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **eftpos_australia**.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
            }),
          ),
          girocard: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **girocard**.',
            }),
          ),
          ideal: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **ideal**.',
            }),
          ),
          interac_card: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **interac_card**.',
            }),
          ),
          jcb: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description:
                'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
            }),
          ),
          maestro: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description:
                'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
            }),
          ),
          maestro_usa: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description:
                'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
            }),
          ),
          mc: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **mc**.',
            }),
          ),
          nyce: Schema.optionalKey(
            NyceUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **nyce**.',
            }),
          ),
          paybybank_plaid: Schema.optionalKey(
            PayByBankPlaidUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **paybybank_plaid**.',
            }),
          ),
          paybybank_plaid_ca: Schema.optionalKey(
            PayByBankPlaidUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **paybybank_plaid_ca**.',
            }),
          ),
          pulse: Schema.optionalKey(
            PulseUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **pulse**.',
            }),
          ),
          sepadirectdebit: Schema.optionalKey(
            SepaDirectDebitUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **sepadirectdebit**.',
            }),
          ),
          star: Schema.optionalKey(
            StarUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **star**.',
            }),
          ),
          storeId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The store for this payment method' }),
          ),
          storeIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of stores for this payment method',
              jsonSchemaDeprecated: true,
            }),
          ),
          visa: Schema.optionalKey(
            GenericPmWithTdiUpdateInfoSchema.annotate({
              description: 'Details to provide if `type` is **visa**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentMethodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          paymentMethodId: Schema.String,
          domains: Schema.Array(Schema.String).annotate({
            description:
              'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, paymentMethodId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplePayResponseInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PayoutSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPayoutSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
            }),
          ),
          enabledFromDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
            }),
          ),
          transferInstrumentId: Schema.String.annotate({
            description:
              'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, payoutSettingsId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          payoutSettingsId: Schema.String,
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayoutSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(SplitConfigurationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Your description for the split configuration.' }),
          rules: Schema.Array(SplitConfigurationRuleSchema).annotate({
            description: 'Array of rules that define the split configuration behavior.',
          }),
          splitConfigurationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the split configuration.',
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          cardRegion: Schema.optionalKey(
            Schema.Literals([
              'international',
              'intraEEA',
              'intraRegional',
              'interRegional',
              'domestic',
              'ANY',
            ]).annotate({
              description:
                'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
            }),
          ),
          cardUsageType: Schema.optionalKey(
            Schema.Literals(['commercial', 'consumer', 'ANY']).annotate({
              description:
                'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
            }),
          ),
          currency: Schema.String.annotate({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
          fundingSource: Schema.Literals([
            'charged',
            'credit',
            'debit',
            'deferred_debit',
            'prepaid',
            'ANY',
          ]).annotate({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
          paymentMethod: Schema.String.annotate({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
          ruleId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the split configuration rule.',
              readOnly: true,
            }),
          ),
          shopperInteraction: Schema.Literals([
            'Ecommerce',
            'ContAuth',
            'Moto',
            'POS',
            'ANY',
          ]).annotate({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
          splitLogic: SplitConfigurationLogicSchema.annotate({
            description: 'Contains the split logic that is applied if the rule conditions are met.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, splitConfigurationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 300, {
              expected: 'a string of at most 300 characters',
            }),
          ).annotate({ description: 'Your description for the split configuration.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          splitConfigurationId: Schema.String,
          ruleId: Schema.String,
          cardUsageType: Schema.optionalKey(
            Schema.Literals(['commercial', 'consumer', 'ANY']).annotate({
              description:
                'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
            }),
          ),
          currency: Schema.String.annotate({
            description:
              'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
          }),
          fundingSource: Schema.String.annotate({
            description:
              'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
          }),
          paymentMethod: Schema.String.annotate({
            description:
              'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
          }),
          shopperInteraction: Schema.String.annotate({
            description:
              'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            merchantId: Schema.String,
            splitConfigurationId: Schema.String,
            ruleId: Schema.String,
            splitLogicId: Schema.String,
            acquiringFees: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            additionalCommission: Schema.optionalKey(
              AdditionalCommissionSchema.annotate({
                description:
                  "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
              }),
            ),
            adyenCommission: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            adyenFees: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            adyenMarkup: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            chargeback: Schema.optionalKey(
              Schema.Literals([
                'deductFromLiableAccount',
                'deductFromOneBalanceAccount',
                'deductAccordingToSplitRatio',
              ]).annotate({
                description:
                  'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
              }),
            ),
            chargebackCostAllocation: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
              }),
            ),
            commission: CommissionSchema.annotate({
              description:
                "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
            }),
            dcc: Schema.optionalKey(
              SplitDccSchema.annotate({
                description:
                  'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
              }),
            ),
            interchange: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            paymentFee: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
              }),
            ),
            refund: Schema.optionalKey(
              Schema.Literals([
                'deductFromLiableAccount',
                'deductFromOneBalanceAccount',
                'deductAccordingToSplitRatio',
              ]).annotate({
                description:
                  'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
              }),
            ),
            refundCostAllocation: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
              }),
            ),
            remainder: Schema.optionalKey(
              Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
                description:
                  'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
              }),
            ),
            schemeFee: Schema.optionalKey(
              Schema.Literals(['deductFromLiableAccount', 'deductFromOneBalanceAccount']).annotate({
                description:
                  'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
              }),
            ),
            surcharge: Schema.optionalKey(
              Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
                description:
                  'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
              }),
            ),
            tip: Schema.optionalKey(
              Schema.Literals(['addToLiableAccount', 'addToOneBalanceAccount']).annotate({
                description:
                  'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SplitConfigurationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMerchantsMerchantIdStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          reference: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStoresResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          address: StoreLocationSchema.annotate({ description: 'The address of the store.' }),
          businessLineIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
            }),
          ),
          description: Schema.String.annotate({ description: 'Your description of the store.' }),
          externalReferenceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
            }),
          ),
          localizedInformation: Schema.optionalKey(
            LocalizedInformationSchema.annotate({
              description: 'Localized information about the store.',
            }),
          ),
          phoneNumber: Schema.String.annotate({
            description:
              'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
          }),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
            }),
          ),
          shopperStatement: Schema.String.annotate({
            description:
              "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
          }),
          splitConfiguration: Schema.optionalKey(
            StoreSplitConfigurationSchema.annotate({
              description:
                'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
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
  getMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          reference: Schema.String,
          model: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          reference: Schema.String,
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
  getMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, reference: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          reference: Schema.String,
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
  getMerchantsMerchantIdStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, storeId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresStoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, model: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LogoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalLogos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdTerminalModels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalModelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, orderId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TerminalOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdTerminalSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TerminalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMerchantUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          accountGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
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
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, userId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          userId: Schema.String,
          accountGroups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sets the status of the user to active (**true**) or inactive (**false**).',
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
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWebhooksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  getMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenerateHmacKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
          webhookId: Schema.String,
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
  getMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalThemesUnapply: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ThemeWithAssetDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalThemesIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ merchantId: Schema.String, id: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  deleteMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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
  postMerchantsMerchantIdTerminalThemesIdAssetsReplace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantId: Schema.String,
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

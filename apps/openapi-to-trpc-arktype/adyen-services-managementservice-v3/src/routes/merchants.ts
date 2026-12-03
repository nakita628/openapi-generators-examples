import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchants: t.procedure
    .input(CreateMerchantRequestSchema)
    .output(CreateMerchantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantId: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(MerchantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdActivate: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(RequestActivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      type({
        merchantId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListMerchantApiCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentials: t.procedure
    .input(
      type({
        merchantId: 'string',
        'allowedOrigins?': type('string[]').describe(
          'The list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the new API credential.',
        ),
        'description?': type('string').describe('Description of the API credential.'),
        'roles?': type('string[]').describe(
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
        ),
      }),
    )
    .output(CreateApiCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string' }))
    .output(ApiCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdApiCredentialsApiCredentialId: t.procedure
    .input(
      type({
        merchantId: 'string',
        apiCredentialId: 'string',
        'active?': type('boolean').describe('Indicates if the API credential is enabled.'),
        'allowedOrigins?': type('string[]').describe(
          'The new list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) for the API credential.',
        ),
        'description?': type('string').describe('Description of the API credential.'),
        'roles?': type('string[]').describe(
          "List of [roles](https://docs.adyen.com/development-resources/api-credentials#roles-1) for the API credential. Only roles assigned to 'ws@Company.<CompanyName>' can be assigned to other API credentials.",
        ),
        'subjectDN?': type('string').describe('The subject DN of the certificate issued by Adyen.'),
      }),
    )
    .output(ApiCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string' }))
    .output(AllowedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' }))
    .output(AllowedOriginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string', originId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string' }))
    .output(GenerateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey: t.procedure
    .input(type({ merchantId: 'string', apiCredentialId: 'string' }))
    .output(GenerateClientKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdBillingEntities: t.procedure
    .input(type({ merchantId: 'string', 'name?': 'string' }))
    .output(BillingEntitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      type({
        merchantId: 'string',
        'storeId?': 'string',
        'businessLineId?': 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaymentMethodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettings: t.procedure
    .input(
      type({
        merchantId: 'string',
        'accel?': AccelInfoSchema.describe('Details to provide if `type` is **accel**.'),
        'affirm?': AffirmInfoSchema.describe('Details to provide if `type` is **affirm**.'),
        'afterpayTouch?': AfterpayTouchInfoSchema.describe(
          'Details to provide if `type` is **afterpaytouch**.',
        ),
        'alipayPlus?': AlipayPlusInfoSchema.describe(
          'Details to provide if `type` is **alipay_plus**.',
        ),
        'amex?': AmexInfoSchema.describe(
          'Details to provide if `type` is **amex**.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
        ),
        'ancv?': AncvInfoSchema.describe('Details to provide if `type` is **ancv**.'),
        'applePay?': ApplePayInfoSchema.describe('Details to provide if `type` is **applepay**.'),
        'bcmc?': BcmcInfoSchema.describe('Details to provide if `type` is **bcmc** (Bancontact).'),
        'boncard?': BoncardInfoSchema.describe('Details to provide if `type` is **boncard**.'),
        'businessLineId?': type('string').describe(
          'The unique identifier of the business line. Required if you are a [platform model](https://docs.adyen.com/platforms).',
        ),
        'carnet?': CarnetInfoSchema.describe('Details to provide if `type` is **carnet**.'),
        'cartesBancaires?': CartesBancairesInfoSchema.describe(
          'Details to provide if `type` is **cartebancaire**.',
        ),
        'clearpay?': ClearpayInfoSchema.describe('Details to provide if `type` is **clearpay**.'),
        'countries?': type('string[]').describe(
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
        ),
        'cup?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **cup** (China Union Pay).',
        ),
        'currencies?': type('string[]').describe(
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
        ),
        'customRoutingFlags?': type('string[]').describe(
          'The list of custom routing flags to route payment to the intended acquirer.',
        ),
        'diners?': DinersInfoSchema.describe(
          'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
        ),
        'discover?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
        ),
        'ebt?': EbtInfoSchema.describe('Details to provide if `type` is **ebt**.'),
        'eft_directdebit_CA?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
        ),
        'eftpos_australia?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **eftpos_australia**.',
        ),
        'girocard?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **girocard**.',
        ),
        'givex?': GivexInfoSchema.describe('Details to provide if `type` is **givex**.'),
        'googlePay?': GooglePayInfoSchema.describe(
          'Details to provide if `type` is **googlepay**.',
        ),
        'ideal?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **ideal**.'),
        'interac_card?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **interac_card**.',
        ),
        'jcb?': JCBInfoSchema.describe(
          'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.\nFor merchants operating in Australia, New Zealand & Canada, JCB and American Express are automatically requested together.',
        ),
        'klarna?': KlarnaInfoSchema.describe(
          'Details to provide if `type` is **klarna** or its variant.\n\nYou can use the following payment method `type` values for Klarna:\n* **klarna**: Klarna Pay Later\n* **klarna_account**: Klarna Pay over time\n* **klarna_paynow**: Klarna Pay now\n* **klarna_b2b**: [Billie via Klarna](https://docs.adyen.com/payment-methods/klarna/billie)\n',
        ),
        'maestro?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
        ),
        'maestro_usa?': GenericPmWithTdiInfoSchema.describe(
          'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
        ),
        'mc?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **mc**.'),
        'mealVoucher_FR?': MealVoucherFRInfoSchema.describe(
          'Details to provide if `type` is **mealVoucher_FR**.',
        ),
        'nyce?': NyceInfoSchema.describe('Details to provide if `type` is **nyce**.'),
        'paybybank_plaid?': PayByBankPlaidInfoSchema.describe(
          'Details to provide if `type` is **paybybank_plaid**.',
        ),
        'paybybank_plaid_ca?': PayByBankPlaidInfoSchema.describe(
          'Details to provide if `type` is **paybybank_plaid_ca**.',
        ),
        'payme?': PayMeInfoSchema.describe('Details to provide if `type` is **payme**.'),
        'paypal?': PayPalInfoSchema.describe('Details to provide if `type` is **paypal**.'),
        'payto?': PayToInfoSchema.describe('Details to provide if `type` is **payto**.'),
        'pix?': PixInfoSchema.describe('Details to provide if `type` is **pix**.'),
        'pulse?': PulseInfoSchema.describe('Details to provide if `type` is **pulse**.'),
        'reference?': type('string')
          .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
          .describe('Your reference for the payment method. Supported characters a-z, A-Z, 0-9.'),
        'sepadirectdebit?': SepaDirectDebitInfoSchema.describe(
          'Details to provide if `type` is **sepadirectdebit**.',
        ),
        'shopperInteraction?': type("'eCommerce' | 'pos' | 'moto' | 'contAuth'").describe(
          'The sales channel. Required if:\n- The merchant account does not have a sales channel.\n- `type` is **alipay**.\n\nWhen you provide this field, it overrides the default sales channel set on the merchant account.\n\nPossible values: **eCommerce**, **pos**, **contAuth**, and **moto**. ',
        ),
        'sodexo?': SodexoInfoSchema.describe('Details to provide if `type` is **sodexo**.'),
        'sofort?': SofortInfoSchema.describe('Sofort details.'),
        'star?': StarInfoSchema.describe('Details to provide if `type` is **star**.'),
        'storeIds?': type('string[]').describe(
          'The unique identifier of the store for which to configure the payment method, if any.',
        ),
        'svs?': SvsInfoSchema.describe('Details to provide if `type` is **svs**.'),
        'swish?': SwishInfoSchema.describe(
          "Details to provide if `type` is **swish**.\n - This field is required only if you have a contract with Swish. Swish handles settlement directly with you (not through Adyen).\n - If not specified then it's assumed that you are using Adyen's contract with Swish.You don't have a direct relationship with Swish.\n",
        ),
        'ticket?': TicketInfoSchema.describe(
          'Details to provide if `type` is **ticket** (Edenred Brazil).',
        ),
        'twint?': TwintInfoSchema.describe('Details to provide if `type` is **twint**.'),
        type: type
          .enumerated(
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
          )
          .describe(
            'Payment method [variant](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api).\n\nFor payment method variant **cartebancaire**, method-specific details are returned in the [`cartesBancaires`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings#responses-200-cartesBancaires) object of the response.',
          ),
        'valuelink?': ValuelinkInfoSchema.describe(
          'Details to provide if `type` is **valuelink**.',
        ),
        'vipps?': VippsInfoSchema.describe('Details to provide if `type` is **vipps**.'),
        'visa?': GenericPmWithTdiInfoSchema.describe('Details to provide if `type` is **visa**.'),
        'wechatpay?': WeChatPayInfoSchema.describe(
          'Details to provide if `type` is **wechatpay**.',
        ),
        'wechatpay_pos?': WeChatPayPosInfoSchema.describe(
          'Details to provide if `type` is **wechatpay_pos**.',
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(type({ merchantId: 'string', paymentMethodId: 'string' }))
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId: t.procedure
    .input(
      type({
        merchantId: 'string',
        paymentMethodId: 'string',
        'accel?': AccelUpdateInfoSchema.describe('Details to provide if `type` is **accel**.'),
        'affirm?': AffirmUpdateInfoSchema.describe('Details to provide if `type` is **affirm**.'),
        'bcmc?': BcmcUpdateInfoSchema.describe(
          'Details to provide if `type` is **bcmc** (Bancontact).',
        ),
        'boncard?': BoncardUpdateInfoSchema.describe(
          'Details to provide if `type` is **boncard**.',
        ),
        'carnet?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **carnet**.',
        ),
        'cartesBancaires?': CartesBancairesUpdateInfoSchema.describe(
          'Details to provide if `type` is **cartebancaire**.',
        ),
        'cashapp?': CashAppUpdateInfoSchema.describe(
          'Details to provide if `type` is **cashapp**.',
        ),
        'countries?': type('string[]').describe(
          'The list of countries where a payment method is available. By default, all countries supported by the payment method.',
        ),
        'cup?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **cup** (China Union Pay).',
        ),
        'currencies?': type('string[]').describe(
          'The list of currencies that a payment method supports. By default, all currencies supported by the payment method.',
        ),
        'customRoutingFlags?': type('string[]').describe(
          'Custom routing flags for acquirer routing.',
        ),
        'diners?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **diners**.\nFor merchants operating in Japan, Diners payments are processed through the JCB network. This means that you must include [JCB-specific fields](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-jcb) in this object.',
        ),
        'discover?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **discover**.\nFor merchants operating in Japan, request [Diners](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/paymentMethodSettings/(paymentMethodId)#request-diners) payment method instead. Discover is automatically requested, together with Diners.',
        ),
        'ebt?': EbtUpdateInfoSchema.describe('Details to provide if `type` is **ebt**.'),
        'eft_directdebit_CA?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **eft_directdebit_CA** (EFT PAD).',
        ),
        'eftpos_australia?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **eftpos_australia**.',
        ),
        'enabled?': type('boolean').describe(
          'Indicates whether the payment method is enabled (**true**) or disabled (**false**).',
        ),
        'girocard?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **girocard**.',
        ),
        'ideal?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **ideal**.',
        ),
        'interac_card?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **interac_card**.',
        ),
        'jcb?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **jcb**.\nFor merchants operating in Japan, `midNumber`, `reuseMidNumber`, and `serviceLevel` fields are required.\nFor merchants operating outside of Japan, these fields are not required.',
        ),
        'maestro?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **maestro**.\nIn the US, `maestro` is not supported; use `maestro_usa` instead. ',
        ),
        'maestro_usa?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **maestro_usa**.\nOnly for Maestro USA, otherwise use `maestro`.',
        ),
        'mc?': GenericPmWithTdiUpdateInfoSchema.describe('Details to provide if `type` is **mc**.'),
        'nyce?': NyceUpdateInfoSchema.describe('Details to provide if `type` is **nyce**.'),
        'paybybank_plaid?': PayByBankPlaidUpdateInfoSchema.describe(
          'Details to provide if `type` is **paybybank_plaid**.',
        ),
        'paybybank_plaid_ca?': PayByBankPlaidUpdateInfoSchema.describe(
          'Details to provide if `type` is **paybybank_plaid_ca**.',
        ),
        'pulse?': PulseUpdateInfoSchema.describe('Details to provide if `type` is **pulse**.'),
        'sepadirectdebit?': SepaDirectDebitUpdateInfoSchema.describe(
          'Details to provide if `type` is **sepadirectdebit**.',
        ),
        'star?': StarUpdateInfoSchema.describe('Details to provide if `type` is **star**.'),
        'storeId?': type('string').describe('The store for this payment method'),
        'storeIds?': type('string[]').describe('The list of stores for this payment method'),
        'visa?': GenericPmWithTdiUpdateInfoSchema.describe(
          'Details to provide if `type` is **visa**.',
        ),
      }),
    )
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains: t.procedure
    .input(
      type({
        merchantId: 'string',
        paymentMethodId: 'string',
        domains: type('string[]').describe(
          'The list of merchant domains. Maximum: 99 domains per request.\n\nFor more information, see [Apple Pay documentation](https://docs.adyen.com/payment-methods/apple-pay/web-drop-in?tab=adyen-certificate-live_1#going-live).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains: t.procedure
    .input(type({ merchantId: 'string', paymentMethodId: 'string' }))
    .output(ApplePayResponseInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettings: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(PayoutSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPayoutSettings: t.procedure
    .input(
      type({
        merchantId: 'string',
        'enabled?': type('boolean').describe(
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
        ),
        'enabledFromDate?': type('string').describe(
          'The date when Adyen starts paying out to this bank account.\n\nFormat: [ISO 8601](https://www.w3.org/TR/NOTE-datetime), for example, **2019-11-23T12:25:28Z** or **2020-05-27T20:25:28+08:00**.\n\nIf not specified, the `enabled` field indicates if payouts are enabled for this bank account.\n\nIf a date is specified and:\n\n* `enabled`: **true**, payouts are enabled starting the specified date.\n* `enabled`: **false**, payouts are disabled until the specified date. On the specified date, `enabled` changes to **true** and this field is reset to **null**.',
        ),
        transferInstrumentId: type('string').describe(
          'The unique identifier of the [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments) that contains the details of the bank account.',
        ),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(type({ merchantId: 'string', payoutSettingsId: 'string' }))
    .output(PayoutSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(type({ merchantId: 'string', payoutSettingsId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdPayoutSettingsPayoutSettingsId: t.procedure
    .input(
      type({
        merchantId: 'string',
        payoutSettingsId: 'string',
        'enabled?': type('boolean').describe(
          'Indicates if payouts to this bank account are enabled. Default: **true**.\n\nTo receive payouts into this bank account, both `enabled` and `allowed` must be **true**.',
        ),
      }),
    )
    .output(PayoutSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      type({
        merchantId: 'string',
        'name?': 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ShippingLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdShippingLocations: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(SplitConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurations: t.procedure
    .input(
      type({
        merchantId: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Your description for the split configuration.'),
        rules: type(SplitConfigurationRuleSchema)
          .array()
          .describe('Array of rules that define the split configuration behavior.'),
        'splitConfigurationId?': type('string').describe(
          'Unique identifier of the split configuration.',
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(type({ merchantId: 'string', splitConfigurationId: 'string' }))
    .output(SplitConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      type({
        merchantId: 'string',
        splitConfigurationId: 'string',
        'cardRegion?': type(
          "'international' | 'intraEEA' | 'intraRegional' | 'interRegional' | 'domestic' | 'ANY'",
        ).describe(
          'The card region condition that determines whether the [split logic](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic) applies to the transaction.\n\nPossible values:\n* **domestic**: The card issuer and the store where the transaction is processed are registered in the same country.\n* **international**: The card issuer and the store where the transaction is processed are registered in different countries or regions. Includes all **interRegional** and **intraRegional** transactions.\n* **interRegional**: The card issuer and the store where the transaction is processed are registered in different regions.\n* **intraRegional**: The card issuer and the store where the transaction is processed are registered in different countries, but in the same region.\n* **intraEEA**: The card issuer and the store where the transaction is processed are registered in different countries, but in the European Economic Area (EEA).\n* **ANY**: Applies to all transactions, regardless of the processing and issuing country/region.',
        ),
        'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
        ),
        currency: type('string').describe(
          'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
        ),
        fundingSource: type(
          "'charged' | 'credit' | 'debit' | 'deferred_debit' | 'prepaid' | 'ANY'",
        ).describe(
          'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
        ),
        paymentMethod: type('string').describe(
          'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
        ),
        'ruleId?': type('string').describe(
          'The unique identifier of the split configuration rule.',
        ),
        shopperInteraction: type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS' | 'ANY'").describe(
          'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
        ),
        splitLogic: SplitConfigurationLogicSchema.describe(
          'Contains the split logic that is applied if the rule conditions are met.',
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(type({ merchantId: 'string', splitConfigurationId: 'string' }))
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId: t.procedure
    .input(
      type({
        merchantId: 'string',
        splitConfigurationId: 'string',
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('Your description for the split configuration.'),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(type({ merchantId: 'string', splitConfigurationId: 'string', ruleId: 'string' }))
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId: t.procedure
    .input(
      type({
        merchantId: 'string',
        splitConfigurationId: 'string',
        ruleId: 'string',
        'cardUsageType?': type("'commercial' | 'consumer' | 'ANY'").describe(
          'The card usage type condition that determines whether the split logic applies to commercial cards, consumer cards, or all cards.\n\n* **ANY** (default): The split logic applies to all cards, regardless of its usage type.\n* **commercial**: The split logic applies to commercial cards only.\n* **consumer**: The split logic applies to consumer cards only.',
        ),
        currency: type('string').describe(
          'The currency condition that defines whether the split logic applies.\nIts value must be a three-character [ISO currency code](https://en.wikipedia.org/wiki/ISO_4217).',
        ),
        fundingSource: type('string').describe(
          'The funding source of the payment method.\n\nPossible values:\n* **credit**\n* **debit**\n* **prepaid**\n* **deferred_debit**\n* **charged**\n* **ANY**',
        ),
        paymentMethod: type('string').describe(
          'The payment method condition that defines whether the split logic applies.\n\nPossible values:\n* [Payment method variant](https://docs.adyen.com/development-resources/paymentmethodvariant): Apply the split logic for a specific payment method.\n* **ANY**: Apply the split logic for all available payment methods.',
        ),
        shopperInteraction: type('string').describe(
          'The sales channel condition that defines whether the split logic applies.\n\nPossible values:\n* **Ecommerce**: Online transactions where the cardholder is present.\n* **ContAuth**: Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer).\n* **Moto**: Mail-order and telephone-order transactions where the customer is in contact with the merchant via email or telephone.\n* **POS**: Point-of-sale transactions where the customer is physically present to make a payment using a secure payment terminal.\n* **ANY**: All sales channels.',
        ),
      }),
    )
    .output(SplitConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId:
    t.procedure
      .input(
        type({
          merchantId: 'string',
          splitConfigurationId: 'string',
          ruleId: 'string',
          splitLogicId: 'string',
          'acquiringFees?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the acquiring fees (the aggregated amount of interchange and scheme fee) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'additionalCommission?': AdditionalCommissionSchema.describe(
            "Defines whether to book an additional commission for payments to your user's balance account. The commission amount can be defined as a fixed amount (specified in minor units), a percentage (specified in basis points), or both.",
          ),
          'adyenCommission?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/guides/payments-training-guide/get-the-best-from-your-card-processing) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'adyenFees?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
            'Deducts the fees due to Adyen (markup or commission) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'adyenMarkup?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/what-is-interchange) from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'chargeback?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
          ).describe(
            'Specifies how and from which balance account(s) to deduct the chargeback amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**.',
          ),
          'chargebackCostAllocation?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the chargeback costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
          ),
          commission: CommissionSchema.describe(
            "Defines your platform's commission for the processed payments as a fixed amount (specified in minor units), a percentage (specified in basis points), or both. The commission is booked to your platform's liable balance account.",
          ),
          'dcc?': SplitDccSchema.describe(
            'Defines the logic for booking the markup paid by the customer for Dynamic Currency Conversion (DCC).\n\n> This field is in pilot phase, and not yet available for all platforms.',
          ),
          'interchange?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the interchange fee from specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'paymentFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
            "Deducts all transaction fees incurred by the payment from the specified balance account. The transaction fees include the acquiring fees (interchange and scheme fee), and the fees due to Adyen (markup or commission). You can book any and all these fees to different balance account by specifying other transaction fee parameters in your split configuration profile:\n\n- [`adyenCommission`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenCommission): The transaction fee due to Adyen under [blended rates](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`adyenMarkup`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenMarkup): The transaction fee due to Adyen under [Interchange ++ pricing](https://www.adyen.com/knowledge-hub/interchange-fees-explained#interchange-vs-blended).\n- [`schemeFee`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-schemeFee): The fee paid to the card scheme for using their network.\n- [`interchange`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-interchange): The fee paid to the issuer for each payment transaction made with the card network.\n- [`adyenFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-adyenFees): The aggregated amount of Adyen's commission and markup.\n- [`acquiringFees`](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/(merchantId)/splitConfigurations#request-rules-splitLogic-acquiringFees): The aggregated amount of the interchange and scheme fees.\n\nIf you don't include at least one transaction fee type in the `splitLogic` object, Adyen updates the payment request with the `paymentFee` parameter, booking all transaction fees to your platform's liable balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.",
          ),
          'refund?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount' | 'deductAccordingToSplitRatio'",
          ).describe(
            'Specifies how and from which balance account(s) to deduct the refund amount.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**, **deductAccordingToSplitRatio**',
          ),
          'refundCostAllocation?': type(
            "'deductFromLiableAccount' | 'deductFromOneBalanceAccount'",
          ).describe(
            'Deducts the refund costs from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**',
          ),
          'remainder?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
            'Books the amount left over after currency conversion to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
          ),
          'schemeFee?': type("'deductFromLiableAccount' | 'deductFromOneBalanceAccount'").describe(
            'Deducts the scheme fee from the specified balance account.\n\nPossible values: **deductFromLiableAccount**, **deductFromOneBalanceAccount**.',
          ),
          'surcharge?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
            'Books the surcharge amount to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**',
          ),
          'tip?': type("'addToLiableAccount' | 'addToOneBalanceAccount'").describe(
            'Books the tips (gratuity) to the specified balance account.\n\nPossible values: **addToLiableAccount**, **addToOneBalanceAccount**.',
          ),
        }),
      )
      .output(SplitConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getMerchantsMerchantIdStores: t.procedure
    .input(
      type({
        merchantId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reference?': 'string',
      }),
    )
    .output(ListStoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStores: t.procedure
    .input(
      type({
        merchantId: 'string',
        address: StoreLocationSchema.describe('The address of the store.'),
        'businessLineIds?': type('string[]').describe(
          'The unique identifiers of the [business lines](https://docs.adyen.com/api-explorer/legalentity/latest/post/businessLines#responses-200-id) that the store is associated with.\nIf not specified, the business line of the merchant account is used. Required when there are multiple business lines under the merchant account.',
        ),
        description: type('string').describe('Your description of the store.'),
        'externalReferenceId?': type('string').describe(
          'The unique identifier of the store, used by certain payment methods and tax authorities.\n\nRequired for CNPJ in Brazil, in the format 00.000.000/0000-00 separated by dots, slashes, hyphens, or without separators.\n\nOptional for SIRET in France, up to 14 digits.\n\nOptional for Zip in Australia, up to 50 digits.\n\n',
        ),
        'localizedInformation?': LocalizedInformationSchema.describe(
          'Localized information about the store.',
        ),
        phoneNumber: type('string').describe(
          'The phone number of the store in [E.164](https://en.wikipedia.org/wiki/E.164) format: a plus sign (`+`), the country code, and the phone number. For example, **+13123456789**.\n\nYou can include spaces, hyphens, or brackets, such as **+1 (312) 345-6789**. We reject phone numbers that do not start with `+` and the country code, such as **3123456789** or **0031201234567**.\n\nThe phone number can be from a different country than the store address.',
        ),
        'reference?': type('string').describe(
          'Your reference to recognize the store by. Also known as the store code.\n Allowed characters: lowercase and uppercase letters without diacritics, numbers 0 through 9, hyphen (-), and underscore (_).\n\nIf you do not provide a reference in your POST request, it is populated with the Adyen-generated [id](https://docs.adyen.com/api-explorer/Management/latest/post/stores#responses-200-id).',
        ),
        shopperStatement: type('string').describe(
          "The store name to be shown on the shopper's bank or credit card statement and on the shopper receipt.\nMaximum length: 22 characters; can't be all numbers.",
        ),
        'splitConfiguration?': StoreSplitConfigurationSchema.describe(
          'Rules for Adyen for Platforms merchants to split the transaction amount and fees.',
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
  getMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(type({ merchantId: 'string', reference: 'string', model: 'string' }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalLogos: t.procedure
    .input(
      type({
        merchantId: 'string',
        reference: 'string',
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
  getMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(type({ merchantId: 'string', reference: 'string' }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresReferenceTerminalSettings: t.procedure
    .input(
      type({
        merchantId: 'string',
        reference: 'string',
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
  getMerchantsMerchantIdStoresStoreId: t.procedure
    .input(type({ merchantId: 'string', storeId: 'string' }))
    .output(StoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdStoresStoreId: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdTerminalLogos: t.procedure
    .input(type({ merchantId: 'string', model: 'string' }))
    .output(LogoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalLogos: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdTerminalModels: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(TerminalModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdTerminalOrders: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(type({ merchantId: 'string', orderId: 'string' }))
    .output(TerminalOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalOrdersOrderId: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdTerminalOrdersOrderIdCancel: t.procedure
    .input(type({ merchantId: 'string', orderId: 'string' }))
    .output(TerminalOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalProducts: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdTerminalSettings: t.procedure
    .input(type({ merchantId: 'string' }))
    .output(TerminalSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalSettings: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdUsers: t.procedure
    .input(
      type({
        merchantId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
      }),
    )
    .output(ListMerchantUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdUsers: t.procedure
    .input(
      type({
        merchantId: 'string',
        'accountGroups?': type('string[]').describe(
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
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
    .output(CreateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdUsersUserId: t.procedure
    .input(type({ merchantId: 'string', userId: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdUsersUserId: t.procedure
    .input(
      type({
        merchantId: 'string',
        userId: 'string',
        'accountGroups?': type('string[]').describe(
          'The list of [account groups](https://docs.adyen.com/account/account-structure#account-groups) associated with this user.',
        ),
        'active?': type('boolean').describe(
          'Sets the status of the user to active (**true**) or inactive (**false**).',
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
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdWebhooks: t.procedure
    .input(
      type({
        merchantId: 'string',
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ListWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooks: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  getMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(type({ merchantId: 'string', webhookId: 'string' }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(type({ merchantId: 'string', webhookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdWebhooksWebhookId: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdWebhooksWebhookIdGenerateHmac: t.procedure
    .input(type({ merchantId: 'string', webhookId: 'string' }))
    .output(GenerateHmacKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdWebhooksWebhookIdTest: t.procedure
    .input(
      type({
        merchantId: 'string',
        webhookId: 'string',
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
  getMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdTerminalThemes: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdTerminalThemesUnapply: t.procedure
    .input(type({ merchantId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(type({ merchantId: 'string', id: 'string' }))
    .output(ThemeWithAssetDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(type({ merchantId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMerchantsMerchantIdTerminalThemesId: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  postMerchantsMerchantIdTerminalThemesIdApply: t.procedure
    .input(type({ merchantId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      type({
        merchantId: 'string',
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
  deleteMerchantsMerchantIdTerminalThemesIdAssets: t.procedure
    .input(
      type({
        merchantId: 'string',
        id: 'string',
        type: "'logo' | 'homeScreen' | 'idleScreen' | 'afterPaymentScreen' | 'shopperEngagementScreen'",
        model:
          "'All' | 'SFO1' | 'M450' | 'S1F2' | 'S1E2L' | 'S1F2L' | 'S1F4Pro' | 'S1E4Pro' | 'S1U2' | 'S1U2M4' | 'LDN1' | 'AMS1' | 'P630'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdTerminalThemesIdAssetsReplace: t.procedure
    .input(
      type({
        merchantId: 'string',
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

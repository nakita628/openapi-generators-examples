import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LinkSchema = Schema.Struct({
  href: Schema.String.annotate({ description: 'The link URL.' }),
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const SelfLinkSchema = LinkSchema

export type SelfLink = Schema.Schema.Type<typeof SelfLinkSchema>

export const OnBoardingUrlLinkSchema = LinkSchema

export type OnBoardingUrlLink = Schema.Schema.Type<typeof OnBoardingUrlLinkSchema>

export const DynamicIpnLinkSchema = LinkSchema

export type DynamicIpnLink = Schema.Schema.Type<typeof DynamicIpnLinkSchema>

export const StaticIpnLinkSchema = LinkSchema

export type StaticIpnLink = Schema.Schema.Type<typeof StaticIpnLinkSchema>

export const AcquirerNameSchema = Schema.Literals([
  'Adyen',
  'Alipay',
  'AIB',
  'Airpay',
  'ApcoPay',
  'AsiaPaymentGateway',
  'AstroPay Card',
  'Ipay Options',
  'B+S',
  'Bambora',
  'BitPay',
  'Bank of America',
  'Bank of Moscow',
  'Bank of Rebilly',
  'Bank One',
  'BMO Harris Bank',
  'Borgun',
  'BraintreePayments',
  'Cardknox',
  'CASHlib',
  'CashToCode',
  'Catalunya Caixa',
  'CCAvenue',
  'Chase',
  'ChinaUnionPay',
  'CIM',
  'Circle',
  'Citadel',
  'Clearhaus',
  'CODVoucher',
  'CoinPayments',
  'Conekta',
  'Coppr',
  'Credorax',
  'Cryptonator',
  'CyberSource',
  'dLocal',
  'Dragonphoenix',
  'EBANX',
  'ecoPayz',
  'EcorePay',
  'Elavon',
  'EMS',
  'EPG',
  'Euteller',
  'eZeeWallet',
  'ezyEFT',
  'Fifth Third Bank',
  'Finrax',
  'First Data Buypass',
  'First Data Nashville',
  'First Data North',
  'First Data Omaha',
  'FinTecSystems',
  'Flexepin',
  'Forte',
  'FundSend',
  'Gigadat',
  'Global East',
  'Gooney',
  'Gpaysafe',
  'Heartland',
  'HiPay',
  'HSBC',
  'iCanPay',
  'ICEPAY',
  'iCheque',
  'Ilixium',
  'Ingenico',
  'INOVAPAY',
  'Intuit',
  'Jeton',
  'Khelocard',
  'Konnektive',
  'loonie',
  'LPG',
  'Masapay',
  'Merrick',
  'Mission Valley Bank',
  'MiFinity',
  'Moneris',
  'MuchBetter',
  'MyFatoorah',
  'NATWEST',
  'Neosurf',
  'Netbanking',
  'Neteller',
  'NinjaWallet',
  'NMI',
  'NuaPay',
  'OchaPay',
  'Onlineueberweisen',
  'OnRamp',
  'Other',
  'Panamerican',
  'Panda Bank',
  'Paramount',
  'ParamountEft',
  'ParamountInterac',
  'Pay4fun',
  'PayCash',
  'PayClub',
  'PaymentAsia',
  'PaymenTechnologies',
  'PaymentsOS',
  'Paymero',
  'Paynetics',
  'PayPal',
  'Payr',
  'PayTabs',
  'PayULatam',
  'Payvision',
  'Piastrix',
  'Peoples Trust Company',
  'PostFinance',
  'Privatbank',
  'Prosa',
  'QQPay',
  'Rapyd',
  'RBC',
  'RBS WorldPay',
  'RealTime',
  'Rotessa',
  'SaltarPay',
  'SecureTrading',
  'SecurionPay',
  'Skrill',
  'SmartInvoice',
  'SMSVoucher',
  'Sofort',
  'SparkPay',
  'State Bank of Mauritius',
  'Stripe',
  'TBI',
  'TestProcessor',
  'ToditoCash',
  'Trustly',
  'TrustPay',
  'TrustsPay',
  'TSYS',
  'TWINT',
  'UPayCard',
  'Vantiv',
  'VCreditos',
  'VoicePay',
  'Wallet88',
  'WeChat Pay',
  'Wells Fargo',
  'Wing Hang Bank',
  'Wirecard',
  'WorldPay',
  'XPay',
  'Zimpler',
  'Zotapay',
]).annotate({ description: 'The acquirer name.' })

export type AcquirerName = Schema.Schema.Type<typeof AcquirerNameSchema>

export const ServerTimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Read-only timestamp, automatically assigned on back-end.',
  readOnly: true,
})

export type ServerTimestamp = Schema.Schema.Type<typeof ServerTimestampSchema>

export const DigitalWalletsSchema = Schema.Struct({
  applePay: Schema.Struct({
    isEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Set true if Apple Pay is enabled.',
    }),
  }).annotate({
    description: 'The Apple Pay digital wallet configuration. Skip if not using Apple Pay.',
  }),
  googlePay: Schema.Struct({
    isEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Set true if Google Pay is enabled.',
    }),
    merchantName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The merchant name in Google Pay. Leave blank if using FramePay.',
        jsonSchemaExamples: ['Test Merchant'],
      }),
    ),
    merchantOrigin: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
        jsonSchemaExamples: ['www.example.com'],
      }),
    ),
  }).annotate({
    description: 'The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.',
  }),
}).annotate({ description: 'Configure which digital wallets are enabled.' })

export type DigitalWallets = Schema.Schema.Type<typeof DigitalWalletsSchema>

export const GatewayNameSchema = Schema.Literals([
  'A1Gateway',
  'Adyen',
  'Airpay',
  'AmexVPC',
  'ApcoPay',
  'AsiaPaymentGateway',
  'AstroPayCard',
  'AuthorizeNet',
  'Bambora',
  'BitPay',
  'BlueSnap',
  'BraintreePayments',
  'Cardknox',
  'Cashflows',
  'CASHlib',
  'CashToCode',
  'CauriPayment',
  'Cayan',
  'CCAvenue',
  'Chase',
  'Circle',
  'Citadel',
  'Clearhaus',
  'CODVoucher',
  'CoinPayments',
  'Conekta',
  'Coppr',
  'Credorax',
  'Cryptonator',
  'CyberSource',
  'DataCash',
  'Dengi',
  'Dragonphoenix',
  'Directa24',
  'dLocal',
  'EBANX',
  'ecoPayz',
  'EcorePay',
  'Elavon',
  'Euteller',
  'eMerchantPay',
  'EMS',
  'EPG',
  'EPro',
  'eZeeWallet',
  'ezyEFT',
  'Finrax',
  'Flexepin',
  'FinTecSystems',
  'FundSend',
  'Forte',
  'GET',
  'Gigadat',
  'GlobalOnePay',
  'Gooney',
  'Gpaysafe',
  'Greenbox',
  'HiPay',
  'iCanPay',
  'ICEPAY',
  'iCheque',
  'iDebit',
  'Ilixium',
  'Ingenico',
  'INOVAPAY',
  'Inovio',
  'Intuit',
  'InstaDebit',
  'IpayOptions',
  'JetPay',
  'Jeton',
  'Khelocard',
  'Konnektive',
  'loonie',
  'LPG',
  'MiFinity',
  'Moneris',
  'MtaPay',
  'MuchBetter',
  'MyFatoorah',
  'Neosurf',
  'Netbanking',
  'Neteller',
  'NGenius',
  'NinjaWallet',
  'NMI',
  'NuaPay',
  'OchaPay',
  'Onlineueberweisen',
  'OnRamp',
  'Pagsmile',
  'Panamerican',
  'ParamountEft',
  'ParamountInterac',
  'PandaGateway',
  'Pay4Fun',
  'PayCash',
  'PayClub',
  'Payeezy',
  'Payflow',
  'PaymentAsia',
  'PaymenTechnologies',
  'PaymentsOS',
  'Paymero',
  'PayPal',
  'Payr',
  'Paysafe',
  'Paysafecash',
  'PayTabs',
  'PayULatam',
  'Payvision',
  'Piastrix',
  'Plugnpay',
  'PostFinance',
  'Prosa',
  'Rapyd',
  'Realex',
  'Realtime',
  'Redsys',
  'Rotessa',
  'RPN',
  'SaltarPay',
  'Sagepay',
  'SeamlessChex',
  'SecureTrading',
  'SecurionPay',
  'Skrill',
  'SmartInvoice',
  'SMSVoucher',
  'Sofort',
  'SparkPay',
  'StaticGateway',
  'Stripe',
  'TestProcessor',
  'ToditoCash',
  'TrustPay',
  'TrustsPay',
  'Trustly',
  'TWINT',
  'UPayCard',
  'USAePay',
  'VantivLitle',
  'vegaaH',
  'VCreditos',
  'Wallet88',
  'Walpay',
  'Wirecard',
  'WorldlineAtosFrankfurt',
  'Worldpay',
  'XPay',
  'Zimpler',
  'Zotapay',
]).annotate({ description: 'The payment gateway name.' })

export type GatewayName = Schema.Schema.Type<typeof GatewayNameSchema>

export const ResourceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description: 'The resource ID. Defaults to UUID v4.',
  jsonSchemaExamples: ['4f6cf35x-2c4y-483z-a0a9-158621f77a21'],
})

export type ResourceId = Schema.Schema.Type<typeof ResourceIdSchema>

export const PaymentMethodSchema = Schema.Literals([
  'payment-card',
  'ach',
  'cash',
  'check',
  'paypal',
  'AdvCash',
  'Airpay',
  'Alfa-click',
  'Alipay',
  'Apple Pay',
  'AstroPay Card',
  'AstroPay-GO',
  'bank-transfer',
  'bank-transfer-2',
  'bank-transfer-3',
  'bank-transfer-4',
  'bank-transfer-5',
  'bank-transfer-6',
  'bank-transfer-7',
  'bank-transfer-8',
  'bank-transfer-9',
  'Beeline',
  'Belfius-direct-net',
  'bitcoin',
  'Boleto',
  'Boleto-2',
  'Boleto-3',
  'cash-deposit',
  'CASHlib',
  'CashToCode',
  'CCAvenue',
  'China UnionPay',
  'CODVoucher',
  'Conekta-oxxo',
  'Conekta-spei',
  'cryptocurrency',
  'Cupon-de-pagos',
  'CyberSource',
  'domestic-cards',
  'echeck',
  'ecoPayz',
  'ecoVoucher',
  'EPS',
  'ePay.bg',
  'Ethereum',
  'e-wallet',
  'ezyEFT',
  'eZeeWallet',
  'Flexepin',
  'Giropay',
  'Google Pay',
  'Gpaysafe',
  'iDebit',
  'iDEAL',
  'ING-homepay',
  'INOVAPAY-pin',
  'INOVAPAY-wallet',
  'InstaDebit',
  'instant-bank-transfer',
  'Interac-online',
  'Interac-eTransfer',
  'Interac-express-connect',
  'Interac',
  'invoice',
  'iWallet',
  'Jeton',
  'jpay',
  'Khelocard',
  'Klarna',
  'Litecoin',
  'loonie',
  'LPG-online',
  'LPG-payment-card',
  'Megafon',
  'MiFinity-eWallet',
  'miscellaneous',
  'Bancontact',
  'MTS',
  'MuchBetter',
  'MyFatoorah',
  'Neosurf',
  'Netbanking',
  'Neteller',
  'Nordea-Solo',
  'OchaPay',
  'online-bank-transfer',
  'Onlineueberweisen',
  'oriental-wallet',
  'OXXO',
  'Pagsmile-lottery',
  'Pagsmile-deposit-express',
  'PayCash',
  'Payeer',
  'PaymentAsia-crypto',
  'Paysafecard',
  'PayTabs',
  'Pay4Fun',
  'Paymero',
  'Paymero-QR',
  'PayULatam',
  'Perfect-money',
  'Piastrix',
  'PIX',
  'PinPay',
  'phone',
  'PhonePe',
  'POLi',
  'PostFinance-card',
  'PostFinance-e-finance',
  'Przelewy24',
  'QIWI',
  'QQPay',
  'Resurs',
  'SEPA',
  'Siirto',
  'Skrill',
  'Skrill Rapid Transfer',
  'SMSVoucher',
  'Sofort',
  'SparkPay',
  'swift-dbt',
  'Tele2',
  'Terminaly-RF',
  'Tether',
  'ToditoCash-card',
  'Trustly',
  'TWINT',
  'UniCrypt',
  'UPayCard',
  'UPI',
  'VCreditos',
  'VenusPoint',
  'voucher',
  'voucher-2',
  'voucher-3',
  'voucher-4',
  'Webmoney',
  'Webpay',
  'Webpay-2',
  'Webpay Card',
  'WeChat Pay',
  'XPay-P2P',
  'XPay-QR',
  'Yandex-money',
  'Zotapay',
  'Zimpler',
]).annotate({ description: 'The payment method.' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentCardBrandSchema = Schema.Literals([
  'Visa',
  'MasterCard',
  'American Express',
  'Discover',
  'Maestro',
  'Solo',
  'Electron',
  'JCB',
  'Voyager',
  'Diners Club',
  'Switch',
  'Laser',
  'China UnionPay',
  'AstroPay Card',
]).annotate({ description: 'Payment Card brand.' })

export type PaymentCardBrand = Schema.Schema.Type<typeof PaymentCardBrandSchema>

export const GatewayAccountSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        SelfLinkSchema,
        OnBoardingUrlLinkSchema,
        DynamicIpnLinkSchema,
        StaticIpnLinkSchema,
      ]),
    )
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  acceptedCurrencies: Schema.Array(Schema.String).annotate({
    description: 'Accepted currencies (array of the currency three letter codes).',
  }),
  acquirerName: AcquirerNameSchema.pipe(Schema.withDecodingDefault(Effect.succeed('Other'))),
  additionalFilters: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
      jsonSchemaExamples: ['amount:1..100;bin:411111,444433'],
    }),
  ),
  approvalWindowTtl: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(300),
    Schema.isLessThanOrEqualTo(16777215),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(3600)))
    .annotate({
      description:
        'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
    }),
  cityField: Schema.optionalKey(
    Schema.String.annotate({
      description: "The gateway account's city field (also known as line 2 descriptor).",
    }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Gateway Account created time.' }),
  ),
  dccForceCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
    }),
  ),
  dccMarkup: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-10000),
      Schema.isLessThanOrEqualTo(10000),
    ).annotate({ description: 'Dynamic currency conversion markup in basis points.' }),
  ),
  descriptor: Schema.optionalKey(
    Schema.String.annotate({ description: "The gateway account's descriptor." }),
  ),
  digitalWallets: Schema.optionalKey(DigitalWalletsSchema),
  dynamicDescriptor: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'True, if Gateway Account allows dynamic descriptor.' }),
  excludedDccQuoteCurrencies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Excluded Dynamic Currency Conversion Quote Currencies.',
    }),
  ),
  gatewayName: GatewayNameSchema,
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The gateway identifier string.', readOnly: true }),
  ),
  isDown: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if gateway is currently in downtime period.',
      readOnly: true,
    }),
  ),
  merchantCategoryCode: Schema.String.check(Schema.isPattern(/^[0-9]{4}$/))
    .pipe(Schema.withDecodingDefault(Effect.succeed('0000')))
    .annotate({ description: "The gateway account's merchant category code." }),
  method: PaymentMethodSchema,
  monthlyLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Monthly Limit.',
    }),
  ),
  organizationId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'Organization ID.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  paymentCardSchemes: Schema.optionalKey(
    Schema.Array(PaymentCardBrandSchema).annotate({ description: 'Accepted payment card brands.' }),
  ),
  reconciliationWindowEnabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
  }),
  reconciliationWindowTtl: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(16777215),
    ).annotate({
      description:
        'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'pending', 'closed']).annotate({
      description: "The gateway account's status.",
      readOnly: true,
    }),
  ),
  sticky: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
  }),
  threeDSecure: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'True, if Gateway Account allows 3DSecure.',
  }),
  timeout: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(120),
      ),
    ).annotate({ description: 'Gateway Account request timeout in seconds.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Gateway Account token.',
      jsonSchemaExamples: ['TwiX3f92k4AiBE27BzTbQ38hHjicBz_w'],
      readOnly: true,
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Gateway Account updated time.' }),
  ),
})

export type GatewayAccount = Schema.Schema.Type<typeof GatewayAccountSchema>

export const ThreeDSecureServerNameSchema = Schema.Literals([
  'Payvision3dsServer',
  'Wirecard3dsServer',
  'Ilixium3dsServer',
  'DataCash3dsServer',
  'Paysafe3dsServer',
  'Ingenico3dsServer',
  'CardinalCommerce3dsServer',
  'Paay3dsServer',
  'Panamerican3dsServer',
  'eMerchantPay3dsServer',
  'SecureTrading3dsServer',
  'Clearhaus3dsServer',
  'Other',
  'ThreeDSecureIO3dsServer',
  'WorldlineAtosFrankfurt3dsServer',
  'Piastrix3dsServer',
  'NGenius3dsServer',
  'Stripe3dsServer',
]).annotate({ description: 'The Merchant plug-in Name.' })

export type ThreeDSecureServerName = Schema.Schema.Type<typeof ThreeDSecureServerNameSchema>

export const A1Gateway3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'A1Gateway 3DS Servers.' })

export type A1Gateway3dsServers = Schema.Schema.Type<typeof A1Gateway3dsServersSchema>

export const A1GatewaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'A1Gateway account ID.' }),
      password: Schema.String.annotate({ description: 'A1Gateway password.' }),
    }).annotate({ description: 'A1Gateway credentials object.' }),
    threeDSecureServer: Schema.optionalKey(A1Gateway3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'A1Gateway config.' })

export type A1Gateway = Schema.Schema.Type<typeof A1GatewaySchema>

export const AMLSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description: 'The links related to resource, including links provided by the list.',
        readOnly: true,
      }),
  ),
  address: Schema.Array(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Street Address Line 1.',
          readOnly: true,
        }),
      ),
      address2: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Street Address Line 2.',
          readOnly: true,
        }),
      ),
      birthplace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'This address is their birth place.',
        readOnly: true,
      }),
      city: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'City.', readOnly: true }),
      ),
      country: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Country.', readOnly: true }),
      ),
      region: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'State/Province/Region.',
          readOnly: true,
        }),
      ),
    }),
  ).annotate({ description: 'Addresses related to the identity.', readOnly: true }),
  aliases: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        authenticity: Schema.optionalKey(
          Schema.Literals(['strong', 'weak', 'unknown']).annotate({
            description: 'The level of confidence in the alias.',
            readOnly: true,
          }),
        ),
        firstName: Schema.optionalKey(
          Schema.String.annotate({ description: 'First name of alias.', readOnly: true }),
        ),
        lastName: Schema.optionalKey(
          Schema.String.annotate({ description: 'Last name of alias.', readOnly: true }),
        ),
      }),
    ).annotate({ description: 'List of aliases, if any.', readOnly: true }),
  ),
  comments: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Extra information (the content varies per list).',
      readOnly: true,
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Literals(['weak', 'medium', 'strong', 'very-strong']).annotate({
      description: "The source list's confidence in information.",
      readOnly: true,
    }),
  ),
  dob: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'Date of birth.',
        jsonSchemaExamples: ['1706-01-17T00:00:00.000Z'],
        readOnly: true,
      }),
    ).annotate({ description: 'One or more possible dates of birth.', readOnly: true }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'First Name.',
      jsonSchemaExamples: ['Benjamin'],
      readOnly: true,
    }),
  ),
  gender: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Gender of returned identity (if `type` is `individual`).',
      readOnly: true,
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last Name. `null` if it is a single-name entity.',
      jsonSchemaExamples: ['Franklin'],
      readOnly: true,
    }),
  ),
  legalBasis: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of references to legal documents if they exist.',
      readOnly: true,
    }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({ description: 'The nationality of the identity.', readOnly: true }),
  ),
  passport: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        number: Schema.optionalKey(
          Schema.String.annotate({ description: 'Passport number.', readOnly: true }),
        ),
        registrationDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'Passport registration date.', readOnly: true }),
        ),
      }),
    ).annotate({ description: 'Passport information.', readOnly: true }),
  ),
  regime: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Regime.',
      jsonSchemaExamples: ['United States Government'],
      readOnly: true,
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Which list this came from.', readOnly: true }),
  ),
  sourceType: Schema.optionalKey(
    Schema.Literals(['pep', 'sanctions', 'adverse-media']).annotate({
      description: 'The list type.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'The title of their position.',
      jsonSchemaExamples: [
        [
          'Postmaster General',
          'Ambassador to France',
          'Ambassador to Sweden',
          'Supreme Executive Council of Commonwealth of Pennsylvania',
        ],
      ],
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['individual', 'entity']).annotate({
      description: 'The record type.',
      readOnly: true,
    }),
  ),
})

export type AML = Schema.Schema.Type<typeof AMLSchema>

export const AchPlaidFeatureSchema = Schema.Struct({
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiration time of a `linkToken`.' }),
  ),
  linkToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Plaid `linkToken` for frontend integrations.' }),
  ),
  name: Schema.optionalKey(Schema.Literal('Plaid').annotate({ description: 'The feature name.' })),
})

export type AchPlaidFeature = Schema.Schema.Type<typeof AchPlaidFeatureSchema>

export const AclPermissionsSchema = Schema.Array(Schema.String).annotate({
  jsonSchemaExamples: [
    [
      'PostFile',
      'StorefrontGetAccount',
      'StorefrontGetWebsite',
      'StorefrontGetKycDocumentCollection',
      'StorefrontGetKycDocument',
      'StorefrontPostKycDocument',
    ],
  ],
})

export type AclPermissions = Schema.Schema.Type<typeof AclPermissionsSchema>

export const ApiKeyScopeSchema = Schema.Struct({
  customFieldName: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[\w-]+$/),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    ).annotate({ description: 'The array of custom field names.' }),
  ),
  organizationId: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'The array of account identifier strings.',
    }),
  ),
  planId: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'The array of plan identifier strings.',
    }),
  ),
  productId: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'The array of product identifier strings.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ organizationId: ['organizationId-id-1'] }] })

export type ApiKeyScope = Schema.Schema.Type<typeof ApiKeyScopeSchema>

export const AclSchema = Schema.Array(
  Schema.Struct({
    permissions: AclPermissionsSchema.annotate({
      description:
        'Specify individual permission here if creating a restricted API key. Use wildcard `*` for full access.',
    }),
    scope: ApiKeyScopeSchema.annotate({ description: 'Api Key scope.' }),
  }),
)

export type Acl = Schema.Schema.Type<typeof AclSchema>

export const AddressMatchesSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer city if it was matched, null otherwise.',
      jsonSchemaExamples: ['London'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date on the document proving the document is recent.',
      jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer first name if it was matched, null otherwise.',
      jsonSchemaExamples: ['John'],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer last name if it was matched, null otherwise.',
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  line1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer address if it was matched, null otherwise.',
      jsonSchemaExamples: ['36 Craven St'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone of the company or agency that sent the document.',
      jsonSchemaExamples: ['(123) 456-7890'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer postal code if it was matched, null otherwise.',
      jsonSchemaExamples: ['WC2N 5NF'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer region if it was matched, null otherwise.',
      jsonSchemaExamples: ['London'],
    }),
  ),
  uniqueWords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of unique words in the document.',
      jsonSchemaExamples: [175],
    }),
  ),
  uniqueWordsResult: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that indicates if the unique words passed the threshold.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  wordCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of words in the document.',
      jsonSchemaExamples: [350],
    }),
  ),
  wordCountResult: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that indicates if the word count passed the threshold.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
})

export type AddressMatches = Schema.Schema.Type<typeof AddressMatchesSchema>

export const AdyenSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Adyen api key.' }),
      merchantAccount: Schema.String.annotate({ description: 'Adyen merchant account.' }),
    }).annotate({ description: 'Adyen credentials object.' }),
    settings: Schema.Struct({
      url: Schema.String.annotate({ description: 'Adyen post URL.' }),
    }).annotate({ description: 'Adyen settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Adyen config.' })

export type Adyen = Schema.Schema.Type<typeof AdyenSchema>

export const AirpaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Airpay api key.' }),
      merchantId: Schema.String.annotate({ description: 'Airpay merchant ID.' }),
      password: Schema.String.annotate({ description: 'Airpay password.' }),
      username: Schema.String.annotate({ description: 'Airpay username.' }),
    }).annotate({ description: 'Airpay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Airpay config.' })

export type Airpay = Schema.Schema.Type<typeof AirpaySchema>

export const AlternativePaymentInstrumentSchema = Schema.Struct({
  method: PaymentMethodSchema,
  paymentInstrumentId: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The payment instrument ID.' }),
  ),
}).annotate({ description: 'Alternative payment method instrument.' })

export type AlternativePaymentInstrument = Schema.Schema.Type<
  typeof AlternativePaymentInstrumentSchema
>

export const CustomerLinkSchema = LinkSchema

export type CustomerLink = Schema.Schema.Type<typeof CustomerLinkSchema>

export const LeadSourceDataSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, CustomerLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  affiliate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source affiliate (eg 123, Bob Smith).' }),
  ),
  campaign: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source campaign (eg go-big-123).' }),
  ),
  clickId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source click id (may come from an ad server).' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source content (eg smiley faces).' }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Lead source created time.' }),
  ),
  medium: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source medium (eg search, display).' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lead source path url (eg www.example.com/some/landing/path).',
    }),
  ),
  referrer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
    }),
  ),
  salesAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source sales agent (eg James Bond).' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source origin (eg google, yahoo).' }),
  ),
  subAffiliate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
    }),
  ),
  term: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lead source term (eg salt shakers).' }),
  ),
})

export type LeadSourceData = Schema.Schema.Type<typeof LeadSourceDataSchema>

export const LeadSourceSchema = (() => {
  const M0 = LeadSourceDataSchema
  const M1 = Schema.Struct({
    original: Schema.optionalKey(LeadSourceDataSchema.annotate({ readOnly: true })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type LeadSource = Schema.Schema.Type<typeof LeadSourceSchema>

export const LeadSourceEmbedSchema = Schema.Struct({
  leadSource: Schema.optionalKey(LeadSourceSchema),
}).annotate({ description: 'Lead Source object.', readOnly: true })

export type LeadSourceEmbed = Schema.Schema.Type<typeof LeadSourceEmbedSchema>

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export type DefaultPaymentInstrumentLink = Schema.Schema.Type<
  typeof DefaultPaymentInstrumentLinkSchema
>

export const LeadSourceLinkSchema = LinkSchema

export type LeadSourceLink = Schema.Schema.Type<typeof LeadSourceLinkSchema>

export const WebsiteLinkSchema = LinkSchema

export type WebsiteLink = Schema.Schema.Type<typeof WebsiteLinkSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({ description: 'ISO 4217 alphabetic currency code.', jsonSchemaExamples: ['USD'] })

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const CustomerAverageValueSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Average approved payment amount in Merchant's reporting currency.",
    }),
  ),
  amountUsd: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Average approved payment amount in USD.' }),
  ),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: "Merchant's reporting currency." }),
  ),
}).annotate({ readOnly: true })

export type CustomerAverageValue = Schema.Schema.Type<typeof CustomerAverageValueSchema>

export const ResourceCustomFieldsSchema = Schema.Struct({})
  .pipe(Schema.withDecodingDefault(Effect.succeed({})))
  .annotate({
    description:
      'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
    jsonSchemaExamples: [{ foo: 'bar' }],
  })

export type ResourceCustomFields = Schema.Schema.Type<typeof ResourceCustomFieldsSchema>

export const VaultedInstrumentSchema = Schema.Struct({
  method: PaymentMethodSchema.annotate({
    description:
      'The payment method supported vault.\nSee [Payment Instruments API](https://api-reference.rebilly.com/tag/Payment-Instruments).\n',
  }),
  paymentInstrumentId: ResourceIdSchema.annotate({
    description: 'The payment instrument identifier.',
  }),
}).annotate({ description: 'Vaulted payment instrument.' })

export type VaultedInstrument = Schema.Schema.Type<typeof VaultedInstrumentSchema>

export const CashInstrumentSchema = Schema.Struct({
  method: Schema.Literal('cash'),
  receivedBy: Schema.optionalKey(Schema.String.annotate({ description: "The receiver's name." })),
}).annotate({ description: 'Cash payment instrument object.' })

export type CashInstrument = Schema.Schema.Type<typeof CashInstrumentSchema>

export const CheckInstrumentSchema = Schema.Struct({
  method: Schema.Literal('cash'),
  reference: Schema.optionalKey(Schema.String.annotate({ description: 'Reference data.' })),
}).annotate({ description: 'Check payment instrument object.' })

export type CheckInstrument = Schema.Schema.Type<typeof CheckInstrumentSchema>

export const PaymentInstrumentSchema = Schema.Union([
  VaultedInstrumentSchema,
  AlternativePaymentInstrumentSchema,
  CashInstrumentSchema,
  CheckInstrumentSchema,
])

export type PaymentInstrument = Schema.Schema.Type<typeof PaymentInstrumentSchema>

export const CustomerLifetimeRevenueSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Revenue amount in Merchant's reporting currency." }),
  ),
  amountUsd: Schema.optionalKey(Schema.Number.annotate({ description: 'Revenue amount in USD.' })),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: "Merchant's reporting currency." }),
  ),
}).annotate({ readOnly: true })

export type CustomerLifetimeRevenue = Schema.Schema.Type<typeof CustomerLifetimeRevenueSchema>

export const ContactEmailsSchema = Schema.Array(
  Schema.Struct({
    label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 45, {
        expected: 'a string of at most 45 characters',
      }),
    ).annotate({ description: 'The email label.', jsonSchemaExamples: ['main'] }),
    primary: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if email is primary.',
        jsonSchemaExamples: [true],
      }),
    ),
    value: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The email value.', jsonSchemaExamples: ['rebilly@example.com'] }),
  }),
).annotate({ description: 'The list of emails.' })

export type ContactEmails = Schema.Schema.Type<typeof ContactEmailsSchema>

export const ContactPhoneNumbersSchema = Schema.Array(
  Schema.Struct({
    label: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 45, {
        expected: 'a string of at most 45 characters',
      }),
    ).annotate({ description: 'The phone label.', jsonSchemaExamples: ['main'] }),
    primary: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if phone is primary.',
        jsonSchemaExamples: [true],
      }),
    ),
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The phone value.', jsonSchemaExamples: ['512-710-1640'] }),
  }),
).annotate({ description: 'The list of phone numbers.' })

export type ContactPhoneNumbers = Schema.Schema.Type<typeof ContactPhoneNumbersSchema>

export const ContactObjectSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\/\pL,.#;:()']+$/),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    ).annotate({
      description: 'The contact street address.',
      jsonSchemaExamples: ['36 Craven St'],
    }),
  ),
  address2: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\/\pL,.#;:()']+$/),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    ).annotate({ description: 'The contact street address (second line).' }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\pL,.']+$/),
        Schema.makeFilter((input) => [...input].length <= 45, {
          expected: 'a string of at most 45 characters',
        }),
      ),
    ).annotate({ description: 'The contact city.', jsonSchemaExamples: ['London'] }),
  ),
  country: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[A-Z]{2}$/),
        Schema.makeFilter((input) => [...input].length <= 2, {
          expected: 'a string of at most 2 characters',
        }),
      ),
    ).annotate({
      description: 'The contact country ISO Alpha-2 code.',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  emails: Schema.optionalKey(ContactEmailsSchema),
  firstName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\pL,.']+$/),
        Schema.makeFilter((input) => [...input].length <= 45, {
          expected: 'a string of at most 45 characters',
        }),
      ),
    ).annotate({ description: 'The contact first name.', jsonSchemaExamples: ['Benjamin'] }),
  ),
  hash: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        'A hash that can be used to compare multiple contacts for identical attribute values.',
      jsonSchemaExamples: ['056ae6d97c788b9e98b049ebafd7b229bf852221'],
      readOnly: true,
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\pL,.']+$/),
        Schema.makeFilter((input) => [...input].length <= 45, {
          expected: 'a string of at most 45 characters',
        }),
      ),
    ).annotate({ description: 'The contact last name.', jsonSchemaExamples: ['Franklin'] }),
  ),
  organization: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\pL,.']+$/),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'The contact organization.',
      jsonSchemaExamples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
    }),
  ),
  phoneNumbers: Schema.optionalKey(ContactPhoneNumbersSchema),
  postalCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-]+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ description: 'The contact postal code.', jsonSchemaExamples: ['WC2N 5NF'] }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\w\s\-\/\pL,.#;:()']+$/),
        Schema.makeFilter((input) => [...input].length <= 45, {
          expected: 'a string of at most 45 characters',
        }),
      ),
    ).annotate({ description: 'The contact region (state).', jsonSchemaExamples: ['London'] }),
  ),
})

export type ContactObject = Schema.Schema.Type<typeof ContactObjectSchema>

export const TagSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: "The tag's created time." }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The tag's identifier string.", readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[@~\-\.\w\s]+$/),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The tag is unique name, which is case-insensitive.',
    jsonSchemaExamples: ['New'],
  }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: "The tag's updated time." }),
  ),
}).annotate({ description: 'Tag.' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const CustomerSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([LeadSourceEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        SelfLinkSchema,
        DefaultPaymentInstrumentLinkSchema,
        LeadSourceLinkSchema,
        WebsiteLinkSchema,
      ]),
    )
      .check(Schema.isMinLength(3))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  averageValue: Schema.optionalKey(CustomerAverageValueSchema),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The customer created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  defaultPaymentInstrument: Schema.optionalKey(PaymentInstrumentSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The customer's email.", readOnly: true }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name.", readOnly: true }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The customer identifier string.', readOnly: true }),
  ),
  invoiceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
      readOnly: true,
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name.", readOnly: true }),
  ),
  lastPaymentTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({
      description: 'The most recent time of an approved payment for the customer.',
    }),
  ),
  lifetimeRevenue: Schema.optionalKey(CustomerLifetimeRevenueSchema),
  paymentCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of approved payments for the customer.',
      readOnly: true,
    }),
  ),
  paymentToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
      writeOnly: true,
    }),
  ),
  primaryAddress: Schema.optionalKey(ContactObjectSchema),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagSchema).annotate({ description: "A list of customer's tags.", readOnly: true }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The customer updated time.' }),
  ),
  websiteId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "The website's ID." })),
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CustomerEmbedSchema = Schema.Struct({
  customer: Schema.optionalKey(CustomerSchema),
}).annotate({ description: 'Customer object.', readOnly: true })

export type CustomerEmbed = Schema.Schema.Type<typeof CustomerEmbedSchema>

export const AlternativePaymentMethodsSchema = Schema.Literals([
  'cash',
  'check',
  'paypal',
  'AdvCash',
  'Alfa-click',
  'Alipay',
  'AstroPay Card',
  'AstroPay-GO',
  'bank-transfer',
  'bank-transfer-2',
  'bank-transfer-3',
  'bank-transfer-4',
  'bank-transfer-5',
  'bank-transfer-6',
  'bank-transfer-7',
  'bank-transfer-8',
  'bank-transfer-9',
  'Beeline',
  'Belfius-direct-net',
  'bitcoin',
  'Boleto',
  'cash-deposit',
  'CASHlib',
  'CashToCode',
  'China UnionPay',
  'CODVoucher',
  'Conekta-oxxo',
  'Cupon-de-pagos',
  'cryptocurrency',
  'domestic-cards',
  'echeck',
  'ecoPayz',
  'ecoVoucher',
  'EPS',
  'ePay.bg',
  'eZeeWallet',
  'Flexepin',
  'Giropay',
  'Gpaysafe',
  'Google Pay',
  'iDebit',
  'iDEAL',
  'ING-homepay',
  'INOVAPAY-pin',
  'INOVAPAY-wallet',
  'InstaDebit',
  'instant-bank-transfer',
  'Interac',
  'Interac-online',
  'Interac-eTransfer',
  'invoice',
  'iWallet',
  'Jeton',
  'jpay',
  'Khelocard',
  'Klarna',
  'loonie',
  'Megafon',
  'MiFinity-eWallet',
  'miscellaneous',
  'Bancontact',
  'MTS',
  'MuchBetter',
  'Neosurf',
  'Netbanking',
  'Neteller',
  'Nordea-Solo',
  'OchaPay',
  'online-bank-transfer',
  'Onlineueberweisen',
  'oriental-wallet',
  'OXXO',
  'Pagsmile-deposit-express',
  'Pagsmile-lottery',
  'PayCash',
  'Payeer',
  'PaymentAsia-crypto',
  'Paymero',
  'Perfect-money',
  'Piastrix',
  'plaid-account',
  'PayTabs',
  'Paysafecard',
  'Paysafecash',
  'Pay4Fun',
  'PinPay',
  'phone',
  'PhonePe',
  'POLi',
  'PostFinance-card',
  'PostFinance-e-finance',
  'Przelewy24',
  'QIWI',
  'QQPay',
  'Resurs',
  'SEPA',
  'Skrill',
  'Skrill Rapid Transfer',
  'SMSVoucher',
  'Sofort',
  'SparkPay',
  'swift-dbt',
  'Tele2',
  'Terminaly-RF',
  'ToditoCash-card',
  'Trustly',
  'UPayCard',
  'UPI',
  'VCreditos',
  'VenusPoint',
  'voucher',
  'voucher-2',
  'voucher-3',
  'voucher-4',
  'Webmoney',
  'Webpay',
  'Webpay-2',
  'Webpay Card',
  'WeChat Pay',
  'XPay-P2P',
  'XPay-QR',
  'Yandex-money',
  'Zotapay',
  'Zimpler',
])

export type AlternativePaymentMethods = Schema.Schema.Type<typeof AlternativePaymentMethodsSchema>

export const BrowserDataSchema = Schema.Struct({
  colorDepth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(48),
  ).annotate({
    description:
      "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
    jsonSchemaExamples: [24],
  }),
  isJavaEnabled: Schema.Boolean.annotate({
    description:
      'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
  }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 8, {
      expected: 'a string of at most 8 characters',
    }),
  ).annotate({
    description: "The browser's language settings returned from the `navigator.language` property.",
    jsonSchemaExamples: ['en-US'],
  }),
  screenHeight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({
    description: "The browser's screen height returned from the `screen.height` property.",
    jsonSchemaExamples: [1080],
  }),
  screenWidth: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(65535),
  ).annotate({
    description: "The browser's screen width returned from the `screen.width` property.",
    jsonSchemaExamples: [1920],
  }),
  timeZoneOffset: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-1410),
    Schema.isLessThanOrEqualTo(1410),
  ).annotate({
    description:
      "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
    jsonSchemaExamples: [300],
  }),
}).annotate({ description: 'Browser data used for 3DS and risk scoring.' })

export type BrowserData = Schema.Schema.Type<typeof BrowserDataSchema>

export const HttpHeadersSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'The HTTP headers.',
  jsonSchemaExamples: [
    {
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Content-Type': 'application/json',
    },
  ],
})

export type HttpHeaders = Schema.Schema.Type<typeof HttpHeadersSchema>

export const RiskMetadataSchema = Schema.Struct({
  accuracyRadius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Accuracy radius for specified ipAddress (kilometers).',
      readOnly: true,
    }),
  ),
  browserData: Schema.optionalKey(BrowserDataSchema),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City for specified ipAddress.',
      jsonSchemaExamples: ['New York'],
      readOnly: true,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({
      description: 'Country ISO Alpha-2 code for specified ipAddress.',
      jsonSchemaExamples: ['US'],
      readOnly: true,
    }),
  ),
  deviceVelocity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
      readOnly: true,
    }),
  ),
  distance: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Distance between IP Address and Billing Address geolocation (kilometers).',
      readOnly: true,
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The fingerprint.', jsonSchemaExamples: ['pIUt3xbgX3l9g3YDiLbx'] }),
  ),
  hasMismatchedBankCountry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the bank country and geo-IP address are not the same.',
      readOnly: true,
    }),
  ),
  hasMismatchedBillingAddressCountry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the billing address country and geo-IP address are not the same.',
      readOnly: true,
    }),
  ),
  hasMismatchedHolderName: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if the customer's name from billing address and from customer's primary address are not the same.",
      readOnly: true,
    }),
  ),
  hasMismatchedTimeZone: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the browser time zone and IP address associated time zone are not the same.',
      readOnly: true,
    }),
  ),
  httpHeaders: Schema.optionalKey(HttpHeadersSchema),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's IP.",
      jsonSchemaExamples: ['93.92.91.90'],
    }),
  ),
  isHosting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if customer's ip address is related to hosting.",
      readOnly: true,
    }),
  ),
  isProxy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if customer's ip address is related to proxy.",
      readOnly: true,
    }),
  ),
  isTor: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if customer's ip address is related to TOR.",
      readOnly: true,
    }),
  ),
  isVpn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "True if customer's ip address is related to VPN.",
      readOnly: true,
    }),
  ),
  isp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internet Service Provider name, if available.',
      readOnly: true,
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude for specified ipAddress.', readOnly: true }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude for specified ipAddress.', readOnly: true }),
  ),
  paymentInstrumentVelocity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
      readOnly: true,
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'Postal code for specified ipAddress.', readOnly: true }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Region for specified ipAddress.',
      jsonSchemaExamples: ['NY'],
      readOnly: true,
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Risk score computed per all the factors.',
      readOnly: true,
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time zone for specified ipAddress.',
      jsonSchemaExamples: ['America/New_York'],
      readOnly: true,
    }),
  ),
  vpnServiceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'VPN service name, if available.', readOnly: true }),
  ),
}).annotate({ description: 'Risk metadata used for 3DS and risk scoring.' })

export type RiskMetadata = Schema.Schema.Type<typeof RiskMetadataSchema>

export const AlternativePaymentInstrument2Schema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([CustomerEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, CustomerLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Links related to the resource.', readOnly: true }),
  ),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The payment instrument created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "Customer's ID." })),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ description: 'The payment instrument ID.' })),
  method: Schema.optionalKey(
    AlternativePaymentMethodsSchema.annotate({ description: 'The method of payment instrument.' }),
  ),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'deactivated']).annotate({
      description: 'The payment instrument status.',
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The payment instrument updated time.' }),
  ),
})

export type AlternativePaymentInstrument2 = Schema.Schema.Type<
  typeof AlternativePaymentInstrument2Schema
>

export const CommonPaymentTokenSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Token created time.' }),
  ),
  expirationTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Token expiration time.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The token identifier string.', readOnly: true }),
  ),
  isUsed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the token was already used.',
    readOnly: true,
  }),
  leadSource: Schema.optionalKey(LeadSourceSchema.annotate({ writeOnly: true })),
  method: Schema.String,
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Token updated time.' }),
  ),
  usageTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Token usage time.' }),
  ),
})

export type CommonPaymentToken = Schema.Schema.Type<typeof CommonPaymentTokenSchema>

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export type AlternativePaymentToken = Schema.Schema.Type<typeof AlternativePaymentTokenSchema>

export const AmexVPCSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accessCode: Schema.String.annotate({ description: 'Access Code.' }),
      merchantId: Schema.String.annotate({ description: 'Merchant ID.' }),
      password: Schema.String.annotate({
        description: 'Password (used for refund, void and capture).',
      }),
      user: Schema.String.annotate({ description: 'User (used for refund, void and capture).' }),
    }).annotate({ description: 'AmexVPC credentials object.' }),
    settings: Schema.Struct({
      url: Schema.String.annotate({ description: 'Virtual Payment Client URL.' }),
    }).annotate({ description: 'AmexVPC settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'AmexVPC config.' })

export type AmexVPC = Schema.Schema.Type<typeof AmexVPCSchema>

export const AmountAdjustmentSchema = Schema.Struct({
  method: Schema.Literals(['none', 'partial', 'discount']),
})

export type AmountAdjustment = Schema.Schema.Type<typeof AmountAdjustmentSchema>

export const AmountAdjustmentToleranceSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(5),
).annotate({ description: 'Tolerance percentage for settled amount.', jsonSchemaExamples: [5] })

export type AmountAdjustmentTolerance = Schema.Schema.Type<typeof AmountAdjustmentToleranceSchema>

export const ApcoPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      MerchantID: Schema.String.annotate({ description: 'ApcoPay merchant ID.' }),
      MerchantPassword: Schema.String.annotate({ description: 'ApcoPay merchant password.' }),
      profileID: Schema.String.annotate({ description: 'ApcoPay profile ID.' }),
      secretWord: Schema.String.annotate({ description: 'ApcoPay secret word.' }),
    }).annotate({ description: 'ApcoPay credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        method: Schema.Literals([
          'AFTERPAY',
          'IDEAL',
          'CREDITCLICK',
          'BANCONTACT',
          'ONLINEUBERWEISEN',
        ]).annotate({ description: "ApcoPay's method." }),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ApcoPay config.' })

export type ApcoPay = Schema.Schema.Type<typeof ApcoPaySchema>

export const DigitalWalletValidationSchema = Schema.Struct({
  type: Schema.Literal('Apple Pay').annotate({
    description: 'Type of the digital wallet to validate.',
  }),
})

export type DigitalWalletValidation = Schema.Schema.Type<typeof DigitalWalletValidationSchema>

export const ApplePayValidationSchema = (() => {
  const M0 = DigitalWalletValidationSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.String),
    validationRequest: Schema.Struct({
      displayName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A name of your store, suitable for display.',
          jsonSchemaExamples: ['My Store'],
        }),
      ),
      domainName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
          jsonSchemaExamples: ['www.example.com'],
        }),
      ),
      validationURL: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL provided by the Apple Pay SDK to perform the validation.',
        }),
      ),
    }).annotate({ description: 'The validation request.', writeOnly: true }),
    validationResponse: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The validation response to use by the Apple Pay SDK to proceed.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Apple Pay session validation.' })

export type ApplePayValidation = Schema.Schema.Type<typeof ApplePayValidationSchema>

export const ApprovalUrlLinkSchema = LinkSchema

export type ApprovalUrlLink = Schema.Schema.Type<typeof ApprovalUrlLinkSchema>

export const AsiaPaymentGatewaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantNumber: Schema.String.annotate({
        description: 'AsiaPaymentGateway merchant number.',
      }),
      secretKey: Schema.String.annotate({ description: 'AsiaPaymentGateway secret key for hash.' }),
    }).annotate({ description: 'AsiaPaymentGateway credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'AsiaPaymentGateway config.' })

export type AsiaPaymentGateway = Schema.Schema.Type<typeof AsiaPaymentGatewaySchema>

export const AstroPayCardSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      api_key: Schema.optionalKey(
        Schema.String.annotate({ description: 'One Touch Astropay API key.' }),
      ),
      secret_key: Schema.String.annotate({ description: 'AstroPay Card secret key.' }),
      x_login: Schema.String.annotate({ description: 'AstroPay Card login.' }),
      x_tran_key: Schema.String.annotate({ description: 'AstroPay Card transaction key.' }),
    }).annotate({ description: 'AstroPay Card credentials object.' }),
    settings: Schema.Struct({
      oneTouchApi: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Use One Touch Astropay API.',
      }),
    }).annotate({ description: 'AstroPay Card settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'AstroPay Card config.' })

export type AstroPayCard = Schema.Schema.Type<typeof AstroPayCardSchema>

export const FileDownloadLinkSchema = LinkSchema

export type FileDownloadLink = Schema.Schema.Type<typeof FileDownloadLinkSchema>

export const SignedLinkLinkSchema = LinkSchema

export type SignedLinkLink = Schema.Schema.Type<typeof SignedLinkLinkSchema>

export const PermalinkLinkSchema = LinkSchema

export type PermalinkLink = Schema.Schema.Type<typeof PermalinkLinkSchema>

export const FileSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        SelfLinkSchema,
        FileDownloadLinkSchema,
        SignedLinkLinkSchema,
        PermalinkLinkSchema,
      ]),
    )
      .check(Schema.isMinLength(3))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The upload date/time.' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'The File description.' })),
  extension: Schema.optionalKey(Schema.String.annotate({ description: 'The File extension.' })),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Image height, applicable to images only.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ readOnly: true })),
  isPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
    }),
  ),
  mime: Schema.optionalKey(
    Schema.Literals([
      'image/png',
      'image/jpeg',
      'image/gif',
      'application/pdf',
      'audio/mpeg',
    ]).annotate({ description: 'The mime type.', readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Original File name.' })),
  sha1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hash sum of the file.', readOnly: true }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The File size in bytes.',
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'The tags list.' })),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The latest update date/time.' }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Image width, applicable to images only.',
      readOnly: true,
    }),
  ),
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileEmbedSchema = Schema.Struct({ file: Schema.optionalKey(FileSchema) }).annotate({
  description: 'File object.',
  readOnly: true,
})

export type FileEmbed = Schema.Schema.Type<typeof FileEmbedSchema>

export const FileLinkSchema = LinkSchema

export type FileLink = Schema.Schema.Type<typeof FileLinkSchema>

export const AttachmentResourceLinkSchema = LinkSchema

export type AttachmentResourceLink = Schema.Schema.Type<typeof AttachmentResourceLinkSchema>

export const AttachmentSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([FileEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]))
      .check(Schema.isMinLength(3))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Creation date/time.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Attachment description.' }),
  ),
  fileId: Schema.String.annotate({ description: 'Linked File object id.' }),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ readOnly: true })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Original Attachment name.' }),
  ),
  relatedId: Schema.String.annotate({ description: 'Linked object Id.' }),
  relatedType: Schema.Literals([
    'customer',
    'dispute',
    'gateway-timeline-comment',
    'invoice',
    'organization',
    'payment',
    'plan',
    'product',
    'subscription',
    'transaction',
    'customer-timeline-comment',
    'transaction-timeline-comment',
    'order-timeline-comment',
  ]).annotate({ description: 'Linked object type.' }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Latest update date/time.' }),
  ),
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const ThreeDSecureResultSchema = Schema.Struct({
  authenticated: Schema.Literals(['yes', 'no', 'not applicable', 'attempted']).annotate({
    description: '3D Secure authentication response status.',
  }),
  enrolled: Schema.Literals(['yes', 'no', 'invalid card/timeout', 'unavailable']).annotate({
    description: 'Is the cardholder enrolled in 3D Secure.',
  }),
  flow: Schema.optionalKey(
    Schema.Literals(['frictionless', 'challenge']).annotate({
      description: '3D Secure 2 authentication flow.',
    }),
  ),
  isDowngraded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If 3D Secure 2 was attempted but downgraded to 3D Secure 1.',
  }),
  liability: Schema.Literals(['protected', 'not protected', 'protected (attempt)']),
  version: Schema.optionalKey(
    Schema.Literals(['1.0.2', '2.1.0', '2.2.0']).annotate({ description: '3D Secure version.' }),
  ),
}).annotate({ readOnly: true })

export type ThreeDSecureResult = Schema.Schema.Type<typeof ThreeDSecureResultSchema>

export const InstrumentReferenceSchema = Schema.Struct({
  method: PaymentMethodSchema,
  paymentInstrumentId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The payment instrument ID.' }),
  ),
})

export type InstrumentReference = Schema.Schema.Type<typeof InstrumentReferenceSchema>

export const CommonTransactionSchema = Schema.Struct({
  '3ds': Schema.optionalKey(ThreeDSecureResultSchema),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The transaction's amount.", readOnly: true }),
  ),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'Billing address.' }),
  ),
  billingDescriptor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
      readOnly: true,
    }),
  ),
  childTransactions: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'The child transaction IDs.',
      readOnly: true,
    }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Transaction created time.' }),
  ),
  currency: Schema.optionalKey(CurrencyCodeSchema.annotate({ readOnly: true })),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "The сustomer's ID." })),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The payment description.' }),
  ),
  gatewayName: Schema.optionalKey(
    GatewayNameSchema.annotate({
      description:
        'Payment Gateway name, available only after the gateway is selected for the transaction.\n',
      readOnly: true,
    }),
  ),
  has3ds: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  hasAmountAdjustment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if transaction has amount adjustment.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The transaction ID.', readOnly: true }),
  ),
  invoiceIds: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: 'The invoice IDs related to transaction.',
      readOnly: true,
    }),
  ),
  isRebill: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  isRetry: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this transaction is retry.', readOnly: true }),
  ),
  parentTransactionId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The parent's transaction ID.", readOnly: true }),
  ),
  paymentInstrument: Schema.optionalKey(InstrumentReferenceSchema),
  planIds: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: "The plan IDs related to transaction's order(s).",
      readOnly: true,
    }),
  ),
  processedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Transaction processed time.' }),
  ),
  purchaseAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
      readOnly: true,
    }),
  ),
  purchaseCurrency: Schema.optionalKey(CurrencyCodeSchema.annotate({ readOnly: true })),
  rebillNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The transaction's rebill number.",
      readOnly: true,
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
    }),
  ),
  requestAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
      readOnly: true,
    }),
  ),
  requestCurrency: Schema.optionalKey(CurrencyCodeSchema.annotate({ readOnly: true })),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
    }),
  ),
  result: Schema.optionalKey(
    Schema.Literals(['abandoned', 'approved', 'canceled', 'declined', 'unknown']).annotate({
      description: 'Transaction result.',
      readOnly: true,
    }),
  ),
  retryNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The position in the sequence of retries.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'completed',
      'conn-error',
      'disputed',
      'never-sent',
      'offsite',
      'partially-refunded',
      'pending',
      'refunded',
      'sending',
      'suspended',
      'timeout',
      'voided',
      'waiting-approval',
      'waiting-capture',
      'waiting-gateway',
      'waiting-refund',
    ]).annotate({ description: 'Transaction status.', readOnly: true }),
  ),
  subscriptionIds: Schema.optionalKey(
    Schema.Array(ResourceIdSchema).annotate({
      description: "The orders IDs related to transaction's invoice(s).",
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      '3ds-authentication',
      'authorize',
      'capture',
      'credit',
      'refund',
      'sale',
      'void',
    ]).annotate({ description: 'Transaction type.', readOnly: true }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Transaction updated time.' }),
  ),
  websiteId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The website ID.', readOnly: true }),
  ),
})

export type CommonTransaction = Schema.Schema.Type<typeof CommonTransactionSchema>

export const GatewayAccountEmbedSchema = Schema.Struct({
  gatewayAccount: Schema.optionalKey(GatewayAccountSchema),
}).annotate({ description: 'Gateway Account object.', readOnly: true })

export type GatewayAccountEmbed = Schema.Schema.Type<typeof GatewayAccountEmbedSchema>

export const WebsiteEmbedSchema = Schema.Struct({
  website: Schema.optionalKey(Schema.Struct({})),
}).annotate({ description: 'Website object.', readOnly: true })

export type WebsiteEmbed = Schema.Schema.Type<typeof WebsiteEmbedSchema>

export const CommonPaymentCardSchema = Schema.Struct({
  bankCountry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment instrument bank country.', readOnly: true }),
  ),
  bankName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment instrument bank name.', readOnly: true }),
  ),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  bin: Schema.optionalKey(
    Schema.String.annotate({
      description: "The card's bin (the PAN's first 6 digits).",
      readOnly: true,
    }),
  ),
  brand: Schema.optionalKey(PaymentCardBrandSchema.annotate({ readOnly: true })),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Payment instrument created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "The сustomer's ID." })),
  cvv: Schema.optionalKey(
    Schema.String.annotate({
      description: "Card's cvv (card verification value).",
      writeOnly: true,
    }),
  ),
  expMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Card's expiration month." }),
  ),
  expYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Card's expiration year." }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The payment instrument ID.', readOnly: true }),
  ),
  last4: Schema.optionalKey(
    Schema.String.annotate({ description: "The PAN's last 4 digits.", readOnly: true }),
  ),
  method: Schema.optionalKey(
    Schema.Literal('payment-card').annotate({
      description: 'The method of payment instrument.',
      readOnly: true,
    }),
  ),
  pan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The card PAN (primary account number).',
      writeOnly: true,
    }),
  ),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  status: Schema.optionalKey(
    Schema.Literals([
      'active',
      'inactive',
      'expired',
      'deactivated',
      'verification-needed',
    ]).annotate({
      description:
        'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Payment instrument updated time.' }),
  ),
})

export type CommonPaymentCard = Schema.Schema.Type<typeof CommonPaymentCardSchema>

export const AuthTransactionLinkSchema = LinkSchema

export type AuthTransactionLink = Schema.Schema.Type<typeof AuthTransactionLinkSchema>

export const CommonBankAccountSchema = Schema.Struct({
  accountNumberType: Schema.Literals(['BBAN', 'IBAN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('BBAN')))
    .annotate({
      description:
        "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
    }),
  accountType: Schema.optionalKey(
    Schema.Literals(['checking', 'savings', 'other']).annotate({
      description: "Bank's account type.",
    }),
  ),
  bankName: Schema.optionalKey(Schema.String.annotate({ description: "Bank's name." })),
  bic: Schema.optionalKey(Schema.String.annotate({ description: 'Bank Identifier Code.' })),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Bank account created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "The customer's ID." })),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique value to identify the bank account. It contains alphanumeric values.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The payment instrument ID.', readOnly: true }),
  ),
  last4: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last 4 digits of the bank account.',
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literal('ach').annotate({
      description: 'The method of payment instrument.',
      readOnly: true,
    }),
  ),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  routingNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Bank's routing number." }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'deactivated']).annotate({
      description: 'Bank account status.',
      readOnly: true,
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Bank account updated time.' }),
  ),
})

export type CommonBankAccount = Schema.Schema.Type<typeof CommonBankAccountSchema>

export const BankAccountSchema = (() => {
  const M0 = CommonBankAccountSchema
  const M1 = Schema.Struct({
    _embedded: Schema.optionalKey(
      Schema.Array(Schema.Union([CustomerEmbedSchema]))
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
    ),
    _links: Schema.optionalKey(
      Schema.Array(Schema.Union([SelfLinkSchema, CustomerLinkSchema]))
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const BankAccountEmbedSchema = Schema.Struct({
  bankAccount: Schema.optionalKey(BankAccountSchema),
}).annotate({ description: 'Bank Account object.', readOnly: true })

export type BankAccountEmbed = Schema.Schema.Type<typeof BankAccountEmbedSchema>

export const InvoiceDiscountSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount that was discounted by this Coupon.' }),
  ),
  couponId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "Coupon's ID." })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Discount description.' })),
  redemptionId: Schema.optionalKey(ResourceIdSchema.annotate({ description: 'Redemption ID.' })),
}).annotate({ readOnly: true })

export type InvoiceDiscount = Schema.Schema.Type<typeof InvoiceDiscountSchema>

export const CommonProductSchema = Schema.Struct({
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The product created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({ description: 'The product description.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The product ID.',
      jsonSchemaExamples: ['membership'],
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The product name.', jsonSchemaExamples: ['Premium membership'] }),
  options: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
    }),
  ),
  requiresShipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the product requires shipping, shipping calculations will be applied.',
      jsonSchemaExamples: [false],
    }),
  ),
  unitLabel: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('unit')))
    .annotate({
      description: 'The unit label, such as per `seat` or per `unit`.',
      jsonSchemaExamples: ['seat'],
    }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The product updated time.' }),
  ),
}).annotate({
  description:
    'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
})

export type CommonProduct = Schema.Schema.Type<typeof CommonProductSchema>

export const ProductSchema = (() => {
  const M0 = CommonProductSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(SelfLinkSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    accountingCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The product accounting code.',
        jsonSchemaExamples: ['4010'],
      }),
    ),
    taxCategoryId: Schema.optionalKey(
      Schema.Literals([
        '00000',
        '99999',
        '20010',
        '40030',
        '51020',
        '51010',
        '31000',
        '30070',
      ]).annotate({ description: "The product's tax category identifier string." }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductEmbedSchema = Schema.Struct({
  product: Schema.optionalKey(ProductSchema),
}).annotate({ description: 'Product object.', readOnly: true })

export type ProductEmbed = Schema.Schema.Type<typeof ProductEmbedSchema>

export const PlanPriceFormulaSchema = Schema.Struct({
  formula: Schema.Literals(['fixed-fee', 'flat-rate', 'stairstep', 'tiered', 'volume']).annotate({
    description:
      'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
  }),
})

export type PlanPriceFormula = Schema.Schema.Type<typeof PlanPriceFormulaSchema>

export const PlanPeriodSchema = Schema.Struct({
  length: Schema.Number.check(Schema.isInt()).annotate({ description: 'The length of time.' }),
  unit: Schema.Literals(['day', 'week', 'month', 'year']).annotate({
    description: 'The unit of time.',
  }),
})

export type PlanPeriod = Schema.Schema.Type<typeof PlanPeriodSchema>

export const PlanBillingTimingSchema = Schema.Literals(['prepaid', 'postpaid'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('prepaid')))
  .annotate({
    description:
      'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
  })

export type PlanBillingTiming = Schema.Schema.Type<typeof PlanBillingTimingSchema>

export const CommonPlanSchema = Schema.Struct({
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Plan created time.' }),
  ),
  currency: CurrencyCodeSchema,
  currencySign: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency sign.', readOnly: true }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The plan ID.', readOnly: true }),
  ),
  isTrialOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether a plan has a trial without recurring instructions.',
      readOnly: true,
    }),
  ),
  name: Schema.String.annotate({
    description: 'The plan name, displayed on invoices and receipts.',
  }),
  pricing: PlanPriceFormulaSchema,
  productId: ResourceIdSchema.annotate({ description: 'The related product ID.' }),
  productOptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Name-value pairs to specify the product options.',
      jsonSchemaExamples: [{ color: 'red', size: 'xxl' }],
    }),
  ),
  recurringInterval: Schema.optionalKey(
    (() => {
      const M0 = PlanPeriodSchema
      const M1 = Schema.Struct({
        billingTiming: Schema.optionalKey(PlanBillingTimingSchema),
        limit: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ description: 'The service interval. For a one-time item, use `null`.' }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
      readOnly: true,
    }),
  ),
  setup: Schema.optionalKey(
    Schema.Struct({
      price: Schema.Number.annotate({
        description: 'The price of a setup - 0 is a valid value (for free).',
      }),
    }).annotate({ description: 'The setup. Set `null` if no setup.' }),
  ),
  trial: Schema.optionalKey(
    Schema.Struct({
      period: PlanPeriodSchema,
      price: Schema.Number.annotate({
        description: 'The price of the trial. For a free trial, use `0`.',
      }),
    }).annotate({ description: 'The trial. Set `null` if no trial.' }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Plan updated time.' }),
  ),
})

export type CommonPlan = Schema.Schema.Type<typeof CommonPlanSchema>

export const TimeUnitSchema = Schema.Literals(['second', 'minute', 'hour', 'day', 'month', 'year'])

export type TimeUnit = Schema.Schema.Type<typeof TimeUnitSchema>

export const TimePluralUnitSchema = Schema.Literals([
  'seconds',
  'minutes',
  'hours',
  'days',
  'months',
  'years',
])

export type TimePluralUnit = Schema.Schema.Type<typeof TimePluralUnitSchema>

export const DueTimeShiftInstructionSchema = Schema.Struct({
  duration: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of the units.',
  }),
  unit: Schema.Union([TimeUnitSchema, TimePluralUnitSchema]),
})
  .pipe(Schema.withDecodingDefault(Effect.succeed({ duration: 1, unit: 'hour' })))
  .annotate({
    description:
      'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
  })

export type DueTimeShiftInstruction = Schema.Schema.Type<typeof DueTimeShiftInstructionSchema>

export const IssueTimeShiftInstructionSchema = Schema.Struct({
  chronology: Schema.Literal('before').annotate({
    description: 'The chronology of the billing time relatively to the service period start.',
  }),
  duration: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of the units.',
  }),
  unit: Schema.Union([TimeUnitSchema, TimePluralUnitSchema]),
}).annotate({
  description:
    'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
})

export type IssueTimeShiftInstruction = Schema.Schema.Type<typeof IssueTimeShiftInstructionSchema>

export const InvoiceTimeShiftSchema = Schema.Struct({
  dueTimeShift: Schema.optionalKey(DueTimeShiftInstructionSchema),
  issueTimeShift: Schema.optionalKey(IssueTimeShiftInstructionSchema),
}).annotate({
  description:
    'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
})

export type InvoiceTimeShift = Schema.Schema.Type<typeof InvoiceTimeShiftSchema>

export const PlanSchema = (() => {
  const M0 = CommonPlanSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(SelfLinkSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    invoiceTimeShift: Schema.optionalKey(
      InvoiceTimeShiftSchema.annotate({
        description: 'You can shift issue time and due time of invoices for this plan.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanEmbedSchema = Schema.Struct({ plan: Schema.optionalKey(PlanSchema) }).annotate({
  description: 'Plan object.',
  readOnly: true,
})

export type PlanEmbed = Schema.Schema.Type<typeof PlanEmbedSchema>

export const ProductLinkSchema = LinkSchema

export type ProductLink = Schema.Schema.Type<typeof ProductLinkSchema>

export const InvoiceItemSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([ProductEmbedSchema, PlanEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, ProductLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice item created time.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Invoice item's description." }),
  ),
  discountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Invoice item discount amount.', readOnly: true }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The website identifier string.', readOnly: true }),
  ),
  periodEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'End time.' }),
  ),
  periodNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Invoice item subscription order period number.',
    }),
  ),
  periodStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start time.' }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Invoice item's total price.", readOnly: true }),
  ),
  productId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "The product's ID." })),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Invoice item's quantity." }),
  ),
  type: Schema.Literals(['debit', 'credit']).annotate({ description: "Invoice item's type." }),
  unitPrice: Schema.Number.annotate({ description: "Invoice item's price." }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice item updated time.' }),
  ),
})

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const InvoiceShippingSchema = Schema.Struct({
  calculator: Schema.Literals(['manual', 'rebilly']).annotate({
    description: 'Shipping calculator.',
  }),
}).annotate({ description: 'Invoice shipping.' })

export type InvoiceShipping = Schema.Schema.Type<typeof InvoiceShippingSchema>

export const InvoiceTaxSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'A sum of all invoice taxes.' }),
  ),
  calculator: Schema.Literals(['manual', 'rebilly-taxjar']).annotate({
    description: 'Tax calculator.',
  }),
}).annotate({ description: 'Invoice taxes.' })

export type InvoiceTax = Schema.Schema.Type<typeof InvoiceTaxSchema>

export const CommonInvoiceSchema = Schema.Struct({
  abandonedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice abandoned time.' }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The invoice's amount.", readOnly: true }),
  ),
  amountDue: Schema.optionalKey(
    Schema.Number.annotate({ description: "The invoice's due amount.", readOnly: true }),
  ),
  autopayRetryNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Invoice autopay retry number.', readOnly: true }),
  autopayScheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Invoice autopay scheduled time.' }),
  ),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: "Invoice's billing address." }),
  ),
  collectionPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Collection period - difference between paidTime and issuedTime in days.',
      readOnly: true,
    }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice created time.' }),
  ),
  currency: CurrencyCodeSchema,
  delinquentCollectionPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Delinquent collection period - difference between paidTime and dueTime in days.',
      readOnly: true,
    }),
  ),
  deliveryAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: "Invoice's delivery address." }),
  ),
  discountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The invoice's discounts amount.", readOnly: true }),
  ),
  discounts: Schema.optionalKey(
    Schema.Array(InvoiceDiscountSchema).annotate({
      description: 'Discounts applied.',
      readOnly: true,
    }),
  ),
  dueTime: Schema.optionalKey(ServerTimestampSchema.annotate({ description: 'Invoice due time.' })),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The invoice ID.', readOnly: true }),
  ),
  invoiceNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-incrementing number based on the sequence of invoices for any particular customer.',
      readOnly: true,
    }),
  ),
  issuedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice issued time.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'Invoice items array.',
      readOnly: true,
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes for the customer which will be displayed on the invoice.',
    }),
  ),
  paidTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice paid time.' }),
  ),
  paymentFormUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
      readOnly: true,
    }),
  ),
  poNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Purchase order number which will be displayed on the invoice.',
      jsonSchemaExamples: ['PO123456'],
    }),
  ),
  shipping: Schema.optionalKey(InvoiceShippingSchema),
  status: Schema.optionalKey(
    Schema.Literals([
      'draft',
      'unpaid',
      'paid',
      'past-due',
      'delinquent',
      'abandoned',
      'voided',
      'partially-refunded',
      'refunded',
      'disputed',
    ]).annotate({ description: 'Invoice status.', readOnly: true }),
  ),
  subscriptionId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: "The related order's ID if available, otherwise null.",
      readOnly: true,
    }),
  ),
  subtotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The invoice's subtotal amount.", readOnly: true }),
  ),
  tax: Schema.optionalKey(InvoiceTaxSchema),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice updated time.' }),
  ),
  voidedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Invoice voided time.' }),
  ),
  websiteId: ResourceIdSchema.annotate({ description: 'The website ID.' }),
})

export type CommonInvoice = Schema.Schema.Type<typeof CommonInvoiceSchema>

export const OrganizationQuestionnaireSchema = Schema.Struct({
  integrationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'What kind of integration organization looks for.' }),
  ),
  launchTiming: Schema.optionalKey(
    Schema.String.annotate({ description: 'Desired time to go live.' }),
  ),
  monthlyTransactions: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of monthly processed transaction.' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of products organization is interested in.',
    }),
  ),
  role: Schema.optionalKey(Schema.String.annotate({ description: 'The role of the owner.' })),
})

export type OrganizationQuestionnaire = Schema.Schema.Type<typeof OrganizationQuestionnaireSchema>

export const OrganizationSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'The organization street address.' }),
  ),
  address2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'The organization street address.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 45, {
        expected: 'a string of at most 45 characters',
      }),
    ).annotate({ description: 'The organization city.' }),
  ),
  country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
    description: 'The organization country ISO Alpha-2 code.',
  }),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The organization created time.' }),
  ),
  emails: Schema.optionalKey(ContactEmailsSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The organization identifier string.',
      readOnly: true,
    }),
  ),
  invoiceTimeZone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
    }),
  ),
  isPrimary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ description: 'The organization name.' }),
  phoneNumbers: Schema.optionalKey(ContactPhoneNumbersSchema),
  postalCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The organization postal code.' }),
  ),
  questionnaire: Schema.optionalKey(OrganizationQuestionnaireSchema),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 45, {
        expected: 'a string of at most 45 characters',
      }),
    ).annotate({ description: 'The organization region (state).' }),
  ),
  taxDescriptor: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "The organization's tax label. This will be displayed on the invoice.",
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The organization updated time.' }),
  ),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationEmbedSchema = Schema.Struct({
  organization: Schema.optionalKey(OrganizationSchema),
}).annotate({ description: 'Organization object.', readOnly: true })

export type OrganizationEmbed = Schema.Schema.Type<typeof OrganizationEmbedSchema>

export const OrganizationLinkSchema = LinkSchema

export type OrganizationLink = Schema.Schema.Type<typeof OrganizationLinkSchema>

export const TransactionAllocationsLinkSchema = LinkSchema

export type TransactionAllocationsLink = Schema.Schema.Type<typeof TransactionAllocationsLinkSchema>

export const RecalculateInvoiceLinkSchema = LinkSchema

export type RecalculateInvoiceLink = Schema.Schema.Type<typeof RecalculateInvoiceLinkSchema>

export const SubscriptionLinkSchema = LinkSchema

export type SubscriptionLink = Schema.Schema.Type<typeof SubscriptionLinkSchema>

export const InvoiceRetryScheduleInstructionSchema = Schema.Struct({
  method: Schema.Literals([
    'intelligent',
    'immediately',
    'date-interval',
    'day-of-month',
    'day-of-week',
  ]),
}).annotate({ description: 'The calculation instruction of scheduled time.' })

export type InvoiceRetryScheduleInstruction = Schema.Schema.Type<
  typeof InvoiceRetryScheduleInstructionSchema
>

export const GatewayAccountLinkSchema = LinkSchema

export type GatewayAccountLink = Schema.Schema.Type<typeof GatewayAccountLinkSchema>

export const PaymentCardLinkSchema = LinkSchema

export type PaymentCardLink = Schema.Schema.Type<typeof PaymentCardLinkSchema>

export const ParentTransactionLinkSchema = LinkSchema

export type ParentTransactionLink = Schema.Schema.Type<typeof ParentTransactionLinkSchema>

export const RetriedTransactionLinkSchema = LinkSchema

export type RetriedTransactionLink = Schema.Schema.Type<typeof RetriedTransactionLinkSchema>

export const RefundUrlLinkSchema = LinkSchema

export type RefundUrlLink = Schema.Schema.Type<typeof RefundUrlLinkSchema>

export const TransactionUpdateUrlLinkSchema = LinkSchema

export type TransactionUpdateUrlLink = Schema.Schema.Type<typeof TransactionUpdateUrlLinkSchema>

export const DisputeLinkSchema = LinkSchema

export type DisputeLink = Schema.Schema.Type<typeof DisputeLinkSchema>

export const InvoicesLinkSchema = LinkSchema

export type InvoicesLink = Schema.Schema.Type<typeof InvoicesLinkSchema>

export const QueryUrlLinkSchema = LinkSchema

export type QueryUrlLink = Schema.Schema.Type<typeof QueryUrlLinkSchema>

export const LanguageIsoCodeSchema = Schema.String.check(Schema.isPattern(/[a-zA-Z]{2}/)).annotate({
  description: 'Language (two letter ISO 639-1 code).',
  jsonSchemaExamples: ['US'],
})

export type LanguageIsoCode = Schema.Schema.Type<typeof LanguageIsoCodeSchema>

export const MoneyAmountSchema = Schema.Number.annotate({ jsonSchemaExamples: [10] })

export type MoneyAmount = Schema.Schema.Type<typeof MoneyAmountSchema>

export const MoneySchema = Schema.Struct({
  amount: MoneyAmountSchema,
  currency: CurrencyCodeSchema,
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const PurchaseBumpStatusSchema = Schema.Literals([
  'presented',
  'rejected',
  'selected',
  'unknown',
]).annotate({ description: 'Bump offer status.' })

export type PurchaseBumpStatus = Schema.Schema.Type<typeof PurchaseBumpStatusSchema>

export const PurchaseBumpOfferSchema = Schema.Struct({
  bumpAmount: MoneyAmountSchema.annotate({ description: 'Bump amount.' }),
  bumpAmountInUsd: Schema.optionalKey(
    MoneyAmountSchema.annotate({ description: 'Bump amount in USD.', readOnly: true }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  offerId: Schema.String.annotate({ description: 'Offer ID.' }),
  offerType: Schema.String.annotate({ description: 'Offer Type.', jsonSchemaExamples: ['bonus'] }),
})

export type PurchaseBumpOffer = Schema.Schema.Type<typeof PurchaseBumpOfferSchema>

export const PurchaseBumpOfferListSchema = Schema.Array(PurchaseBumpOfferSchema).check(
  Schema.isMinLength(1),
)

export type PurchaseBumpOfferList = Schema.Schema.Type<typeof PurchaseBumpOfferListSchema>

export const PurchaseBumpSplitVersionNameSchema = Schema.String.annotate({
  description: 'The name of bump offer version, useful to make split tests.',
})

export type PurchaseBumpSplitVersionName = Schema.Schema.Type<
  typeof PurchaseBumpSplitVersionNameSchema
>

export const TransactionNotificationUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description:
    "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
})

export type TransactionNotificationUrl = Schema.Schema.Type<typeof TransactionNotificationUrlSchema>

export const CommonScheduleInstructionSchema = Schema.Struct({
  method: Schema.Literals([
    'auto',
    'intelligent',
    'immediately',
    'date-interval',
    'day-of-month',
    'day-of-week',
  ]),
}).annotate({ description: 'The calculation instruction of scheduled time.' })

export type CommonScheduleInstruction = Schema.Schema.Type<typeof CommonScheduleInstructionSchema>

export const PaymentRetrySchema = Schema.Struct({
  afterAttemptPolicy: Schema.Literals(['none', 'change-subscription-renewal-time']).annotate({
    description: 'The policy on the attempt finishes.',
  }),
  afterRetryEndPolicy: Schema.Literals(['none', 'cancel-subscription']).annotate({
    description: 'The policy on the retry ends.',
  }),
  attempts: Schema.Array(
    Schema.Struct({
      paymentInstruction: AmountAdjustmentSchema,
      scheduleInstruction: CommonScheduleInstructionSchema,
    }),
  ).check(Schema.isMinLength(1)),
})

export type PaymentRetry = Schema.Schema.Type<typeof PaymentRetrySchema>

type AuthTransactionEmbedType = { authTransaction?: Schema.Schema.Type<typeof TransactionSchema> }

export const AuthTransactionEmbedSchema: Schema.Codec<AuthTransactionEmbedType, unknown> =
  Schema.Struct({
    authTransaction: Schema.optionalKey(Schema.suspend(() => TransactionSchema)),
  }).annotate({ description: 'Auth Transaction object.', readOnly: true })

export type AuthTransactionEmbed = Schema.Schema.Type<typeof AuthTransactionEmbedSchema>

type TransactionType = Schema.Schema.Type<typeof CommonTransactionSchema> & {
  _embedded?: readonly (
    | Schema.Schema.Type<typeof ParentTransactionEmbedSchema>
    | Schema.Schema.Type<typeof RetriedTransactionEmbedSchema>
    | Schema.Schema.Type<typeof GatewayAccountEmbedSchema>
    | Schema.Schema.Type<typeof CustomerEmbedSchema>
    | Schema.Schema.Type<typeof LeadSourceEmbedSchema>
    | Schema.Schema.Type<typeof WebsiteEmbedSchema>
    | Schema.Schema.Type<typeof PaymentCardEmbedSchema>
    | Schema.Schema.Type<typeof BankAccountEmbedSchema>
    | Schema.Schema.Type<typeof InvoicesEmbedSchema>
  )[]
  _links?: readonly (
    | Schema.Schema.Type<typeof SelfLinkSchema>
    | Schema.Schema.Type<typeof WebsiteLinkSchema>
    | Schema.Schema.Type<typeof CustomerLinkSchema>
    | Schema.Schema.Type<typeof GatewayAccountLinkSchema>
    | Schema.Schema.Type<typeof PaymentCardLinkSchema>
    | Schema.Schema.Type<typeof ParentTransactionLinkSchema>
    | Schema.Schema.Type<typeof RetriedTransactionLinkSchema>
    | Schema.Schema.Type<typeof LeadSourceLinkSchema>
    | Schema.Schema.Type<typeof ApprovalUrlLinkSchema>
    | Schema.Schema.Type<typeof RefundUrlLinkSchema>
    | Schema.Schema.Type<typeof TransactionUpdateUrlLinkSchema>
    | Schema.Schema.Type<typeof DisputeLinkSchema>
    | Schema.Schema.Type<typeof InvoicesLinkSchema>
    | Schema.Schema.Type<typeof QueryUrlLinkSchema>
  )[]
  acquirerName?: Schema.Schema.Type<typeof AcquirerNameSchema>
  arn?: string
  bin?: string
  bumpOffer?: {
    language?: Schema.Schema.Type<typeof LanguageIsoCodeSchema>
    order?: Schema.Schema.Type<typeof MoneySchema>
    outcome?: Schema.Schema.Type<typeof PurchaseBumpStatusSchema>
    presentedOffers?: Schema.Schema.Type<typeof PurchaseBumpOfferListSchema>
    selectedOffer?: Schema.Schema.Type<typeof PurchaseBumpOfferSchema>
    version?: Schema.Schema.Type<typeof PurchaseBumpSplitVersionNameSchema>
  }
  dcc?: {
    base?: Schema.Schema.Type<typeof MoneySchema>
    outcome?: 'rejected' | 'selected' | 'unknown'
    quote?: Schema.Schema.Type<typeof MoneySchema>
    usdMarkup?: Schema.Schema.Type<typeof MoneyAmountSchema>
  }
  discrepancyTime?: string | null
  disputeStatus?: 'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'
  disputeTime?: string | null
  gateway?: {
    avsResponse?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
    }
    cvvResponse?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
    }
    response?: {
      code?: string
      message?: string
      originalCode?: string
      originalMessage?: string
      type?: string
    }
  }
  gatewayAccountId?: Schema.Schema.Type<typeof ResourceIdSchema>
  gatewayTransactionId?: Schema.Schema.Type<typeof ResourceIdSchema>
  hadDiscrepancy?: boolean
  hasBumpOffer?: boolean
  hasDcc?: boolean
  isDisputed?: boolean
  isMerchantInitiated?: boolean
  isProcessedOutside?: boolean
  isReconciled?: boolean
  method?: Schema.Schema.Type<typeof PaymentMethodSchema>
  notificationUrl?: Schema.Schema.Type<typeof TransactionNotificationUrlSchema>
  orderId?: string
  paymentInstrument?: Schema.Schema.Type<typeof PaymentInstrumentSchema>
  referenceData?: { [key: string]: string } | null
  reportAmount?: number
  reportCurrency?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  retriedTransactionId?: Schema.Schema.Type<typeof ResourceIdSchema>
  retriesResult?: 'approved' | 'canceled' | 'declined' | 'scheduled'
  retryInstruction?: Schema.Schema.Type<typeof PaymentRetrySchema>
  revision?: number
  riskMetadata?: Schema.Schema.Type<typeof RiskMetadataSchema>
  riskScore?: number
  scheduledTime?: string
  settlementTime?: string | null
  velocity?: number
}

export const TransactionSchema: Schema.Codec<TransactionType, unknown> = (() => {
  const M0 = CommonTransactionSchema
  const M1 = Schema.Struct({
    _embedded: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.suspend(() => ParentTransactionEmbedSchema),
          Schema.suspend(() => RetriedTransactionEmbedSchema),
          GatewayAccountEmbedSchema,
          CustomerEmbedSchema,
          LeadSourceEmbedSchema,
          WebsiteEmbedSchema,
          Schema.suspend(() => PaymentCardEmbedSchema),
          BankAccountEmbedSchema,
          Schema.suspend(() => InvoicesEmbedSchema),
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
    ),
    _links: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          SelfLinkSchema,
          WebsiteLinkSchema,
          CustomerLinkSchema,
          GatewayAccountLinkSchema,
          PaymentCardLinkSchema,
          ParentTransactionLinkSchema,
          RetriedTransactionLinkSchema,
          LeadSourceLinkSchema,
          ApprovalUrlLinkSchema,
          RefundUrlLinkSchema,
          TransactionUpdateUrlLinkSchema,
          DisputeLinkSchema,
          InvoicesLinkSchema,
          QueryUrlLinkSchema,
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    acquirerName: Schema.optionalKey(
      AcquirerNameSchema.annotate({
        description: 'Acquirer name, available only when transaction use gateway, else null.',
        readOnly: true,
      }),
    ),
    arn: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The acquirer reference number.',
        jsonSchemaExamples: ['74836950144358910018150'],
        readOnly: true,
      }),
    ),
    bin: Schema.optionalKey(
      Schema.String.annotate({ description: 'Payment Card BIN.', readOnly: true }),
    ),
    bumpOffer: Schema.optionalKey(
      Schema.Struct({
        language: Schema.optionalKey(
          LanguageIsoCodeSchema.annotate({
            description:
              'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          }),
        ),
        order: Schema.optionalKey(
          MoneySchema.annotate({ description: 'Initial amount and currency.' }),
        ),
        outcome: Schema.optionalKey(PurchaseBumpStatusSchema),
        presentedOffers: Schema.optionalKey(
          PurchaseBumpOfferListSchema.annotate({ description: 'Offers presented to a customer.' }),
        ),
        selectedOffer: Schema.optionalKey(
          PurchaseBumpOfferSchema.annotate({
            description:
              'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          }),
        ),
        version: Schema.optionalKey(
          PurchaseBumpSplitVersionNameSchema.annotate({
            description:
              'The name of the version that was picked (useful for measuring split tests).',
          }),
        ),
      }).annotate({
        description: 'Bump offer information. Null if hasBumpOffer is false.',
        readOnly: true,
      }),
    ),
    dcc: Schema.optionalKey(
      Schema.Struct({
        base: Schema.optionalKey(
          MoneySchema.annotate({ description: 'Initial amount and currency to convert from.' }),
        ),
        outcome: Schema.optionalKey(
          Schema.Literals(['rejected', 'selected', 'unknown']).annotate({
            description: 'Dynamic Currency Conversion outcome.',
          }),
        ),
        quote: Schema.optionalKey(
          MoneySchema.annotate({ description: 'Suggested amount and currency to convert to.' }),
        ),
        usdMarkup: Schema.optionalKey(
          MoneyAmountSchema.annotate({ description: 'The amount of markup translated to USD.' }),
        ),
      }).annotate({
        description: 'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
        readOnly: true,
      }),
    ),
    discrepancyTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time of the most recent discrepancy on the transaction.',
        readOnly: true,
      }),
    ),
    disputeStatus: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown']),
      ).annotate({ description: "The dispute's status, else null.", readOnly: true }),
    ),
    disputeTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Time the dispute was created, else null.', readOnly: true }),
    ),
    gateway: Schema.optionalKey(
      Schema.Struct({
        avsResponse: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String.annotate({ description: 'The response code.' })),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: 'The response message.' }),
            ),
            originalCode: Schema.optionalKey(
              Schema.String.annotate({ description: 'The raw response code.' }),
            ),
            originalMessage: Schema.optionalKey(
              Schema.String.annotate({ description: 'The raw response message.' }),
            ),
          }).annotate({ description: "The AVS gateway's response." }),
        ),
        cvvResponse: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String.annotate({ description: 'The response code.' })),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: 'The response message.' }),
            ),
            originalCode: Schema.optionalKey(
              Schema.String.annotate({ description: 'The raw response code.' }),
            ),
            originalMessage: Schema.optionalKey(
              Schema.String.annotate({ description: 'The raw response message.' }),
            ),
          }).annotate({ description: "The CVV gateway's response." }),
        ),
        response: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({ description: "The gateway's response code." }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({ description: "The gateway's response message." }),
            ),
            originalCode: Schema.optionalKey(
              Schema.String.annotate({ description: "The raw, unmapped gateway's response code." }),
            ),
            originalMessage: Schema.optionalKey(
              Schema.String.annotate({
                description: "The raw, unmapped gateway's response message.",
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({ description: "The gateway's response type." }),
            ),
          }).annotate({ description: "The gateway's response." }),
        ),
      }).annotate({ description: 'The related gateway information.', readOnly: true }),
    ),
    gatewayAccountId: Schema.optionalKey(
      ResourceIdSchema.annotate({
        description: "The transaction's Gateway Account ID.",
        readOnly: true,
      }),
    ),
    gatewayTransactionId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: "The gateway's transaction ID.", readOnly: true }),
    ),
    hadDiscrepancy: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if the transaction has been updated due to a discrepancy with its. source of truth.',
        readOnly: true,
      }),
    ),
    hasBumpOffer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if transaction has a Bump offer.',
        readOnly: true,
      }),
    ),
    hasDcc: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if transaction has Dynamic Currency Conversion applied.',
        readOnly: true,
      }),
    ),
    isDisputed: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'True if transaction is disputed.', readOnly: true }),
    ),
    isMerchantInitiated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the transaction was initiated by the merchant.',
      }),
    ),
    isProcessedOutside: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the transaction was processed outside of Rebilly.',
      }),
    ),
    isReconciled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the transaction has been verified with gateway batch data.',
        readOnly: true,
      }),
    ),
    method: Schema.optionalKey(
      PaymentMethodSchema.annotate({
        description: 'Payment Method. Use `paymentInstrument.method` instead.',
        jsonSchemaDeprecated: true,
      }),
    ),
    notificationUrl: Schema.optionalKey(TransactionNotificationUrlSchema),
    orderId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
        jsonSchemaDeprecated: true,
      }),
    ),
    paymentInstrument: Schema.optionalKey(PaymentInstrumentSchema),
    referenceData: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Transaction reference data.',
        jsonSchemaExamples: [{ gatewayTransactionId: 'GAT123' }],
        readOnly: true,
      }),
    ),
    reportAmount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Transaction amount converted to organization&nbsp;selected report currency.',
        readOnly: true,
      }),
    ),
    reportCurrency: Schema.optionalKey(CurrencyCodeSchema.annotate({ readOnly: true })),
    retriedTransactionId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: 'The retried transaction ID.', readOnly: true }),
    ),
    retriesResult: Schema.optionalKey(
      Schema.Literals(['approved', 'canceled', 'declined', 'scheduled']).annotate({
        description: 'Retries sequence result.',
        readOnly: true,
      }),
    ),
    retryInstruction: Schema.optionalKey(PaymentRetrySchema),
    revision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      }),
    ),
    riskMetadata: Schema.optionalKey(
      RiskMetadataSchema.annotate({ description: 'Risk metadata.' }),
    ),
    riskScore: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "The transaction's risk score.",
        readOnly: true,
      }),
    ),
    scheduledTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time the transaction is scheduled for collection.' }),
    ),
    settlementTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The time that the transaction was settled by the banking instuition.',
        readOnly: true,
      }),
    ),
    velocity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of transactions by the same customer in the past 24 hours.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

type ParentTransactionEmbedType = {
  parentTransaction?: Schema.Schema.Type<typeof TransactionSchema>
}

export const ParentTransactionEmbedSchema: Schema.Codec<ParentTransactionEmbedType, unknown> =
  Schema.Struct({
    parentTransaction: Schema.optionalKey(Schema.suspend(() => TransactionSchema)),
  }).annotate({ description: 'Retried Transaction object.', readOnly: true })

export type ParentTransactionEmbed = Schema.Schema.Type<typeof ParentTransactionEmbedSchema>

type RetriedTransactionEmbedType = {
  retriedTransaction?: Schema.Schema.Type<typeof TransactionSchema>
}

export const RetriedTransactionEmbedSchema: Schema.Codec<RetriedTransactionEmbedType, unknown> =
  Schema.Struct({
    retriedTransaction: Schema.optionalKey(Schema.suspend(() => TransactionSchema)),
  }).annotate({ description: 'Parent Transaction object.', readOnly: true })

export type RetriedTransactionEmbed = Schema.Schema.Type<typeof RetriedTransactionEmbedSchema>

type PaymentCardEmbedType = { paymentCard?: Schema.Schema.Type<typeof PaymentCardSchema> }

export const PaymentCardEmbedSchema: Schema.Codec<PaymentCardEmbedType, unknown> = Schema.Struct({
  paymentCard: Schema.optionalKey(Schema.suspend(() => PaymentCardSchema)),
}).annotate({ description: 'Payment Card object.', readOnly: true })

export type PaymentCardEmbed = Schema.Schema.Type<typeof PaymentCardEmbedSchema>

type PaymentCardType = Schema.Schema.Type<typeof CommonPaymentCardSchema> & {
  _embedded?: readonly (
    | Schema.Schema.Type<typeof AuthTransactionEmbedSchema>
    | Schema.Schema.Type<typeof CustomerEmbedSchema>
  )[]
  _links?: readonly (
    | Schema.Schema.Type<typeof SelfLinkSchema>
    | Schema.Schema.Type<typeof CustomerLinkSchema>
    | Schema.Schema.Type<typeof AuthTransactionLinkSchema>
    | Schema.Schema.Type<typeof ApprovalUrlLinkSchema>
  )[]
  expirationReminderNumber?: number
  expirationReminderTime?: Schema.Schema.Type<typeof ServerTimestampSchema>
  stickyGatewayAccountId?: string
}

export const PaymentCardSchema: Schema.Codec<PaymentCardType, unknown> = (() => {
  const M0 = CommonPaymentCardSchema
  const M1 = Schema.Struct({
    _embedded: Schema.optionalKey(
      Schema.Array(
        Schema.Union([Schema.suspend(() => AuthTransactionEmbedSchema), CustomerEmbedSchema]),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
    ),
    _links: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          SelfLinkSchema,
          CustomerLinkSchema,
          AuthTransactionLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    expirationReminderNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of expiration reminder events triggered.',
        readOnly: true,
      }),
    ),
    expirationReminderTime: Schema.optionalKey(
      Schema.NullOr(ServerTimestampSchema).annotate({
        description: 'Time expiration reminder event will be triggered.',
      }),
    ),
    stickyGatewayAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Default gateway account ID used for transactions.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PaymentCard = Schema.Schema.Type<typeof PaymentCardSchema>

type InvoicesEmbedType = { invoices?: readonly Schema.Schema.Type<typeof InvoiceSchema>[] }

export const InvoicesEmbedSchema: Schema.Codec<InvoicesEmbedType, unknown> = Schema.Struct({
  invoices: Schema.optionalKey(Schema.Array(Schema.suspend(() => InvoiceSchema))),
}).annotate({ description: 'Invoices collection.', readOnly: true })

export type InvoicesEmbed = Schema.Schema.Type<typeof InvoicesEmbedSchema>

type InvoiceType = Schema.Schema.Type<typeof CommonInvoiceSchema> & { [key: string]: unknown } & {
  _embedded?: readonly (
    | Schema.Schema.Type<typeof CustomerEmbedSchema>
    | Schema.Schema.Type<typeof WebsiteEmbedSchema>
    | Schema.Schema.Type<typeof OrganizationEmbedSchema>
    | Schema.Schema.Type<typeof LeadSourceEmbedSchema>
  )[]
  _links?: readonly (
    | Schema.Schema.Type<typeof SelfLinkSchema>
    | Schema.Schema.Type<typeof CustomerLinkSchema>
    | Schema.Schema.Type<typeof WebsiteLinkSchema>
    | Schema.Schema.Type<typeof OrganizationLinkSchema>
    | Schema.Schema.Type<typeof LeadSourceLinkSchema>
    | Schema.Schema.Type<typeof TransactionAllocationsLinkSchema>
    | Schema.Schema.Type<typeof RecalculateInvoiceLinkSchema>
    | Schema.Schema.Type<typeof SubscriptionLinkSchema>
  )[]
  customerId?: Schema.Schema.Type<typeof ResourceIdSchema>
  dueReminderNumber?: number
  dueReminderTime?: Schema.Schema.Type<typeof ServerTimestampSchema>
  retryInstruction?: {
    afterAttemptPolicies: readonly 'change-subscription-renewal-time'[]
    afterRetryEndPolicies: readonly ('abandon-invoice' | 'cancel-subscription')[]
    attempts: readonly {
      scheduleInstruction: Schema.Schema.Type<typeof InvoiceRetryScheduleInstructionSchema>
    }[]
  }
  revision?: number
  transactions?: readonly Schema.Schema.Type<typeof TransactionSchema>[]
  type?: 'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'
}

export const InvoiceSchema: Schema.Codec<InvoiceType, unknown> = (() => {
  const M0 = CommonInvoiceSchema
  const M1 = Schema.Unknown
  const M2 = Schema.Struct({
    _embedded: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          CustomerEmbedSchema,
          WebsiteEmbedSchema,
          OrganizationEmbedSchema,
          LeadSourceEmbedSchema,
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
    ),
    _links: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          SelfLinkSchema,
          CustomerLinkSchema,
          WebsiteLinkSchema,
          OrganizationLinkSchema,
          LeadSourceLinkSchema,
          TransactionAllocationsLinkSchema,
          RecalculateInvoiceLinkSchema,
          SubscriptionLinkSchema,
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: "The сustomer's ID." }),
    ),
    dueReminderNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of past due reminder events triggered.',
        readOnly: true,
      }),
    ),
    dueReminderTime: Schema.optionalKey(
      Schema.NullOr(ServerTimestampSchema).annotate({
        description: 'Time past due reminder event will be triggered.',
      }),
    ),
    retryInstruction: Schema.optionalKey(
      Schema.Struct({
        afterAttemptPolicies: Schema.Array(
          Schema.Literal('change-subscription-renewal-time'),
        ).annotate({ description: 'The policy on the attempt finishes.' }),
        afterRetryEndPolicies: Schema.Array(
          Schema.Literals(['abandon-invoice', 'cancel-subscription']),
        ).annotate({ description: 'The policy on the retry ends.' }),
        attempts: Schema.Array(
          Schema.Struct({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
        ).check(Schema.isMinLength(1)),
      }).annotate({ description: 'The invoice retry instruction.' }),
    ),
    revision: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        readOnly: true,
      }),
    ),
    transactions: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => TransactionSchema)).annotate({
        description: 'Invoice transactions array.',
        readOnly: true,
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'initial',
        'renewal',
        'interim',
        'cancellation',
        'one-time',
        'refund',
        'charge',
      ]).annotate({ description: 'Invoice type.', readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const AuthenticationOptionsSchema = Schema.Struct({
  authTokenTtl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The default lifetime of the auth-token in seconds.',
    }),
  ),
  credentialTtl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The default lifetime of the credential in seconds.',
    }),
  ),
  otpRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should OTP be required to exchange token.' }),
  ),
  passwordPattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'Allowed password pattern.' }),
  ),
  resetTokenTtl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The default lifetime of the reset-token in seconds.',
    }),
  ),
})

export type AuthenticationOptions = Schema.Schema.Type<typeof AuthenticationOptionsSchema>

export const AuthenticationTokenSchema = Schema.Struct({
  credentialId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The credential's ID.", readOnly: true }),
  ),
  mode: Schema.Literals(['password', 'passwordless'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('password')))
    .annotate({ description: "The token's generation mode.", writeOnly: true }),
  otpRequired: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should OTP be required to exchange this token.' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The token identifier string.', readOnly: true }),
  ),
})

export type AuthenticationToken = Schema.Schema.Type<typeof AuthenticationTokenSchema>

export const AuthenticationTokenMetadataSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  expiredTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "Token's expired time." }),
  ),
})

export type AuthenticationTokenMetadata = Schema.Schema.Type<
  typeof AuthenticationTokenMetadataSchema
>

export const AuthorizeNetSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiLoginId: Schema.String.annotate({ description: 'AuthorizeNet Gateway api login ID.' }),
      transactionKey: Schema.String.annotate({
        description: 'AuthorizeNet Gateway Transaction Key.',
      }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'AuthorizeNet Gateway config.' })

export type AuthorizeNet = Schema.Schema.Type<typeof AuthorizeNetSchema>

export const BankAccountInstrumentSchema = Schema.Struct({
  accountNumberType: Schema.Literals(['IBAN', 'BBAN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('BBAN')))
    .annotate({
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
    }),
}).annotate({ description: 'The bank account BBAN or IBAN instrument.' })

export type BankAccountInstrument = Schema.Schema.Type<typeof BankAccountInstrumentSchema>

export const BBANInstrumentSchema = (() => {
  const M0 = BankAccountInstrumentSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Bank Account Number.',
      writeOnly: true,
    }),
    accountType: Schema.Literals(['checking', 'savings', 'other']).annotate({
      description: 'Bank Account Type.',
    }),
    bankName: Schema.optionalKey(Schema.String.annotate({ description: 'Bank name.' })),
    bic: Schema.optionalKey(Schema.String.annotate({ description: 'Bank Identifier Code.' })),
    last4: Schema.optionalKey(
      Schema.String.annotate({
        description: "Bank Account Number's last 4 digits.",
        readOnly: true,
      }),
    ),
    routingNumber: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Bank Routing Number.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Bank account BBAN instrument.' })

export type BBANInstrument = Schema.Schema.Type<typeof BBANInstrumentSchema>

export const BBANTypeSchema = Schema.Struct({
  accountNumber: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: "Bank's account number.",
  }),
  accountNumberType: Schema.Literals(['IBAN', 'BBAN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('BBAN')))
    .annotate({
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
    }),
  accountType: Schema.Literals(['checking', 'savings', 'other']).annotate({
    description: "Bank's account type.",
  }),
  bankName: Schema.optionalKey(Schema.String.annotate({ description: "Bank's name." })),
  bic: Schema.optionalKey(Schema.String.annotate({ description: 'Bank Identifier Code.' })),
  billingAddress: ContactObjectSchema.annotate({ description: 'The billing address.' }),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "Customer's ID." }),
  method: Schema.Literal('ach').annotate({ description: 'The method of payment instrument.' }),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  routingNumber: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: "Bank's routing number.",
  }),
}).annotate({ description: 'BBAN type object.' })

export type BBANType = Schema.Schema.Type<typeof BBANTypeSchema>

export const BamboraSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiPasscode: Schema.String.annotate({ description: 'Bambora Gateway API Passcode.' }),
      merchantId: Schema.String.annotate({ description: 'Bambora Gateway merchant ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Bambora Gateway config.' })

export type Bambora = Schema.Schema.Type<typeof BamboraSchema>

export const IBANTypeSchema = Schema.Struct({
  accountNumber: Schema.String.annotate({
    description:
      "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
  }),
  accountNumberType: Schema.Literals(['IBAN', 'BBAN'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('BBAN')))
    .annotate({
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
    }),
  bankName: Schema.optionalKey(Schema.String.annotate({ description: "Bank's name." })),
  bic: Schema.optionalKey(Schema.String.annotate({ description: 'Bank Identifier Code.' })),
  billingAddress: ContactObjectSchema.annotate({ description: 'The billing address.' }),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "Customer's ID." }),
  method: Schema.Literal('ach').annotate({ description: 'The method of payment instrument.' }),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
}).annotate({ description: 'IBAN type object.' })

export type IBANType = Schema.Schema.Type<typeof IBANTypeSchema>

export const BankAccountCreatePlainSchema = Schema.Union([BBANTypeSchema, IBANTypeSchema])

export type BankAccountCreatePlain = Schema.Schema.Type<typeof BankAccountCreatePlainSchema>

export const BankAccountCreateTokenSchema = Schema.Struct({
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "The Customer's ID." }),
  token: Schema.String.annotate({ description: 'BankAccountToken ID.' }),
})

export type BankAccountCreateToken = Schema.Schema.Type<typeof BankAccountCreateTokenSchema>

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export type BankAccountToken = Schema.Schema.Type<typeof BankAccountTokenSchema>

export const BankAccountUpdatePlainSchema = Schema.Struct({
  accountType: Schema.optionalKey(
    Schema.Literals(['checking', 'savings', 'other']).annotate({
      description: "Bank's account type.",
    }),
  ),
  bankName: Schema.optionalKey(Schema.String.annotate({ description: "Bank's name." })),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
})

export type BankAccountUpdatePlain = Schema.Schema.Type<typeof BankAccountUpdatePlainSchema>

export const BitPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      token: Schema.String.annotate({ description: 'BitPay merchant API token.' }),
    }).annotate({ description: 'BitPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'BitPay Gateway config.' })

export type BitPay = Schema.Schema.Type<typeof BitPaySchema>

export const BlankProblemSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(400),
        Schema.isLessThanOrEqualTo(599),
      ).annotate({ description: 'The HTTP status code.' }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({
    description:
      'The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].',
  })

export type BlankProblem = Schema.Schema.Type<typeof BlankProblemSchema>

export const BlocklistSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The blocklist created time.' }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The blocklist expiration time.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The blocklist identifier string.', readOnly: true }),
  ),
  type: Schema.Literals([
    'payment-card',
    'bank-account',
    'customer-id',
    'email',
    'email-domain',
    'ip-address',
    'country',
    'fingerprint',
    'bin',
    'address',
  ]).annotate({ description: 'The blocklist type.' }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The blocklist updated time.' }),
  ),
  value: Schema.String.annotate({ description: 'The blocklist value.' }),
})

export type Blocklist = Schema.Schema.Type<typeof BlocklistSchema>

export const BlueSnapSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: "BlueSnap merchant's api password." }),
      username: Schema.String.annotate({ description: "BlueSnap merchant's api username." }),
    }).annotate({ description: 'BlueSnap credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'BlueSnap config.' })

export type BlueSnap = Schema.Schema.Type<typeof BlueSnapSchema>

export const BraintreePaymentsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantAccountId: Schema.String.annotate({
        description: 'BraintreePayments merchant account ID.',
      }),
      merchantId: Schema.String.annotate({ description: 'BraintreePayments merchant ID.' }),
      privateKey: Schema.String.annotate({ description: 'BraintreePayments Private Key.' }),
      publicKey: Schema.String.annotate({ description: 'BraintreePayments Public Key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'BraintreePayments Gateway config.' })

export type BraintreePayments = Schema.Schema.Type<typeof BraintreePaymentsSchema>

export const CASHlibSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'CASHlib API Key.' }),
      merchantId: Schema.String.annotate({ description: 'CASHlib merchant id.' }),
    }).annotate({ description: 'CASHlib credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CASHlib config.' })

export type CASHlib = Schema.Schema.Type<typeof CASHlibSchema>

export const CCAvenueSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accessCode: Schema.String.annotate({ description: 'CCAvenue access code.' }),
      merchantId: Schema.String.annotate({ description: 'CCAvenue merchant id.' }),
      workingKey: Schema.String.annotate({ description: 'CCAvenue working key.' }),
    }).annotate({ description: 'CCAvenue credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CCAvenue config.' })

export type CCAvenue = Schema.Schema.Type<typeof CCAvenueSchema>

export const CODVoucherSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'COD Voucher API key.' }),
      apiSecret: Schema.String.annotate({ description: 'COD Voucher API secret.' }),
    }).annotate({ description: 'COD Voucher credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'COD Voucher config.' })

export type CODVoucher = Schema.Schema.Type<typeof CODVoucherSchema>

export const Payvision3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Payvision 3DS Servers.' })

export type Payvision3dsServers = Schema.Schema.Type<typeof Payvision3dsServersSchema>

export const CardinalCommerce3dsServerSchema = (() => {
  const M0 = Payvision3dsServersSchema
  const M1 = Schema.Struct({
    merchantId: Schema.String.annotate({ description: 'Cardinal MerchantId.' }),
    processorId: Schema.String.annotate({ description: 'Cardinal ProcessorId.' }),
    transactionPwd: Schema.String.annotate({ description: 'Cardinal TransactionPwd.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CardinalCommerce 3DS Server Credentials.' })

export type CardinalCommerce3dsServer = Schema.Schema.Type<typeof CardinalCommerce3dsServerSchema>

export const CardknoxSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ xKey: Schema.String.annotate({ description: 'Cardknox xKey.' }) }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cardknox Gateway config.' })

export type Cardknox = Schema.Schema.Type<typeof CardknoxSchema>

export const CashToCodeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      cashToCodePassword: Schema.String.annotate({
        description: 'CashToCode credentials password.',
      }),
      cashToCodeUsername: Schema.String.annotate({
        description: 'CashToCode credentials Username.',
      }),
      merchantPassword: Schema.String.annotate({ description: 'Merchant credentials password.' }),
      merchantUsername: Schema.String.annotate({ description: 'Merchant credentials Username.' }),
    }).annotate({ description: 'CashToCode credentials object.' }),
    settings: Schema.Struct({
      amounts: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
          description: 'Amounts for which to allow transactions.',
        }),
      ),
      skipAmountSelection: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Skip amount selection screen.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CashToCode config.' })

export type CashToCode = Schema.Schema.Type<typeof CashToCodeSchema>

export const CashflowsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      authId: Schema.String.annotate({ description: 'Cashflows Gateway auth ID.' }),
      authPassword: Schema.String.annotate({ description: 'Cashflows Gateway auth password.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cashflows Gateway config.' })

export type Cashflows = Schema.Schema.Type<typeof CashflowsSchema>

export const CauriPaymentSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      privateKey: Schema.String.annotate({ description: "CauriPayment merchant's private key." }),
      publicKey: Schema.String.annotate({ description: "CauriPayment merchant's public key." }),
    }).annotate({ description: 'CauriPayment credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CauriPayment config.' })

export type CauriPayment = Schema.Schema.Type<typeof CauriPaymentSchema>

export const CayanSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantKey: Schema.String.annotate({ description: 'Cayan Gateway merchant key.' }),
      merchantName: Schema.String.annotate({ description: 'Cayan Gateway merchant name.' }),
      merchantSiteId: Schema.String.annotate({ description: 'Cayan Gateway merchant site ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cayan Gateway config.' })

export type Cayan = Schema.Schema.Type<typeof CayanSchema>

export const ChaseSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      coNumber: Schema.String.annotate({
        description: 'Chase Gateway CO Number used for delimited file reports.',
      }),
      divisionId: Schema.String.annotate({ description: 'Chase Gateway division ID.' }),
      partialAuth: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'Support for Partial Auths.',
      }),
      password: Schema.String.annotate({ description: 'Chase Gateway Net Connect password.' }),
      username: Schema.String.annotate({ description: 'Chase Gateway Net Connect username.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Chase Gateway config.' })

export type Chase = Schema.Schema.Type<typeof ChaseSchema>

export const CircleSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ apiKey: Schema.String }).annotate({
      description: 'Circle credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Circle config.' })

export type Circle = Schema.Schema.Type<typeof CircleSchema>

export const CitadelSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'Password.' }),
      storeId: Schema.String.annotate({ description: 'Store ID.' }),
      storeName: Schema.String.annotate({ description: 'Store name.' }),
      username: Schema.String.annotate({ description: 'Username.' }),
    }).annotate({ description: 'Citadel credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Citadel config.' })

export type Citadel = Schema.Schema.Type<typeof CitadelSchema>

export const Clearhaus3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Clearhaus 3DS Servers.' })

export type Clearhaus3dsServers = Schema.Schema.Type<typeof Clearhaus3dsServersSchema>

export const ClearhausSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Clearhaus api key.' }),
    }),
    threeDSecureServer: Schema.optionalKey(Clearhaus3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Clearhaus Gateway config.' })

export type Clearhaus = Schema.Schema.Type<typeof ClearhausSchema>

export const Clearhaus3dsServerSchema = (() => {
  const M0 = Clearhaus3dsServersSchema
  const M1 = Schema.Struct({
    acquirerBin: Schema.String.annotate({
      description: 'Acquiring institution identification code.',
    }),
    apiKey: Schema.String.annotate({ description: '3DS Server Api key.' }),
    merchantId: Schema.String.annotate({
      description: 'Merchant account ID or Card Acceptor ID provided by the acquiring bank.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Clearhaus 3DS Server Credentials.' })

export type Clearhaus3dsServer = Schema.Schema.Type<typeof Clearhaus3dsServerSchema>

export const CoinPaymentsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      ipnSecret: Schema.String,
      privateKey: Schema.String,
      publicKey: Schema.String,
    }).annotate({ description: 'CoinPayments credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CoinPayments config.' })

export type CoinPayments = Schema.Schema.Type<typeof CoinPaymentsSchema>

export const KycDocumentSubtypesSchema = Schema.Literals([
  'passport',
  'id-card',
  'driver-license',
  'birth-certificate',
  'utility-bill',
  'rental-receipt',
  'lease-agreement',
  'copy-credit-card',
  'credit-card-statement',
  'bank-statement',
  'inheritance-documentation',
  'tax-return',
  'salary-slip',
  'sale-of-assets',
  'public-health-card',
  'proof-of-age-card',
  'reverse-of-id',
  'public-service',
  'ewallet-holder-details',
  'ewallet-transaction-statement',
  'other',
])

export type KycDocumentSubtypes = Schema.Schema.Type<typeof KycDocumentSubtypesSchema>

export const KycDocumentTypesSchema = Schema.Literals([
  'identity-proof',
  'address-proof',
  'funds-proof',
  'purchase-proof',
])

export type KycDocumentTypes = Schema.Schema.Type<typeof KycDocumentTypesSchema>

export const KycDocumentRejectionSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rejection message.',
      jsonSchemaExamples: ['Provided document is unreadable'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'document-unreadable',
      'document-expired',
      'document-not-matching',
      'underage-person',
      'other',
    ]),
  ),
}).annotate({ readOnly: true })

export type KycDocumentRejection = Schema.Schema.Type<typeof KycDocumentRejectionSchema>

export const CommonKycDocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(Schema.Union([SelfLinkSchema]))
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    createdTime: Schema.optionalKey(
      ServerTimestampSchema.annotate({ description: 'Creation date/time.' }),
    ),
    documentSubtype: Schema.optionalKey(
      KycDocumentSubtypesSchema.annotate({
        description: 'Document subtype submitted for validation.',
      }),
    ),
    documentType: KycDocumentTypesSchema.annotate({
      description:
        'Document type submitted for validation, only identity-proof type is analyzed in an automated manner.',
    }),
    fileId: Schema.optionalKey(
      ResourceIdSchema.annotate({
        description: 'Linked file object id.',
        jsonSchemaDeprecated: true,
      }),
    ),
    fileIds: Schema.optionalKey(
      Schema.Array(ResourceIdSchema).annotate({ description: "Linked file object id's." }),
    ),
    id: Schema.optionalKey(ResourceIdSchema.annotate({ readOnly: true })),
    processedTime: Schema.optionalKey(
      ServerTimestampSchema.annotate({ description: 'Processing date/time.' }),
    ),
    rejectionReason: Schema.optionalKey(KycDocumentRejectionSchema),
    requestId: Schema.optionalKey(
      Schema.NullOr(ResourceIdSchema).annotate({
        description: 'KYC request identifier string.',
        readOnly: true,
      }),
    ),
    status: Schema.Literals(['pending', 'in-progress', 'accepted', 'rejected']).annotate({
      description: 'Status of the validation.',
      readOnly: true,
    }),
    updatedTime: Schema.optionalKey(
      ServerTimestampSchema.annotate({ description: 'Latest update date/time.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['customerId'].every((key) => key in input)))

export type CommonKycDocument = Schema.Schema.Type<typeof CommonKycDocumentSchema>

export const CommonKycRequestSchema = Schema.Struct({
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Creation date/time.' }),
  ),
  documents: Schema.Array(
    Schema.Struct({
      maxAttempts: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
        .annotate({
          description: 'The number of document upload attempts. `0` treated as unlimited.',
        }),
      subtypes: Schema.optionalKey(
        Schema.Array(KycDocumentSubtypesSchema).annotate({
          description: 'Document subtype allowed for customer.',
        }),
      ),
      type: KycDocumentTypesSchema.annotate({
        description: 'Document type to be requested from customer.',
      }),
    }),
  ).annotate({ description: 'Documents to be requested from customer.' }),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiration date/time.' }),
  ),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ readOnly: true })),
  redirectUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to redirect the customer when an upload is completed.',
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Latest update date/time.' }),
  ),
})

export type CommonKycRequest = Schema.Schema.Type<typeof CommonKycRequestSchema>

export const FlexiblePlanSchema = CommonPlanSchema

export type FlexiblePlan = Schema.Schema.Type<typeof FlexiblePlanSchema>

export const CommonSubscriptionSchema = Schema.Struct({
  activationTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Order activation time.' }),
  ),
  billingAddress: Schema.optionalKey(
    Schema.NullOr(ContactObjectSchema).annotate({ description: 'Order billing address.' }),
  ),
  billingStatus: Schema.optionalKey(
    Schema.Literals([
      'unpaid',
      'past-due',
      'delinquent',
      'paid',
      'voided',
      'refunded',
      'disputed',
      'voided',
    ]).annotate({
      description:
        'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
      readOnly: true,
    }),
  ),
  couponIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String.annotate({ description: 'Coupon ID.' }))).annotate({
      description:
        'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
      writeOnly: true,
    }),
  ),
  deliveryAddress: Schema.optionalKey(
    Schema.NullOr(ContactObjectSchema).annotate({ description: 'Order delivery address.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The order identifier string.', readOnly: true }),
  ),
  initialInvoiceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The initial invoice identifier string.',
      readOnly: true,
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        isGrandfathered: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Indicates if the plan's current revision is greater than this item's plan revision.",
            readOnly: true,
          }),
        ),
        isModified: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Indicates if the plan information was modified for this subscription.',
            readOnly: true,
          }),
        ),
        plan: FlexiblePlanSchema,
        planId: Schema.optionalKey(
          ResourceIdSchema.annotate({
            description: 'The plan identifier string.',
            jsonSchemaDeprecated: true,
          }),
        ),
        quantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of units of the product on the given plan.',
          }),
        ),
        revision: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Increments with each override change to this specific item.',
            readOnly: true,
          }),
        ),
      }),
    ).check(Schema.isMinLength(1)),
  ),
  orderType: Schema.Literals(['subscription-order', 'one-time-order'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('subscription-order')))
    .annotate({
      description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
    }),
  poNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Purchase order number, will be displayed on the issued invoices.',
      jsonSchemaExamples: ['PO123456'],
    }),
  ),
  recentInvoiceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'Most recently issued invoice identifier string. It might not be `paid` yet.',
      readOnly: true,
    }),
  ),
  voidTime: Schema.optionalKey(ServerTimestampSchema.annotate({ description: 'Order void time.' })),
  websiteId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The website identifier string.' }),
  ),
})

export type CommonSubscription = Schema.Schema.Type<typeof CommonSubscriptionSchema>

export const CommonOneTimeOrderSchema = (() => {
  const M0 = CommonSubscriptionSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(
      Schema.Literals(['pending', 'completed', 'abandoned']).annotate({
        description: 'One-time order status.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonOneTimeOrder = Schema.Schema.Type<typeof CommonOneTimeOrderSchema>

export const CommonPayPalAccountSchema = Schema.Struct({
  billingAddress: ContactObjectSchema.annotate({ description: 'The billing address.' }),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'PayPal account created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "The customer's ID." }),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The payment instrument ID.', readOnly: true }),
  ),
  method: Schema.Literal('paypal').annotate({ description: 'The method of payment instrument.' }),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  status: Schema.optionalKey(
    Schema.Literals(['inactive', 'active', 'deactivated']).annotate({
      description: 'PayPal account status.',
      readOnly: true,
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'PayPal account updated time.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'PayPal username.', readOnly: true }),
  ),
})

export type CommonPayPalAccount = Schema.Schema.Type<typeof CommonPayPalAccountSchema>

export const UpcomingInvoiceItemSchema = Schema.Struct({
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({
      description: 'Date-time when the item was added to the subscription.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of line item.' }),
  ),
  periodEndTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date-time when the period ends for this item.' }),
  ),
  periodStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date-time when the period begins for this item.' }),
  ),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of line item.',
    jsonSchemaExamples: [1],
  }),
  type: Schema.Literals(['debit', 'credit']).annotate({ description: 'Type of line item.' }),
  unitPriceAmount: Schema.Number.annotate({
    description: 'Unit price of the line item.',
    jsonSchemaExamples: [49.95],
  }),
  unitPriceCurrency: CurrencyCodeSchema,
}).annotate({ description: 'Line item.' })

export type UpcomingInvoiceItem = Schema.Schema.Type<typeof UpcomingInvoiceItemSchema>

export const UpcomingInvoiceItemCollectionSchema = Schema.Array(UpcomingInvoiceItemSchema)

export type UpcomingInvoiceItemCollection = Schema.Schema.Type<
  typeof UpcomingInvoiceItemCollectionSchema
>

export const ServicePeriodAnchorInstructionSchema = Schema.Struct({
  method: Schema.Literals(['immediately', 'day-of-month', 'day-of-week']).pipe(
    Schema.withDecodingDefault(Effect.succeed('immediately')),
  ),
})
  .pipe(Schema.withDecodingDefault(Effect.succeed({ method: 'immediately' })))
  .annotate({
    description:
      'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
  })

export type ServicePeriodAnchorInstruction = Schema.Schema.Type<
  typeof ServicePeriodAnchorInstructionSchema
>

export const CommonSubscriptionOrderSchema = (() => {
  const M0 = CommonSubscriptionSchema
  const M1 = Schema.Struct({
    autopay: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Autopay determines if a payment attempt will be automatic.',
    }),
    endTime: Schema.optionalKey(
      ServerTimestampSchema.annotate({ description: 'Subscription end time.' }),
    ),
    inTrial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'True if the subscription is currently in a trial period.',
        readOnly: true,
      }),
    ),
    invoiceTimeShift: Schema.optionalKey(
      Schema.NullOr(InvoiceTimeShiftSchema).annotate({
        description:
          'You can shift issue time and due time of invoices for this subscription.\nThis setting overrides plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same billing period,\nthis property allows to subscribe to different plans.\n',
        jsonSchemaExamples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      }),
    ),
    isTrialOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
    }),
    lineItemSubtotal: Schema.optionalKey(
      Schema.Struct({
        amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [49.95] })),
        currency: Schema.optionalKey(CurrencyCodeSchema),
      }).annotate({
        description:
          'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
        readOnly: true,
      }),
    ),
    lineItems: Schema.optionalKey(
      UpcomingInvoiceItemCollectionSchema.annotate({
        description:
          'Subscription line items which queue until the next renewal (or interim) invoice is issued for the subscription.',
        readOnly: true,
      }),
    ),
    rebillNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The current period number.',
        readOnly: true,
      }),
    ),
    recurringInterval: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          periodAnchorInstruction: Schema.optionalKey(ServicePeriodAnchorInstructionSchema),
        }),
      ).annotate({
        description:
          'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
        jsonSchemaExamples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      }),
    ),
    renewalTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Subscription renewal time.' }),
    ),
    startTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
        jsonSchemaExamples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals([
        'pending',
        'active',
        'canceled',
        'churned',
        'suspended',
        'paused',
        'abandoned',
        'trial-ended',
      ]).annotate({
        description:
          'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
        readOnly: true,
      }),
    ),
    trial: Schema.optionalKey(
      Schema.Struct({
        enabled: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
          }),
        ),
        endTime: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The time the trial should end.' }),
      }).annotate({
        description:
          'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CommonSubscriptionOrder = Schema.Schema.Type<typeof CommonSubscriptionOrderSchema>

export const PaymentTokenSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'Payment Token ID.' }),
})

export type PaymentToken = Schema.Schema.Type<typeof PaymentTokenSchema>

export const PaymentInstrument3Schema = Schema.Struct({
  paymentInstrumentId: ResourceIdSchema.annotate({
    description: 'The Payment Instrument identifier string.',
  }),
})

export type PaymentInstrument3 = Schema.Schema.Type<typeof PaymentInstrument3Schema>

export const PaymentMethodsSchema = Schema.Struct({
  methods: Schema.optionalKey(
    Schema.Array(PaymentMethodSchema).annotate({
      description:
        'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
    }),
  ),
})

export type PaymentMethods = Schema.Schema.Type<typeof PaymentMethodsSchema>

export const PaymentInstructionSchema = Schema.Union([
  PaymentTokenSchema,
  PaymentInstrument3Schema,
  PaymentMethodsSchema,
])

export type PaymentInstruction = Schema.Schema.Type<typeof PaymentInstructionSchema>

export const CommonTransactionRequestSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The transaction amount.',
    jsonSchemaExamples: [97.97],
  }),
  billingAddress: Schema.optionalKey(
    Schema.NullOr(ContactObjectSchema).annotate({
      description:
        'Billing address. If not supplied, we use the billing address associated with the payment instrument, and then customer.',
    }),
  ),
  currency: CurrencyCodeSchema,
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: 'The customer identifier string.' }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'The payment description.' }),
  ),
  gatewayAccountId: Schema.optionalKey(
    Schema.NullOr(ResourceIdSchema).annotate({
      description:
        'Rebilly will select the appropriate payment gateway account for the transaction based on the properties of the transaction and the `gateway-account-requested` event rules configurations. If you wish to prevent Rebilly from making the gateway account selection, you may supply a gateway account id here, and it will be used instead. Only use this field if you intend to override the settings.',
    }),
  ),
  invoiceIds: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ResourceIdSchema)).annotate({
      description: 'The array of invoice identifiers.',
    }),
  ),
  isMerchantInitiated: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'True if the transaction was initiated by the merchant.' }),
  isProcessedOutside: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'True if transaction was processed outside Rebilly.' }),
  notificationUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
    }),
  ),
  paymentInstruction: Schema.optionalKey(
    PaymentInstructionSchema.annotate({
      description:
        "Payment instruction. If not supplied, customer's default payment instrument will be used.",
    }),
  ),
  paymentInstrument: Schema.optionalKey(
    PaymentInstrumentSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  processedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^[\-\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({
      description:
        'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
      jsonSchemaExamples: ['44433322-2c4y-483z-a0a9-158621f77a21'],
    }),
  ),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  websiteId: ResourceIdSchema.annotate({ description: 'The website identifier string.' }),
})

export type CommonTransactionRequest = Schema.Schema.Type<typeof CommonTransactionRequestSchema>

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export type PaymentCardToken = Schema.Schema.Type<typeof PaymentCardTokenSchema>

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export type DigitalWalletToken = Schema.Schema.Type<typeof DigitalWalletTokenSchema>

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export type PlaidAccountToken = Schema.Schema.Type<typeof PlaidAccountTokenSchema>

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export type KhelocardCardToken = Schema.Schema.Type<typeof KhelocardCardTokenSchema>

export const CompositeTokenSchema = Schema.Union([
  PaymentCardTokenSchema,
  BankAccountTokenSchema,
  DigitalWalletTokenSchema,
  PlaidAccountTokenSchema,
  KhelocardCardTokenSchema,
  AlternativePaymentTokenSchema,
])

export type CompositeToken = Schema.Schema.Type<typeof CompositeTokenSchema>

export const ConektaSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Conekta private API key.' }),
    }).annotate({ description: 'Conekta credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Conekta config.' })

export type Conekta = Schema.Schema.Type<typeof ConektaSchema>

export const CopprSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Coppr api key.' }),
      organizationId: Schema.String.annotate({ description: "Coppr Organization's ID." }),
    }).annotate({ description: 'Coppr credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        rebillyPublishableKey: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
          }),
        ),
      }).annotate({ description: 'Coppr settings object.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Coppr config.' })

export type Coppr = Schema.Schema.Type<typeof CopprSchema>

export const ReadyToPayAmountSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'The amount.' }),
  currency: CurrencyCodeSchema,
})

export type ReadyToPayAmount = Schema.Schema.Type<typeof ReadyToPayAmountSchema>

export const ReadyToPayItemsSchema = Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      planId: ResourceIdSchema.annotate({ description: 'The plan identifier string.' }),
      quantity: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of units of the product on the given plan.',
      }),
    }),
  ).check(Schema.isMinLength(1)),
})

export type ReadyToPayItems = Schema.Schema.Type<typeof ReadyToPayItemsSchema>

export const ReadyToPaySchema = Schema.Union([ReadyToPayAmountSchema, ReadyToPayItemsSchema])

export type ReadyToPay = Schema.Schema.Type<typeof ReadyToPaySchema>

export const CoreReadyToPaySchema = (() => {
  const M0 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: 'The customer identifier string.' }),
    ),
  })
  const M1 = ReadyToPaySchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CoreReadyToPay = Schema.Schema.Type<typeof CoreReadyToPaySchema>

export const DiscountSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['fixed', 'percent']).annotate({ description: 'Discount type.' }),
  ),
})

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const CouponRestrictionSchema = Schema.Struct({
  type: Schema.Literals([
    'discounts-per-redemption',
    'minimum-order-amount',
    'redemptions-per-customer',
    'restrict-to-invoices',
    'restrict-to-plans',
    'restrict-to-subscriptions',
    'restrict-to-products',
    'total-redemptions',
    'paid-by-time',
  ]).annotate({ description: "Coupon's restriction type." }),
}).annotate({ description: 'Coupon restrictions.' })

export type CouponRestriction = Schema.Schema.Type<typeof CouponRestrictionSchema>

export const CouponSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Coupon created time.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
    }),
  ),
  discount: DiscountSchema,
  expiredTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "Coupon's expire time (end time)." }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: "Coupon's ID a.k.a redemption code.",
      readOnly: true,
    }),
  ),
  issuedTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "Coupon's issued time (start time)." }),
  redemptionsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: "Coupon's redemptions count.",
      readOnly: true,
    }),
  ),
  restrictions: Schema.optionalKey(
    Schema.Array(CouponRestrictionSchema).annotate({ description: 'Coupon restrictions.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'issued', 'expired']).annotate({
      description: 'If coupon enabled.',
      readOnly: true,
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Coupon updated time.' }),
  ),
}).annotate({ description: 'Coupons and Discounts.' })

export type Coupon = Schema.Schema.Type<typeof CouponSchema>

export const CouponExpirationSchema = Schema.Struct({
  expiredTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
  }),
})

export type CouponExpiration = Schema.Schema.Type<typeof CouponExpirationSchema>

export const RedemptionRestrictionSchema = Schema.Struct({
  type: Schema.Literals([
    'discounts-per-redemption',
    'minimum-order-amount',
    'restrict-to-invoices',
    'restrict-to-plans',
    'restrict-to-subscriptions',
    'restrict-to-products',
    'paid-by-time',
  ]).annotate({ description: "Redemption's additional restriction type." }),
}).annotate({ description: 'Redemption restrictions.' })

export type RedemptionRestriction = Schema.Schema.Type<typeof RedemptionRestrictionSchema>

export const CouponRedemptionSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  additionalRestrictions: Schema.optionalKey(
    Schema.Array(RedemptionRestrictionSchema).annotate({
      description: "Additional restrictions for coupon's redemptions.",
    }),
  ),
  canceledTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({
      description: 'Coupon redemption canceled time.',
      readOnly: true,
    }),
  ),
  couponId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "Coupon's ID." })),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Coupon redeem time.', readOnly: true }),
  ),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "Customer's ID." })),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ readOnly: true })),
}).annotate({ description: 'Coupons redemption log.' })

export type CouponRedemption = Schema.Schema.Type<typeof CouponRedemptionSchema>

export const CredentialSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, CustomerLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  customerId: Schema.String.annotate({ description: "The credential's customer ID." }),
  expiredTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The credential's expired time." }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The credential identifier string.', readOnly: true }),
  ),
  password: Schema.String.annotate({ description: "The credential's password.", writeOnly: true }),
  username: Schema.String.annotate({ description: "Credential's username." }),
})

export type Credential = Schema.Schema.Type<typeof CredentialSchema>

export const CredoraxSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'Credorax Gateway merchant ID.' }),
      merchantMd5Signature: Schema.String.annotate({
        description: 'Credorax Gateway md5 signature.',
      }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Credorax Gateway config.' })

export type Credorax = Schema.Schema.Type<typeof CredoraxSchema>

export const CryptonatorSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchant_id: Schema.String.annotate({ description: 'Cryptonator merchant ID.' }),
      secret: Schema.String.annotate({ description: 'Cryptonator secret.' }),
    }).annotate({ description: 'Cryptonator credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cryptonator config.' })

export type Cryptonator = Schema.Schema.Type<typeof CryptonatorSchema>

export const CustomEventScheduleInstructionSchema = Schema.Struct({
  method: Schema.Literals(['date-interval', 'day-of-month', 'day-of-week']),
}).annotate({ description: 'The calculation instruction of scheduled time.' })

export type CustomEventScheduleInstruction = Schema.Schema.Type<
  typeof CustomEventScheduleInstructionSchema
>

export const CustomFieldSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  additionalSchema: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The custom field description.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the custom field.', readOnly: true }),
  ),
  type: Schema.Literals([
    'array',
    'boolean',
    'datetime',
    'integer',
    'number',
    'string',
    'monetary',
  ]).annotate({
    description:
      'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
  }),
}).annotate({ description: 'A separate Custom Field schema.' })

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const CustomerJWTSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(CustomerLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  acl: Schema.optionalKey(AclSchema),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Session created time.', readOnly: true }),
  ),
  customClaims: Schema.optionalKey(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [
        { documents: ['identity-proof', 'address-proof'], redirectUrl: 'https://mywebsite.com' },
      ],
    }),
  ),
  customerId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: "The customer's ID.", readOnly: true }),
  ),
  expiredTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Session expired time. Defaults to one hour.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The session identifier string.', readOnly: true }),
  ),
  invalidate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether to invalidate token after exchange or not.',
    jsonSchemaExamples: [true],
    writeOnly: true,
  }),
  oneTimePassword: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
      description: 'The one time password sent via an email. Should contain digits only.',
      jsonSchemaExamples: ['123456'],
      writeOnly: true,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: "The session's token used for authentication.",
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('customer').annotate({ description: 'Session type.', readOnly: true }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Session updated time.' }),
  ),
})

export type CustomerJWT = Schema.Schema.Type<typeof CustomerJWTSchema>

export const TimelineActionSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['resend-email', 'redemption-cancel', 'ruleset-restore']),
  ),
}).annotate({ readOnly: true })

export type TimelineAction = Schema.Schema.Type<typeof TimelineActionSchema>

export const TimelineTableSchema = Schema.Struct({
  footer: Schema.optionalKey(Schema.String.annotate({ description: 'Data table footer.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Data table title.' })),
  type: Schema.optionalKey(
    Schema.Literals(['list', 'one-columns', 'two-columns', 'three-columns']),
  ),
}).annotate({ description: 'Additional information about Timeline message.' })

export type TimelineTable = Schema.Schema.Type<typeof TimelineTableSchema>

export const TimelineExtraDataSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(TimelineActionSchema)
      .check(Schema.isMinLength(0))
      .annotate({
        description:
          'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
      }),
  ),
  author: Schema.optionalKey(
    Schema.Struct({
      userFullName: Schema.optionalKey(Schema.String),
      userId: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Timeline comment author data.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        placeholder: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['KYC Document'] }),
        ),
        resourceId: Schema.optionalKey(ResourceIdSchema),
        resourceType: Schema.optionalKey(
          Schema.Literals([
            'kyc-document',
            'invoice',
            'subscription',
            'transaction',
            'email-message',
            'dispute',
            'coupon',
          ]),
        ),
      }),
    ),
  ),
  mentions: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ jsonSchemaExamples: [{ '@test@mail.com': 'userId-1' }] }),
    ),
  ),
  tables: Schema.optionalKey(Schema.Array(TimelineTableSchema).check(Schema.isMinLength(0))),
}).annotate({ description: 'Additional data.', readOnly: true })

export type TimelineExtraData = Schema.Schema.Type<typeof TimelineExtraDataSchema>

export const CustomerTimelineSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
      jsonSchemaExamples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
      writeOnly: true,
    }),
  ),
  customEventType: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
    }),
  ),
  extraData: Schema.optionalKey(TimelineExtraDataSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The Timeline message identifier string.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message that describes the message details.' }),
  ),
  occurredTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Timeline message time.' }),
  ),
  triggeredBy: Schema.optionalKey(
    Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'customer-comment-created',
      'customer-created',
      'primary-address-changed',
      'default-payment-instrument-changed',
      'lead-source-changed',
      'custom-fields-changed',
      'coupon-applied',
      'coupon-redeemed',
      'coupon-redemption-canceled',
      'kyc-document-created',
      'kyc-document-accepted',
      'kyc-document-manually-accepted',
      'kyc-document-rejected',
      'kyc-document-manually-rejected',
      'kyc-document-modified',
      'payment-card-expired',
      'payment-instrument-created',
      'payment-instrument-deactivated',
      'customer-bank-account-blocked',
      'customer-blocked',
      'customer-payment-card-blocked',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'order-created',
      'order-renewed',
      'order-activated',
      'order-completed',
      'order-reactivated',
      'order-canceled',
      'order-upgraded',
      'order-downgraded',
      'order-churned',
      'order-paid-early',
      'transaction-approved',
      'transaction-canceled',
      'transaction-declined',
      'transaction-abandoned',
      'transaction-refunded',
      'transaction-voided',
      'transaction-discrepancy-found',
      'transaction-amount-discrepancy-found',
      'email-message-sent',
      'custom-event-processed',
      'custom-event',
      'transaction-waiting-gateway',
      'aml-list-was-possibly-matched',
      'experian-check-performed',
    ]).annotate({ description: 'Timeline message type.' }),
  ),
})

export type CustomerTimeline = Schema.Schema.Type<typeof CustomerTimelineSchema>

export const CustomerTimelineCustomEventSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Customer Timeline Custom event created time.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'Customer Timeline Custom Event identifier string.',
      readOnly: true,
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
  }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Customer Timeline Custom event updated time.' }),
  ),
})

export type CustomerTimelineCustomEvent = Schema.Schema.Type<
  typeof CustomerTimelineCustomEventSchema
>

export const CyberSourceSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accessKey: Schema.String.annotate({ description: 'CyberSource access key.' }),
      profileId: Schema.String.annotate({ description: 'CyberSource profile ID.' }),
      secretKey: Schema.String.annotate({ description: 'CyberSource secret key.' }),
    }).annotate({ description: 'CyberSource credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'CyberSource config.' })

export type CyberSource = Schema.Schema.Type<typeof CyberSourceSchema>

export const DataCash3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'DataCash 3DS Servers.' })

export type DataCash3dsServers = Schema.Schema.Type<typeof DataCash3dsServersSchema>

export const DataCashSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      client: Schema.String.annotate({ description: 'DataCash Gateway client.' }),
      masterCardPayoutsClient: Schema.optionalKey(
        Schema.String.annotate({
          description: 'DataCash Gateway client for MasterCard payouts (OCT).',
        }),
      ),
      masterCardPayoutsPassword: Schema.optionalKey(
        Schema.String.annotate({
          description: 'DataCash Gateway password for MasterCard payouts (OCT).',
        }),
      ),
      password: Schema.String.annotate({ description: 'DataCash Gateway password.' }),
      reportGroup: Schema.optionalKey(
        Schema.String.annotate({ description: 'DataCash report group.' }),
      ),
      reportPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'DataCash report password.' }),
      ),
      reportUser: Schema.optionalKey(
        Schema.String.annotate({ description: 'DataCash report user.' }),
      ),
      visaPayoutsClient: Schema.optionalKey(
        Schema.String.annotate({ description: 'DataCash Gateway client for Visa payouts (OCT).' }),
      ),
      visaPayoutsPassword: Schema.optionalKey(
        Schema.String.annotate({
          description: 'DataCash Gateway password for Visa payouts (OCT).',
        }),
      ),
    }),
    settings: Schema.Struct({
      delay: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Auto Capture delay (in hours).' }),
      policy: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(7),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
        .annotate({ description: 'Policy.' }),
    }).annotate({ description: 'Datacash settings object.' }),
    threeDSecureServer: Schema.optionalKey(DataCash3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'DataCash Gateway config.' })

export type DataCash = Schema.Schema.Type<typeof DataCashSchema>

export const DataCash3dsServerSchema = DataCash3dsServersSchema.annotate({
  description: 'DataCash Integrated.',
})

export type DataCash3dsServer = Schema.Schema.Type<typeof DataCash3dsServerSchema>

export const DayOfWeekLongSchema = Schema.Literals([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
])

export type DayOfWeekLong = Schema.Schema.Type<typeof DayOfWeekLongSchema>

export const DengiSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      projectId: Schema.String.annotate({ description: 'Dengi Gateway project ID.' }),
      publicKey: Schema.String.annotate({ description: 'Dengi Gateway public key.' }),
      refundKey: Schema.String.annotate({ description: 'Dengi Gateway refund key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Dengi Gateway config.' })

export type Dengi = Schema.Schema.Type<typeof DengiSchema>

export const DetailedProblemSchema = (() => {
  const M0 = BlankProblemSchema
  const M1 = Schema.Struct({
    detail: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DetailedProblem = Schema.Schema.Type<typeof DetailedProblemSchema>

export const Directa24BanksSchema = Schema.Literals([
  'AA',
  'AL',
  'AZ',
  'B',
  'BB',
  'BC',
  'BE',
  'BL',
  'BM',
  'BN',
  'BP',
  'BQ',
  'BU',
  'BV',
  'BW',
  'BX',
  'BZ',
  'CA',
  'CE',
  'CI',
  'CU',
  'EF',
  'EN',
  'EY',
  'FA',
  'FB',
  'FC',
  'GC',
  'GG',
  'HC',
  'I',
  'IA',
  'IB',
  'JM',
  'LC',
  'LE',
  'LL',
  'MC',
  'MD',
  'MP',
  'MT',
  'NB',
  'OM',
  'OX',
  'PC',
  'PH',
  'PL',
  'SB',
  'SC',
  'SE',
  'SF',
  'SM',
  'SS',
  'ST',
  'SU',
  'TC',
  'TG',
  'TY',
  'UB',
  'UI',
  'UL',
  'US',
  'VD',
  'VI',
  'WA',
  'WP',
  'WU',
])

export type Directa24Banks = Schema.Schema.Type<typeof Directa24BanksSchema>

export const Directa24Schema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      secret_key: Schema.String.annotate({ description: 'Directa24 secret key.' }),
      web_pay_login: Schema.String.annotate({ description: 'Directa24 web pay status login.' }),
      web_pay_tran_key: Schema.String.annotate({
        description: 'Directa24 web pay status password.',
      }),
      x_login: Schema.String.annotate({ description: 'Directa24 login.' }),
      x_tran_key: Schema.String.annotate({ description: 'Directa24 transaction key.' }),
    }).annotate({ description: 'Directa24 credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        banks: Schema.optionalKey(
          Schema.Array(Directa24BanksSchema).annotate({
            description: 'List of banks which will be shown to customers.',
          }),
        ),
        skipStep: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Skip step for user to enter their personal information.',
          }),
        ),
      }).annotate({ description: 'Directa24 settings object.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Directa24 config.' })

export type Directa24 = Schema.Schema.Type<typeof Directa24Schema>

export const TransactionEmbedSchema = Schema.Struct({
  transaction: Schema.optionalKey(TransactionSchema),
}).annotate({ description: 'Transaction object.', readOnly: true })

export type TransactionEmbed = Schema.Schema.Type<typeof TransactionEmbedSchema>

export const TransactionLinkSchema = LinkSchema

export type TransactionLink = Schema.Schema.Type<typeof TransactionLinkSchema>

export const DisputeSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([TransactionEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, TransactionLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  acquirerReferenceNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "The dispute's acquirer reference number." }),
  ),
  amount: Schema.Number.annotate({ description: 'The dispute amount.' }),
  caseId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The case ID for the dispute.' }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'fraud',
      'unrecognized',
      'product-not-received',
      'product-unacceptable',
      'product-not-refunded',
      'duplicate',
      'subscription-canceled',
      'uncategorized',
    ]).annotate({ description: "The dispute's category.", readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Dispute created time.' }),
  ),
  currency: CurrencyCodeSchema,
  customerId: Schema.optionalKey(
    Schema.String.annotate({ description: "The dispute's customer ID.", readOnly: true }),
  ),
  deadlineTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Dispute deadline time.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'The dispute identifier string.', readOnly: true }),
  ),
  postedTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Dispute posted time.' }),
  rawResponse: Schema.optionalKey(
    Schema.String.annotate({ description: 'Dispute raw response from gateway.', readOnly: true }),
  ),
  reasonCode: Schema.Literals([
    '1000',
    '10.1',
    '10.2',
    '10.3',
    '10.4',
    '10.5',
    '11.1',
    '11.2',
    '11.3',
    '12',
    '12.1',
    '12.2',
    '12.3',
    '12.4',
    '12.5',
    '12.6',
    '12.7',
    '13.1',
    '13.2',
    '13.3',
    '13.4',
    '13.5',
    '13.6',
    '13.7',
    '13.8',
    '13.9',
    '2',
    '30',
    '31',
    '35',
    '37',
    '40',
    '41',
    '42',
    '46',
    '47',
    '49',
    '50',
    '53',
    '54',
    '55',
    '57',
    '59',
    '60',
    '62',
    '7',
    '70',
    '71',
    '72',
    '73',
    '74',
    '75',
    '76',
    '77',
    '79',
    '8',
    '80',
    '81',
    '82',
    '83',
    '85',
    '86',
    '93',
    '00',
    '63',
    'A01',
    'A02',
    'A08',
    'F10',
    'F14',
    'F22',
    'F24',
    'F29',
    'C02',
    'C04',
    'C05',
    'C08',
    'C14',
    'C18',
    'C28',
    'C31',
    'C32',
    'M10',
    'M49',
    'P01',
    'P03',
    'P04',
    'P05',
    'P07',
    'P08',
    'P22',
    'P23',
    'R03',
    'R13',
    'M01',
    'FR1',
    'FR4',
    'FR6',
    'AL',
    'AP',
    'AW',
    'CA',
    'CD',
    'CR',
    'DA',
    'DP',
    'DP1',
    'EX',
    'IC',
    'IN',
    'IS',
    'LP',
    'N',
    'NA',
    'NC',
    'P',
    'RG',
    'RM',
    'RN1',
    'RN2',
    'SV',
    'TF',
    'TNM',
    'UA01',
    'UA02',
    'UA32',
    'UA99',
    'UA03',
    'UA10',
    'UA11',
    'UA12',
    'UA18',
    'UA20',
    'UA21',
    'UA22',
    'UA23',
    'UA28',
    'UA30',
    'UA31',
    'UA38',
    'duplicate',
    'fraudulent',
    'subscription_canceled',
    'product_unacceptable',
    'product_not_received',
    'unrecognized',
    'credit_not_processed',
    'customer_initiated',
    'incorrect_account_details',
    'insufficient_funds',
    'bank_cannot_process',
    'debit_not_authorized',
    'general',
    'pre-chargeback-alert',
    '0',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '9',
    '51',
    'A',
    'B',
  ]).annotate({ description: "The dispute's reason code." }),
  resolvedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Dispute resolved time.' }),
  ),
  status: Schema.Literals([
    'response-needed',
    'under-review',
    'forfeited',
    'won',
    'lost',
    'unknown',
  ]).annotate({ description: "The dispute's status." }),
  transactionId: Schema.String.annotate({ description: "The dispute's transaction ID." }),
  type: Schema.Literals([
    'information-request',
    'first-chargeback',
    'second-chargeback',
    'arbitration',
    'fraud',
    'ethoca-alert',
    'verifi-alert',
  ]).annotate({ description: "The dispute's type." }),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Dispute updated time.' }),
  ),
})

export type Dispute = Schema.Schema.Type<typeof DisputeSchema>

export const DocumentedProblemSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
      }),
    ),
  })
  const M1 = BlankProblemSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DocumentedProblem = Schema.Schema.Type<typeof DocumentedProblemSchema>

export const DragonphoenixSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      rcode: Schema.String.annotate({ description: 'Dragonphoenix rcode.' }),
      sid: Schema.String.annotate({ description: 'Dragonphoenix site ID.' }),
    }).annotate({ description: 'Dragonphoenix credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Dragonphoenix config.' })

export type Dragonphoenix = Schema.Schema.Type<typeof DragonphoenixSchema>

export const EBANXSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      integrationKey: Schema.String.annotate({ description: 'EBANX integration key.' }),
    }).annotate({ description: 'EBANX credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'EBANX config.' })

export type EBANX = Schema.Schema.Type<typeof EBANXSchema>

export const EMS3dsServersSchema = Schema.Struct({ name: ThreeDSecureServerNameSchema }).annotate({
  description: 'EMS 3DS Servers.',
})

export type EMS3dsServers = Schema.Schema.Type<typeof EMS3dsServersSchema>

export const EMSSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientCertificate: Schema.String.annotate({ description: 'Client Certificate.' }),
      clientCertificatePassword: Schema.String.annotate({
        description: 'Client Certificate password.',
      }),
      merchantName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Merchant Name for SFTP reconciliation.' }),
      ),
      password: Schema.String.annotate({ description: 'EMS password.' }),
      privateKey: Schema.String.annotate({ description: 'Private Key.' }),
      privateKeyPassword: Schema.String.annotate({ description: 'Private key password.' }),
      serverCertificate: Schema.String.annotate({ description: 'Server Certificate.' }),
      sftpPrivateKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'SFTP reconciliation private key.' }),
      ),
      storeId: Schema.String.annotate({ description: 'EMS store id.' }),
      userId: Schema.String.annotate({ description: 'EMS account id.' }),
    }).annotate({ description: 'EMS credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        delay: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Automatic capture delay in hours.',
          }),
        ),
      }).annotate({ description: 'EMS settings object.' }),
    ),
    threeDSecureServer: Schema.optionalKey(EMS3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'EMS e-Commerce (XML) API config.' })

export type EMS = Schema.Schema.Type<typeof EMSSchema>

export const EPGSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'Merchant ID.' }),
      merchantKey: Schema.String.annotate({ description: 'Merchant key.' }),
      merchantPassword: Schema.String.annotate({ description: 'Merchant password.' }),
      productId: Schema.String.annotate({ description: 'Product ID.' }),
    }).annotate({ description: 'EPG credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'EPG config.' })

export type EPG = Schema.Schema.Type<typeof EPGSchema>

export const EProSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiSecretKey: Schema.String.annotate({ description: 'EPro API secret key.' }),
    }).annotate({ description: 'EPro credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'EPro config.' })

export type EPro = Schema.Schema.Type<typeof EProSchema>

export const EcorePaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountAuth: Schema.String.annotate({ description: 'EcorePay Account Auth.' }),
      accountId: Schema.String.annotate({ description: 'EcorePay Account ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'EcorePay Gateway config.' })

export type EcorePay = Schema.Schema.Type<typeof EcorePaySchema>

export const ElavonSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      ssl_merchant_id: Schema.String.annotate({ description: 'Elavon merchant ID.' }),
      ssl_pin: Schema.String.annotate({ description: 'Elavon pin.' }),
      ssl_user_id: Schema.String.annotate({ description: 'Elavon user ID.' }),
    }).annotate({ description: 'Elavon credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Elavon config.' })

export type Elavon = Schema.Schema.Type<typeof ElavonSchema>

export const ProblemSchema = (() => {
  const M0 = DocumentedProblemSchema
  const M1 = DetailedProblemSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const ErrorSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EutellerSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
      description: 'Euteller credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Euteller config.' })

export type Euteller = Schema.Schema.Type<typeof EutellerSchema>

export const FileCreateFromInlineSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file description.',
      jsonSchemaExamples: ['My file description'],
    }),
  ),
  file: Schema.String.annotate({
    description: 'The file in base64 encoded format.',
    jsonSchemaExamples: ['R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='],
  }),
  isPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The File visibility. If public a permalink is provided.',
      jsonSchemaExamples: [false],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file name used for downloading.',
      jsonSchemaExamples: ['logo.png'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The tags list.',
      jsonSchemaExamples: [['test', 'tags']],
    }),
  ),
})

export type FileCreateFromInline = Schema.Schema.Type<typeof FileCreateFromInlineSchema>

export const FileCreateFromUrlSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file description.',
      jsonSchemaExamples: ['My file description'],
    }),
  ),
  isPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The File visibility. If public a permalink is provided.',
      jsonSchemaExamples: [false],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file name used for downloading.',
      jsonSchemaExamples: ['logo.png'],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The tags list.',
      jsonSchemaExamples: [['test', 'tags']],
    }),
  ),
  url: Schema.String.annotate({
    description: 'The URL of the file to upload.',
    jsonSchemaExamples: [
      'https://blog.rebilly.com/wp-content/uploads/2017/09/rb_LogoInverted_Small.png',
    ],
  }),
})

export type FileCreateFromUrl = Schema.Schema.Type<typeof FileCreateFromUrlSchema>

export const FinTecSystemsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'FinTecSystems api key.' }),
    }).annotate({ description: 'FinTecSystems credentials object.' }),
    settings: Schema.Struct({
      recipientBIC: Schema.String.annotate({ description: 'BIC of the recipient account.' }),
      recipientCountry: Schema.Literals(['AT', 'CH', 'DE']).annotate({
        description: 'Two letter country code.',
      }),
      recipientHolder: Schema.String.annotate({
        description: 'Account holder of the recipient account.',
      }),
      recipientIBAN: Schema.String.annotate({ description: 'IBAN of the recipient account.' }),
    }).annotate({ description: 'FinTecSystems settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'FinTecSystems config.' })

export type FinTecSystems = Schema.Schema.Type<typeof FinTecSystemsSchema>

export const FinraxSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Finrax API Key.' }),
      apiSecret: Schema.String.annotate({ description: 'Finrax API Secret.' }),
      businessId: Schema.String.annotate({ description: 'Finrax Business Id.' }),
    }).annotate({ description: 'Finrax credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({ tolerancePercentage: AmountAdjustmentToleranceSchema }).annotate({
        description: 'Finrax settings object.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Finrax config.' })

export type Finrax = Schema.Schema.Type<typeof FinraxSchema>

export const FlexepinSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Flexepin API Key.' }),
      apiSecret: Schema.String.annotate({ description: 'Flexepin API Secret.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Flexepin Gateway config.' })

export type Flexepin = Schema.Schema.Type<typeof FlexepinSchema>

export const ForteSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'Forte Gateway account ID.' }),
      apiAccessId: Schema.String.annotate({ description: 'Forte Gateway api access ID.' }),
      apiSecretKey: Schema.String.annotate({ description: 'Forte Gateway api secret key.' }),
      locationId: Schema.String.annotate({ description: 'Forte Gateway location ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Forte Gateway config.' })

export type Forte = Schema.Schema.Type<typeof ForteSchema>

export const FundSendSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientId: Schema.String.annotate({ description: 'FundSend Gateway client ID.' }),
      secretWord: Schema.String.annotate({ description: 'FundSend Gateway secret word.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'FundSend Gateway config.' })

export type FundSend = Schema.Schema.Type<typeof FundSendSchema>

export const GET3dsServersSchema = Schema.Struct({ name: ThreeDSecureServerNameSchema }).annotate({
  description: 'GET 3DS Servers.',
})

export type GET3dsServers = Schema.Schema.Type<typeof GET3dsServersSchema>

export const GETSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'GET Gateway account ID.' }),
    }),
    threeDSecureServer: Schema.optionalKey(GET3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'GET Gateway config.' })

export type GET = Schema.Schema.Type<typeof GETSchema>

export const GatewayAccountLimitSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  cap: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
    jsonSchemaExamples: [1000],
  }),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Gateway account limit created time.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "The limit's current period end time. At this time, the limit will reset.",
      readOnly: true,
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Literals(['daily', 'monthly']).annotate({
      description: "The limit's period will reset according to the frequency.",
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The gateway account limit identifier.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The limit's current period start time.", readOnly: true }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['monitoring', 'reached']).annotate({
      description: 'The gateway account limit status.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['count', 'money']).annotate({
      description:
        'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
      readOnly: true,
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Gateway account limit updated time.' }),
  ),
  usage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The limit's actual usage during this period.",
      jsonSchemaExamples: [375],
      readOnly: true,
    }),
  ),
})

export type GatewayAccountLimit = Schema.Schema.Type<typeof GatewayAccountLimitSchema>

export const GatewayAccountLimitLinkSchema = LinkSchema

export type GatewayAccountLimitLink = Schema.Schema.Type<typeof GatewayAccountLimitLinkSchema>

export const GigadatSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accessToken: Schema.String.annotate({ description: 'Gigadat access token.' }),
      campaignId: Schema.String.annotate({ description: 'Gigadat campaign ID.' }),
      securityToken: Schema.String.annotate({ description: 'Gigadat security token.' }),
    }).annotate({ description: 'Gigadat credentials object.' }),
    settings: Schema.Struct({
      sandbox: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'True if gateway account is in sandbox mode.',
      }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Gigadat config.' })

export type Gigadat = Schema.Schema.Type<typeof GigadatSchema>

export const GlobalOneSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      sharedSecret: Schema.String.annotate({ description: 'GlobalOne Gateway shared secret.' }),
      terminalId: Schema.String.annotate({ description: 'GlobalOne Gateway terminal ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'GlobalOne Gateway config.' })

export type GlobalOne = Schema.Schema.Type<typeof GlobalOneSchema>

export const GlobalWebhookEventTypeSchema = Schema.Literals([
  'aml-list-possibly-matched',
  'customer-created',
  'customer-merged',
  'customer-one-time-password-requested',
  'customer-updated',
  'dispute-created',
  'experian-check-performed',
  'gateway-account-downtime-ended',
  'gateway-account-downtime-started',
  'gateway-account-limit-reached',
  'gateway-account-requested',
  'invoice-abandoned',
  'invoice-created',
  'invoice-issued',
  'invoice-modified',
  'invoice-paid',
  'invoice-past-due',
  'invoice-past-due-reminder',
  'invoice-reissued',
  'invoice-voided',
  'kyc-document-accepted',
  'kyc-document-created',
  'kyc-document-modified',
  'kyc-document-rejected',
  'kyc-document-reviewed',
  'lead-source-changed',
  'nsf-response-received',
  'offsite-payment-completed',
  'order-completed',
  'payment-card-created',
  'payment-card-expiration-reminder',
  'payment-card-expired',
  'payment-instrument-modified',
  'renewal-invoice-issued',
  'renewal-invoice-payment-canceled',
  'renewal-invoice-payment-declined',
  'risk-score-changed',
  'subscription-activated',
  'subscription-canceled',
  'subscription-modified',
  'subscription-reactivated',
  'subscription-renewal-reminder',
  'subscription-renewed',
  'subscription-trial-converted',
  'subscription-trial-end-reminder',
  'subscription-trial-ended',
  'subscription-trial-end-changed',
  'transaction-amount-discrepancy-found',
  'transaction-declined',
  'transaction-discrepancy-found',
  'transaction-process-requested',
  'transaction-processed',
  'transaction-reconciled',
  'transaction-timeout-resolved',
  'waiting-gateway-transaction-completed',
]).annotate({ description: 'Rebilly webhooks event type.' })

export type GlobalWebhookEventType = Schema.Schema.Type<typeof GlobalWebhookEventTypeSchema>

export const GooneySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.StructWithRest(
      Schema.Struct({
        apiKey: Schema.String.annotate({ description: 'Gooney API key.' }),
        apiPassword: Schema.optionalKey(
          Schema.String.annotate({ description: 'Gooney API password.' }),
        ),
        apiSecret: Schema.String.annotate({ description: 'Gooney API secret.' }),
        apiUser: Schema.optionalKey(Schema.String.annotate({ description: 'Gooney API user.' })),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => ['username', 'password'].every((key) => key in input)))
      .annotate({ description: 'Gooney credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Gooney config.' })

export type Gooney = Schema.Schema.Type<typeof GooneySchema>

export const GpaysafeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Gpaysafe apiKey.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Gpaysafe Gateway config.' })

export type Gpaysafe = Schema.Schema.Type<typeof GpaysafeSchema>

export const GreenboxSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientId: Schema.String.annotate({ description: 'Greenbox client ID.' }),
      clientSecret: Schema.String.annotate({ description: 'Greenbox client secret.' }),
      locationId: Schema.String.annotate({ description: 'Greenbox location ID.' }),
    }).annotate({ description: 'Greenbox credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Greenbox config.' })

export type Greenbox = Schema.Schema.Type<typeof GreenboxSchema>

export const HiPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiPassword: Schema.String.annotate({ description: 'HiPay API password.' }),
      apiUsername: Schema.String.annotate({ description: 'HiPay API user name.' }),
    }).annotate({ description: 'HiPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'HiPay config.' })

export type HiPay = Schema.Schema.Type<typeof HiPaySchema>

export const IBANInstrumentSchema = (() => {
  const M0 = BankAccountInstrumentSchema
  const M1 = Schema.Struct({
    accountNumber: Schema.String.annotate({
      description:
        'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
      writeOnly: true,
    }),
    bankName: Schema.optionalKey(Schema.String.annotate({ description: 'Bank name.' })),
    bic: Schema.optionalKey(Schema.String.annotate({ description: 'Bank Identifier Code.' })),
    last4: Schema.optionalKey(
      Schema.String.annotate({
        description: "Bank Account Number's last 4 digits.",
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Bank account IBAN instrument.' })

export type IBANInstrument = Schema.Schema.Type<typeof IBANInstrumentSchema>

export const ICEPAYSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'ICEPAY merchant ID.' }),
      secretKey: Schema.String.annotate({ description: 'ICEPAY API secret key.' }),
    }).annotate({ description: 'ICEPAY credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ICEPAY config.' })

export type ICEPAY = Schema.Schema.Type<typeof ICEPAYSchema>

export const INOVAPAYSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'INOVAPAY API key.' }),
      apiSecret: Schema.String.annotate({ description: 'INOVAPAY API secret.' }),
    }).annotate({ description: 'INOVAPAY credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'INOVAPAY config.' })

export type INOVAPAY = Schema.Schema.Type<typeof INOVAPAYSchema>

export const IdentityMatchesSchema = Schema.Struct({
  containsImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that indicates if there is an image that contains a face on it.',
      jsonSchemaExamples: [true],
    }),
  ),
  dateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date of birth found on the document, null if not found.' }),
  ),
  expiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The expiry date found on the document, null if not found.' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer first name if it was matched, null otherwise.',
      jsonSchemaExamples: ['John'],
    }),
  ),
  hasMinimalAge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  isIdentityDocument: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that indicates if this looks like and ID.',
      jsonSchemaExamples: [true],
    }),
  ),
  isPublishedOnline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If there is an exact match found online.',
      jsonSchemaExamples: [false],
    }),
  ),
  issueDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The issued date found on the document, null if not found.' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The customer last name if it was matched, null otherwise.',
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ).annotate({
      description: 'The nationality found on the document, null otherwise.',
      jsonSchemaExamples: ['US'],
    }),
  ),
})

export type IdentityMatches = Schema.Schema.Type<typeof IdentityMatchesSchema>

export const Ilixium3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Ilixium3dsServers 3DS Servers.' })

export type Ilixium3dsServers = Schema.Schema.Type<typeof Ilixium3dsServersSchema>

export const IlixiumSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'Ilixium Gateway account ID.' }),
      digestPassword: Schema.String.annotate({ description: 'Ilixium Gateway digest password.' }),
      merchantId: Schema.String.annotate({ description: 'Ilixium Gateway merchant ID.' }),
    }).annotate({ description: 'Ilixium credentials object.' }),
    settings: Schema.Struct({
      platform: Schema.Literals(['itix', 'tpg'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('itix')))
        .annotate({ description: 'Direct API platform.' }),
      useCreditEndpoint: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Use previous approval credit endpoint for payouts.',
        }),
      ),
      useIpFrame: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Force Ilixium to process via Ip Frame.' }),
      ),
      useStandaloneCreditEndpoint: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Use standalone (token) credit endpoint for payouts.',
        }),
      ),
    }).annotate({ description: 'Ilixium settings object.' }),
    threeDSecureServer: Schema.optionalKey(Ilixium3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Ilixium Gateway config.' })

export type Ilixium = Schema.Schema.Type<typeof IlixiumSchema>

export const Ilixium3dsServerSchema = Ilixium3dsServersSchema.annotate({
  description: 'Ilixium Integrated.',
})

export type Ilixium3dsServer = Schema.Schema.Type<typeof Ilixium3dsServerSchema>

export const Ingenico3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Ingenico 3DS Servers.' })

export type Ingenico3dsServers = Schema.Schema.Type<typeof Ingenico3dsServersSchema>

export const IngenicoSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKeyId: Schema.String.annotate({ description: 'Ingenico Gateway api key ID.' }),
      apiSecretKey: Schema.String.annotate({ description: 'Ingenico Gateway api secret key.' }),
      merchantId: Schema.String.annotate({ description: 'Ingenico Gateway merchant ID.' }),
      skipFraudService: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Ingenico skip fraud service.' }),
      ),
    }),
    threeDSecureServer: Schema.optionalKey(Ingenico3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Ingenico Gateway config.' })

export type Ingenico = Schema.Schema.Type<typeof IngenicoSchema>

export const Ingenico3dsServerSchema = Ingenico3dsServersSchema.annotate({
  description: 'Ingenico Integrated.',
})

export type Ingenico3dsServer = Schema.Schema.Type<typeof Ingenico3dsServerSchema>

export const InitialInvoiceEmbedSchema = Schema.Struct({
  initialInvoice: Schema.optionalKey(InvoiceSchema),
}).annotate({ description: 'Initial Invoice object.', readOnly: true })

export type InitialInvoiceEmbed = Schema.Schema.Type<typeof InitialInvoiceEmbedSchema>

export const InitialInvoiceLinkSchema = LinkSchema

export type InitialInvoiceLink = Schema.Schema.Type<typeof InitialInvoiceLinkSchema>

export const Inovio3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Inovio 3DS Servers.' })

export type Inovio3dsServers = Schema.Schema.Type<typeof Inovio3dsServersSchema>

export const InovioSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'Inovio password.' }),
      username: Schema.String.annotate({ description: 'Inovio username.' }),
    }).annotate({ description: 'Inovio credentials object.' }),
    settings: Schema.Struct({
      merchantAccountId: Schema.String.annotate({ description: 'Inovio merchant account ID.' }),
      productId: Schema.String.annotate({ description: 'Inovio product ID.' }),
      websiteId: Schema.String.annotate({ description: 'Inovio website ID.' }),
    }).annotate({ description: 'Inovio settings object.' }),
    threeDSecureServer: Schema.optionalKey(Inovio3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Inovio config.' })

export type Inovio = Schema.Schema.Type<typeof InovioSchema>

export const Inovio3dsServerSchema = Inovio3dsServersSchema.annotate({
  description: 'Inovio Integrated.',
})

export type Inovio3dsServer = Schema.Schema.Type<typeof Inovio3dsServerSchema>

export const InstaDebitSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'InstaDebit merchant account number.' }),
      password: Schema.String.annotate({ description: 'InstaDebit merchant account password.' }),
    }).annotate({ description: 'InstaDebit credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'InstaDebit config.' })

export type InstaDebit = Schema.Schema.Type<typeof InstaDebitSchema>

export const IntuitSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientId: Schema.String.annotate({ description: 'The Intuit client_id key.' }),
      clientSecret: Schema.String.annotate({ description: 'The Intuit client_secret key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Intuit Gateway config.' })

export type Intuit = Schema.Schema.Type<typeof IntuitSchema>

export const ValidationErrorExtensionsSchema = Schema.Struct({
  invalidFields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The field name. Dot notation is used for nested object field names.',
          }),
        ),
        message: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          { field: 'field1', message: 'field1 is invalid' },
          { field: 'subObject.field2', message: 'field2 is invalid' },
          { field: 'subObject.field2', message: 'another error in the field2' },
        ],
      ],
    }),
  ),
})

export type ValidationErrorExtensions = Schema.Schema.Type<typeof ValidationErrorExtensionsSchema>

export const InvalidErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = ValidationErrorExtensionsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Invalid data was sent.' })

export type InvalidError = Schema.Schema.Type<typeof InvalidErrorSchema>

export const InvoiceIssueSchema = Schema.Struct({
  dueTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
    }),
  ),
  issuedTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
    }),
  ),
})

export type InvoiceIssue = Schema.Schema.Type<typeof InvoiceIssueSchema>

export const InvoiceLinkSchema = LinkSchema

export type InvoiceLink = Schema.Schema.Type<typeof InvoiceLinkSchema>

export const InvoiceReissueSchema = Schema.Struct({
  dueTime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
    }),
  ),
})

export type InvoiceReissue = Schema.Schema.Type<typeof InvoiceReissueSchema>

export const InvoiceTaxItemSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Tax description.' })),
})

export type InvoiceTaxItem = Schema.Schema.Type<typeof InvoiceTaxItemSchema>

export const InvoiceTimelineSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  extraData: Schema.optionalKey(TimelineExtraDataSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The Timeline message identifier string.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message that describes the message details.' }),
  ),
  occurredTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Timeline message time.', readOnly: true }),
  ),
  triggeredBy: Schema.optionalKey(
    Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
      description: 'Shows who or what triggered the Timeline event.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'timeline-comment-created',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'invoice-renewal-payment-declined',
      'email-message-sent',
      'coupon-applied',
      'transaction-approved',
      'transaction-abandoned',
      'transaction-canceled',
      'transaction-declined',
      'transaction-initiated',
      'transaction-refunded',
      'transaction-voided',
    ]).annotate({ description: 'Timeline message type.', readOnly: true }),
  ),
})

export type InvoiceTimeline = Schema.Schema.Type<typeof InvoiceTimelineSchema>

export const InvoiceTransactionSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
    }),
  ),
  transactionId: Schema.String.annotate({
    description: 'Transaction to be applied to the invoice.',
  }),
})

export type InvoiceTransaction = Schema.Schema.Type<typeof InvoiceTransactionSchema>

export const InvoiceTransactionAllocationSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([InvoiceLinkSchema, TransactionLinkSchema]))
      .check(Schema.isBetweenLength(2, 2))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  amount: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(CurrencyCodeSchema),
  invoiceId: Schema.optionalKey(ResourceIdSchema),
  transactionId: Schema.optionalKey(ResourceIdSchema),
})

export type InvoiceTransactionAllocation = Schema.Schema.Type<
  typeof InvoiceTransactionAllocationSchema
>

export const IpayOptionsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      rcode: Schema.String.annotate({ description: 'Ipay Options rcode.' }),
      sid: Schema.String.annotate({ description: 'Ipay Options website ID.' }),
    }).annotate({ description: 'Ipay Options credentials object.' }),
    settings: Schema.Struct({
      cardType: Schema.optionalKey(
        Schema.Literals(['ideal', 'idealqr', 'sofort']).annotate({
          description: 'Manually set the card_type for iDEAL.',
        }),
      ),
      extraStep: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Show extra step for user to enter their email and DNI number.',
        }),
      ),
      platform: Schema.optionalKey(
        Schema.Literals(['SOAP', 'TxHandler', 'SecureHosted']).annotate({
          description: 'Platform which IpayOptions will process.',
        }),
      ),
      subdomain: Schema.optionalKey(
        Schema.Literals(['miglite', 'w88asiapay']).annotate({
          description: 'Subdomain to use when sending request to IpayOptions.',
        }),
      ),
    }).annotate({ description: 'Ipay Options settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Ipay Options config.' })

export type IpayOptions = Schema.Schema.Type<typeof IpayOptionsSchema>

export const JetPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      TerminalID: Schema.String.annotate({ description: 'JetPay Gateway terminal ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'JetPay Gateway config.' })

export type JetPay = Schema.Schema.Type<typeof JetPaySchema>

export const JetonSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Jeton apiKey.' }),
    }),
    settings: Schema.optionalKey(
      Schema.Struct({
        method: Schema.Literals(['CHECKOUT', 'DIRECT', 'QR', 'JETGO']).annotate({
          description: "Jeton's method.",
        }),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Jeton Gateway config.' })

export type Jeton = Schema.Schema.Type<typeof JetonSchema>

export const KhelocardSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'API key.' }),
      apiSecret: Schema.String.annotate({ description: 'API secret.' }),
      merchantId: Schema.String.annotate({ description: 'Merchant ID.' }),
      referrer: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The referrer URL registered on Khelocard.',
      }),
    }).annotate({ description: 'Credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Khelocard config.' })

export type Khelocard = Schema.Schema.Type<typeof KhelocardSchema>

export const KhelocardCardSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(Schema.Union([CustomerEmbedSchema]))
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(Schema.Union([SelfLinkSchema, CustomerLinkSchema]))
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Links related to the resource.', readOnly: true }),
  ),
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The payment instrument created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: Schema.optionalKey(ResourceIdSchema.annotate({ description: "Customer's ID." })),
  expMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Khelocard card's expiration month.",
    }),
  ),
  expYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Khelocard card's expiration year.",
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
    }),
  ),
  id: Schema.optionalKey(ResourceIdSchema.annotate({ description: 'The payment instrument ID.' })),
  last4: Schema.optionalKey(Schema.String.annotate({ description: "The number's last 4 digits." })),
  method: Schema.optionalKey(
    Schema.Literal('Khelocard').annotate({ description: 'The method of payment instrument.' }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({ description: "Khelocard card's masked number." }),
  ),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'deactivated']).annotate({
      description: 'The payment instrument status.',
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The payment instrument updated time.' }),
  ),
})

export type KhelocardCard = Schema.Schema.Type<typeof KhelocardCardSchema>

export const KonnektiveSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      loginId: Schema.String.annotate({ description: 'Konnektive API login ID.' }),
      password: Schema.String.annotate({ description: 'Konnektive API password.' }),
    }).annotate({ description: 'Credentials object.' }),
    settings: Schema.Struct({
      campaignId: Schema.String.annotate({
        description: 'Konnektive campaign ID for which the order is being placed.',
      }),
      productId: Schema.String.annotate({
        description: 'Konnektive campaign product ID for which the order is being placed.',
      }),
    }).annotate({ description: 'Settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Konnektive config.' })

export type Konnektive = Schema.Schema.Type<typeof KonnektiveSchema>

export const KycDocumentSchema = (() => {
  const M0 = CommonKycDocumentSchema
  const M1 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: "The сustomer's ID." }),
    ),
    matchLevel: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2),
      ).annotate({
        description: 'The level of strictness for the document matches.',
        jsonSchemaExamples: [2],
      }),
    ),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Reviewer notes.' }),
    ),
    reason: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for uploading.' })),
    reviewTime: Schema.optionalKey(
      Schema.NullOr(ServerTimestampSchema).annotate({
        description: 'Date and time of manual review.',
      }),
    ),
    reviewerId: Schema.optionalKey(
      Schema.NullOr(ResourceIdSchema).annotate({
        description: "Reviewer's user ID.",
        readOnly: true,
      }),
    ),
    reviewerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Reviewer's first and last name.",
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type KycDocument = Schema.Schema.Type<typeof KycDocumentSchema>

export const ProofOfIdentitySchema = (() => {
  const M0 = KycDocumentSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(Schema.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]))
        .check(Schema.isMinLength(3))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    documentMatches: Schema.optionalKey(
      Schema.Struct({
        data: Schema.optionalKey(IdentityMatchesSchema),
        score: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The calculated score that represents the % of confidence that this ID represents the given customer.',
            jsonSchemaExamples: [0.75],
          }),
        ),
      }).annotate({ readOnly: true }),
    ),
    parsedData: Schema.optionalKey(
      Schema.Struct({
        data: Schema.optionalKey(IdentityMatchesSchema),
        score: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The calculated score that represents the % of confidence that this ID represents the given customer.',
            jsonSchemaExamples: [0.75],
          }),
        ),
      }).annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProofOfIdentity = Schema.Schema.Type<typeof ProofOfIdentitySchema>

export const ProofOfAddressSchema = (() => {
  const M0 = KycDocumentSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(Schema.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]))
        .check(Schema.isMinLength(3))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    documentMatches: Schema.optionalKey(
      Schema.Struct({
        data: Schema.optionalKey(AddressMatchesSchema),
        score: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            jsonSchemaExamples: [0.75],
          }),
        ),
      }).annotate({ readOnly: true }),
    ),
    parsedData: Schema.optionalKey(
      Schema.Struct({
        data: Schema.optionalKey(AddressMatchesSchema),
        score: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            jsonSchemaExamples: [0.75],
          }),
        ),
      }).annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProofOfAddress = Schema.Schema.Type<typeof ProofOfAddressSchema>

export const ProofOfFundsSchema = KycDocumentSchema

export type ProofOfFunds = Schema.Schema.Type<typeof ProofOfFundsSchema>

export const ProofOfPurchaseSchema = KycDocumentSchema

export type ProofOfPurchase = Schema.Schema.Type<typeof ProofOfPurchaseSchema>

export const KycDocument2Schema = Schema.Union([
  (() => {
    const M0 = ProofOfIdentitySchema
    const M1 = Schema.Struct({ documentType: Schema.Literal('identity-proof') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProofOfAddressSchema
    const M1 = Schema.Struct({ documentType: Schema.Literal('address-proof') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProofOfFundsSchema
    const M1 = Schema.Struct({ documentType: Schema.Literal('funds-proof') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ProofOfPurchaseSchema
    const M1 = Schema.Struct({ documentType: Schema.Literal('purchase-proof') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type KycDocument2 = Schema.Schema.Type<typeof KycDocument2Schema>

export const KycDocumentLinkSchema = LinkSchema

export type KycDocumentLink = Schema.Schema.Type<typeof KycDocumentLinkSchema>

export const KycDocumentsLinkSchema = LinkSchema

export type KycDocumentsLink = Schema.Schema.Type<typeof KycDocumentsLinkSchema>

export const KycGathererLinkSchema = LinkSchema

export type KycGathererLink = Schema.Schema.Type<typeof KycGathererLinkSchema>

export const KycRequestSchema = (() => {
  const M0 = CommonKycRequestSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(Schema.Union([SelfLinkSchema, KycDocumentsLinkSchema, KycGathererLinkSchema]))
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    customerId: ResourceIdSchema.annotate({ description: "The сustomer's ID." }),
    matchLevel: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(2),
      ).annotate({
        description: 'The level of strictness for the document matches.',
        jsonSchemaExamples: [2],
      }),
    ),
    reason: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for uploading.' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type KycRequest = Schema.Schema.Type<typeof KycRequestSchema>

export const LPGSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      payoutPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'LPG payout account password.' }),
      ),
      payoutUsername: Schema.optionalKey(
        Schema.String.annotate({ description: 'LPG payout account username.' }),
      ),
      publicKey: Schema.String.annotate({ description: 'LPG public API key.' }),
      secureKey: Schema.String.annotate({ description: 'LPG secure API key.' }),
    }).annotate({ description: 'LPG credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'LPG config.' })

export type LPG = Schema.Schema.Type<typeof LPGSchema>

export const MiFinitySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountHolderId: Schema.String,
      apiKey: Schema.String,
      mifinityAccountNumber: Schema.String,
    }).annotate({ description: 'MiFinity credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'MiFinity config.' })

export type MiFinity = Schema.Schema.Type<typeof MiFinitySchema>

export const MonerisSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiToken: Schema.String.annotate({ description: 'Moneris Gateway api token.' }),
      storeId: Schema.String.annotate({ description: 'Moneris Gateway store ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Moneris Gateway config.' })

export type Moneris = Schema.Schema.Type<typeof MonerisSchema>

export const MtaPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'MTA Pay Gateway account ID.' }),
      md5key: Schema.String.annotate({ description: 'MTA Pay Gateway md5key.' }),
      partyId: Schema.String.annotate({ description: 'MTA Pay Gateway party ID.' }),
    }),
    settings: Schema.Struct({
      goods: Schema.String.annotate({ description: 'MTA Pay Gateway goods.' }),
      mobilePay: Schema.String.annotate({ description: 'MTA Pay Gateway mobile pay param.' }),
    }).annotate({ description: 'MTA Pay settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'MTA Pay Gateway config.' })

export type MtaPay = Schema.Schema.Type<typeof MtaPaySchema>

export const MuchBetterSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'MuchBetter api key.' }),
      merchantAccountId: Schema.String.annotate({ description: 'MuchBetter merchant account ID.' }),
    }).annotate({ description: 'MuchBetter credentials object.' }),
    settings: Schema.Struct({
      brandName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'MuchBetter brand name used for reporting and logo.',
        }),
      ),
      hasPhoneNumberRequest: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Request phone number before submitting the request to MuchBetter.',
      }),
    }).annotate({ description: 'MuchBetter settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'MuchBetter config.' })

export type MuchBetter = Schema.Schema.Type<typeof MuchBetterSchema>

export const MyFatoorahSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'MyFatoorah api key.' }),
    }).annotate({ description: 'MyFatoorah credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'MyFatoorah config.' })

export type MyFatoorah = Schema.Schema.Type<typeof MyFatoorahSchema>

export const NGenius3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'NGenius 3DS Servers.' })

export type NGenius3dsServers = Schema.Schema.Type<typeof NGenius3dsServersSchema>

export const NGeniusSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'NGenius API key.' }),
      outletId: Schema.String.annotate({ description: 'NGenius outlet ID.' }),
    }).annotate({ description: 'NGenius credentials object.' }),
    threeDSecureServer: Schema.optionalKey(NGenius3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'NGenius config.' })

export type NGenius = Schema.Schema.Type<typeof NGeniusSchema>

export const NGenius3dsServerSchema = NGenius3dsServersSchema.annotate({
  description: 'NGenius Integrated.',
})

export type NGenius3dsServer = Schema.Schema.Type<typeof NGenius3dsServerSchema>

export const NMI3dsServersSchema = Schema.Struct({ name: ThreeDSecureServerNameSchema }).annotate({
  description: 'NMI 3DS Servers.',
})

export type NMI3dsServers = Schema.Schema.Type<typeof NMI3dsServersSchema>

export const NMISchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'NMI Gateway store ID.' }),
      username: Schema.String.annotate({ description: 'NMI Gateway api token.' }),
    }),
    settings: Schema.Struct({
      disableStoredCredentials: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Disable NMI Stored Credentials (CIT/MIT).' }),
    }),
    threeDSecureServer: Schema.optionalKey(NMI3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'NMI Gateway config.' })

export type NMI = Schema.Schema.Type<typeof NMISchema>

export const NeosurfSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'Neosurf merchant ID.' }),
      secretKey: Schema.String.annotate({ description: 'Neosurf API secret key.' }),
    }).annotate({ description: 'Neosurf credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Neosurf config.' })

export type Neosurf = Schema.Schema.Type<typeof NeosurfSchema>

export const NetbankingSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      midcode: Schema.String.annotate({ description: 'Netbanking MID code.' }),
      midsecret: Schema.String.annotate({ description: 'Netbanking MID secret key.' }),
    }).annotate({ description: 'Netbanking credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Netbanking config.' })

export type Netbanking = Schema.Schema.Type<typeof NetbankingSchema>

export const NetellerSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      paysafePaymentsApiPassword: Schema.String.annotate({
        description: 'Neteller App Paysafe Payments API Password for a private key.',
      }),
      paysafePaymentsApiUsername: Schema.String.annotate({
        description: 'Neteller App Paysafe Payments API Username for a private key.',
      }),
    }).annotate({ description: 'Neteller credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        populateCustomerEmail: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Populate customer email for payment.' }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Neteller Gateway config.' })

export type Neteller = Schema.Schema.Type<typeof NetellerSchema>

export const NinjaWalletSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'NinjaWallet api key.' }),
      passphrase: Schema.String.annotate({ description: 'NinjaWallet passphrase.' }),
      secret: Schema.String.annotate({ description: 'NinjaWallet secret.' }),
    }).annotate({ description: 'NinjaWallet credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'NinjaWallet config.' })

export type NinjaWallet = Schema.Schema.Type<typeof NinjaWalletSchema>

export const NuaPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      nuaPayAccountId: Schema.String.annotate({ description: 'NuaPay account ID.' }),
      nuaPayApiKey: Schema.String.annotate({ description: 'NuaPay api key.' }),
      nuaPayCommonName: Schema.String.annotate({ description: 'NuaPay common name.' }),
      nuaPayOriginatorIban: Schema.String.annotate({ description: 'NuaPay origiantor IBAN.' }),
      nuaPayPrivateKey: Schema.String.annotate({ description: 'NuaPay private key.' }),
      nuaPaySerialNumber: Schema.String.annotate({ description: 'NuaPay serial number.' }),
    }).annotate({ description: 'NuaPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'NuaPay Gateway config.' })

export type NuaPay = Schema.Schema.Type<typeof NuaPaySchema>

export const OchaPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiPassword: Schema.String.annotate({ description: 'OchaPay Gateway api password.' }),
      apiUsername: Schema.String.annotate({ description: 'OchaPay Gateway username.' }),
      secretWord: Schema.String.annotate({ description: 'OchaPay Gateway secret word.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'OchaPay Gateway config.' })

export type OchaPay = Schema.Schema.Type<typeof OchaPaySchema>

export const OnRampSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ apiKey: Schema.String }).annotate({
      description: 'OnRamp credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'OnRamp config.' })

export type OnRamp = Schema.Schema.Type<typeof OnRampSchema>

export const RecentInvoiceEmbedSchema = Schema.Struct({
  recentInvoice: Schema.optionalKey(InvoiceSchema),
}).annotate({ description: 'Recent Invoice object.', readOnly: true })

export type RecentInvoiceEmbed = Schema.Schema.Type<typeof RecentInvoiceEmbedSchema>

export const RecentInvoiceLinkSchema = LinkSchema

export type RecentInvoiceLink = Schema.Schema.Type<typeof RecentInvoiceLinkSchema>

export const SubscriptionMetadataSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        RecentInvoiceEmbedSchema,
        InitialInvoiceEmbedSchema,
        CustomerEmbedSchema,
        WebsiteEmbedSchema,
        LeadSourceEmbedSchema,
      ]),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
  ),
  _links: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        SelfLinkSchema,
        CustomerLinkSchema,
        InitialInvoiceLinkSchema,
        RecentInvoiceLinkSchema,
        WebsiteLinkSchema,
        ApprovalUrlLinkSchema,
      ]),
    )
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Order created time.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    }),
  ),
  riskMetadata: Schema.optionalKey(
    Schema.NullOr(RiskMetadataSchema).annotate({
      description:
        'Risk metadata. If null, the value would coalesce to the risk metadata captured when creating the payment token.',
      jsonSchemaExamples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
    }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Order updated time.' }),
  ),
})

export type SubscriptionMetadata = Schema.Schema.Type<typeof SubscriptionMetadataSchema>

export const OneTimeOrderSchema = (() => {
  const M0 = CommonOneTimeOrderSchema
  const M1 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: 'The customer identifier string.' }),
    ),
  })
  const M2 = SubscriptionMetadataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OneTimeOrder = Schema.Schema.Type<typeof OneTimeOrderSchema>

export const OnlineueberweisenSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Onlineueberweisen API Key.' }),
      nuaPayAccountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'NuaPay account ID for reconciliation.' }),
      ),
      nuaPayApiKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'NuaPay API Key for reconciliation.' }),
      ),
    }).annotate({ description: 'Onlineueberweisen credentials object.' }),
    settings: Schema.Struct({
      payformCode: Schema.String.pipe(
        Schema.withDecodingDefault(Effect.succeed('default')),
      ).annotate({
        description: 'Onlineueberweisen payform code to use customized Payform template.',
      }),
    }).annotate({ description: 'Onlineueberweisen settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Onlineueberweisen config.' })

export type Onlineueberweisen = Schema.Schema.Type<typeof OnlineueberweisenSchema>

export const OrderTimelineSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  extraData: Schema.optionalKey(TimelineExtraDataSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The Timeline message identifier string.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message that describes the message details.' }),
  ),
  occurredTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Timeline message time.', readOnly: true }),
  ),
  triggeredBy: Schema.optionalKey(
    Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'timeline-comment-created',
      'order-renewed',
      'order-activated',
      'order-completed',
      'order-reactivated',
      'order-canceled',
      'order-upgraded',
      'order-downgraded',
      'order-billing-address-changed',
      'order-delivery-address-changed',
      'order-renewal-time-changed',
      'order-churned',
      'order-custom-fields-changed',
      'order-items-changed',
      'order-billing-anchor-changed',
      'order-recurring-interval-changed',
      'order-risk-metadata-changed',
      'order-paid-early',
      'order-quantity-changed',
      'email-message-sent',
      'coupon-applied',
      'invoice-created',
      'invoice-issued',
      'invoice-abandoned',
      'invoice-voided',
      'invoice-past-due',
      'invoice-paid',
      'invoice-partially-paid',
      'invoice-disputed',
      'invoice-refunded',
      'invoice-partially-refunded',
      'invoice-renewal-payment-declined',
    ]).annotate({ description: 'Timeline message type.', readOnly: true }),
  ),
})

export type OrderTimeline = Schema.Schema.Type<typeof OrderTimelineSchema>

export const EMerchantPay3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'eMerchantPay 3DS Servers.' })

export type EMerchantPay3dsServers = Schema.Schema.Type<typeof EMerchantPay3dsServersSchema>

export const VantivLitle3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'VantivLitle 3DS Servers.' })

export type VantivLitle3dsServers = Schema.Schema.Type<typeof VantivLitle3dsServersSchema>

export const Walpay3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Walpay 3DS Servers.' })

export type Walpay3dsServers = Schema.Schema.Type<typeof Walpay3dsServersSchema>

export const Worldpay3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Worldpay 3DS Servers.' })

export type Worldpay3dsServers = Schema.Schema.Type<typeof Worldpay3dsServersSchema>

export const OtherSchema = (() => {
  const M0 = A1Gateway3dsServersSchema
  const M1 = EMerchantPay3dsServersSchema
  const M2 = GET3dsServersSchema
  const M3 = NMI3dsServersSchema
  const M4 = Payvision3dsServersSchema
  const M5 = VantivLitle3dsServersSchema
  const M6 = Walpay3dsServersSchema
  const M7 = Worldpay3dsServersSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Other.' })

export type Other = Schema.Schema.Type<typeof OtherSchema>

export const Paay3dsServerSchema = (() => {
  const M0 = A1Gateway3dsServersSchema
  const M1 = EMerchantPay3dsServersSchema
  const M2 = GET3dsServersSchema
  const M3 = NMI3dsServersSchema
  const M4 = Payvision3dsServersSchema
  const M5 = VantivLitle3dsServersSchema
  const M6 = Walpay3dsServersSchema
  const M7 = Worldpay3dsServersSchema
  const M8 = Schema.Struct({
    apiKey: Schema.String.annotate({ description: 'Paay ApiKey.' }),
    mpiUrl: Schema.String.annotate({ description: 'Paay 3DS Server url.' }),
    sandboxMpiUrl: Schema.String.annotate({ description: 'Paay sandbox 3DS Server url.' }),
    secret: Schema.String.annotate({ description: 'Paay secret.' }),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type &
    typeof M1.Type &
    typeof M2.Type &
    typeof M3.Type &
    typeof M4.Type &
    typeof M5.Type &
    typeof M6.Type &
    typeof M7.Type &
    typeof M8.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input) &&
    Schema.is(M5)(input) &&
    Schema.is(M6)(input) &&
    Schema.is(M7)(input) &&
    Schema.is(M8)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
          Schema.decodeUnknownEffect(M5)(input),
          Schema.decodeUnknownEffect(M6)(input),
          Schema.decodeUnknownEffect(M7)(input),
          Schema.decodeUnknownEffect(M8)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Paay.' })

export type Paay3dsServer = Schema.Schema.Type<typeof Paay3dsServerSchema>

export const PagsmileSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      appId: Schema.String.annotate({ description: 'Pagsmile app ID.' }),
      merchantId: Schema.String.annotate({ description: 'Pagsmile merchant ID.' }),
      secretKey: Schema.String.annotate({ description: 'Pagsmile secret key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Pagsmile Gateway config.' })

export type Pagsmile = Schema.Schema.Type<typeof PagsmileSchema>

export const Panamerican3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Panamerican 3DS Servers.' })

export type Panamerican3dsServers = Schema.Schema.Type<typeof Panamerican3dsServersSchema>

export const PanamericanSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      key: Schema.String.annotate({ description: "Panamerican's key." }),
      password: Schema.String.annotate({ description: "Panamerican's Password." }),
    }).annotate({ description: 'Panamerican credentials object.' }),
    settings: Schema.Struct({
      convertToAscii: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Will convert all chars to ascii.' }),
      ),
      extraStep: Schema.Boolean.annotate({
        description: 'Show extra step for user to enter their ID number.',
      }),
    }).annotate({ description: 'Panamerican settings object.' }),
    threeDSecureServer: Schema.optionalKey(Panamerican3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Panamerican config.' })

export type Panamerican = Schema.Schema.Type<typeof PanamericanSchema>

export const Panamerican3dsServerSchema = Panamerican3dsServersSchema.annotate({
  description: 'Panamerican Integrated.',
})

export type Panamerican3dsServer = Schema.Schema.Type<typeof Panamerican3dsServerSchema>

export const PandaGatewaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiCode: Schema.String.annotate({ description: 'Panda Gateway api code.' }),
      merchantCode: Schema.String.annotate({ description: 'Panda Gateway merchant code.' }),
      signKey: Schema.String.annotate({ description: 'Panda Gateway sign key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Panda Gateway config.' })

export type PandaGateway = Schema.Schema.Type<typeof PandaGatewaySchema>

export const ParamountEftSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchant_id: Schema.String.annotate({ description: 'Merchant account ID.' }),
      merchant_pass: Schema.String.annotate({ description: 'Merchant account password.' }),
      payee: Schema.String.annotate({ description: 'Merchant name/descriptor.' }),
    }).annotate({ description: 'Paramount credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Paramount config.' })

export type ParamountEft = Schema.Schema.Type<typeof ParamountEftSchema>

export const ParamountInteracSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      encryptionKey: Schema.String.annotate({ description: 'ParamountInterac encryption key.' }),
      merchantId: Schema.String.annotate({ description: 'ParamountInterac merchant ID.' }),
      password: Schema.String.annotate({ description: 'ParamountInterac password for query.' }),
    }).annotate({ description: 'ParamountInterac credentials object.' }),
    settings: Schema.Struct({
      sandbox: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description: 'True if gateway account is in sandbox mode.',
      }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ParamountInterac config.' })

export type ParamountInterac = Schema.Schema.Type<typeof ParamountInteracSchema>

export const Pay4FunSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'Pay4Fun merchant ID.' }),
      merchantKey: Schema.String.annotate({ description: 'Pay4Fun merchant key.' }),
      merchantSecret: Schema.String.annotate({ description: 'Pay4Fun merchant secret.' }),
    }).annotate({ description: 'Pay4Fun credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Pay4Fun config.' })

export type Pay4Fun = Schema.Schema.Type<typeof Pay4FunSchema>

export const PayCashSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      emisor: Schema.String.annotate({ description: 'Identify of the company.' }),
      token: Schema.String.annotate({ description: 'Token.' }),
    }).annotate({ description: 'PayCash credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PayCash config.' })

export type PayCash = Schema.Schema.Type<typeof PayCashSchema>

export const PayClubSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.StructWithRest(
      Schema.Struct({
        accountNumber: Schema.String,
        merchantId: Schema.optionalKey(Schema.String),
        signKey: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => ['apiKey'].every((key) => key in input)))
      .annotate({ description: 'PayClub credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        use3DSChannel: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Use 3DS channel.' }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PayClub config.' })

export type PayClub = Schema.Schema.Type<typeof PayClubSchema>

export const PayPalSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    settings: Schema.Struct({
      enableGuestCheckout: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Allow users without PayPal accounts to pay using credit or debit cards.',
      }),
      redirectUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The URL where the user will be redirected after authorizing the account on PayPal.',
      }),
    }).annotate({ description: 'PayPal settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PayPal Gateway config.' })

export type PayPal = Schema.Schema.Type<typeof PayPalSchema>

export const PayPalAccountSchema = (() => {
  const M0 = CommonPayPalAccountSchema
  const M1 = Schema.Struct({
    _embedded: Schema.optionalKey(
      Schema.Array(Schema.Union([AuthTransactionEmbedSchema, CustomerEmbedSchema]))
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
    ),
    _links: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          SelfLinkSchema,
          CustomerLinkSchema,
          AuthTransactionLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
      )
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PayPalAccount = Schema.Schema.Type<typeof PayPalAccountSchema>

export const PayTabsSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientKey: Schema.String,
      profileId: Schema.String,
      serverKey: Schema.String,
    }).annotate({ description: 'PayTabs credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PayTabs config.' })

export type PayTabs = Schema.Schema.Type<typeof PayTabsSchema>

export const PayULatamSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountId: Schema.String.annotate({ description: 'PayULatam account id.' }),
      apiKey: Schema.String.annotate({ description: 'PayULatam API key.' }),
      apiLogin: Schema.String.annotate({ description: 'PayULatam API login.' }),
      merchantId: Schema.String.annotate({ description: 'PayULatam merchant id.' }),
    }).annotate({ description: 'PayULatam credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PayULatam config.' })

export type PayULatam = Schema.Schema.Type<typeof PayULatamSchema>

export const PayeezySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'API Key.' }),
      apiSecret: Schema.String.annotate({ description: 'API Secret.' }),
      merchantId: Schema.String.annotate({ description: 'Payeezy Merchant ID.' }),
      merchantToken: Schema.String.annotate({ description: 'Merchant Token.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Payeezy Gateway config.' })

export type Payeezy = Schema.Schema.Type<typeof PayeezySchema>

export const PayflowSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({
        description: 'The password you defined while registering for the account.',
      }),
      user: Schema.String.annotate({
        description:
          'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
      }),
      vendor: Schema.String.annotate({
        description: 'Your merchant login ID created when you registered for the account.',
      }),
    }).annotate({ description: 'Payflow credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Payflow config.' })

export type Payflow = Schema.Schema.Type<typeof PayflowSchema>

export const PaymenTechnologiesSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({
        description: 'PaymenTechnologies API key required for query operations.',
      }),
      authenticateId: Schema.String.annotate({
        description: 'PaymenTechnologies Gateway authenticate ID.',
      }),
      authenticatePw: Schema.String.annotate({
        description: 'PaymenTechnologies Gateway authenticate password.',
      }),
      publicKey: Schema.String.annotate({
        description: 'PaymenTechnologies Gateway API public key.',
      }),
      secretKey: Schema.String.annotate({
        description: 'PaymenTechnologies Gateway API secret key.',
      }),
    }),
    settings: Schema.optionalKey(
      Schema.Struct({
        use3DSEndpoint: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Use 3DS endpoint.' }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PaymenTechnologies Gateway config.' })

export type PaymenTechnologies = Schema.Schema.Type<typeof PaymenTechnologiesSchema>

export const PaymentAsiaSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ apiKey: Schema.String }).annotate({
      description: 'PaymentAsia credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PaymentAsia config.' })

export type PaymentAsia = Schema.Schema.Type<typeof PaymentAsiaSchema>

export const PaymentCardCreatePlainSchema = Schema.Struct({
  billingAddress: ContactObjectSchema.annotate({ description: 'The billing address.' }),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "The Customer's ID." }),
  cvv: Schema.optionalKey(
    Schema.String.annotate({
      description: "Card's cvv (card verification value).",
      writeOnly: true,
    }),
  ),
  expMonth: Schema.Number.check(Schema.isInt()).annotate({
    description: "Card's expiration month.",
  }),
  expYear: Schema.Number.check(Schema.isInt()).annotate({ description: "Card's expiration year." }),
  method: Schema.Literal('payment-card').annotate({
    description: 'The method of payment instrument.',
  }),
  pan: Schema.String.annotate({
    description: 'The card PAN (Primary Account Number).',
    writeOnly: true,
  }),
  riskMetadata: Schema.optionalKey(RiskMetadataSchema),
})

export type PaymentCardCreatePlain = Schema.Schema.Type<typeof PaymentCardCreatePlainSchema>

export const PaymentCardCreateTokenSchema = Schema.Struct({
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "The Customer's ID." }),
  token: Schema.String.annotate({ description: 'PaymentCardToken ID.' }),
})

export type PaymentCardCreateToken = Schema.Schema.Type<typeof PaymentCardCreateTokenSchema>

export const PaymentCardDigitalWalletFeatureSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals(['Google Pay', 'Apple Pay']).annotate({ description: 'The feature name.' }),
  ),
})

export type PaymentCardDigitalWalletFeature = Schema.Schema.Type<
  typeof PaymentCardDigitalWalletFeatureSchema
>

export const PaymentCardUpdatePlainSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({ description: 'The billing address.' }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  cvv: Schema.optionalKey(
    Schema.String.annotate({ description: "Card's cvv (card verification value)." }),
  ),
  expMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Card's expiration month." }),
  ),
  expYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Card's expiration year." }),
  ),
  stickyGatewayAccountId: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'Sticky gateway account ID.' }),
  ),
})

export type PaymentCardUpdatePlain = Schema.Schema.Type<typeof PaymentCardUpdatePlainSchema>

export const PaymentInstrument2Schema = Schema.Union([
  PaymentCardSchema,
  BankAccountSchema,
  PayPalAccountSchema,
  KhelocardCardSchema,
  AlternativePaymentInstrument2Schema,
])

export type PaymentInstrument2 = Schema.Schema.Type<typeof PaymentInstrument2Schema>

export const PaymentInstrumentCreateTokenSchema = Schema.Struct({
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema.annotate({ description: "The customer's ID." }),
  token: Schema.String.annotate({ description: 'Payment token ID.' }),
})

export type PaymentInstrumentCreateToken = Schema.Schema.Type<
  typeof PaymentInstrumentCreateTokenSchema
>

export const PaymentInstrumentUpdateTokenSchema = Schema.Struct({
  billingAddress: Schema.optionalKey(
    ContactObjectSchema.annotate({
      description: 'The billing address (if supplied – overrides billing address from token).',
    }),
  ),
  customFields: Schema.optionalKey(ResourceCustomFieldsSchema),
  token: Schema.optionalKey(Schema.String.annotate({ description: 'Payment token ID.' })),
})

export type PaymentInstrumentUpdateToken = Schema.Schema.Type<
  typeof PaymentInstrumentUpdateTokenSchema
>

export const PaymentsOSSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ appId: Schema.String, privateKey: Schema.String }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PaymentsOS config.' })

export type PaymentsOS = Schema.Schema.Type<typeof PaymentsOSSchema>

export const PaymeroSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Paymero API key.' }),
    }).annotate({ description: 'Paymero credentials object.' }),
    settings: Schema.Struct({
      amountExceeded: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Decline transactions when the amount received exceeds the amount requested.',
      }),
      mainCurrency: Schema.optionalKey(
        Schema.Literals(['TRX', 'ETH']).annotate({
          description: 'This will be the blockchain on which currency runs.',
        }),
      ),
      targetCurrency: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 3, {
            expected: 'a string of 3 characters',
          }),
        ).annotate({
          description:
            'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
          jsonSchemaExamples: ['USD'],
        }),
      ),
    }).annotate({ description: 'Paymero settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Paymero config.' })

export type Paymero = Schema.Schema.Type<typeof PaymeroSchema>

export const PayoutRequestSchema = CommonTransactionRequestSchema

export type PayoutRequest = Schema.Schema.Type<typeof PayoutRequestSchema>

export const PayrSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiSecurityToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Hash of the password for the Alliance API (transaction reporting).',
        }),
      ),
      apiUserId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Username for the Alliance API (transaction reporting).',
        }),
      ),
      clientId: Schema.String.annotate({ description: 'Payr Gateway client ID.' }),
      secretWord: Schema.String.annotate({ description: 'Payr Gateway secret word.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Payr Gateway config.' })

export type Payr = Schema.Schema.Type<typeof PayrSchema>

export const Paysafe3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Paysafe 3DS Servers.' })

export type Paysafe3dsServers = Schema.Schema.Type<typeof Paysafe3dsServersSchema>

export const PaysafeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountNum: Schema.String.annotate({ description: 'Paysafe Gateway account number.' }),
      storeId: Schema.String.annotate({ description: 'Paysafe Gateway store ID.' }),
      storePwd: Schema.String.annotate({ description: 'Paysafe Gateway store password.' }),
    }),
    threeDSecureServer: Schema.optionalKey(Paysafe3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Paysafe Gateway config.' })

export type Paysafe = Schema.Schema.Type<typeof PaysafeSchema>

export const Paysafe3dsServerSchema = Paysafe3dsServersSchema.annotate({
  description: 'Paysafe Integrated.',
})

export type Paysafe3dsServer = Schema.Schema.Type<typeof Paysafe3dsServerSchema>

export const PaysafecashSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Paysafecash API key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Paysafecash Gateway config.' })

export type Paysafecash = Schema.Schema.Type<typeof PaysafecashSchema>

export const PayvisionSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      memberGuid: Schema.String.annotate({ description: 'Payvision Gateway member guid.' }),
      memberId: Schema.String.annotate({ description: 'Payvision Gateway member id.' }),
    }),
    settings: Schema.optionalKey(
      Schema.Struct({
        avs: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Payvision Gateway avs.' })),
        delay: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Payvision Gateway delay.' }),
        ),
        merchantAccountType: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Payvision merchant account type.',
        }),
      }).annotate({ description: 'Payvision settings object.' }),
    ),
    threeDSecureServer: Schema.optionalKey(Payvision3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Payvision Gateway config.' })

export type Payvision = Schema.Schema.Type<typeof PayvisionSchema>

export const Payvision3dsServerSchema = Payvision3dsServersSchema.annotate({
  description: 'Payvision Integrated.',
})

export type Payvision3dsServer = Schema.Schema.Type<typeof Payvision3dsServerSchema>

export const Piastrix3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Piastrix 3DS Servers.' })

export type Piastrix3dsServers = Schema.Schema.Type<typeof Piastrix3dsServersSchema>

export const PiastrixSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      secretKey: Schema.String.annotate({ description: 'Secret Key.' }),
      shopId: Schema.String.annotate({ description: 'Shop ID.' }),
    }).annotate({ description: 'Piastrix credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        tolerancePercentage: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({
            description: 'Tolerance percentage for settled amount.',
            jsonSchemaExamples: [5],
          }),
        ),
      }).annotate({ description: 'Piastrix settings object.' }),
    ),
    threeDSecureServer: Schema.optionalKey(Piastrix3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Piastrix config.' })

export type Piastrix = Schema.Schema.Type<typeof PiastrixSchema>

export const Piastrix3dsServerSchema = Piastrix3dsServersSchema.annotate({
  description: 'Piastrix Integrated.',
})

export type Piastrix3dsServer = Schema.Schema.Type<typeof Piastrix3dsServerSchema>

export const PlugnpaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      'publisher-name': Schema.String.annotate({ description: 'Plugnpay Gateway member id.' }),
      'publisher-password': Schema.String.annotate({ description: 'Plugnpay Gateway avs.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Plugnpay Gateway config.' })

export type Plugnpay = Schema.Schema.Type<typeof PlugnpaySchema>

export const PostFinanceSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      keyPassphrase: Schema.String,
      merchantId: Schema.String,
      privateKey: Schema.String,
      pspId: Schema.String,
      publicKey: Schema.String,
      sftpKeyPassphrase: Schema.String,
      sftpPrivateKey: Schema.String,
      sftpUsername: Schema.String,
    }).annotate({ description: 'PostFinance credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'PostFinance config.' })

export type PostFinance = Schema.Schema.Type<typeof PostFinanceSchema>

export const PriceBasedShippingRateSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  currency: CurrencyCodeSchema,
  maxOrderSubtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
    }),
  ),
  minOrderSubtotal: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description:
      'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The shipping rate name.' }),
  price: Schema.Number.annotate({
    description: 'The shipping price - 0 is a valid value (for free).',
  }),
})

export type PriceBasedShippingRate = Schema.Schema.Type<typeof PriceBasedShippingRateSchema>

export const ProsaSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accessToken: Schema.String.annotate({ description: 'Access token.' }),
      entityId: Schema.String.annotate({ description: 'Entity ID.' }),
    }).annotate({ description: 'Prosa credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Prosa config.' })

export type Prosa = Schema.Schema.Type<typeof ProsaSchema>

export const RPNSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      key: Schema.String.annotate({ description: 'RPN Key.' }),
      mid: Schema.String.annotate({ description: 'RPN MID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'RPN Gateway config.' })

export type RPN = Schema.Schema.Type<typeof RPNSchema>

export const RapydSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ accessKey: Schema.String, secretKey: Schema.String }).annotate({
      description: 'Rapyd credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Rapyd config.' })

export type Rapyd = Schema.Schema.Type<typeof RapydSchema>

export const ReadyToPayAchMethodSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.NullOr(Schema.Union([AchPlaidFeatureSchema])).annotate({
      description:
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    }),
  ),
  method: Schema.Literal('ach').annotate({ description: 'The payment method.' }),
})

export type ReadyToPayAchMethod = Schema.Schema.Type<typeof ReadyToPayAchMethodSchema>

export const ReadyToPayGenericMethodSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    }),
  ),
  method: AlternativePaymentMethodsSchema.annotate({ description: 'The payment method.' }),
})

export type ReadyToPayGenericMethod = Schema.Schema.Type<typeof ReadyToPayGenericMethodSchema>

export const ReadyToPayPaymentCardMethodSchema = Schema.Struct({
  brands: Schema.optionalKey(
    Schema.Array(PaymentCardBrandSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The list of supported brands.' }),
  ),
  feature: Schema.optionalKey(
    Schema.NullOr(Schema.Union([PaymentCardDigitalWalletFeatureSchema])).annotate({
      description:
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
    }),
  ),
  method: Schema.Literal('payment-card').annotate({ description: 'The payment method.' }),
})

export type ReadyToPayPaymentCardMethod = Schema.Schema.Type<
  typeof ReadyToPayPaymentCardMethodSchema
>

export const ReadyToPayMethodsSchema = Schema.Array(
  Schema.Union([
    ReadyToPayPaymentCardMethodSchema,
    ReadyToPayAchMethodSchema,
    ReadyToPayGenericMethodSchema,
  ]),
).annotate({
  jsonSchemaExamples: [
    [
      {
        brands: ['Visa', 'MasterCard'],
        feature: { name: 'Google Pay' },
        filters: ['brand:Visa,MasterCard;bin:!411111'],
        method: 'payment-card',
      },
      {
        feature: {
          expirationTime: '2006-01-02T15:04:05Z',
          linkToken: 'some-random-link_token-for-plaid',
          name: 'Plaid',
        },
        method: 'ach',
      },
      {
        brands: ['Visa'],
        feature: null,
        filters: ['brand:Visa;bin:411111,444433'],
        method: 'payment-card',
      },
      {
        feature: { $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' },
        filters: [],
        method: 'ach',
      },
      { filters: [], method: 'paypal' },
      { filters: [], method: 'Skrill' },
    ],
  ],
})

export type ReadyToPayMethods = Schema.Schema.Type<typeof ReadyToPayMethodsSchema>

export const RealexSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      account: Schema.String.annotate({ description: 'Realex Gateway account.' }),
      merchantId: Schema.String.annotate({ description: 'Realex Gateway merchant id.' }),
      rebatePassword: Schema.String.annotate({ description: 'Realex Gateway rebate password.' }),
      secretKey: Schema.String.annotate({ description: 'Realex Gateway secret key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Realex Gateway config.' })

export type Realex = Schema.Schema.Type<typeof RealexSchema>

export const RealtimeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      clientId: Schema.String.annotate({ description: 'Realtime Gateway client ID.' }),
      secretWord: Schema.String.annotate({ description: 'Realtime Gateway secret word.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Realtime Gateway config.' })

export type Realtime = Schema.Schema.Type<typeof RealtimeSchema>

export const RedsysSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantCode: Schema.String.annotate({ description: 'Redsys Gateway merchant code.' }),
      secretCode: Schema.String.annotate({ description: 'Redsys Gateway secret code.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Redsys Gateway config.' })

export type Redsys = Schema.Schema.Type<typeof RedsysSchema>

export const ResetPasswordTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Array(SelfLinkSchema)
        .check(Schema.isMinLength(1))
        .annotate({ description: 'The links related to resource.', readOnly: true }),
    ),
    credentialId: Schema.optionalKey(
      Schema.String.annotate({ description: "Token's credential ID.", readOnly: true }),
    ),
    expiredTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Password expired time.' }),
    ),
    token: Schema.optionalKey(
      Schema.String.annotate({ description: "The token's identifier string.", readOnly: true }),
    ),
    username: Schema.String.annotate({ description: "The token's username." }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['password'].every((key) => key in input)))

export type ResetPasswordToken = Schema.Schema.Type<typeof ResetPasswordTokenSchema>

export const RotessaSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Rotessa api key.' }),
    }).annotate({ description: 'Rotessa credentials object.' }),
    settings: Schema.Struct({
      delay: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Rotessa Gateway time delay for them to process transaction.',
      }),
    }).annotate({ description: 'Rotessa settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Rotessa config.' })

export type Rotessa = Schema.Schema.Type<typeof RotessaSchema>

export const SMSVoucherSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      AppId: Schema.String.annotate({ description: 'SMSVoucher AppId.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SMSVoucher Gateway config.' })

export type SMSVoucher = Schema.Schema.Type<typeof SMSVoucherSchema>

export const SagepaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      M_ID: Schema.String.annotate({ description: 'Sagepay Gateway merchant ID.' }),
      M_KEY: Schema.String.annotate({ description: 'Sagepay Gateway merchant key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Sagepay Gateway config.' })

export type Sagepay = Schema.Schema.Type<typeof SagepaySchema>

export const SaltarPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'SaltarPay API key.' }),
      secretKey: Schema.String.annotate({ description: 'SaltarPay secret key.' }),
    }).annotate({ description: 'SaltarPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SaltarPay config.' })

export type SaltarPay = Schema.Schema.Type<typeof SaltarPaySchema>

export const SeamlessChexSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      publicKey: Schema.String.annotate({ description: 'SeamlessChex publishable key.' }),
      secretKey: Schema.String.annotate({ description: 'SeamlessChex secret key.' }),
    }).annotate({ description: 'SeamlessChex credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SeamlessChex config.' })

export type SeamlessChex = Schema.Schema.Type<typeof SeamlessChexSchema>

export const SubscriptionSchema = Schema.Struct({
  orderType: Schema.optionalKey(
    Schema.Literals(['subscription-order', 'one-time-order']).annotate({
      description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
    }),
  ),
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SearchSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(CustomerSchema).annotate({
      description: 'List of returned customers.',
      readOnly: true,
    }),
  ),
  invoices: Schema.optionalKey(
    Schema.Array(InvoiceSchema).annotate({
      description: 'List of returned invoices.',
      readOnly: true,
    }),
  ),
  orders: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'List of returned orders.',
      readOnly: true,
    }),
  ),
  searched: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Names of searched resources, even if they returned nothing.',
      readOnly: true,
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(TransactionSchema).annotate({
      description: 'List of returned transactions.',
      readOnly: true,
    }),
  ),
})

export type Search = Schema.Schema.Type<typeof SearchSchema>

export const SecureTrading3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'SecureTrading 3DS Servers.' })

export type SecureTrading3dsServers = Schema.Schema.Type<typeof SecureTrading3dsServersSchema>

export const SecureTradingSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'SecureTrading web service password.' }),
      username: Schema.String.annotate({ description: 'SecureTrading web service username.' }),
      websiteId: Schema.String.annotate({ description: 'Website ID.' }),
    }).annotate({ description: 'SecureTrading credentials object.' }),
    threeDSecureServer: Schema.optionalKey(SecureTrading3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SecureTrading config.' })

export type SecureTrading = Schema.Schema.Type<typeof SecureTradingSchema>

export const SecureTrading3dsServerSchema = SecureTrading3dsServersSchema.annotate({
  description: 'SecureTrading 3DS Server.',
})

export type SecureTrading3dsServer = Schema.Schema.Type<typeof SecureTrading3dsServerSchema>

export const SecurionPay3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'SecurionPay 3DS Servers.' })

export type SecurionPay3dsServers = Schema.Schema.Type<typeof SecurionPay3dsServersSchema>

export const SecurionPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ secretApiKey: Schema.String }).annotate({
      description: 'SecurionPay credentials object.',
    }),
    threeDSecureServer: Schema.optionalKey(SecurionPay3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SecurionPay config.' })

export type SecurionPay = Schema.Schema.Type<typeof SecurionPaySchema>

export const ShippingZoneSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
        description: 'Country ISO Alpha-2 code.',
      }),
    ).annotate({
      description:
        'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
    }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The shipping zone created time.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The shipping zone identifier string.',
      readOnly: true,
    }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Is this Shipping Zone default.', readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The shipping zone name.' }),
  rates: Schema.optionalKey(
    Schema.Array(
      PriceBasedShippingRateSchema.annotate({
        description: 'Price based shipping rate instruction.',
      }),
    ).annotate({ description: 'Price-based shipping rate instructions.' }),
  ),
  updatedTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The shipping zone updated time.' }),
  ),
})

export type ShippingZone = Schema.Schema.Type<typeof ShippingZoneSchema>

export const SkrillSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      accountEmail: Schema.String.annotate({
        description: 'Email address of your Skrill merchant account.',
      }),
      mqiPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'Password used during MQI/API requests.' }),
      ),
      secretWord: Schema.String.annotate({
        description: 'Secret word used for MD5 signature verifications.',
      }),
    }).annotate({ description: 'Skrill credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Skrill config.' })

export type Skrill = Schema.Schema.Type<typeof SkrillSchema>

export const SmartInvoice3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'SmartInvoice 3DS Servers.' })

export type SmartInvoice3dsServers = Schema.Schema.Type<typeof SmartInvoice3dsServersSchema>

export const SmartInvoiceSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      applicationId: Schema.String.annotate({ description: 'SmartInvoice application UID.' }),
      merchantId: Schema.String.annotate({ description: 'SmartInvoice merchant account UID.' }),
    }).annotate({ description: 'SmartInvoice credentials object.' }),
    threeDSecureServer: Schema.optionalKey(SmartInvoice3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SmartInvoice config.' })

export type SmartInvoice = Schema.Schema.Type<typeof SmartInvoiceSchema>

export const SmartInvoice3dsServerSchema = SmartInvoice3dsServersSchema.annotate({
  description: 'SmartInvoice Integrated.',
})

export type SmartInvoice3dsServer = Schema.Schema.Type<typeof SmartInvoice3dsServerSchema>

export const SofortSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      configKey: Schema.String.annotate({ description: 'Sofort configuration key.' }),
      nuaPayAccountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'NuaPay account ID for reconciliation.' }),
      ),
      nuaPayApiKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'NuaPay API Key for reconciliation.' }),
      ),
    }).annotate({ description: 'Sofort credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Sofort config.' })

export type Sofort = Schema.Schema.Type<typeof SofortSchema>

export const SparkPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      secretKey: Schema.String.annotate({ description: 'SparkPay secret key.' }),
      shopId: Schema.String.annotate({ description: 'SparkPay shop ID.' }),
    }).annotate({ description: 'SparkPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SparkPay config.' })

export type SparkPay = Schema.Schema.Type<typeof SparkPaySchema>

export const StaticGatewaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'StaticGateway Gateway config.' })

export type StaticGateway = Schema.Schema.Type<typeof StaticGatewaySchema>

export const Stripe3dsServersSchema = Schema.Struct({
  name: Schema.optionalKey(ThreeDSecureServerNameSchema),
}).annotate({ description: 'Stripe 3DS Servers.' })

export type Stripe3dsServers = Schema.Schema.Type<typeof Stripe3dsServersSchema>

export const StripeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    settings: Schema.Struct({
      enforceOffSession: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'If `true`, `off_session` param will always be `true` in Stripe requests.',
      }),
      redirectUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The URL where the user will be redirected after authorizing the account on Stripe.',
      }),
      usePaymentIntents: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
      }),
    }).annotate({ description: 'Stripe settings object.' }),
    threeDSecureServer: Schema.optionalKey(Stripe3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Stripe Gateway config.' })

export type Stripe = Schema.Schema.Type<typeof StripeSchema>

export const Stripe3dsServerSchema = (() => {
  const M0 = Stripe3dsServersSchema
  const M1 = Schema.Struct({
    enforceThreeDSecure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Stripe Integrated.' })

export type Stripe3dsServer = Schema.Schema.Type<typeof Stripe3dsServerSchema>

export const SubscriptionCancellationSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  appliedInvoiceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'The identifier of the invoice where the cancellation fees or credits are applied.',
      readOnly: true,
    }),
  ),
  canceledBy: Schema.Literals(['merchant', 'customer'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('customer')))
    .annotate({ description: 'Who did the cancellation.' }),
  canceledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
      readOnly: true,
    }),
  ),
  churnTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time when the subscription will be deactivated.' }),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({
      description: 'The time of resource creation (when it is posted).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Cancel reason description in free form.' }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'Cancellation identifier.', readOnly: true }),
  ),
  lineItemSubtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Subtotal of the line items which will be added after the subscription's cancellation.",
      jsonSchemaExamples: [49.95],
      readOnly: true,
    }),
  ),
  lineItems: Schema.optionalKey(
    UpcomingInvoiceItemCollectionSchema.annotate({
      description:
        'Items to be added to the new invoice. Proration item is generated and added automatically.',
    }),
  ),
  prorated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
  }),
  proratedInvoiceId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'Identifier of the invoice on which the cancellation proration is calculated.',
      readOnly: true,
    }),
  ),
  reason: Schema.Literals([
    'did-not-use',
    'did-not-want',
    'missing-features',
    'bugs-or-problems',
    'do-not-remember',
    'risk-warning',
    'contract-expired',
    'too-expensive',
    'other',
    'billing-failure',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('other')))
    .annotate({ description: 'Cancellation reason.' }),
  status: Schema.Literals(['draft', 'confirmed', 'completed', 'revoked'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('confirmed')))
    .annotate({
      description:
        '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
    }),
  subscriptionId: ResourceIdSchema.annotate({
    description: 'Identifier of the canceled subscription order.',
  }),
})

export type SubscriptionCancellation = Schema.Schema.Type<typeof SubscriptionCancellationSchema>

export const SubscriptionCancellationStateSchema = Schema.Struct({
  cancelCategory: Schema.optionalKey(
    Schema.Literals([
      'billing-failure',
      'did-not-use',
      'did-not-want',
      'missing-features',
      'bugs-or-problems',
      'do-not-remember',
      'risk-warning',
      'contract-expired',
      'too-expensive',
      'never-started',
      'switched-plan',
      'other',
    ]).annotate({ description: 'Cancel category.', readOnly: true }),
  ),
  cancelDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Cancel reason description in free form.', readOnly: true }),
  ),
  canceledBy: Schema.optionalKey(
    Schema.Literals(['merchant', 'customer', 'rebilly']).annotate({
      description: 'Canceled by.',
      readOnly: true,
    }),
  ),
  canceledTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Subscription order canceled time.' }),
  ),
})

export type SubscriptionCancellationState = Schema.Schema.Type<
  typeof SubscriptionCancellationStateSchema
>

export const SubscriptionChangeSchema = Schema.Struct({
  effectiveTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
    }),
  ),
  items: Schema.Array(
    Schema.Struct({
      plan: FlexiblePlanSchema,
      quantity: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of units of the product on the given plan.',
      }),
    }).annotate({
      description:
        'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
    }),
  ).check(Schema.isMinLength(1)),
  keepTrial: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
  }),
  preview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
  }),
  prorated: Schema.Boolean.annotate({
    description:
      'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
  }),
  renewalPolicy: Schema.Literals(['reset', 'retain']).annotate({
    description:
      'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
  }),
})

export type SubscriptionChange = Schema.Schema.Type<typeof SubscriptionChangeSchema>

export const SubscriptionInvoiceSchema = Schema.Struct({
  transactionId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description:
        'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
    }),
  ),
})

export type SubscriptionInvoice = Schema.Schema.Type<typeof SubscriptionInvoiceSchema>

export const SubscriptionOrderSchema = (() => {
  const M0 = CommonSubscriptionOrderSchema
  const M1 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: 'The customer identifier string.' }),
    ),
    renewalReminderNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of renewal reminder events triggered.',
        readOnly: true,
      }),
    ),
    renewalReminderTime: Schema.optionalKey(
      Schema.NullOr(ServerTimestampSchema).annotate({
        description: 'Time renewal reminder event will be triggered.',
      }),
    ),
    trialReminderNumber: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of renewal reminder events triggered.',
        readOnly: true,
      }),
    ),
    trialReminderTime: Schema.optionalKey(
      Schema.NullOr(ServerTimestampSchema).annotate({
        description: 'Time renewal reminder event will be triggered.',
      }),
    ),
  })
  const M2 = SubscriptionCancellationStateSchema
  const M3 = SubscriptionMetadataSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubscriptionOrder = Schema.Schema.Type<typeof SubscriptionOrderSchema>

export const SubscriptionReactivationSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  cancellationId: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'Identifier of the related cancellation.',
      readOnly: true,
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time of resource creation (when it is posted).',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Reactivation reason description in free form.' }),
  ),
  effectiveTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
    }),
  ),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({ description: 'Reactivation identifier.', readOnly: true }),
  ),
  renewalTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
    }),
  ),
  subscriptionId: ResourceIdSchema.annotate({
    description: 'Identifier of the reactivated subscription.',
  }),
})

export type SubscriptionReactivation = Schema.Schema.Type<typeof SubscriptionReactivationSchema>

export const TWINTSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      cashRegisterId: Schema.String.annotate({ description: 'Cash register ID.' }),
      keyPassphrase: Schema.String.annotate({ description: "TWINT key's passphrase." }),
      privateKey: Schema.String.annotate({ description: 'TWINT private key.' }),
      publicKey: Schema.String.annotate({ description: 'TWINT public key.' }),
      storeUuid: Schema.String.annotate({ description: 'TWINT store UUID.' }),
    }).annotate({ description: 'TWINT credentials object.' }),
    settings: Schema.Struct({
      cashRegisterType: Schema.String.annotate({ description: 'TWINT cash register type.' }),
    }).annotate({ description: 'TWINT settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'TWINT config.' })

export type TWINT = Schema.Schema.Type<typeof TWINTSchema>

export const TestProcessor3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'TestProcessor3dsServers 3DS Servers.' })

export type TestProcessor3dsServers = Schema.Schema.Type<typeof TestProcessor3dsServersSchema>

export const TestProcessorSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    threeDSecureServer: Schema.optionalKey(TestProcessor3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'TestProcessor Gateway config.' })

export type TestProcessor = Schema.Schema.Type<typeof TestProcessorSchema>

export const TestProcessor3dsServerSchema = TestProcessor3dsServersSchema.annotate({
  description: 'TestProcessor Integrated.',
})

export type TestProcessor3dsServer = Schema.Schema.Type<typeof TestProcessor3dsServerSchema>

export const ThreeDSecureSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  amount: Schema.Number.annotate({ description: 'Transaction amount.' }),
  cavv: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 3D Secure entry cardholder authentication verification value.',
    }),
  ),
  createdTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'The 3D Secure entry created time.' }),
  ),
  currency: CurrencyCodeSchema,
  customerId: ResourceIdSchema.annotate({ description: 'Related customer ID.' }),
  eci: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The 3D Secure entry electronic commerce indicator.',
    }),
  ),
  enrolled: Schema.Literals(['Y', 'N', 'U']).annotate({
    description: 'Is the cardholder enrolled in 3DSecure.',
  }),
  enrollmentEci: Schema.String.annotate({ description: 'The 3D Secure entry enrollment eci.' }),
  gatewayAccountId: ResourceIdSchema.annotate({ description: 'Related gateway account ID.' }),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The 3D Secure entry identifier string.',
      readOnly: true,
    }),
  ),
  payerAuthResponseStatus: Schema.optionalKey(
    Schema.Literals(['Y', 'N', 'U', 'A']).annotate({
      description: 'The 3D Secure entry Auth Response Status.',
    }),
  ),
  paymentCardId: ResourceIdSchema.annotate({ description: 'Related payment card ID.' }),
  signatureVerification: Schema.optionalKey(
    Schema.Literals(['Y', 'N']).annotate({ description: 'If signature was verified.' }),
  ),
  websiteId: ResourceIdSchema.annotate({ description: 'Related Website ID.' }),
  xid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The 3D Secure entry transaction Id.' }),
  ),
})

export type ThreeDSecure = Schema.Schema.Type<typeof ThreeDSecureSchema>

export const WorldlineAtosFrankfurt3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'WorldlineAtosFrankfurt 3DS Servers.' })

export type WorldlineAtosFrankfurt3dsServers = Schema.Schema.Type<
  typeof WorldlineAtosFrankfurt3dsServersSchema
>

export const ThreeDSecureIO3dsServerSchema = (() => {
  const M0 = WorldlineAtosFrankfurt3dsServersSchema
  const M1 = TestProcessor3dsServersSchema
  const M2 = EMS3dsServersSchema
  const M3 = Schema.Struct({
    merchantAcquirerBinMastercard: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: 'Mastercard Acquirer BIN.' }),
    merchantAcquirerBinVisa: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({ description: 'Visa Acquirer BIN.' }),
    merchantCountry: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ).annotate({ description: 'Merchant Country ISO Alpha-2 Code.', jsonSchemaExamples: ['US'] }),
    merchantId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({ description: 'Merchant Id.' }),
    merchantName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'Merchant Name.' }),
    merchantUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'Merchant URL.' }),
    transactionType: Schema.optionalKey(
      Schema.Literals(['01', '03', '10', '11', '28']).annotate({
        description:
          '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
      }),
    ),
    v1: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
      }),
    ),
    v2: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
      }),
    ),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ThreeDSecureIO3dsServer.' })

export type ThreeDSecureIO3dsServer = Schema.Schema.Type<typeof ThreeDSecureIO3dsServerSchema>

export const TimeIso8601ExtendedSchema = Schema.String.check(
  Schema.isPattern(
    /^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$/,
  ),
).annotate({ description: 'Extended ISO-8601 format of time.' })

export type TimeIso8601Extended = Schema.Schema.Type<typeof TimeIso8601ExtendedSchema>

export const ToditoCashSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'ToditoCash API key.' }),
    }).annotate({ description: 'ToditoCash credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ToditoCash config.' })

export type ToditoCash = Schema.Schema.Type<typeof ToditoCashSchema>

export const TransactionQuerySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The transaction's amount.", readOnly: true }),
  ),
  currency: Schema.optionalKey(CurrencyCodeSchema.annotate({ readOnly: true })),
  result: Schema.optionalKey(
    Schema.Literals(['abandoned', 'approved', 'canceled', 'declined', 'unknown']).annotate({
      description: 'Transaction result.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'completed',
      'conn-error',
      'disputed',
      'never-sent',
      'offsite',
      'partially-refunded',
      'pending',
      'refunded',
      'sending',
      'suspended',
      'timeout',
      'voided',
      'waiting-approval',
      'waiting-capture',
      'waiting-gateway',
      'waiting-refund',
    ]).annotate({ description: 'Transaction status.', readOnly: true }),
  ),
})

export type TransactionQuery = Schema.Schema.Type<typeof TransactionQuerySchema>

export const TransactionRefundSchema = Schema.Struct({
  amount: Schema.Number.annotate({ description: 'Refund amount.' }),
})

export type TransactionRefund = Schema.Schema.Type<typeof TransactionRefundSchema>

export const TransactionRequestSchema = (() => {
  const M0 = CommonTransactionRequestSchema
  const M1 = Schema.Unknown
  const M2 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['3ds-authentication', 'sale', 'authorize']).annotate({
        description:
          'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TransactionRequest = Schema.Schema.Type<typeof TransactionRequestSchema>

export const TransactionTimelineSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Array(SelfLinkSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'The links related to resource.', readOnly: true }),
  ),
  extraData: Schema.optionalKey(TimelineExtraDataSchema),
  id: Schema.optionalKey(
    ResourceIdSchema.annotate({
      description: 'The Timeline message identifier string.',
      readOnly: true,
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message that describes the message details.' }),
  ),
  occurredTime: Schema.optionalKey(
    ServerTimestampSchema.annotate({ description: 'Timeline message time.', readOnly: true }),
  ),
  triggeredBy: Schema.optionalKey(
    Schema.Literals(['rebilly', 'app', 'direct-api']).annotate({
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'amount-adjusted',
      'blocklist-matched',
      'bump-offer-accepted',
      'bump-offer-presented',
      'bump-offer-rejected',
      'customer-redirected-offsite',
      'customer-returned',
      'dcc-offer-accepted',
      'dcc-offer-forced',
      'dcc-offer-presented',
      'dcc-offer-rejected',
      'dispute-changed',
      'dispute-created',
      'dispute-forfeited',
      'dispute-lost',
      'dispute-responded',
      'dispute-won',
      'gateway-connection-failed',
      'gateway-connection-timed-out',
      'gateway-response-received',
      'risk-score-changed',
      'timeline-comment-created',
      'transaction-abandoned',
      'transaction-amount-discrepancy-found',
      'transaction-approved',
      'transaction-canceled',
      'transaction-capture-delayed',
      'transaction-captured',
      'transaction-declined',
      'transaction-discrepancy-found',
      'transaction-initiated',
      'transaction-reconciled',
      'transaction-refunded',
      'transaction-retried',
      'transaction-rules-processed',
      'transaction-scheduled-time-changed',
      'transaction-timeout-resolved',
      'transaction-voided',
      'transaction-waiting-gateway',
      'transaction-queried',
      'transaction-updated',
    ]).annotate({ description: 'Timeline message type.', readOnly: true }),
  ),
})

export type TransactionTimeline = Schema.Schema.Type<typeof TransactionTimelineSchema>

export const TransactionUpdateSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The transaction amount.' })),
  currency: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: 'The transaction currency.' }),
  ),
  result: Schema.Literals(['abandoned', 'approved', 'canceled', 'declined']).annotate({
    description: 'Transaction result.',
  }),
}).annotate({
  description:
    'Update a Transaction manually to completed status with given result with optional currency and amount.',
})

export type TransactionUpdate = Schema.Schema.Type<typeof TransactionUpdateSchema>

export const TrustPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({ accessToken: Schema.String, entityId: Schema.String }).annotate({
      description: 'TrustPay credentials object.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'TrustPay config.' })

export type TrustPay = Schema.Schema.Type<typeof TrustPaySchema>

export const TrustlySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.StructWithRest(
      Schema.Struct({
        password: Schema.String.annotate({ description: 'Trustly password.' }),
        privateKey: Schema.String.annotate({ description: 'Trustly private key.' }),
        publicKey: Schema.String.annotate({ description: 'Trustly public key.' }),
        username: Schema.optionalKey(Schema.String.annotate({ description: 'Trustly username.' })),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(Schema.makeFilter((input) => ['usernmae'].every((key) => key in input)))
      .annotate({ description: 'Trustly credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Trustly config.' })

export type Trustly = Schema.Schema.Type<typeof TrustlySchema>

export const TrustsPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      gatewayNo: Schema.String,
      merchantNo: Schema.String,
      signkey: Schema.String,
    }).annotate({ description: 'TrustsPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'TrustsPay config.' })

export type TrustsPay = Schema.Schema.Type<typeof TrustsPaySchema>

export const UPayCardSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      key: Schema.String.annotate({ description: 'merchant key.' }),
      receiver_account: Schema.String.annotate({ description: 'merchant receiver account.' }),
      secret: Schema.String.annotate({ description: 'merchant secret.' }),
    }),
    settings: Schema.optionalKey(
      Schema.Struct({ tolerancePercentage: AmountAdjustmentToleranceSchema }).annotate({
        description: 'UpayCard settings object.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'UPayCard Gateway config.' })

export type UPayCard = Schema.Schema.Type<typeof UPayCardSchema>

export const USAePaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      pin: Schema.String.annotate({ description: 'USAePay Gateway pin.' }),
      sourceKey: Schema.String.annotate({ description: 'USAePay Gateway source key.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'USAePay Gateway config.' })

export type USAePay = Schema.Schema.Type<typeof USAePaySchema>

export const VCreditosSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      publicKey: Schema.String.annotate({ description: 'VCreditos API public key.' }),
      secretKey: Schema.String.annotate({ description: 'VCreditos API secret key.' }),
    }).annotate({ description: 'VCreditos credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'VCreditos config.' })

export type VCreditos = Schema.Schema.Type<typeof VCreditosSchema>

export const VantivLitleSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'VantivLitle Gateway merchant ID.' }),
      password: Schema.String.annotate({ description: 'VantivLitle Gateway password.' }),
      username: Schema.String.annotate({ description: 'VantivLitle Gateway username.' }),
    }),
    threeDSecureServer: Schema.optionalKey(VantivLitle3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'VantivLitle Gateway config.' })

export type VantivLitle = Schema.Schema.Type<typeof VantivLitleSchema>

export const Wallet88Schema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'Wallet88 API password.' }),
      username: Schema.String.annotate({ description: 'Wallet88 API user.' }),
    }).annotate({ description: 'Wallet88 credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Wallet88 config.' })

export type Wallet88 = Schema.Schema.Type<typeof Wallet88Schema>

export const WalpaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantName: Schema.String.annotate({ description: 'Walpay Gateway merchant name.' }),
      merchantPin: Schema.String.annotate({ description: 'Walpay Gateway merchant pin.' }),
    }),
    threeDSecureServer: Schema.optionalKey(Walpay3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Walpay Gateway config.' })

export type Walpay = Schema.Schema.Type<typeof WalpaySchema>

export const Wirecard3dsServersSchema = Schema.Struct({
  name: ThreeDSecureServerNameSchema,
}).annotate({ description: 'Wirecard 3DS Servers.' })

export type Wirecard3dsServers = Schema.Schema.Type<typeof Wirecard3dsServersSchema>

export const WirecardSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      businessSignature: Schema.String.annotate({
        description: 'Wirecard Gateway merchant business case signature.',
      }),
      delay: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Wirecard Gateway delay.',
      }),
      merchantPassword: Schema.String.annotate({
        description: 'Wirecard Gateway merchant password.',
      }),
      merchantUsername: Schema.String.annotate({
        description: 'Wirecard Gateway merchant username.',
      }),
      sftpPrivateKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'Wirecard sftp private key.' }),
      ),
      sftpUsername: Schema.optionalKey(
        Schema.String.annotate({ description: 'Wirecard sftp username.' }),
      ),
    }),
    threeDSecureServer: Schema.optionalKey(Wirecard3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Wirecard Gateway config.' })

export type Wirecard = Schema.Schema.Type<typeof WirecardSchema>

export const Wirecard3dsServerSchema = Wirecard3dsServersSchema.annotate({
  description: 'Wirecard Integrated.',
})

export type Wirecard3dsServer = Schema.Schema.Type<typeof Wirecard3dsServerSchema>

export const WorldlineAtosFrankfurtSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      acquiringInstitutionIdentificationCode: Schema.String.annotate({
        description: 'Acquiring Institution Identification Code.',
      }),
      cardAcceptorIdCode: Schema.String.annotate({ description: 'Card Acceptor ID Code.' }),
    }).annotate({ description: 'WorldlineAtosFrankfurt credentials.' }),
    settings: Schema.Struct({
      cardAcceptorCountryCode: Schema.String.annotate({
        description: 'Card Acceptor Country Code.',
      }),
      cardAcceptorLocation: Schema.String.annotate({ description: 'Card Acceptor Location.' }),
      cardAcceptorName: Schema.String.annotate({ description: 'Card Acceptor Name.' }),
    }).annotate({ description: 'WorldlineAtosFrankfurt settings.' }),
    threeDSecureServer: Schema.optionalKey(WorldlineAtosFrankfurt3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'WorldlineAtosFrankfurt Gateway config.' })

export type WorldlineAtosFrankfurt = Schema.Schema.Type<typeof WorldlineAtosFrankfurtSchema>

export const WorldpaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantCode: Schema.String.annotate({ description: 'Worldpay Gateway merchant code.' }),
      merchantPassword: Schema.String.annotate({
        description: 'Worldpay Gateway merchant password.',
      }),
      payoutMerchantCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional alternate merchant code for payouts.' }),
      ),
      payoutMerchantPassword: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional alternate merchant password for payouts.',
        }),
      ),
    }),
    settings: Schema.Struct({
      delay: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Auto Capture delay (in hours).' }),
      enableStoredCredentials: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'True to enable Stored Credentials.' }),
      merchantInitiatedReason: Schema.Literals([
        'UNSCHEDULED',
        'RECURRING',
        'INSTALMENT',
        'REAUTH',
        'DELAYED',
        'INCREMENTAL',
        'RESUBMISSION',
        'NOSHOW',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('UNSCHEDULED')))
        .annotate({
          description:
            'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
        }),
    }),
    threeDSecureServer: Schema.optionalKey(Worldpay3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Worldpay Gateway config.' })

export type Worldpay = Schema.Schema.Type<typeof WorldpaySchema>

export const XPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      encryptionKey: Schema.String,
      merchantId: Schema.String,
    }).annotate({ description: 'XPay credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'XPay config.' })

export type XPay = Schema.Schema.Type<typeof XPaySchema>

export const ZimplerSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.String.annotate({ description: 'Zimpler API key.' }),
      merchantId: Schema.String.annotate({ description: 'Zimpler merchant id.' }),
    }).annotate({ description: 'Zimpler credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Zimpler config.' })

export type Zimpler = Schema.Schema.Type<typeof ZimplerSchema>

export const ZotapaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      endpointId: Schema.String.annotate({ description: "Zotapay's endpoint ID." }),
      merchantId: Schema.String.annotate({ description: "Zotapay's merchant ID." }),
      merchantSecretKey: Schema.String.annotate({ description: "Zotapay's merchant secret key." }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Zotapay Gateway config.' })

export type Zotapay = Schema.Schema.Type<typeof ZotapaySchema>

export const AutoSchema = CommonScheduleInstructionSchema

export type Auto = Schema.Schema.Type<typeof AutoSchema>

export const DLocalSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      secretKey: Schema.String,
      xLogin: Schema.String,
      xTransKey: Schema.String,
    }),
    settings: Schema.Struct({
      createInstallmentPlan: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Create installment plan and use it for payment.' }),
    }).annotate({ description: 'dLocal settings object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'dLocal config.' })

export type DLocal = Schema.Schema.Type<typeof DLocalSchema>

export const DateIntervalSchema = (() => {
  const M0 = CommonScheduleInstructionSchema
  const M1 = CustomEventScheduleInstructionSchema
  const M2 = InvoiceRetryScheduleInstructionSchema
  const M3 = Schema.Struct({
    duration: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The number of the units.',
    }),
    unit: Schema.Union([TimeUnitSchema, TimePluralUnitSchema]),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DateInterval = Schema.Schema.Type<typeof DateIntervalSchema>

export const DayOfMonthSchema = (() => {
  const M0 = CommonScheduleInstructionSchema
  const M1 = CustomEventScheduleInstructionSchema
  const M2 = ServicePeriodAnchorInstructionSchema
  const M3 = InvoiceRetryScheduleInstructionSchema
  const M4 = Schema.Struct({
    day: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({
      description:
        'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
    }),
    time: Schema.optionalKey(TimeIso8601ExtendedSchema),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type & typeof M4.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DayOfMonth = Schema.Schema.Type<typeof DayOfMonthSchema>

export const DayOfWeekSchema = (() => {
  const M0 = CommonScheduleInstructionSchema
  const M1 = CustomEventScheduleInstructionSchema
  const M2 = ServicePeriodAnchorInstructionSchema
  const M3 = InvoiceRetryScheduleInstructionSchema
  const M4 = Schema.Struct({
    day: DayOfWeekLongSchema,
    time: Schema.optionalKey(TimeIso8601ExtendedSchema),
    week: Schema.Literals(['next', 'first-in-month', 'last-in-month']).pipe(
      Schema.withDecodingDefault(Effect.succeed('next')),
    ),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type & typeof M4.Type =>
    Schema.is(M0)(input) &&
    Schema.is(M1)(input) &&
    Schema.is(M2)(input) &&
    Schema.is(M3)(input) &&
    Schema.is(M4)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
          Schema.decodeUnknownEffect(M4)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type DayOfWeek = Schema.Schema.Type<typeof DayOfWeekSchema>

export const Discount2Schema = (() => {
  const M0 = AmountAdjustmentSchema
  const M1 = Schema.Struct({
    type: Schema.Literals(['percent', 'fixed']).annotate({
      description: 'The payment amount discount type.',
    }),
    value: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The payment amount discount.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Discount2 = Schema.Schema.Type<typeof Discount2Schema>

export const DiscountsPerRedemptionSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    quantity: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Restriction quantity.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'discounts-per-redemption restrictions.' })

export type DiscountsPerRedemption = Schema.Schema.Type<typeof DiscountsPerRedemptionSchema>

export const EMerchantPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiKey: Schema.optionalKey(
        Schema.String.annotate({ description: 'eMerchantPay Gateway api key.' }),
      ),
      clientId: Schema.optionalKey(
        Schema.String.annotate({ description: 'eMerchantPay Gateway client ID.' }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ description: 'eMerchantPay password for Genesis platform.' }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({ description: 'eMerchantPay token for Genesis platform.' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({ description: 'eMerchantPay username for Genesis platform.' }),
      ),
    }),
    settings: Schema.Struct({
      platform: Schema.Literals(['IPG', 'Genesis'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('IPG')))
        .annotate({ description: 'eMerchantPay platform to process payment.' }),
    }).annotate({ description: 'eMerchantPay settings object.' }),
    threeDSecureServer: Schema.optionalKey(EMerchantPay3dsServersSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'eMerchantPay Gateway config.' })

export type EMerchantPay = Schema.Schema.Type<typeof EMerchantPaySchema>

export const EMerchantPay3dsServerSchema = EMerchantPay3dsServersSchema.annotate({
  description: 'eMerchantPay 3DS Server.',
})

export type EMerchantPay3dsServer = Schema.Schema.Type<typeof EMerchantPay3dsServerSchema>

export const EZeeWalletSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiPassword: Schema.String.annotate({ description: 'eZeeWallet API password.' }),
      apiUsername: Schema.String.annotate({ description: 'eZeeWallet API username.' }),
    }).annotate({ description: 'eZeeWallet credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'eZeeWallet config.' })

export type EZeeWallet = Schema.Schema.Type<typeof EZeeWalletSchema>

export const EcoPayzSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantAccountNumber: Schema.String.annotate({
        description: 'ecoPayz merchant account number.',
      }),
      merchantPassword: Schema.String.annotate({ description: 'ecoPayz merchant password.' }),
      paymentPageId: Schema.String.annotate({ description: 'ecoPayz payment page ID.' }),
    }).annotate({ description: 'ecoPayz credentials object.' }),
    settings: Schema.optionalKey(
      Schema.Struct({
        validCurrency: Schema.Literals(['CAD', 'EUR', 'GBP', 'USD']).annotate({
          description: 'Three letter currency code.',
        }),
      }).annotate({ description: 'ecoPayz settings object.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ecoPayz config.' })

export type EcoPayz = Schema.Schema.Type<typeof EcoPayzSchema>

export const EzyEFTSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String,
      merchantToken: Schema.String,
    }).annotate({ description: 'ezyEFT credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ezyEFT config.' })

export type EzyEFT = Schema.Schema.Type<typeof EzyEFTSchema>

export const FixedSchema = (() => {
  const M0 = DiscountSchema
  const M1 = Schema.Struct({
    amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
      description: 'Discount amount.',
    }),
    currency: CurrencyCodeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Coupon fixed amount discount.' })

export type Fixed = Schema.Schema.Type<typeof FixedSchema>

export const FixedFeeSchema = (() => {
  const M0 = PlanPriceFormulaSchema
  const M1 = Schema.Struct({
    price: Schema.Number.annotate({
      description:
        "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
      jsonSchemaExamples: [99.95],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FixedFee = Schema.Schema.Type<typeof FixedFeeSchema>

export const FlatRateSchema = (() => {
  const M0 = PlanPriceFormulaSchema
  const M1 = Schema.Struct({
    maxQuantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "If the value is `null`, it''s assumed to be infinite.",
        jsonSchemaExamples: [1],
      }),
    ),
    price: Schema.Number.annotate({
      description:
        "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
      jsonSchemaExamples: [99.95],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FlatRate = Schema.Schema.Type<typeof FlatRateSchema>

export const ICanPaySchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      authenticateId: Schema.String.annotate({ description: 'iCanPay Gateway authenticate ID.' }),
      authenticatePw: Schema.String.annotate({
        description: 'iCanPay Gateway authenticate password.',
      }),
      publicKey: Schema.String.annotate({ description: 'iCanPay Gateway API public key.' }),
      secretKey: Schema.String.annotate({ description: 'iCanPay Gateway API secret key.' }),
    }),
    settings: Schema.optionalKey(
      Schema.Struct({
        use3DSEndpoint: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Use 3DS endpoint.' }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'iCanPay Gateway config.' })

export type ICanPay = Schema.Schema.Type<typeof ICanPaySchema>

export const IChequeSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      apiSecurityToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Hash of the password for the Alliance API (transaction reporting).',
        }),
      ),
      apiUserId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Username for the Alliance API (transaction reporting).',
        }),
      ),
      clientId: Schema.String.annotate({ description: 'iCheque Gateway client ID.' }),
      secretWord: Schema.String.annotate({ description: 'iCheque Gateway secret word.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'iCheque Gateway config.' })

export type ICheque = Schema.Schema.Type<typeof IChequeSchema>

export const IDebitSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String.annotate({ description: 'iDebit merchant account number.' }),
      password: Schema.String.annotate({ description: 'iDebit merchant account password.' }),
    }).annotate({ description: 'iDebit credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'iDebit config.' })

export type IDebit = Schema.Schema.Type<typeof IDebitSchema>

export const ImmediatelySchema = (() => {
  const M0 = CommonScheduleInstructionSchema
  const M1 = ServicePeriodAnchorInstructionSchema
  const M2 = InvoiceRetryScheduleInstructionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Immediately = Schema.Schema.Type<typeof ImmediatelySchema>

export const IntelligentSchema = (() => {
  const M0 = CommonScheduleInstructionSchema
  const M1 = CustomEventScheduleInstructionSchema
  const M2 = InvoiceRetryScheduleInstructionSchema
  const M3 = Schema.Struct({
    duration: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The number of the units.',
    }),
    unit: Schema.Union([TimeUnitSchema, TimePluralUnitSchema]),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Intelligent = Schema.Schema.Type<typeof IntelligentSchema>

export const ListSchema = (() => {
  const M0 = TimelineTableSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Table data. Each array element represents a line.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type List = Schema.Schema.Type<typeof ListSchema>

export const LoonieSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      merchantId: Schema.String,
      merchantToken: Schema.String,
    }).annotate({ description: 'loonie credentials object.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'loonie config.' })

export type Loonie = Schema.Schema.Type<typeof LoonieSchema>

export const ManualSchema = (() => {
  const M0 = InvoiceShippingSchema
  const M1 = Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description: "The invoice's shipping amount.",
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manually set shipping amount.' })

export type Manual = Schema.Schema.Type<typeof ManualSchema>

export const Manual2Schema = (() => {
  const M0 = InvoiceTaxSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      items: Schema.optionalKey(
        Schema.Array(InvoiceTaxItemSchema).annotate({
          description: 'Taxes applied to this invoice.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['amount'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Manually set tax items.' })

export type Manual2 = Schema.Schema.Type<typeof Manual2Schema>

export const MinimumOrderAmountSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minimum order quantity.',
    }),
    currency: CurrencyCodeSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'minimum-order-amount restrictions.' })

export type MinimumOrderAmount = Schema.Schema.Type<typeof MinimumOrderAmountSchema>

export const OneColumnSchema = (() => {
  const M0 = TimelineTableSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }).annotate({ jsonSchemaExamples: [{ attribute: 'Who', value: 'John Doe' }] }),
      ).annotate({ description: 'Table data. Each array element represents a table row.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OneColumn = Schema.Schema.Type<typeof OneColumnSchema>

export const PaidByTimeSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'paid-by-time restrictions.' })

export type PaidByTime = Schema.Schema.Type<typeof PaidByTimeSchema>

export const PartialSchema = (() => {
  const M0 = AmountAdjustmentSchema
  const M1 = Schema.Struct({
    type: Schema.Literals(['percent', 'fixed']).annotate({
      description: 'The payment amount type.',
    }),
    value: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The payment amount.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Partial = Schema.Schema.Type<typeof PartialSchema>

export const PasswordSchema = (() => {
  const M0 = AuthenticationTokenSchema
  const M1 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: "The token's customer ID.", readOnly: true }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({ description: "The token's password.", writeOnly: true }),
    ),
    username: Schema.optionalKey(Schema.String.annotate({ description: "The token's username." })),
  })
  const M2 = AuthenticationTokenMetadataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const PasswordlessSchema = (() => {
  const M0 = AuthenticationTokenSchema
  const M1 = Schema.Struct({
    customerId: Schema.optionalKey(
      ResourceIdSchema.annotate({ description: "The token's customer ID." }),
    ),
  })
  const M2 = AuthenticationTokenMetadataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Passwordless = Schema.Schema.Type<typeof PasswordlessSchema>

export const PercentSchema = (() => {
  const M0 = DiscountSchema
  const M1 = Schema.Struct({
    value: Schema.Number.check(Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(100)).annotate({
      description: 'Discount percent.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Coupon percent discount.' })

export type Percent = Schema.Schema.Type<typeof PercentSchema>

export const RebillySchema = (() => {
  const M0 = InvoiceShippingSchema
  const M1 = Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Rebilly-based shipping which is calculated by shipping zones.' })

export type Rebilly = Schema.Schema.Type<typeof RebillySchema>

export const RebillyTaxjarSchema = (() => {
  const M0 = InvoiceTaxSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(
      Schema.Array(InvoiceTaxItemSchema).annotate({
        description:
          "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Taxjar-based taxes.' })

export type RebillyTaxjar = Schema.Schema.Type<typeof RebillyTaxjarSchema>

export const RedemptionCancelSchema = (() => {
  const M0 = TimelineActionSchema
  const M1 = Schema.Struct({ redemptionId: Schema.optionalKey(ResourceIdSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Cancel Redemption.' })

export type RedemptionCancel = Schema.Schema.Type<typeof RedemptionCancelSchema>

export const RedemptionsPerCustomerSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    quantity: Schema.Number.check(Schema.isInt()).annotate({ description: 'Restriction value.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Quantity per Customer restrictions.' })

export type RedemptionsPerCustomer = Schema.Schema.Type<typeof RedemptionsPerCustomerSchema>

export const ResendEmailSchema = (() => {
  const M0 = TimelineActionSchema
  const M1 = Schema.Struct({ messageId: Schema.optionalKey(ResourceIdSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Resend Email action.' })

export type ResendEmail = Schema.Schema.Type<typeof ResendEmailSchema>

export const RestrictToInvoicesSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    invoiceIds: Schema.Array(Schema.String).annotate({
      description: 'Invoice IDs coupon can be applied to.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'restrict-to-invoices restrictions.' })

export type RestrictToInvoices = Schema.Schema.Type<typeof RestrictToInvoicesSchema>

export const RestrictToPlansSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    planIds: Schema.Array(Schema.String).annotate({
      description: 'Plan IDs coupon can be applied to.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'restrict-to-plans restrictions.' })

export type RestrictToPlans = Schema.Schema.Type<typeof RestrictToPlansSchema>

export const RestrictToProductsSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    productIds: Schema.Array(Schema.String).annotate({
      description: 'Product IDs coupon can be applied to.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'restrict-to-products restrictions.' })

export type RestrictToProducts = Schema.Schema.Type<typeof RestrictToProductsSchema>

export const RestrictToSubscriptionsSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    subscriptionIds: Schema.Array(Schema.String).annotate({
      description: 'Order IDs coupon can be applied to.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'restrict-to-subscriptions restrictions.' })

export type RestrictToSubscriptions = Schema.Schema.Type<typeof RestrictToSubscriptionsSchema>

export const RulesetRestoreSchema = (() => {
  const M0 = TimelineActionSchema
  const M1 = Schema.Struct({
    version: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Rulset version to restore.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Restore ruleset version.' })

export type RulesetRestore = Schema.Schema.Type<typeof RulesetRestoreSchema>

export const StairstepSchema = (() => {
  const M0 = PlanPriceFormulaSchema
  const M1 = Schema.Struct({
    brackets: Schema.Array(
      Schema.Struct({
        maxQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
            jsonSchemaExamples: [1],
          }),
        ),
        price: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'If the price is 0, it is free.',
            jsonSchemaExamples: [99.95],
          }),
        ),
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Stairstep = Schema.Schema.Type<typeof StairstepSchema>

export const ThreeColumnsSchema = (() => {
  const M0 = TimelineTableSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(Schema.String),
          newValue: Schema.optionalKey(Schema.String),
          previousValue: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            { attribute: 'Descriptor', newValue: 'new-test.com', previousValue: 'test.com' },
          ],
        }),
      ).annotate({ description: 'Table data. Each array element represents a table row.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ThreeColumns = Schema.Schema.Type<typeof ThreeColumnsSchema>

export const TieredSchema = (() => {
  const M0 = PlanPriceFormulaSchema
  const M1 = Schema.Struct({
    brackets: Schema.Array(
      Schema.Struct({
        maxQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
            jsonSchemaExamples: [1],
          }),
        ),
        price: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'If the price is 0, it is free.',
            jsonSchemaExamples: [99.95],
          }),
        ),
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Tiered = Schema.Schema.Type<typeof TieredSchema>

export const TotalRedemptionsSchema = (() => {
  const M0 = CouponRestrictionSchema
  const M1 = RedemptionRestrictionSchema
  const M2 = Schema.Struct({
    quantity: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total redemptions quantity.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'total-redemptions restrictions.' })

export type TotalRedemptions = Schema.Schema.Type<typeof TotalRedemptionsSchema>

export const TwoColumnsSchema = (() => {
  const M0 = TimelineTableSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attribute: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
        }).annotate({ jsonSchemaExamples: [{ attribute: 'Who', value: 'John Doe' }] }),
      ).annotate({ description: 'Table data. Each array element represents a table row.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TwoColumns = Schema.Schema.Type<typeof TwoColumnsSchema>

export const VegaaHSchema = (() => {
  const M0 = GatewayAccountSchema
  const M1 = Schema.Struct({
    credentials: Schema.Struct({
      password: Schema.String.annotate({ description: 'vegaaH Gateway password.' }),
      terminalId: Schema.String.annotate({ description: 'vegaaH Gateway terminal ID.' }),
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'vegaaH Gateway config.' })

export type VegaaH = Schema.Schema.Type<typeof VegaaHSchema>

export const VolumeSchema = (() => {
  const M0 = PlanPriceFormulaSchema
  const M1 = Schema.Struct({
    brackets: Schema.Array(
      Schema.Struct({
        maxQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
            jsonSchemaExamples: [1],
          }),
        ),
        price: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'If the price is 0, it is free.',
            jsonSchemaExamples: [99.95],
          }),
        ),
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const CollectionExpandParamsSchema = Schema.String
export const CollectionFieldsParamsSchema = Schema.String
export const CollectionFilterParamsSchema = Schema.String
export const CollectionLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
export const CollectionOffsetParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const CollectionQueryParamsSchema = Schema.String
export const CollectionSortParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const CustomFieldResourceParamsSchema = Schema.Literals([
  'customers',
  'payment-instruments',
  'subscriptions',
  'transactions',
  'websites',
  'products',
  'plans',
  'bump-offers',
])
export const CustomerIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[@~\-\.\w]+$/),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
export const ImageSizeParamsSchema = Schema.String.check(
  Schema.isPattern(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
).annotate({ jsonSchemaExamples: ['700x700'] })
export const MediaTypeJsonPdfParamsSchema = Schema.Literals([
  'application/json',
  'application/pdf',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
export const OrganizationIdParamsSchema = ResourceIdSchema
export const ResourceIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[@~\-\.\w]+$/),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
)
export const SubscriptionExpandParamsSchema = Schema.String
export const TagParamsSchema = Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/))

export const LocationHeaderSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
)
export const PaginationLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const PaginationOffsetHeaderSchema = Schema.Number.check(Schema.isInt())
export const PaginationTotalHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const RateLimitResetHeaderSchema = Schema.String

export const JWTSecurityScheme = {
  bearerFormat: 'JWT',
  description:
    'You can create a JSON Web Token (JWT) via our [JWT Session resource](https://user-api-docs.rebilly.com/#operation/PostSigninRequest).\nUsage format: `Bearer &lt;JWT&gt;`.\n',
  scheme: 'bearer',
  type: 'http',
}
export const PublishableApiKeySecurityScheme = {
  description:
    'Only for the Tokens resource.\nYou can create a Publishable API Key via our [API Keys resource](https://user-api-docs.rebilly.com/#tag/API-Keys), by specifying the type as `publishable`.\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const SecretApiKeySecurityScheme = {
  description:
    'When you sign up for an account, you are given your first secret API key.\nTo do so please [follow this link.](https://app.rebilly.com/signup)\nAlso you can generate additional API keys, and delete API keys (as you may\nneed to rotate your keys in the future). All API keys can be restricted to a\nsmall set of permissions (restricted API keys).\n',
  in: 'header',
  name: 'REB-APIKEY',
  type: 'apiKey',
}

export const AttachmentRequestBody = {
  content: { 'application/json': { schema: AttachmentSchema } },
  description: 'Attachment resource.',
  required: true,
}
export const BlocklistRequestBody = {
  content: { 'application/json': { schema: BlocklistSchema } },
  description: 'Blocklist resource.',
  required: true,
}
export const CouponRequestBody = {
  content: { 'application/json': { schema: CouponSchema } },
  description: 'Coupon resource.',
  required: true,
}
export const CredentialRequestBody = {
  content: { 'application/json': { schema: CredentialSchema } },
  description: 'Credential resource.',
  required: true,
}
export const CustomerRequestBody = {
  content: { 'application/json': { schema: CustomerSchema } },
  description: 'Customer resource.',
  required: true,
}
export const Customer2RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ customer: Schema.optionalKey(CustomerSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([CustomerLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        customerId: Schema.optionalKey(Schema.String.annotate({ description: 'The customer ID.' })),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
      }),
    },
  },
  description: 'Customer webhook request body resource.',
}
export const DisputeRequestBody = {
  content: { 'application/json': { schema: DisputeSchema } },
  description: 'Dispute resource.',
  required: true,
}
export const Dispute2RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ dispute: Schema.optionalKey(DisputeSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([DisputeLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        disputeId: Schema.optionalKey(Schema.String.annotate({ description: 'The dispute ID.' })),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
      }),
    },
  },
  description: 'Dispute webhook request body resource.',
}
export const ExperianCheckPerformedRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ customer: Schema.optionalKey(CustomerSchema) }).annotate({
            description: 'Customer object.',
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([CustomerLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        customerId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the checked customer.' }),
        ),
        errorCode: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error code produced by the Experian system.',
            jsonSchemaExamples: ['001'],
          }),
        ),
        errorMessage: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Error message produced by the Experian system.',
            jsonSchemaExamples: ['Authentication Error: Bad Username or Password'],
          }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        outcome: Schema.optionalKey(
          Schema.Literals([-1, 0, 1]).annotate({
            description:
              'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
            jsonSchemaExamples: [1],
          }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text representation of the outcome.',
            jsonSchemaExamples: [
              'Individual has a 90 percent or greater match to forename surname premise postcode with ID verified and DOB',
            ],
          }),
        ),
      }),
    },
  },
  description: 'Experian check performed webhook request body resource.',
}
export const GatewayAccountRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ gatewayAccount: Schema.optionalKey(GatewayAccountSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([GatewayAccountLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        gatewayAccountId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The gateway account ID.' }),
        ),
      }),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const GatewayAccountAndGatewayAccountLimitRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({
            gatewayAccount: Schema.optionalKey(GatewayAccountSchema),
            gatewayAccountLimit: Schema.optionalKey(GatewayAccountLimitSchema),
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([GatewayAccountLinkSchema, GatewayAccountLimitLinkSchema]))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        gatewayAccountId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The gateway account ID.' }),
        ),
      }),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const InvoiceRequestBody = {
  content: { 'application/json': { schema: InvoiceSchema } },
  description: 'Invoice resource.',
  required: true,
}
export const Invoice2RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ invoice: Schema.optionalKey(InvoiceSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([InvoiceLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        invoiceId: Schema.optionalKey(Schema.String.annotate({ description: 'The invoice ID.' })),
      }),
    },
  },
  description: 'Invoice webhook request body resource.',
}
export const InvoiceAndSubscriptionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({
            invoice: Schema.optionalKey(InvoiceSchema),
            subscription: Schema.optionalKey(SubscriptionSchema),
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([SubscriptionLinkSchema, InvoiceLinkSchema]))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        invoiceId: Schema.optionalKey(Schema.String.annotate({ description: 'The invoice ID.' })),
        subscriptionId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The order ID.' }),
        ),
      }),
    },
  },
  description: 'Invoice and Order webhook request body resource.',
}
export const InvoiceAndTransactionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({
            invoice: Schema.optionalKey(InvoiceSchema),
            transaction: Schema.optionalKey(TransactionSchema),
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([TransactionLinkSchema, InvoiceLinkSchema]))
            .check(Schema.isMinLength(2))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        invoiceId: Schema.optionalKey(Schema.String.annotate({ description: 'The invoice ID.' })),
        transactionId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The transaction ID.' }),
        ),
      }),
    },
  },
  description: 'Invoice and Transaction webhook request body resource.',
}
export const KycDocumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({
            customer: Schema.optionalKey(CustomerSchema),
            kycDocument: Schema.optionalKey(KycDocument2Schema),
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([CustomerLinkSchema, FileLinkSchema, KycDocumentLinkSchema]))
            .check(Schema.isMinLength(3))
            .annotate({ description: 'The links related to resource.' }),
        ),
        customerId: Schema.optionalKey(Schema.String.annotate({ description: 'The customer ID.' })),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        fileId: Schema.optionalKey(Schema.String.annotate({ description: 'The file ID.' })),
        kycDocumentId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The KYC document ID.' }),
        ),
      }),
    },
  },
  description: 'KYC document webhook request body resource.',
}
export const MergedCustomerRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ targetCustomer: Schema.optionalKey(CustomerSchema) }).annotate({
            description: 'Customer object.',
          }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([CustomerLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        duplicatedCustomer: Schema.optionalKey(CustomerSchema),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        targetCustomerId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the customer containing the merged data.',
          }),
        ),
      }),
    },
  },
  description: 'Merged customer webhook request body resource.',
}
export const PatchKycRequestRequestBody = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = Schema.Struct({
          customerId: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
        })
        const M1 = KycRequestSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
}
export const PatchPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        PaymentInstrumentUpdateTokenSchema,
        PaymentCardUpdatePlainSchema,
        BankAccountUpdatePlainSchema,
      ]),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const PatchTransactionRequestRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({ customFields: Schema.optionalKey(ResourceCustomFieldsSchema) }),
    },
  },
  description: 'Use the patch transaction request to modify custom fields.',
  required: true,
}
export const PaymentCardRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ paymentCard: Schema.optionalKey(PaymentCardSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([PaymentCardLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        paymentCardId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The payment card ID.' }),
        ),
      }),
    },
  },
  description: 'Payment card webhook request body resource.',
}
export const PayoutRequestRequestBody = {
  content: { 'application/json': { schema: PayoutRequestSchema } },
  description: 'Transaction resource.',
  required: true,
}
export const PlanRequestBody = {
  content: { 'application/json': { schema: PlanSchema } },
  description: 'Plan resource.',
  required: true,
}
export const PostPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Union([
        PaymentInstrumentCreateTokenSchema,
        PaymentCardCreatePlainSchema,
        BankAccountCreatePlainSchema,
        PayPalAccountSchema,
      ]),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const ProductRequestBody = {
  content: { 'application/json': { schema: ProductSchema } },
  description: 'Product resource.',
  required: true,
}
export const SubscriptionRequestBody = {
  content: { 'application/json': { schema: SubscriptionSchema } },
  description: 'Order resource.',
  required: true,
}
export const Subscription2RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ subscription: Schema.optionalKey(SubscriptionSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([SubscriptionLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        subscriptionId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The order ID.' }),
        ),
      }),
    },
  },
  description: 'Order webhook request body resource.',
}
export const SubscriptionCancellationRequestBody = {
  content: { 'application/json': { schema: SubscriptionCancellationSchema } },
  description: 'Cancellation resource.',
  required: true,
}
export const TagRequestBody = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag resource.',
  required: true,
}
export const TransactionRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({ transaction: Schema.optionalKey(TransactionSchema) }),
        ),
        _links: Schema.optionalKey(
          Schema.Array(Schema.Union([TransactionLinkSchema]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'The links related to resource.' }),
        ),
        eventType: Schema.optionalKey(GlobalWebhookEventTypeSchema),
        transactionId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The transaction ID.' }),
        ),
      }),
    },
  },
  description: 'Transaction webhook request body resource.',
}
export const TransactionRequestRequestBody = {
  content: { 'application/json': { schema: TransactionRequestSchema } },
  description: 'Transaction resource.',
  required: true,
}

export const ConflictResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Conflict.',
}
export const CustomerResponse = {
  content: { 'application/json': { schema: CustomerSchema } },
  description: 'Customer.',
  headers: {
    'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
    'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
    'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
  },
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Access forbidden.',
}
export const FoundResponse = {
  description: 'Resource was moved.',
  headers: { Location: { schema: Schema.String } },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Resource was not found.',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Unauthorized access, invalid credentials was used.',
}
export const ValidationErrorResponse = {
  content: { 'application/json': { schema: InvalidErrorSchema } },
  description: 'Invalid data was sent.',
}

export const get3dsecureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ThreeDSecureSchema)),
})

export const post3dsecureHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ThreeDSecureSchema),
  response: Schema.toStandardSchemaV1(ThreeDSecureSchema),
})

export const get3dsecureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ThreeDSecureSchema),
})

export const getAmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      firstName: Schema.String,
      lastName: Schema.String,
      dob: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AMLSchema)),
})

export const getAttachmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)),
})

export const postAttachmentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(AttachmentSchema),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const putAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(AttachmentSchema),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getAuthenticationOptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthenticationOptionsSchema)),
})

export const putAuthenticationOptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticationOptionsSchema),
  response: Schema.toStandardSchemaV1(AuthenticationOptionsSchema),
})

export const getAuthenticationTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuthenticationTokenSchema)),
})

export const postAuthenticationTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
  response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
})

export const getAuthenticationTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(AuthenticationTokenSchema),
})

export const deleteAuthenticationTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const postAuthenticationTokensTokenExchangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerJWTSchema),
  response: Schema.toStandardSchemaV1(CustomerJWTSchema),
})

export const getBankAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BankAccountSchema)),
})

export const postBankAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  ),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const getBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const putBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  ),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const patchBankAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BankAccountUpdatePlainSchema),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const postBankAccountsIdDeactivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BankAccountSchema),
})

export const getBlocklistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BlocklistSchema)),
})

export const postBlocklistsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BlocklistSchema),
  response: Schema.toStandardSchemaV1(BlocklistSchema),
})

export const getBlocklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BlocklistSchema),
})

export const putBlocklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(BlocklistSchema),
  response: Schema.toStandardSchemaV1(BlocklistSchema),
})

export const deleteBlocklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCouponsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CouponSchema)),
})

export const postCouponsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CouponSchema),
  response: Schema.toStandardSchemaV1(CouponSchema),
})

export const getCouponsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CouponSchema),
})

export const putCouponsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CouponSchema),
  response: Schema.toStandardSchemaV1(CouponSchema),
})

export const postCouponsIdExpirationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CouponExpirationSchema),
  response: Schema.toStandardSchemaV1(CouponSchema),
})

export const getCouponsRedemptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CouponRedemptionSchema)),
})

export const postCouponsRedemptionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CouponRedemptionSchema),
  response: Schema.toStandardSchemaV1(CouponRedemptionSchema),
})

export const getCouponsRedemptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CouponRedemptionSchema),
})

export const postCouponsRedemptionsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCredentialsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CredentialSchema)),
})

export const postCredentialsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CredentialSchema),
  response: Schema.toStandardSchemaV1(CredentialSchema),
})

export const getCredentialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CredentialSchema),
})

export const putCredentialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CredentialSchema),
  response: Schema.toStandardSchemaV1(CredentialSchema),
})

export const deleteCredentialsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCustomFieldsResourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.Literals([
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ]),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(CustomFieldSchema).annotate({ description: 'The list of custom fields.' }),
  ),
})

export const getCustomFieldsResourceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.Literals([
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ]),
      name: Schema.String.check(
        Schema.isPattern(/^[\w-]+$/),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CustomFieldSchema),
})

export const putCustomFieldsResourceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.Literals([
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ]),
      name: Schema.String.check(
        Schema.isPattern(/^[\w-]+$/),
        Schema.makeFilter((input) => [...input].length <= 60, {
          expected: 'a string of at most 60 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomFieldSchema),
  response: Schema.toStandardSchemaV1(CustomFieldSchema),
})

export const getCustomerTimelineCustomEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerTimelineCustomEventSchema)),
})

export const postCustomerTimelineCustomEventsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerTimelineCustomEventSchema),
  response: Schema.toStandardSchemaV1(CustomerTimelineCustomEventSchema),
})

export const getCustomerTimelineCustomEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerTimelineCustomEventSchema),
})

export const getCustomerTimelineEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerTimelineSchema)),
})

export const getCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerSchema)),
})

export const postCustomersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const getCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const putCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerSchema),
})

export const deleteCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ targetCustomerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCustomersIdLeadSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(LeadSourceSchema),
})

export const putCustomersIdLeadSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(LeadSourceSchema),
  response: Schema.toStandardSchemaV1(LeadSourceSchema),
})

export const deleteCustomersIdLeadSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCustomersIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomerTimelineSchema)),
})

export const postCustomersIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CustomerTimelineSchema),
  response: Schema.toStandardSchemaV1(CustomerTimelineSchema),
})

export const getCustomersIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CustomerTimelineSchema),
})

export const deleteCustomersIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getCustomersIdUpcomingInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const postDigitalWalletsValidationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DigitalWalletValidationSchema),
  response: Schema.toStandardSchemaV1(DigitalWalletValidationSchema),
})

export const getDisputesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DisputeSchema)),
})

export const postDisputesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(DisputeSchema),
  response: Schema.toStandardSchemaV1(DisputeSchema),
})

export const getDisputesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(DisputeSchema),
})

export const putDisputesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(DisputeSchema),
  response: Schema.toStandardSchemaV1(DisputeSchema),
})

export const getFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FileSchema)),
})

export const postFilesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const putFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(FileSchema),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const deleteFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getFilesIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      imageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)).annotate({
          jsonSchemaExamples: ['700x700'],
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ readOnly: true })),
})

export const getFilesIdDownloadExtensionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      extension: Schema.Literals(['.png', '.jpg', '.gif']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ readOnly: true })),
})

export const getInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const postInvoicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'organization-id': Schema.optionalKey(ResourceIdSchema),
      accept: Schema.Literals(['application/json', 'application/pdf']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const putInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postInvoicesIdAbandonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postInvoicesIdIssueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceIssueSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getInvoicesIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceItemSchema)),
})

export const postInvoicesIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceItemSchema),
  response: Schema.toStandardSchemaV1(InvoiceItemSchema),
})

export const postInvoicesIdRecalculateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postInvoicesIdReissueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceReissueSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getInvoicesIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceTimelineSchema)),
})

export const postInvoicesIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceTimelineSchema),
  response: Schema.toStandardSchemaV1(InvoiceTimelineSchema),
})

export const getInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceTimelineSchema),
})

export const deleteInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const postInvoicesIdTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceTransactionSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getInvoicesIdTransactionAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceTransactionAllocationSchema)),
})

export const postInvoicesIdVoidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getKycDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KycDocument2Schema)),
})

export const postKycDocumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(KycDocument2Schema),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const getKycDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const putKycDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(KycDocument2Schema),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const postKycDocumentsIdAcceptanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const postKycDocumentsIdMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Union([IdentityMatchesSchema, AddressMatchesSchema])),
})

export const postKycDocumentsIdRejectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(KycDocumentRejectionSchema),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const postKycDocumentsIdReviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(KycDocument2Schema),
})

export const getKycRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(KycRequestSchema)),
})

export const postKycRequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(KycRequestSchema),
  response: Schema.toStandardSchemaV1(KycRequestSchema),
})

export const getKycRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(KycRequestSchema),
})

export const deleteKycRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const patchKycRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        customerId: Schema.optionalKey(Schema.Unknown.annotate({ readOnly: true })),
      })
      const M1 = KycRequestSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(KycRequestSchema),
})

export const getPasswordTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ResetPasswordTokenSchema)),
})

export const postPasswordTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ResetPasswordTokenSchema),
  response: Schema.toStandardSchemaV1(ResetPasswordTokenSchema),
})

export const getPasswordTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ResetPasswordTokenSchema),
})

export const deletePasswordTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getPaymentCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentCardSchema)),
})

export const postPaymentCardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  ),
  response: Schema.toStandardSchemaV1(PaymentCardSchema),
})

export const getPaymentCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentCardSchema),
})

export const putPaymentCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  ),
  response: Schema.toStandardSchemaV1(PaymentCardSchema),
})

export const patchPaymentCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentCardUpdatePlainSchema),
  response: Schema.toStandardSchemaV1(PaymentCardSchema),
})

export const postPaymentCardsIdDeactivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentCardSchema),
})

export const getPaymentInstrumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentInstrument2Schema)),
})

export const postPaymentInstrumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      PaymentInstrumentCreateTokenSchema,
      PaymentCardCreatePlainSchema,
      BankAccountCreatePlainSchema,
      PayPalAccountSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(PaymentInstrument2Schema),
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentInstrument2Schema),
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      PaymentInstrumentUpdateTokenSchema,
      PaymentCardUpdatePlainSchema,
      BankAccountUpdatePlainSchema,
    ]),
  ),
  response: Schema.toStandardSchemaV1(PaymentInstrument2Schema),
})

export const postPaymentInstrumentsIdDeactivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentInstrument2Schema),
})

export const postPayoutsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PayoutRequestSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getPaypalAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PayPalAccountSchema)),
})

export const postPaypalAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PayPalAccountSchema),
  response: Schema.toStandardSchemaV1(PayPalAccountSchema),
})

export const getPaypalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PayPalAccountSchema),
})

export const putPaypalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PayPalAccountSchema),
  response: Schema.toStandardSchemaV1(PayPalAccountSchema),
})

export const postPaypalAccountsIdDeactivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PayPalAccountSchema),
})

export const getPlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlanSchema)),
})

export const postPlansHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PlanSchema),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const getPlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const putPlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(PlanSchema),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const deletePlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProductSchema)),
})

export const postProductsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const getProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const putProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ProductSchema),
  response: Schema.toStandardSchemaV1(ProductSchema),
})

export const deleteProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const postReadyToPayHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CoreReadyToPaySchema),
  response: Schema.toStandardSchemaV1(ReadyToPayMethodsSchema),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SearchSchema)),
})

export const getShippingZonesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShippingZoneSchema)),
})

export const postShippingZonesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ShippingZoneSchema),
  response: Schema.toStandardSchemaV1(ShippingZoneSchema),
})

export const getShippingZonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(ShippingZoneSchema),
})

export const putShippingZonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(ShippingZoneSchema),
  response: Schema.toStandardSchemaV1(ShippingZoneSchema),
})

export const deleteShippingZonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getSubscriptionCancellationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionCancellationSchema)),
})

export const postSubscriptionCancellationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionCancellationSchema),
  response: Schema.toStandardSchemaV1(SubscriptionCancellationSchema),
})

export const getSubscriptionCancellationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionCancellationSchema),
})

export const putSubscriptionCancellationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionCancellationSchema),
  response: Schema.toStandardSchemaV1(SubscriptionCancellationSchema),
})

export const deleteSubscriptionCancellationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getSubscriptionReactivationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionReactivationSchema)),
})

export const postSubscriptionReactivationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionReactivationSchema),
  response: Schema.toStandardSchemaV1(SubscriptionReactivationSchema),
})

export const getSubscriptionReactivationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionReactivationSchema),
})

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      q: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubscriptionSchema)),
})

export const postSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const getSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const putSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postSubscriptionsIdChangeItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionChangeSchema),
  response: Schema.toStandardSchemaV1(SubscriptionSchema),
})

export const postSubscriptionsIdInterimInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionInvoiceSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getSubscriptionsIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderTimelineSchema)),
})

export const postSubscriptionsIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(OrderTimelineSchema),
  response: Schema.toStandardSchemaV1(OrderTimelineSchema),
})

export const getSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(OrderTimelineSchema),
})

export const deleteSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getSubscriptionsIdUpcomingInvoicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      invoiceId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceIssueSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const postTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const patchTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const postTagsTagCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerIds: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
        .annotate({ description: 'The list of customer IDs.' }),
    }),
  ),
})

export const deleteTagsTagCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerIds: Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
        .annotate({ description: 'The list of customer IDs.' }),
    }),
  ),
})

export const postTagsTagCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
      customerId: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const deleteTagsTagCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag: Schema.String.check(Schema.isPattern(/^[@~\-\.\w\s]+$/)),
      customerId: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const getTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CompositeTokenSchema)),
})

export const postTokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(CompositeTokenSchema),
  response: Schema.toStandardSchemaV1(CompositeTokenSchema),
})

export const getTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(CompositeTokenSchema),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      expand: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)),
})

export const postTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TransactionRequestSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const patchTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ customFields: Schema.optionalKey(ResourceCustomFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const postTransactionsIdQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TransactionQuerySchema),
})

export const postTransactionsIdRefundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TransactionRefundSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getTransactionsIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransactionTimelineSchema)),
})

export const postTransactionsIdTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TransactionTimelineSchema),
  response: Schema.toStandardSchemaV1(TransactionTimelineSchema),
})

export const getTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  response: Schema.toStandardSchemaV1(TransactionTimelineSchema),
})

export const deleteTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
      messageId: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
})

export const postTransactionsIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[@~\-\.\w]+$/),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
  ),
  json: Schema.toStandardSchemaV1(TransactionUpdateSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LinkSchema = v.object({ href: v.pipe(v.string(), v.description('The link URL.')) })

export type Link = v.InferOutput<typeof LinkSchema>

export const SelfLinkSchema = LinkSchema

export type SelfLink = v.InferOutput<typeof SelfLinkSchema>

export const OnBoardingUrlLinkSchema = LinkSchema

export type OnBoardingUrlLink = v.InferOutput<typeof OnBoardingUrlLinkSchema>

export const DynamicIpnLinkSchema = LinkSchema

export type DynamicIpnLink = v.InferOutput<typeof DynamicIpnLinkSchema>

export const StaticIpnLinkSchema = LinkSchema

export type StaticIpnLink = v.InferOutput<typeof StaticIpnLinkSchema>

export const AcquirerNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The acquirer name.'),
)

export type AcquirerName = v.InferOutput<typeof AcquirerNameSchema>

export const ServerTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Read-only timestamp, automatically assigned on back-end.'),
  v.metadata({ readOnly: true }),
)

export type ServerTimestamp = v.InferOutput<typeof ServerTimestampSchema>

export const DigitalWalletsSchema = v.pipe(
  v.partial(
    v.object({
      applePay: v.pipe(
        v.object({
          isEnabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Set true if Apple Pay is enabled.'),
          ),
        }),
        v.description('The Apple Pay digital wallet configuration. Skip if not using Apple Pay.'),
      ),
      googlePay: v.pipe(
        v.object({
          isEnabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Set true if Google Pay is enabled.'),
          ),
          merchantName: v.optional(
            v.pipe(
              v.string(),
              v.description('The merchant name in Google Pay. Leave blank if using FramePay.'),
              v.metadata({ examples: ['Test Merchant'] }),
            ),
          ),
          merchantOrigin: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
              ),
              v.metadata({ examples: ['www.example.com'] }),
            ),
          ),
        }),
        v.description(
          'The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.',
        ),
      ),
    }),
  ),
  v.description('Configure which digital wallets are enabled.'),
)

export type DigitalWallets = v.InferOutput<typeof DigitalWalletsSchema>

export const GatewayNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The payment gateway name.'),
)

export type GatewayName = v.InferOutput<typeof GatewayNameSchema>

export const ResourceIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(50)),
  v.description('The resource ID. Defaults to UUID v4.'),
  v.metadata({ examples: ['4f6cf35x-2c4y-483z-a0a9-158621f77a21'] }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const PaymentMethodSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The payment method.'),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentCardBrandSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Payment Card brand.'),
)

export type PaymentCardBrand = v.InferOutput<typeof PaymentCardBrandSchema>

export const GatewayAccountSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.union([
            SelfLinkSchema,
            OnBoardingUrlLinkSchema,
            DynamicIpnLinkSchema,
            StaticIpnLinkSchema,
          ]),
        ),
        v.minLength(1),
      ),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  acceptedCurrencies: v.pipe(
    v.array(v.string()),
    v.description('Accepted currencies (array of the currency three letter codes).'),
  ),
  acquirerName: v.optional(AcquirerNameSchema, 'Other'),
  additionalFilters: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
      ),
      v.metadata({ examples: ['amount:1..100;bin:411111,444433'] }),
    ),
  ),
  approvalWindowTtl: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(16777215)), 3600),
    v.description(
      'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
    ),
  ),
  cityField: v.optional(
    v.pipe(
      v.string(),
      v.description("The gateway account's city field (also known as line 2 descriptor)."),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Gateway Account created time.')),
  ),
  dccForceCurrency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
      ),
    ),
  ),
  dccMarkup: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-10000), v.maxValue(10000)),
      v.description('Dynamic currency conversion markup in basis points.'),
    ),
  ),
  descriptor: v.optional(v.pipe(v.string(), v.description("The gateway account's descriptor."))),
  digitalWallets: v.optional(DigitalWalletsSchema),
  dynamicDescriptor: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True, if Gateway Account allows dynamic descriptor.'),
  ),
  excludedDccQuoteCurrencies: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Excluded Dynamic Currency Conversion Quote Currencies.'),
    ),
  ),
  gatewayName: GatewayNameSchema,
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The gateway identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  isDown: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True if gateway is currently in downtime period.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  merchantCategoryCode: v.pipe(
    v.optional(v.pipe(v.string(), v.regex(/^[0-9]{4}$/)), '0000'),
    v.description("The gateway account's merchant category code."),
  ),
  method: PaymentMethodSchema,
  monthlyLimit: v.optional(
    v.pipe(v.pipe(v.number(), v.minValue(0)), v.description('Monthly Limit.')),
  ),
  organizationId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Organization ID.'),
      v.metadata({ deprecated: true, readOnly: true }),
    ),
  ),
  paymentCardSchemes: v.optional(
    v.pipe(v.array(PaymentCardBrandSchema), v.description('Accepted payment card brands.')),
  ),
  reconciliationWindowEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
    ),
  ),
  reconciliationWindowTtl: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(300), v.maxValue(16777215)),
      v.description(
        'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive', 'pending', 'closed']),
      v.description("The gateway account's status."),
      v.metadata({ readOnly: true }),
    ),
  ),
  sticky: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
    ),
  ),
  threeDSecure: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True, if Gateway Account allows 3DSecure.'),
  ),
  timeout: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(120))),
      v.description('Gateway Account request timeout in seconds.'),
    ),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description('Gateway Account token.'),
      v.metadata({ examples: ['TwiX3f92k4AiBE27BzTbQ38hHjicBz_w'], readOnly: true }),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Gateway Account updated time.')),
  ),
})

export type GatewayAccount = v.InferOutput<typeof GatewayAccountSchema>

export const ThreeDSecureServerNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The Merchant plug-in Name.'),
)

export type ThreeDSecureServerName = v.InferOutput<typeof ThreeDSecureServerNameSchema>

export const A1Gateway3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('A1Gateway 3DS Servers.'),
)

export type A1Gateway3dsServers = v.InferOutput<typeof A1Gateway3dsServersSchema>

export const A1GatewaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accountId: v.pipe(v.string(), v.description('A1Gateway account ID.')),
          password: v.pipe(v.string(), v.description('A1Gateway password.')),
        }),
        v.description('A1Gateway credentials object.'),
      ),
      threeDSecureServer: v.optional(A1Gateway3dsServersSchema),
    }),
  ]),
  v.description('A1Gateway config.'),
)

export type A1Gateway = v.InferOutput<typeof A1GatewaySchema>

export const AMLSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource, including links provided by the list.'),
      v.metadata({ readOnly: true }),
    ),
    address: v.pipe(
      v.array(
        v.object({
          address: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Street Address Line 1.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          address2: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Street Address Line 2.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          birthplace: v.pipe(
            v.optional(v.boolean(), false),
            v.description('This address is their birth place.'),
            v.metadata({ readOnly: true }),
          ),
          city: v.optional(
            v.pipe(v.nullable(v.string()), v.description('City.'), v.metadata({ readOnly: true })),
          ),
          country: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Country.'),
              v.metadata({ readOnly: true }),
            ),
          ),
          region: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('State/Province/Region.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      ),
      v.description('Addresses related to the identity.'),
      v.metadata({ readOnly: true }),
    ),
    aliases: v.pipe(
      v.array(
        v.partial(
          v.object({
            authenticity: v.pipe(
              v.picklist(['strong', 'weak', 'unknown']),
              v.description('The level of confidence in the alias.'),
              v.metadata({ readOnly: true }),
            ),
            firstName: v.pipe(
              v.string(),
              v.description('First name of alias.'),
              v.metadata({ readOnly: true }),
            ),
            lastName: v.pipe(
              v.string(),
              v.description('Last name of alias.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
      ),
      v.description('List of aliases, if any.'),
      v.metadata({ readOnly: true }),
    ),
    comments: v.pipe(
      v.nullable(v.string()),
      v.description('Extra information (the content varies per list).'),
      v.metadata({ readOnly: true }),
    ),
    confidence: v.pipe(
      v.picklist(['weak', 'medium', 'strong', 'very-strong']),
      v.description("The source list's confidence in information."),
      v.metadata({ readOnly: true }),
    ),
    dob: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date of birth.'),
          v.metadata({ examples: ['1706-01-17T00:00:00.000Z'], readOnly: true }),
        ),
      ),
      v.description('One or more possible dates of birth.'),
      v.metadata({ readOnly: true }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('First Name.'),
      v.metadata({ examples: ['Benjamin'], readOnly: true }),
    ),
    gender: v.pipe(
      v.nullable(v.string()),
      v.description('Gender of returned identity (if `type` is `individual`).'),
      v.metadata({ readOnly: true }),
    ),
    lastName: v.pipe(
      v.nullable(v.string()),
      v.description('Last Name. `null` if it is a single-name entity.'),
      v.metadata({ examples: ['Franklin'], readOnly: true }),
    ),
    legalBasis: v.pipe(
      v.array(v.string()),
      v.description('List of references to legal documents if they exist.'),
      v.metadata({ readOnly: true }),
    ),
    nationality: v.pipe(
      v.string(),
      v.description('The nationality of the identity.'),
      v.metadata({ readOnly: true }),
    ),
    passport: v.pipe(
      v.array(
        v.partial(
          v.object({
            number: v.pipe(
              v.string(),
              v.description('Passport number.'),
              v.metadata({ readOnly: true }),
            ),
            registrationDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('Passport registration date.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
      ),
      v.description('Passport information.'),
      v.metadata({ readOnly: true }),
    ),
    regime: v.pipe(
      v.nullable(v.string()),
      v.description('Regime.'),
      v.metadata({ examples: ['United States Government'], readOnly: true }),
    ),
    source: v.pipe(
      v.string(),
      v.description('Which list this came from.'),
      v.metadata({ readOnly: true }),
    ),
    sourceType: v.pipe(
      v.picklist(['pep', 'sanctions', 'adverse-media']),
      v.description('The list type.'),
      v.metadata({ readOnly: true }),
    ),
    title: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('The title of their position.'),
      v.metadata({
        examples: [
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
    type: v.pipe(
      v.picklist(['individual', 'entity']),
      v.description('The record type.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type AML = v.InferOutput<typeof AMLSchema>

export const AchPlaidFeatureSchema = v.partial(
  v.object({
    expirationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiration time of a `linkToken`.'),
    ),
    linkToken: v.pipe(
      v.string(),
      v.description('The Plaid `linkToken` for frontend integrations.'),
    ),
    name: v.pipe(v.literal('Plaid'), v.description('The feature name.')),
  }),
)

export type AchPlaidFeature = v.InferOutput<typeof AchPlaidFeatureSchema>

export const AclPermissionsSchema = v.pipe(
  v.array(v.string()),
  v.metadata({
    examples: [
      [
        'PostFile',
        'StorefrontGetAccount',
        'StorefrontGetWebsite',
        'StorefrontGetKycDocumentCollection',
        'StorefrontGetKycDocument',
        'StorefrontPostKycDocument',
      ],
    ],
  }),
)

export type AclPermissions = v.InferOutput<typeof AclPermissionsSchema>

export const ApiKeyScopeSchema = v.pipe(
  v.partial(
    v.object({
      customFieldName: v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60))),
        v.description('The array of custom field names.'),
      ),
      organizationId: v.pipe(
        v.array(ResourceIdSchema),
        v.description('The array of account identifier strings.'),
      ),
      planId: v.pipe(
        v.array(ResourceIdSchema),
        v.description('The array of plan identifier strings.'),
      ),
      productId: v.pipe(
        v.array(ResourceIdSchema),
        v.description('The array of product identifier strings.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ organizationId: ['organizationId-id-1'] }] }),
)

export type ApiKeyScope = v.InferOutput<typeof ApiKeyScopeSchema>

export const AclSchema = v.array(
  v.object({
    permissions: v.pipe(
      AclPermissionsSchema,
      v.description(
        'Specify individual permission here if creating a restricted API key. Use wildcard `*` for full access.',
      ),
    ),
    scope: v.pipe(ApiKeyScopeSchema, v.description('Api Key scope.')),
  }),
)

export type Acl = v.InferOutput<typeof AclSchema>

export const AddressMatchesSchema = v.partial(
  v.object({
    city: v.pipe(
      v.string(),
      v.description('The customer city if it was matched, null otherwise.'),
      v.metadata({ examples: ['London'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date on the document proving the document is recent.'),
      v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('The customer first name if it was matched, null otherwise.'),
      v.metadata({ examples: ['John'] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('The customer last name if it was matched, null otherwise.'),
      v.metadata({ examples: ['Doe'] }),
    ),
    line1: v.pipe(
      v.string(),
      v.description('The customer address if it was matched, null otherwise.'),
      v.metadata({ examples: ['36 Craven St'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description('The phone of the company or agency that sent the document.'),
      v.metadata({ examples: ['(123) 456-7890'] }),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('The customer postal code if it was matched, null otherwise.'),
      v.metadata({ examples: ['WC2N 5NF'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description('The customer region if it was matched, null otherwise.'),
      v.metadata({ examples: ['London'] }),
    ),
    uniqueWords: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of unique words in the document.'),
      v.metadata({ examples: [175] }),
    ),
    uniqueWordsResult: v.pipe(
      v.boolean(),
      v.description('Flag that indicates if the unique words passed the threshold.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    wordCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of words in the document.'),
      v.metadata({ examples: [350] }),
    ),
    wordCountResult: v.pipe(
      v.boolean(),
      v.description('Flag that indicates if the word count passed the threshold.'),
      v.metadata({ examples: [true], readOnly: true }),
    ),
  }),
)

export type AddressMatches = v.InferOutput<typeof AddressMatchesSchema>

export const AdyenSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Adyen api key.')),
          merchantAccount: v.pipe(v.string(), v.description('Adyen merchant account.')),
        }),
        v.description('Adyen credentials object.'),
      ),
      settings: v.pipe(
        v.object({ url: v.pipe(v.string(), v.description('Adyen post URL.')) }),
        v.description('Adyen settings object.'),
      ),
    }),
  ]),
  v.description('Adyen config.'),
)

export type Adyen = v.InferOutput<typeof AdyenSchema>

export const AirpaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Airpay api key.')),
          merchantId: v.pipe(v.string(), v.description('Airpay merchant ID.')),
          password: v.pipe(v.string(), v.description('Airpay password.')),
          username: v.pipe(v.string(), v.description('Airpay username.')),
        }),
        v.description('Airpay credentials object.'),
      ),
    }),
  ]),
  v.description('Airpay config.'),
)

export type Airpay = v.InferOutput<typeof AirpaySchema>

export const AlternativePaymentInstrumentSchema = v.pipe(
  v.object({
    method: PaymentMethodSchema,
    paymentInstrumentId: v.optional(v.pipe(v.any(), v.description('The payment instrument ID.'))),
  }),
  v.description('Alternative payment method instrument.'),
)

export type AlternativePaymentInstrument = v.InferOutput<typeof AlternativePaymentInstrumentSchema>

export const CustomerLinkSchema = LinkSchema

export type CustomerLink = v.InferOutput<typeof CustomerLinkSchema>

export const LeadSourceDataSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    affiliate: v.pipe(v.string(), v.description('Lead source affiliate (eg 123, Bob Smith).')),
    campaign: v.pipe(v.string(), v.description('Lead source campaign (eg go-big-123).')),
    clickId: v.pipe(
      v.string(),
      v.description('Lead source click id (may come from an ad server).'),
    ),
    content: v.pipe(v.string(), v.description('Lead source content (eg smiley faces).')),
    createdTime: v.pipe(ServerTimestampSchema, v.description('Lead source created time.')),
    medium: v.pipe(v.string(), v.description('Lead source medium (eg search, display).')),
    path: v.pipe(
      v.string(),
      v.description('Lead source path url (eg www.example.com/some/landing/path).'),
    ),
    referrer: v.pipe(
      v.string(),
      v.description(
        'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
      ),
    ),
    salesAgent: v.pipe(v.string(), v.description('Lead source sales agent (eg James Bond).')),
    source: v.pipe(v.string(), v.description('Lead source origin (eg google, yahoo).')),
    subAffiliate: v.pipe(
      v.string(),
      v.description(
        'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
      ),
    ),
    term: v.pipe(v.string(), v.description('Lead source term (eg salt shakers).')),
  }),
)

export type LeadSourceData = v.InferOutput<typeof LeadSourceDataSchema>

export const LeadSourceSchema = v.intersect([
  LeadSourceDataSchema,
  v.partial(v.object({ original: v.pipe(LeadSourceDataSchema, v.metadata({ readOnly: true })) })),
])

export type LeadSource = v.InferOutput<typeof LeadSourceSchema>

export const LeadSourceEmbedSchema = v.pipe(
  v.partial(v.object({ leadSource: LeadSourceSchema })),
  v.description('Lead Source object.'),
  v.metadata({ readOnly: true }),
)

export type LeadSourceEmbed = v.InferOutput<typeof LeadSourceEmbedSchema>

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export type DefaultPaymentInstrumentLink = v.InferOutput<typeof DefaultPaymentInstrumentLinkSchema>

export const LeadSourceLinkSchema = LinkSchema

export type LeadSourceLink = v.InferOutput<typeof LeadSourceLinkSchema>

export const WebsiteLinkSchema = LinkSchema

export type WebsiteLink = v.InferOutput<typeof WebsiteLinkSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(3)),
  v.description('ISO 4217 alphabetic currency code.'),
  v.metadata({ examples: ['USD'] }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const CustomerAverageValueSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.number(),
        v.description("Average approved payment amount in Merchant's reporting currency."),
      ),
      amountUsd: v.pipe(v.number(), v.description('Average approved payment amount in USD.')),
      currency: v.pipe(CurrencyCodeSchema, v.description("Merchant's reporting currency.")),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type CustomerAverageValue = v.InferOutput<typeof CustomerAverageValueSchema>

export const ResourceCustomFieldsSchema = v.pipe(
  v.optional(v.object({}), {}),
  v.description(
    'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
  ),
  v.metadata({ examples: [{ foo: 'bar' }] }),
)

export type ResourceCustomFields = v.InferOutput<typeof ResourceCustomFieldsSchema>

export const VaultedInstrumentSchema = v.pipe(
  v.object({
    method: v.pipe(
      PaymentMethodSchema,
      v.description(
        'The payment method supported vault.\nSee [Payment Instruments API](https://api-reference.rebilly.com/tag/Payment-Instruments).\n',
      ),
    ),
    paymentInstrumentId: v.pipe(
      ResourceIdSchema,
      v.description('The payment instrument identifier.'),
    ),
  }),
  v.description('Vaulted payment instrument.'),
)

export type VaultedInstrument = v.InferOutput<typeof VaultedInstrumentSchema>

export const CashInstrumentSchema = v.pipe(
  v.object({
    method: v.literal('cash'),
    receivedBy: v.optional(v.pipe(v.string(), v.description("The receiver's name."))),
  }),
  v.description('Cash payment instrument object.'),
)

export type CashInstrument = v.InferOutput<typeof CashInstrumentSchema>

export const CheckInstrumentSchema = v.pipe(
  v.object({
    method: v.literal('cash'),
    reference: v.optional(v.pipe(v.string(), v.description('Reference data.'))),
  }),
  v.description('Check payment instrument object.'),
)

export type CheckInstrument = v.InferOutput<typeof CheckInstrumentSchema>

export const PaymentInstrumentSchema = v.union([
  VaultedInstrumentSchema,
  AlternativePaymentInstrumentSchema,
  CashInstrumentSchema,
  CheckInstrumentSchema,
])

export type PaymentInstrument = v.InferOutput<typeof PaymentInstrumentSchema>

export const CustomerLifetimeRevenueSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description("Revenue amount in Merchant's reporting currency.")),
      amountUsd: v.pipe(v.number(), v.description('Revenue amount in USD.')),
      currency: v.pipe(CurrencyCodeSchema, v.description("Merchant's reporting currency.")),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type CustomerLifetimeRevenue = v.InferOutput<typeof CustomerLifetimeRevenueSchema>

export const ContactEmailsSchema = v.pipe(
  v.array(
    v.object({
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(45)),
        v.description('The email label.'),
        v.metadata({ examples: ['main'] }),
      ),
      primary: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if email is primary.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(255)),
        v.description('The email value.'),
        v.metadata({ examples: ['rebilly@example.com'] }),
      ),
    }),
  ),
  v.description('The list of emails.'),
)

export type ContactEmails = v.InferOutput<typeof ContactEmailsSchema>

export const ContactPhoneNumbersSchema = v.pipe(
  v.array(
    v.object({
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(45)),
        v.description('The phone label.'),
        v.metadata({ examples: ['main'] }),
      ),
      primary: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if phone is primary.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      value: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The phone value.'),
        v.metadata({ examples: ['512-710-1640'] }),
      ),
    }),
  ),
  v.description('The list of phone numbers.'),
)

export type ContactPhoneNumbers = v.InferOutput<typeof ContactPhoneNumbersSchema>

export const ContactObjectSchema = v.partial(
  v.object({
    address: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\/\pL,.#;:()']+$/), v.maxCodePoints(60))),
      v.description('The contact street address.'),
      v.metadata({ examples: ['36 Craven St'] }),
    ),
    address2: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\/\pL,.#;:()']+$/), v.maxCodePoints(60))),
      v.description('The contact street address (second line).'),
    ),
    city: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\pL,.']+$/), v.maxCodePoints(45))),
      v.description('The contact city.'),
      v.metadata({ examples: ['London'] }),
    ),
    country: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/), v.maxCodePoints(2))),
      v.description('The contact country ISO Alpha-2 code.'),
      v.metadata({ examples: ['GB'] }),
    ),
    emails: ContactEmailsSchema,
    firstName: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\pL,.']+$/), v.maxCodePoints(45))),
      v.description('The contact first name.'),
      v.metadata({ examples: ['Benjamin'] }),
    ),
    hash: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description(
        'A hash that can be used to compare multiple contacts for identical attribute values.',
      ),
      v.metadata({ examples: ['056ae6d97c788b9e98b049ebafd7b229bf852221'], readOnly: true }),
    ),
    lastName: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\pL,.']+$/), v.maxCodePoints(45))),
      v.description('The contact last name.'),
      v.metadata({ examples: ['Franklin'] }),
    ),
    organization: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\pL,.']+$/), v.maxCodePoints(255))),
      v.description('The contact organization.'),
      v.metadata({
        examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      }),
    ),
    phoneNumbers: ContactPhoneNumbersSchema,
    postalCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-]+$/), v.maxCodePoints(10))),
      v.description('The contact postal code.'),
      v.metadata({ examples: ['WC2N 5NF'] }),
    ),
    region: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\w\s\-\/\pL,.#;:()']+$/), v.maxCodePoints(45))),
      v.description('The contact region (state).'),
      v.metadata({ examples: ['London'] }),
    ),
  }),
)

export type ContactObject = v.InferOutput<typeof ContactObjectSchema>

export const TagSchema = v.pipe(
  v.object({
    _links: v.optional(
      v.pipe(
        v.pipe(v.array(v.union([SelfLinkSchema])), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    createdTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description("The tag's created time.")),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("The tag's identifier string."),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/), v.maxCodePoints(255)),
      v.description('The tag is unique name, which is case-insensitive.'),
      v.metadata({ examples: ['New'] }),
    ),
    updatedTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description("The tag's updated time.")),
    ),
  }),
  v.description('Tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const CustomerSchema = v.partial(
  v.object({
    _embedded: v.pipe(
      v.pipe(v.array(v.union([LeadSourceEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    _links: v.pipe(
      v.pipe(
        v.array(
          v.union([
            SelfLinkSchema,
            DefaultPaymentInstrumentLinkSchema,
            LeadSourceLinkSchema,
            WebsiteLinkSchema,
          ]),
        ),
        v.minLength(3),
      ),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    averageValue: CustomerAverageValueSchema,
    createdTime: v.pipe(ServerTimestampSchema, v.description('The customer created time.')),
    customFields: ResourceCustomFieldsSchema,
    defaultPaymentInstrument: PaymentInstrumentSchema,
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description("The customer's email."),
      v.metadata({ readOnly: true }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description("The customer's first name."),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      ResourceIdSchema,
      v.description('The customer identifier string.'),
      v.metadata({ readOnly: true }),
    ),
    invoiceCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
      ),
      v.metadata({ readOnly: true }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description("The customer's last name."),
      v.metadata({ readOnly: true }),
    ),
    lastPaymentTime: v.pipe(
      ServerTimestampSchema,
      v.description('The most recent time of an approved payment for the customer.'),
    ),
    lifetimeRevenue: CustomerLifetimeRevenueSchema,
    paymentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of approved payments for the customer.'),
      v.metadata({ readOnly: true }),
    ),
    paymentToken: v.pipe(
      v.string(),
      v.description(
        'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
      ),
      v.metadata({ writeOnly: true }),
    ),
    primaryAddress: ContactObjectSchema,
    revision: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    tags: v.pipe(
      v.array(TagSchema),
      v.description("A list of customer's tags."),
      v.metadata({ readOnly: true }),
    ),
    updatedTime: v.pipe(ServerTimestampSchema, v.description('The customer updated time.')),
    websiteId: v.pipe(ResourceIdSchema, v.description("The website's ID.")),
  }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerEmbedSchema = v.pipe(
  v.partial(v.object({ customer: CustomerSchema })),
  v.description('Customer object.'),
  v.metadata({ readOnly: true }),
)

export type CustomerEmbed = v.InferOutput<typeof CustomerEmbedSchema>

export const AlternativePaymentMethodsSchema = v.picklist([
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

export type AlternativePaymentMethods = v.InferOutput<typeof AlternativePaymentMethodsSchema>

export const BrowserDataSchema = v.pipe(
  v.object({
    colorDepth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(48)),
      v.description(
        "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
      ),
      v.metadata({ examples: [24] }),
    ),
    isJavaEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
      ),
    ),
    language: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(8)),
      v.description(
        "The browser's language settings returned from the `navigator.language` property.",
      ),
      v.metadata({ examples: ['en-US'] }),
    ),
    screenHeight: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
      v.description("The browser's screen height returned from the `screen.height` property."),
      v.metadata({ examples: [1080] }),
    ),
    screenWidth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
      v.description("The browser's screen width returned from the `screen.width` property."),
      v.metadata({ examples: [1920] }),
    ),
    timeZoneOffset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-1410), v.maxValue(1410)),
      v.description(
        "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
      ),
      v.metadata({ examples: [300] }),
    ),
  }),
  v.description('Browser data used for 3DS and risk scoring.'),
)

export type BrowserData = v.InferOutput<typeof BrowserDataSchema>

export const HttpHeadersSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('The HTTP headers.'),
  v.metadata({
    examples: [
      {
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Content-Type': 'application/json',
      },
    ],
  }),
)

export type HttpHeaders = v.InferOutput<typeof HttpHeadersSchema>

export const RiskMetadataSchema = v.pipe(
  v.partial(
    v.object({
      accuracyRadius: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Accuracy radius for specified ipAddress (kilometers).'),
        v.metadata({ readOnly: true }),
      ),
      browserData: BrowserDataSchema,
      city: v.pipe(
        v.string(),
        v.description('City for specified ipAddress.'),
        v.metadata({ examples: ['New York'], readOnly: true }),
      ),
      country: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2)),
        v.description('Country ISO Alpha-2 code for specified ipAddress.'),
        v.metadata({ examples: ['US'], readOnly: true }),
      ),
      deviceVelocity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
        ),
        v.metadata({ readOnly: true }),
      ),
      distance: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Distance between IP Address and Billing Address geolocation (kilometers).'),
        v.metadata({ readOnly: true }),
      ),
      fingerprint: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The fingerprint.'),
        v.metadata({ examples: ['pIUt3xbgX3l9g3YDiLbx'] }),
      ),
      hasMismatchedBankCountry: v.pipe(
        v.boolean(),
        v.description('True if the bank country and geo-IP address are not the same.'),
        v.metadata({ readOnly: true }),
      ),
      hasMismatchedBillingAddressCountry: v.pipe(
        v.boolean(),
        v.description('True if the billing address country and geo-IP address are not the same.'),
        v.metadata({ readOnly: true }),
      ),
      hasMismatchedHolderName: v.pipe(
        v.boolean(),
        v.description(
          "True if the customer's name from billing address and from customer's primary address are not the same.",
        ),
        v.metadata({ readOnly: true }),
      ),
      hasMismatchedTimeZone: v.pipe(
        v.boolean(),
        v.description(
          'True if the browser time zone and IP address associated time zone are not the same.',
        ),
        v.metadata({ readOnly: true }),
      ),
      httpHeaders: HttpHeadersSchema,
      ipAddress: v.pipe(
        v.string(),
        v.description("The customer's IP."),
        v.metadata({ examples: ['93.92.91.90'] }),
      ),
      isHosting: v.pipe(
        v.boolean(),
        v.description("True if customer's ip address is related to hosting."),
        v.metadata({ readOnly: true }),
      ),
      isProxy: v.pipe(
        v.boolean(),
        v.description("True if customer's ip address is related to proxy."),
        v.metadata({ readOnly: true }),
      ),
      isTor: v.pipe(
        v.boolean(),
        v.description("True if customer's ip address is related to TOR."),
        v.metadata({ readOnly: true }),
      ),
      isVpn: v.pipe(
        v.boolean(),
        v.description("True if customer's ip address is related to VPN."),
        v.metadata({ readOnly: true }),
      ),
      isp: v.pipe(
        v.string(),
        v.description('Internet Service Provider name, if available.'),
        v.metadata({ readOnly: true }),
      ),
      latitude: v.pipe(
        v.number(),
        v.description('Latitude for specified ipAddress.'),
        v.metadata({ readOnly: true }),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('Longitude for specified ipAddress.'),
        v.metadata({ readOnly: true }),
      ),
      paymentInstrumentVelocity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
        ),
        v.metadata({ readOnly: true }),
      ),
      postalCode: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10)),
        v.description('Postal code for specified ipAddress.'),
        v.metadata({ readOnly: true }),
      ),
      region: v.pipe(
        v.string(),
        v.description('Region for specified ipAddress.'),
        v.metadata({ examples: ['NY'], readOnly: true }),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Risk score computed per all the factors.'),
        v.metadata({ readOnly: true }),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description('Time zone for specified ipAddress.'),
        v.metadata({ examples: ['America/New_York'], readOnly: true }),
      ),
      vpnServiceName: v.pipe(
        v.string(),
        v.description('VPN service name, if available.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Risk metadata used for 3DS and risk scoring.'),
)

export type RiskMetadata = v.InferOutput<typeof RiskMetadataSchema>

export const AlternativePaymentInstrument2Schema = v.partial(
  v.object({
    _embedded: v.pipe(
      v.pipe(v.array(v.union([CustomerEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    _links: v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
      v.description('Links related to the resource.'),
      v.metadata({ readOnly: true }),
    ),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    createdTime: v.pipe(
      ServerTimestampSchema,
      v.description('The payment instrument created time.'),
    ),
    customFields: ResourceCustomFieldsSchema,
    customerId: v.pipe(ResourceIdSchema, v.description("Customer's ID.")),
    id: v.pipe(ResourceIdSchema, v.description('The payment instrument ID.')),
    method: v.pipe(
      AlternativePaymentMethodsSchema,
      v.description('The method of payment instrument.'),
    ),
    riskMetadata: RiskMetadataSchema,
    status: v.pipe(
      v.picklist(['active', 'deactivated']),
      v.description('The payment instrument status.'),
    ),
    updatedTime: v.pipe(
      ServerTimestampSchema,
      v.description('The payment instrument updated time.'),
    ),
  }),
)

export type AlternativePaymentInstrument2 = v.InferOutput<
  typeof AlternativePaymentInstrument2Schema
>

export const CommonPaymentTokenSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Token created time.'))),
  expirationTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Token expiration time.')),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The token identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  isUsed: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether the token was already used.'),
    v.metadata({ readOnly: true }),
  ),
  leadSource: v.optional(v.pipe(LeadSourceSchema, v.metadata({ writeOnly: true }))),
  method: v.string(),
  riskMetadata: v.optional(RiskMetadataSchema),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Token updated time.'))),
  usageTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Token usage time.'))),
})

export type CommonPaymentToken = v.InferOutput<typeof CommonPaymentTokenSchema>

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export type AlternativePaymentToken = v.InferOutput<typeof AlternativePaymentTokenSchema>

export const AmexVPCSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accessCode: v.pipe(v.string(), v.description('Access Code.')),
          merchantId: v.pipe(v.string(), v.description('Merchant ID.')),
          password: v.pipe(
            v.string(),
            v.description('Password (used for refund, void and capture).'),
          ),
          user: v.pipe(v.string(), v.description('User (used for refund, void and capture).')),
        }),
        v.description('AmexVPC credentials object.'),
      ),
      settings: v.pipe(
        v.object({ url: v.pipe(v.string(), v.description('Virtual Payment Client URL.')) }),
        v.description('AmexVPC settings object.'),
      ),
    }),
  ]),
  v.description('AmexVPC config.'),
)

export type AmexVPC = v.InferOutput<typeof AmexVPCSchema>

export const AmountAdjustmentSchema = v.object({
  method: v.picklist(['none', 'partial', 'discount']),
})

export type AmountAdjustment = v.InferOutput<typeof AmountAdjustmentSchema>

export const AmountAdjustmentToleranceSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
  v.description('Tolerance percentage for settled amount.'),
  v.metadata({ examples: [5] }),
)

export type AmountAdjustmentTolerance = v.InferOutput<typeof AmountAdjustmentToleranceSchema>

export const ApcoPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          MerchantID: v.pipe(v.string(), v.description('ApcoPay merchant ID.')),
          MerchantPassword: v.pipe(v.string(), v.description('ApcoPay merchant password.')),
          profileID: v.pipe(v.string(), v.description('ApcoPay profile ID.')),
          secretWord: v.pipe(v.string(), v.description('ApcoPay secret word.')),
        }),
        v.description('ApcoPay credentials object.'),
      ),
      settings: v.optional(
        v.object({
          method: v.pipe(
            v.picklist(['AFTERPAY', 'IDEAL', 'CREDITCLICK', 'BANCONTACT', 'ONLINEUBERWEISEN']),
            v.description("ApcoPay's method."),
          ),
        }),
      ),
    }),
  ]),
  v.description('ApcoPay config.'),
)

export type ApcoPay = v.InferOutput<typeof ApcoPaySchema>

export const DigitalWalletValidationSchema = v.object({
  type: v.pipe(v.literal('Apple Pay'), v.description('Type of the digital wallet to validate.')),
})

export type DigitalWalletValidation = v.InferOutput<typeof DigitalWalletValidationSchema>

export const ApplePayValidationSchema = v.pipe(
  v.intersect([
    DigitalWalletValidationSchema,
    v.object({
      type: v.optional(v.string()),
      validationRequest: v.pipe(
        v.partial(
          v.object({
            displayName: v.pipe(
              v.string(),
              v.description('A name of your store, suitable for display.'),
              v.metadata({ examples: ['My Store'] }),
            ),
            domainName: v.pipe(
              v.string(),
              v.description(
                'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
              ),
              v.metadata({ examples: ['www.example.com'] }),
            ),
            validationURL: v.pipe(
              v.string(),
              v.description('The URL provided by the Apple Pay SDK to perform the validation.'),
            ),
          }),
        ),
        v.description('The validation request.'),
        v.metadata({ writeOnly: true }),
      ),
      validationResponse: v.optional(
        v.pipe(
          v.object({}),
          v.description('The validation response to use by the Apple Pay SDK to proceed.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  ]),
  v.description('Apple Pay session validation.'),
)

export type ApplePayValidation = v.InferOutput<typeof ApplePayValidationSchema>

export const ApprovalUrlLinkSchema = LinkSchema

export type ApprovalUrlLink = v.InferOutput<typeof ApprovalUrlLinkSchema>

export const AsiaPaymentGatewaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantNumber: v.pipe(v.string(), v.description('AsiaPaymentGateway merchant number.')),
          secretKey: v.pipe(v.string(), v.description('AsiaPaymentGateway secret key for hash.')),
        }),
        v.description('AsiaPaymentGateway credentials object.'),
      ),
    }),
  ]),
  v.description('AsiaPaymentGateway config.'),
)

export type AsiaPaymentGateway = v.InferOutput<typeof AsiaPaymentGatewaySchema>

export const AstroPayCardSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          api_key: v.optional(v.pipe(v.string(), v.description('One Touch Astropay API key.'))),
          secret_key: v.pipe(v.string(), v.description('AstroPay Card secret key.')),
          x_login: v.pipe(v.string(), v.description('AstroPay Card login.')),
          x_tran_key: v.pipe(v.string(), v.description('AstroPay Card transaction key.')),
        }),
        v.description('AstroPay Card credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            oneTouchApi: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Use One Touch Astropay API.'),
            ),
          }),
          v.description('AstroPay Card settings object.'),
        ),
      ),
    }),
  ]),
  v.description('AstroPay Card config.'),
)

export type AstroPayCard = v.InferOutput<typeof AstroPayCardSchema>

export const FileDownloadLinkSchema = LinkSchema

export type FileDownloadLink = v.InferOutput<typeof FileDownloadLinkSchema>

export const SignedLinkLinkSchema = LinkSchema

export type SignedLinkLink = v.InferOutput<typeof SignedLinkLinkSchema>

export const PermalinkLinkSchema = LinkSchema

export type PermalinkLink = v.InferOutput<typeof PermalinkLinkSchema>

export const FileSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(
        v.array(
          v.union([
            SelfLinkSchema,
            FileDownloadLinkSchema,
            SignedLinkLinkSchema,
            PermalinkLinkSchema,
          ]),
        ),
        v.minLength(3),
      ),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    createdTime: v.pipe(ServerTimestampSchema, v.description('The upload date/time.')),
    description: v.pipe(v.string(), v.description('The File description.')),
    extension: v.pipe(v.string(), v.description('The File extension.')),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Image height, applicable to images only.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(ResourceIdSchema, v.metadata({ readOnly: true })),
    isPublic: v.pipe(
      v.boolean(),
      v.description(
        'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
      ),
    ),
    mime: v.pipe(
      v.picklist(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg']),
      v.description('The mime type.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(v.string(), v.description('Original File name.')),
    sha1: v.pipe(
      v.string(),
      v.description('Hash sum of the file.'),
      v.metadata({ readOnly: true }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The File size in bytes.'),
      v.metadata({ readOnly: true }),
    ),
    tags: v.pipe(v.array(v.string()), v.description('The tags list.')),
    updatedTime: v.pipe(ServerTimestampSchema, v.description('The latest update date/time.')),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Image width, applicable to images only.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileEmbedSchema = v.pipe(
  v.partial(v.object({ file: FileSchema })),
  v.description('File object.'),
  v.metadata({ readOnly: true }),
)

export type FileEmbed = v.InferOutput<typeof FileEmbedSchema>

export const FileLinkSchema = LinkSchema

export type FileLink = v.InferOutput<typeof FileLinkSchema>

export const AttachmentResourceLinkSchema = LinkSchema

export type AttachmentResourceLink = v.InferOutput<typeof AttachmentResourceLinkSchema>

export const AttachmentSchema = v.object({
  _embedded: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([FileEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.optional(
    v.pipe(
      v.pipe(
        v.array(v.union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema])),
        v.minLength(3),
      ),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Creation date/time.'))),
  description: v.optional(v.pipe(v.string(), v.description('The Attachment description.'))),
  fileId: v.pipe(v.string(), v.description('Linked File object id.')),
  id: v.optional(v.pipe(ResourceIdSchema, v.metadata({ readOnly: true }))),
  name: v.optional(v.pipe(v.string(), v.description('The Original Attachment name.'))),
  relatedId: v.pipe(v.string(), v.description('Linked object Id.')),
  relatedType: v.pipe(
    v.picklist([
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
    ]),
    v.description('Linked object type.'),
  ),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Latest update date/time.'))),
})

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const ThreeDSecureResultSchema = v.pipe(
  v.object({
    authenticated: v.pipe(
      v.picklist(['yes', 'no', 'not applicable', 'attempted']),
      v.description('3D Secure authentication response status.'),
    ),
    enrolled: v.pipe(
      v.picklist(['yes', 'no', 'invalid card/timeout', 'unavailable']),
      v.description('Is the cardholder enrolled in 3D Secure.'),
    ),
    flow: v.optional(
      v.pipe(
        v.picklist(['frictionless', 'challenge']),
        v.description('3D Secure 2 authentication flow.'),
      ),
    ),
    isDowngraded: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If 3D Secure 2 was attempted but downgraded to 3D Secure 1.'),
    ),
    liability: v.picklist(['protected', 'not protected', 'protected (attempt)']),
    version: v.optional(
      v.pipe(v.picklist(['1.0.2', '2.1.0', '2.2.0']), v.description('3D Secure version.')),
    ),
  }),
  v.metadata({ readOnly: true }),
)

export type ThreeDSecureResult = v.InferOutput<typeof ThreeDSecureResultSchema>

export const InstrumentReferenceSchema = v.object({
  method: PaymentMethodSchema,
  paymentInstrumentId: v.optional(
    v.pipe(ResourceIdSchema, v.description('The payment instrument ID.')),
  ),
})

export type InstrumentReference = v.InferOutput<typeof InstrumentReferenceSchema>

export const CommonTransactionSchema = v.partial(
  v.object({
    '3ds': ThreeDSecureResultSchema,
    amount: v.pipe(
      v.number(),
      v.description("The transaction's amount."),
      v.metadata({ readOnly: true }),
    ),
    billingAddress: v.pipe(ContactObjectSchema, v.description('Billing address.')),
    billingDescriptor: v.pipe(
      v.string(),
      v.description(
        'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    childTransactions: v.pipe(
      v.array(ResourceIdSchema),
      v.description('The child transaction IDs.'),
      v.metadata({ readOnly: true }),
    ),
    createdTime: v.pipe(ServerTimestampSchema, v.description('Transaction created time.')),
    currency: v.pipe(CurrencyCodeSchema, v.metadata({ readOnly: true })),
    customFields: ResourceCustomFieldsSchema,
    customerId: v.pipe(ResourceIdSchema, v.description("The сustomer's ID.")),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The payment description.'),
    ),
    gatewayName: v.pipe(
      GatewayNameSchema,
      v.description(
        'Payment Gateway name, available only after the gateway is selected for the transaction.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    has3ds: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    hasAmountAdjustment: v.pipe(
      v.boolean(),
      v.description('True if transaction has amount adjustment.'),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      ResourceIdSchema,
      v.description('The transaction ID.'),
      v.metadata({ readOnly: true }),
    ),
    invoiceIds: v.pipe(
      v.array(ResourceIdSchema),
      v.description('The invoice IDs related to transaction.'),
      v.metadata({ readOnly: true }),
    ),
    isRebill: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    isRetry: v.pipe(
      v.boolean(),
      v.description('True if this transaction is retry.'),
      v.metadata({ readOnly: true }),
    ),
    parentTransactionId: v.pipe(
      ResourceIdSchema,
      v.description("The parent's transaction ID."),
      v.metadata({ readOnly: true }),
    ),
    paymentInstrument: InstrumentReferenceSchema,
    planIds: v.pipe(
      v.array(ResourceIdSchema),
      v.description("The plan IDs related to transaction's order(s)."),
      v.metadata({ readOnly: true }),
    ),
    processedTime: v.pipe(ServerTimestampSchema, v.description('Transaction processed time.')),
    purchaseAmount: v.pipe(
      v.number(),
      v.description(
        'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
      ),
      v.metadata({ readOnly: true }),
    ),
    purchaseCurrency: v.pipe(CurrencyCodeSchema, v.metadata({ readOnly: true })),
    rebillNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The transaction's rebill number."),
      v.metadata({ readOnly: true }),
    ),
    redirectUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
      ),
    ),
    requestAmount: v.pipe(
      v.number(),
      v.description(
        'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
      ),
      v.metadata({ readOnly: true }),
    ),
    requestCurrency: v.pipe(CurrencyCodeSchema, v.metadata({ readOnly: true })),
    requestId: v.pipe(
      v.string(),
      v.description(
        "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
      ),
    ),
    result: v.pipe(
      v.picklist(['abandoned', 'approved', 'canceled', 'declined', 'unknown']),
      v.description('Transaction result.'),
      v.metadata({ readOnly: true }),
    ),
    retryNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position in the sequence of retries.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description('Transaction status.'),
      v.metadata({ readOnly: true }),
    ),
    subscriptionIds: v.pipe(
      v.array(ResourceIdSchema),
      v.description("The orders IDs related to transaction's invoice(s)."),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist([
        '3ds-authentication',
        'authorize',
        'capture',
        'credit',
        'refund',
        'sale',
        'void',
      ]),
      v.description('Transaction type.'),
      v.metadata({ readOnly: true }),
    ),
    updatedTime: v.pipe(ServerTimestampSchema, v.description('Transaction updated time.')),
    websiteId: v.pipe(
      ResourceIdSchema,
      v.description('The website ID.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type CommonTransaction = v.InferOutput<typeof CommonTransactionSchema>

export const GatewayAccountEmbedSchema = v.pipe(
  v.partial(v.object({ gatewayAccount: GatewayAccountSchema })),
  v.description('Gateway Account object.'),
  v.metadata({ readOnly: true }),
)

export type GatewayAccountEmbed = v.InferOutput<typeof GatewayAccountEmbedSchema>

export const WebsiteEmbedSchema = v.pipe(
  v.partial(v.object({ website: v.object({}) })),
  v.description('Website object.'),
  v.metadata({ readOnly: true }),
)

export type WebsiteEmbed = v.InferOutput<typeof WebsiteEmbedSchema>

export const CommonPaymentCardSchema = v.partial(
  v.object({
    bankCountry: v.pipe(
      v.string(),
      v.description('Payment instrument bank country.'),
      v.metadata({ readOnly: true }),
    ),
    bankName: v.pipe(
      v.string(),
      v.description('Payment instrument bank name.'),
      v.metadata({ readOnly: true }),
    ),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    bin: v.pipe(
      v.string(),
      v.description("The card's bin (the PAN's first 6 digits)."),
      v.metadata({ readOnly: true }),
    ),
    brand: v.pipe(PaymentCardBrandSchema, v.metadata({ readOnly: true })),
    createdTime: v.pipe(ServerTimestampSchema, v.description('Payment instrument created time.')),
    customFields: ResourceCustomFieldsSchema,
    customerId: v.pipe(ResourceIdSchema, v.description("The сustomer's ID.")),
    cvv: v.pipe(
      v.string(),
      v.description("Card's cvv (card verification value)."),
      v.metadata({ writeOnly: true }),
    ),
    expMonth: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
    expYear: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(
      ResourceIdSchema,
      v.description('The payment instrument ID.'),
      v.metadata({ readOnly: true }),
    ),
    last4: v.pipe(
      v.string(),
      v.description("The PAN's last 4 digits."),
      v.metadata({ readOnly: true }),
    ),
    method: v.pipe(
      v.literal('payment-card'),
      v.description('The method of payment instrument.'),
      v.metadata({ readOnly: true }),
    ),
    pan: v.pipe(
      v.string(),
      v.description('The card PAN (primary account number).'),
      v.metadata({ writeOnly: true }),
    ),
    riskMetadata: RiskMetadataSchema,
    status: v.pipe(
      v.picklist(['active', 'inactive', 'expired', 'deactivated', 'verification-needed']),
      v.description(
        'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
      ),
    ),
    updatedTime: v.pipe(ServerTimestampSchema, v.description('Payment instrument updated time.')),
  }),
)

export type CommonPaymentCard = v.InferOutput<typeof CommonPaymentCardSchema>

export const AuthTransactionLinkSchema = LinkSchema

export type AuthTransactionLink = v.InferOutput<typeof AuthTransactionLinkSchema>

export const CommonBankAccountSchema = v.object({
  accountNumberType: v.pipe(
    v.optional(v.picklist(['BBAN', 'IBAN']), 'BBAN'),
    v.description(
      "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
    ),
  ),
  accountType: v.optional(
    v.pipe(v.picklist(['checking', 'savings', 'other']), v.description("Bank's account type.")),
  ),
  bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
  bic: v.optional(v.pipe(v.string(), v.description('Bank Identifier Code.'))),
  billingAddress: v.optional(v.pipe(ContactObjectSchema, v.description('The billing address.'))),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Bank account created time.')),
  ),
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.optional(v.pipe(ResourceIdSchema, v.description("The customer's ID."))),
  fingerprint: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A unique value to identify the bank account. It contains alphanumeric values.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The payment instrument ID.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  last4: v.optional(
    v.pipe(
      v.string(),
      v.description('The last 4 digits of the bank account.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  method: v.optional(
    v.pipe(
      v.literal('ach'),
      v.description('The method of payment instrument.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  riskMetadata: v.optional(RiskMetadataSchema),
  routingNumber: v.optional(v.pipe(v.string(), v.description("Bank's routing number."))),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'deactivated']),
      v.description('Bank account status.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Bank account updated time.')),
  ),
})

export type CommonBankAccount = v.InferOutput<typeof CommonBankAccountSchema>

export const BankAccountSchema = v.intersect([
  CommonBankAccountSchema,
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.pipe(v.array(v.union([CustomerEmbedSchema])), v.minLength(1)),
        v.description(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
        v.metadata({ readOnly: true }),
      ),
      _links: v.pipe(
        v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const BankAccountEmbedSchema = v.pipe(
  v.partial(v.object({ bankAccount: BankAccountSchema })),
  v.description('Bank Account object.'),
  v.metadata({ readOnly: true }),
)

export type BankAccountEmbed = v.InferOutput<typeof BankAccountEmbedSchema>

export const InvoiceDiscountSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description('Total amount that was discounted by this Coupon.')),
      couponId: v.pipe(ResourceIdSchema, v.description("Coupon's ID.")),
      description: v.pipe(v.string(), v.description('Discount description.')),
      redemptionId: v.pipe(ResourceIdSchema, v.description('Redemption ID.')),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type InvoiceDiscount = v.InferOutput<typeof InvoiceDiscountSchema>

export const CommonProductSchema = v.pipe(
  v.object({
    createdTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description('The product created time.')),
    ),
    customFields: v.optional(ResourceCustomFieldsSchema),
    description: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(512)), v.description('The product description.')),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description('The product ID.'),
        v.metadata({ examples: ['membership'], readOnly: true }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The product name.'),
      v.metadata({ examples: ['Premium membership'] }),
    ),
    options: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
        ),
      ),
    ),
    requiresShipping: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If the product requires shipping, shipping calculations will be applied.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    unitLabel: v.pipe(
      v.optional(v.pipe(v.string(), v.maxCodePoints(50)), 'unit'),
      v.description('The unit label, such as per `seat` or per `unit`.'),
      v.metadata({ examples: ['seat'] }),
    ),
    updatedTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description('The product updated time.')),
    ),
  }),
  v.description(
    'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
  ),
)

export type CommonProduct = v.InferOutput<typeof CommonProductSchema>

export const ProductSchema = v.intersect([
  CommonProductSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      accountingCode: v.pipe(
        v.string(),
        v.description('The product accounting code.'),
        v.metadata({ examples: ['4010'] }),
      ),
      taxCategoryId: v.pipe(
        v.picklist(['00000', '99999', '20010', '40030', '51020', '51010', '31000', '30070']),
        v.description("The product's tax category identifier string."),
      ),
    }),
  ),
])

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductEmbedSchema = v.pipe(
  v.partial(v.object({ product: ProductSchema })),
  v.description('Product object.'),
  v.metadata({ readOnly: true }),
)

export type ProductEmbed = v.InferOutput<typeof ProductEmbedSchema>

export const PlanPriceFormulaSchema = v.object({
  formula: v.pipe(
    v.picklist(['fixed-fee', 'flat-rate', 'stairstep', 'tiered', 'volume']),
    v.description(
      'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
    ),
  ),
})

export type PlanPriceFormula = v.InferOutput<typeof PlanPriceFormulaSchema>

export const PlanPeriodSchema = v.object({
  length: v.pipe(v.pipe(v.number(), v.integer()), v.description('The length of time.')),
  unit: v.pipe(v.picklist(['day', 'week', 'month', 'year']), v.description('The unit of time.')),
})

export type PlanPeriod = v.InferOutput<typeof PlanPeriodSchema>

export const PlanBillingTimingSchema = v.pipe(
  v.optional(v.picklist(['prepaid', 'postpaid']), 'prepaid'),
  v.description(
    'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
  ),
)

export type PlanBillingTiming = v.InferOutput<typeof PlanBillingTimingSchema>

export const CommonPlanSchema = v.object({
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Plan created time.'))),
  currency: CurrencyCodeSchema,
  currencySign: v.optional(
    v.pipe(v.string(), v.description('Currency sign.'), v.metadata({ readOnly: true })),
  ),
  customFields: v.optional(ResourceCustomFieldsSchema),
  id: v.optional(
    v.pipe(ResourceIdSchema, v.description('The plan ID.'), v.metadata({ readOnly: true })),
  ),
  isTrialOnly: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether a plan has a trial without recurring instructions.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.string(), v.description('The plan name, displayed on invoices and receipts.')),
  pricing: PlanPriceFormulaSchema,
  productId: v.pipe(ResourceIdSchema, v.description('The related product ID.')),
  productOptions: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Name-value pairs to specify the product options.'),
      v.metadata({ examples: [{ color: 'red', size: 'xxl' }] }),
    ),
  ),
  recurringInterval: v.optional(
    v.pipe(
      v.intersect([
        PlanPeriodSchema,
        v.partial(
          v.object({
            billingTiming: PlanBillingTimingSchema,
            limit: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
              ),
            ),
          }),
        ),
      ]),
      v.description('The service interval. For a one-time item, use `null`.'),
    ),
  ),
  revision: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  setup: v.optional(
    v.pipe(
      v.object({
        price: v.pipe(
          v.number(),
          v.description('The price of a setup - 0 is a valid value (for free).'),
        ),
      }),
      v.description('The setup. Set `null` if no setup.'),
    ),
  ),
  trial: v.optional(
    v.pipe(
      v.object({
        period: PlanPeriodSchema,
        price: v.pipe(
          v.number(),
          v.description('The price of the trial. For a free trial, use `0`.'),
        ),
      }),
      v.description('The trial. Set `null` if no trial.'),
    ),
  ),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Plan updated time.'))),
})

export type CommonPlan = v.InferOutput<typeof CommonPlanSchema>

export const TimeUnitSchema = v.picklist(['second', 'minute', 'hour', 'day', 'month', 'year'])

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const TimePluralUnitSchema = v.picklist([
  'seconds',
  'minutes',
  'hours',
  'days',
  'months',
  'years',
])

export type TimePluralUnit = v.InferOutput<typeof TimePluralUnitSchema>

export const DueTimeShiftInstructionSchema = v.pipe(
  v.optional(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The number of the units.'),
      ),
      unit: v.union([TimeUnitSchema, TimePluralUnitSchema]),
    }),
    { duration: 1, unit: 'hour' },
  ),
  v.description(
    'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
  ),
)

export type DueTimeShiftInstruction = v.InferOutput<typeof DueTimeShiftInstructionSchema>

export const IssueTimeShiftInstructionSchema = v.pipe(
  v.object({
    chronology: v.pipe(
      v.literal('before'),
      v.description('The chronology of the billing time relatively to the service period start.'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The number of the units.'),
    ),
    unit: v.union([TimeUnitSchema, TimePluralUnitSchema]),
  }),
  v.description(
    'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
  ),
)

export type IssueTimeShiftInstruction = v.InferOutput<typeof IssueTimeShiftInstructionSchema>

export const InvoiceTimeShiftSchema = v.pipe(
  v.partial(
    v.object({
      dueTimeShift: DueTimeShiftInstructionSchema,
      issueTimeShift: IssueTimeShiftInstructionSchema,
    }),
  ),
  v.description(
    'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
  ),
)

export type InvoiceTimeShift = v.InferOutput<typeof InvoiceTimeShiftSchema>

export const PlanSchema = v.intersect([
  CommonPlanSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      invoiceTimeShift: v.pipe(
        InvoiceTimeShiftSchema,
        v.description('You can shift issue time and due time of invoices for this plan.'),
      ),
    }),
  ),
])

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanEmbedSchema = v.pipe(
  v.partial(v.object({ plan: PlanSchema })),
  v.description('Plan object.'),
  v.metadata({ readOnly: true }),
)

export type PlanEmbed = v.InferOutput<typeof PlanEmbedSchema>

export const ProductLinkSchema = LinkSchema

export type ProductLink = v.InferOutput<typeof ProductLinkSchema>

export const InvoiceItemSchema = v.object({
  _embedded: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([ProductEmbedSchema, PlanEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, ProductLinkSchema])), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Invoice item created time.')),
  ),
  description: v.optional(v.pipe(v.string(), v.description("Invoice item's description."))),
  discountAmount: v.optional(
    v.pipe(
      v.number(),
      v.description('Invoice item discount amount.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The website identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  periodEndTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('End time.'),
    ),
  ),
  periodNumber: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Invoice item subscription order period number.'),
    ),
  ),
  periodStartTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start time.'),
    ),
  ),
  price: v.optional(
    v.pipe(
      v.number(),
      v.description("Invoice item's total price."),
      v.metadata({ readOnly: true }),
    ),
  ),
  productId: v.optional(v.pipe(ResourceIdSchema, v.description("The product's ID."))),
  quantity: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description("Invoice item's quantity.")),
  ),
  type: v.pipe(v.picklist(['debit', 'credit']), v.description("Invoice item's type.")),
  unitPrice: v.pipe(v.number(), v.description("Invoice item's price.")),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Invoice item updated time.')),
  ),
})

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const InvoiceShippingSchema = v.pipe(
  v.object({
    calculator: v.pipe(v.picklist(['manual', 'rebilly']), v.description('Shipping calculator.')),
  }),
  v.description('Invoice shipping.'),
)

export type InvoiceShipping = v.InferOutput<typeof InvoiceShippingSchema>

export const InvoiceTaxSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('A sum of all invoice taxes.')),
    ),
    calculator: v.pipe(v.picklist(['manual', 'rebilly-taxjar']), v.description('Tax calculator.')),
  }),
  v.description('Invoice taxes.'),
)

export type InvoiceTax = v.InferOutput<typeof InvoiceTaxSchema>

export const CommonInvoiceSchema = v.object({
  abandonedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Invoice abandoned time.')),
  ),
  amount: v.optional(
    v.pipe(v.number(), v.description("The invoice's amount."), v.metadata({ readOnly: true })),
  ),
  amountDue: v.optional(
    v.pipe(v.number(), v.description("The invoice's due amount."), v.metadata({ readOnly: true })),
  ),
  autopayRetryNumber: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    v.description('Invoice autopay retry number.'),
    v.metadata({ readOnly: true }),
  ),
  autopayScheduledTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invoice autopay scheduled time.'),
    ),
  ),
  billingAddress: v.optional(
    v.pipe(ContactObjectSchema, v.description("Invoice's billing address.")),
  ),
  collectionPeriod: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Collection period - difference between paidTime and issuedTime in days.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice created time.'))),
  currency: CurrencyCodeSchema,
  delinquentCollectionPeriod: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Delinquent collection period - difference between paidTime and dueTime in days.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  deliveryAddress: v.optional(
    v.pipe(ContactObjectSchema, v.description("Invoice's delivery address.")),
  ),
  discountAmount: v.optional(
    v.pipe(
      v.number(),
      v.description("The invoice's discounts amount."),
      v.metadata({ readOnly: true }),
    ),
  ),
  discounts: v.optional(
    v.pipe(
      v.array(InvoiceDiscountSchema),
      v.description('Discounts applied.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  dueTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice due time.'))),
  id: v.optional(
    v.pipe(ResourceIdSchema, v.description('The invoice ID.'), v.metadata({ readOnly: true })),
  ),
  invoiceNumber: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'An auto-incrementing number based on the sequence of invoices for any particular customer.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  issuedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice issued time.'))),
  items: v.optional(
    v.pipe(
      v.array(InvoiceItemSchema),
      v.description('Invoice items array.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  notes: v.optional(
    v.pipe(
      v.string(),
      v.description('Notes for the customer which will be displayed on the invoice.'),
    ),
  ),
  paidTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice paid time.'))),
  paymentFormUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  poNumber: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Purchase order number which will be displayed on the invoice.'),
      v.metadata({ examples: ['PO123456'] }),
    ),
  ),
  shipping: v.optional(InvoiceShippingSchema),
  status: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Invoice status.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  subscriptionId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description("The related order's ID if available, otherwise null."),
      v.metadata({ readOnly: true }),
    ),
  ),
  subtotalAmount: v.optional(
    v.pipe(
      v.number(),
      v.description("The invoice's subtotal amount."),
      v.metadata({ readOnly: true }),
    ),
  ),
  tax: v.optional(InvoiceTaxSchema),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice updated time.'))),
  voidedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Invoice voided time.'))),
  websiteId: v.pipe(ResourceIdSchema, v.description('The website ID.')),
})

export type CommonInvoice = v.InferOutput<typeof CommonInvoiceSchema>

export const OrganizationQuestionnaireSchema = v.partial(
  v.object({
    integrationType: v.pipe(
      v.string(),
      v.description('What kind of integration organization looks for.'),
    ),
    launchTiming: v.pipe(v.string(), v.description('Desired time to go live.')),
    monthlyTransactions: v.pipe(
      v.string(),
      v.description('The amount of monthly processed transaction.'),
    ),
    products: v.pipe(
      v.array(v.string()),
      v.description('The list of products organization is interested in.'),
    ),
    role: v.pipe(v.string(), v.description('The role of the owner.')),
  }),
)

export type OrganizationQuestionnaire = v.InferOutput<typeof OrganizationQuestionnaireSchema>

export const OrganizationSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The organization street address.'),
    ),
  ),
  address2: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The organization street address.'),
    ),
  ),
  city: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(45)), v.description('The organization city.')),
  ),
  country: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
    v.description('The organization country ISO Alpha-2 code.'),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The organization created time.')),
  ),
  emails: v.optional(ContactEmailsSchema),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The organization identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  invoiceTimeZone: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
      ),
    ),
  ),
  isPrimary: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
      ),
    ),
  ),
  name: v.pipe(v.pipe(v.string(), v.maxCodePoints(60)), v.description('The organization name.')),
  phoneNumbers: v.optional(ContactPhoneNumbersSchema),
  postalCode: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.description('The organization postal code.')),
  ),
  questionnaire: v.optional(OrganizationQuestionnaireSchema),
  region: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(45)),
      v.description('The organization region (state).'),
    ),
  ),
  taxDescriptor: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description("The organization's tax label. This will be displayed on the invoice."),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The organization updated time.')),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationEmbedSchema = v.pipe(
  v.partial(v.object({ organization: OrganizationSchema })),
  v.description('Organization object.'),
  v.metadata({ readOnly: true }),
)

export type OrganizationEmbed = v.InferOutput<typeof OrganizationEmbedSchema>

export const OrganizationLinkSchema = LinkSchema

export type OrganizationLink = v.InferOutput<typeof OrganizationLinkSchema>

export const TransactionAllocationsLinkSchema = LinkSchema

export type TransactionAllocationsLink = v.InferOutput<typeof TransactionAllocationsLinkSchema>

export const RecalculateInvoiceLinkSchema = LinkSchema

export type RecalculateInvoiceLink = v.InferOutput<typeof RecalculateInvoiceLinkSchema>

export const SubscriptionLinkSchema = LinkSchema

export type SubscriptionLink = v.InferOutput<typeof SubscriptionLinkSchema>

export const InvoiceRetryScheduleInstructionSchema = v.pipe(
  v.object({
    method: v.picklist([
      'intelligent',
      'immediately',
      'date-interval',
      'day-of-month',
      'day-of-week',
    ]),
  }),
  v.description('The calculation instruction of scheduled time.'),
)

export type InvoiceRetryScheduleInstruction = v.InferOutput<
  typeof InvoiceRetryScheduleInstructionSchema
>

export const GatewayAccountLinkSchema = LinkSchema

export type GatewayAccountLink = v.InferOutput<typeof GatewayAccountLinkSchema>

export const PaymentCardLinkSchema = LinkSchema

export type PaymentCardLink = v.InferOutput<typeof PaymentCardLinkSchema>

export const ParentTransactionLinkSchema = LinkSchema

export type ParentTransactionLink = v.InferOutput<typeof ParentTransactionLinkSchema>

export const RetriedTransactionLinkSchema = LinkSchema

export type RetriedTransactionLink = v.InferOutput<typeof RetriedTransactionLinkSchema>

export const RefundUrlLinkSchema = LinkSchema

export type RefundUrlLink = v.InferOutput<typeof RefundUrlLinkSchema>

export const TransactionUpdateUrlLinkSchema = LinkSchema

export type TransactionUpdateUrlLink = v.InferOutput<typeof TransactionUpdateUrlLinkSchema>

export const DisputeLinkSchema = LinkSchema

export type DisputeLink = v.InferOutput<typeof DisputeLinkSchema>

export const InvoicesLinkSchema = LinkSchema

export type InvoicesLink = v.InferOutput<typeof InvoicesLinkSchema>

export const QueryUrlLinkSchema = LinkSchema

export type QueryUrlLink = v.InferOutput<typeof QueryUrlLinkSchema>

export const LanguageIsoCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z]{2}/)),
  v.description('Language (two letter ISO 639-1 code).'),
  v.metadata({ examples: ['US'] }),
)

export type LanguageIsoCode = v.InferOutput<typeof LanguageIsoCodeSchema>

export const MoneyAmountSchema = v.pipe(v.number(), v.metadata({ examples: [10] }))

export type MoneyAmount = v.InferOutput<typeof MoneyAmountSchema>

export const MoneySchema = v.object({ amount: MoneyAmountSchema, currency: CurrencyCodeSchema })

export type Money = v.InferOutput<typeof MoneySchema>

export const PurchaseBumpStatusSchema = v.pipe(
  v.picklist(['presented', 'rejected', 'selected', 'unknown']),
  v.description('Bump offer status.'),
)

export type PurchaseBumpStatus = v.InferOutput<typeof PurchaseBumpStatusSchema>

export const PurchaseBumpOfferSchema = v.object({
  bumpAmount: v.pipe(MoneyAmountSchema, v.description('Bump amount.')),
  bumpAmountInUsd: v.optional(
    v.pipe(MoneyAmountSchema, v.description('Bump amount in USD.'), v.metadata({ readOnly: true })),
  ),
  customFields: v.optional(ResourceCustomFieldsSchema),
  offerId: v.pipe(v.string(), v.description('Offer ID.')),
  offerType: v.pipe(v.string(), v.description('Offer Type.'), v.metadata({ examples: ['bonus'] })),
})

export type PurchaseBumpOffer = v.InferOutput<typeof PurchaseBumpOfferSchema>

export const PurchaseBumpOfferListSchema = v.pipe(v.array(PurchaseBumpOfferSchema), v.minLength(1))

export type PurchaseBumpOfferList = v.InferOutput<typeof PurchaseBumpOfferListSchema>

export const PurchaseBumpSplitVersionNameSchema = v.pipe(
  v.string(),
  v.description('The name of bump offer version, useful to make split tests.'),
)

export type PurchaseBumpSplitVersionName = v.InferOutput<typeof PurchaseBumpSplitVersionNameSchema>

export const TransactionNotificationUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description(
    "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
  ),
)

export type TransactionNotificationUrl = v.InferOutput<typeof TransactionNotificationUrlSchema>

export const CommonScheduleInstructionSchema = v.pipe(
  v.object({
    method: v.picklist([
      'auto',
      'intelligent',
      'immediately',
      'date-interval',
      'day-of-month',
      'day-of-week',
    ]),
  }),
  v.description('The calculation instruction of scheduled time.'),
)

export type CommonScheduleInstruction = v.InferOutput<typeof CommonScheduleInstructionSchema>

export const PaymentRetrySchema = v.object({
  afterAttemptPolicy: v.pipe(
    v.picklist(['none', 'change-subscription-renewal-time']),
    v.description('The policy on the attempt finishes.'),
  ),
  afterRetryEndPolicy: v.pipe(
    v.picklist(['none', 'cancel-subscription']),
    v.description('The policy on the retry ends.'),
  ),
  attempts: v.pipe(
    v.array(
      v.object({
        paymentInstruction: AmountAdjustmentSchema,
        scheduleInstruction: CommonScheduleInstructionSchema,
      }),
    ),
    v.minLength(1),
  ),
})

export type PaymentRetry = v.InferOutput<typeof PaymentRetrySchema>

type AuthTransactionEmbedType = {
  authTransaction?: v.InferOutput<typeof TransactionSchema> | undefined
}

export const AuthTransactionEmbedSchema: v.GenericSchema<AuthTransactionEmbedType> = v.pipe(
  v.partial(v.object({ authTransaction: v.lazy(() => TransactionSchema) })),
  v.description('Auth Transaction object.'),
  v.metadata({ readOnly: true }),
)

export type AuthTransactionEmbed = v.InferOutput<typeof AuthTransactionEmbedSchema>

type TransactionType = v.InferOutput<typeof CommonTransactionSchema> & {
  _embedded?:
    | (
        | v.InferOutput<typeof ParentTransactionEmbedSchema>
        | v.InferOutput<typeof RetriedTransactionEmbedSchema>
        | v.InferOutput<typeof GatewayAccountEmbedSchema>
        | v.InferOutput<typeof CustomerEmbedSchema>
        | v.InferOutput<typeof LeadSourceEmbedSchema>
        | v.InferOutput<typeof WebsiteEmbedSchema>
        | v.InferOutput<typeof PaymentCardEmbedSchema>
        | v.InferOutput<typeof BankAccountEmbedSchema>
        | v.InferOutput<typeof InvoicesEmbedSchema>
      )[]
    | undefined
  _links?:
    | (
        | v.InferOutput<typeof SelfLinkSchema>
        | v.InferOutput<typeof WebsiteLinkSchema>
        | v.InferOutput<typeof CustomerLinkSchema>
        | v.InferOutput<typeof GatewayAccountLinkSchema>
        | v.InferOutput<typeof PaymentCardLinkSchema>
        | v.InferOutput<typeof ParentTransactionLinkSchema>
        | v.InferOutput<typeof RetriedTransactionLinkSchema>
        | v.InferOutput<typeof LeadSourceLinkSchema>
        | v.InferOutput<typeof ApprovalUrlLinkSchema>
        | v.InferOutput<typeof RefundUrlLinkSchema>
        | v.InferOutput<typeof TransactionUpdateUrlLinkSchema>
        | v.InferOutput<typeof DisputeLinkSchema>
        | v.InferOutput<typeof InvoicesLinkSchema>
        | v.InferOutput<typeof QueryUrlLinkSchema>
      )[]
    | undefined
  acquirerName?: v.InferOutput<typeof AcquirerNameSchema> | undefined
  arn?: string | undefined
  bin?: string | undefined
  bumpOffer?:
    | {
        language?: v.InferOutput<typeof LanguageIsoCodeSchema> | undefined
        order?: v.InferOutput<typeof MoneySchema> | undefined
        outcome?: v.InferOutput<typeof PurchaseBumpStatusSchema> | undefined
        presentedOffers?: v.InferOutput<typeof PurchaseBumpOfferListSchema> | undefined
        selectedOffer?: v.InferOutput<typeof PurchaseBumpOfferSchema> | undefined
        version?: v.InferOutput<typeof PurchaseBumpSplitVersionNameSchema> | undefined
      }
    | undefined
  dcc?:
    | {
        base?: v.InferOutput<typeof MoneySchema> | undefined
        outcome?: 'rejected' | 'selected' | 'unknown' | undefined
        quote?: v.InferOutput<typeof MoneySchema> | undefined
        usdMarkup?: v.InferOutput<typeof MoneyAmountSchema> | undefined
      }
    | undefined
  discrepancyTime?: (string | null) | undefined
  disputeStatus?:
    | 'response-needed'
    | 'under-review'
    | 'forfeited'
    | 'won'
    | 'lost'
    | 'unknown'
    | undefined
  disputeTime?: (string | null) | undefined
  gateway?:
    | {
        avsResponse?:
          | {
              code?: string | undefined
              message?: string | undefined
              originalCode?: string | undefined
              originalMessage?: string | undefined
            }
          | undefined
        cvvResponse?:
          | {
              code?: string | undefined
              message?: string | undefined
              originalCode?: string | undefined
              originalMessage?: string | undefined
            }
          | undefined
        response?:
          | {
              code?: string | undefined
              message?: string | undefined
              originalCode?: string | undefined
              originalMessage?: string | undefined
              type?: string | undefined
            }
          | undefined
      }
    | undefined
  gatewayAccountId?: v.InferOutput<typeof ResourceIdSchema> | undefined
  gatewayTransactionId?: v.InferOutput<typeof ResourceIdSchema> | undefined
  hadDiscrepancy?: boolean | undefined
  hasBumpOffer?: boolean | undefined
  hasDcc?: boolean | undefined
  isDisputed?: boolean | undefined
  isMerchantInitiated?: boolean | undefined
  isProcessedOutside?: boolean | undefined
  isReconciled?: boolean | undefined
  method?: v.InferOutput<typeof PaymentMethodSchema> | undefined
  notificationUrl?: v.InferOutput<typeof TransactionNotificationUrlSchema> | undefined
  orderId?: string | undefined
  paymentInstrument?: v.InferOutput<typeof PaymentInstrumentSchema> | undefined
  referenceData?: ({ [key: string]: string } | null) | undefined
  reportAmount?: number | undefined
  reportCurrency?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  retriedTransactionId?: v.InferOutput<typeof ResourceIdSchema> | undefined
  retriesResult?: 'approved' | 'canceled' | 'declined' | 'scheduled' | undefined
  retryInstruction?: v.InferOutput<typeof PaymentRetrySchema> | undefined
  revision?: number | undefined
  riskMetadata?: v.InferOutput<typeof RiskMetadataSchema> | undefined
  riskScore?: number | undefined
  scheduledTime?: string | undefined
  settlementTime?: (string | null) | undefined
  velocity?: number | undefined
}

export const TransactionSchema: v.GenericSchema<TransactionType> = v.intersect([
  CommonTransactionSchema,
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.pipe(
          v.array(
            v.union([
              v.lazy(() => ParentTransactionEmbedSchema),
              v.lazy(() => RetriedTransactionEmbedSchema),
              GatewayAccountEmbedSchema,
              CustomerEmbedSchema,
              LeadSourceEmbedSchema,
              WebsiteEmbedSchema,
              v.lazy(() => PaymentCardEmbedSchema),
              BankAccountEmbedSchema,
              v.lazy(() => InvoicesEmbedSchema),
            ]),
          ),
          v.minLength(1),
        ),
        v.description(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
        v.metadata({ readOnly: true }),
      ),
      _links: v.pipe(
        v.pipe(
          v.array(
            v.union([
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
          ),
          v.minLength(1),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      acquirerName: v.pipe(
        AcquirerNameSchema,
        v.description('Acquirer name, available only when transaction use gateway, else null.'),
        v.metadata({ readOnly: true }),
      ),
      arn: v.pipe(
        v.string(),
        v.description('The acquirer reference number.'),
        v.metadata({ examples: ['74836950144358910018150'], readOnly: true }),
      ),
      bin: v.pipe(v.string(), v.description('Payment Card BIN.'), v.metadata({ readOnly: true })),
      bumpOffer: v.pipe(
        v.partial(
          v.object({
            language: v.pipe(
              LanguageIsoCodeSchema,
              v.description(
                'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
              ),
            ),
            order: v.pipe(MoneySchema, v.description('Initial amount and currency.')),
            outcome: PurchaseBumpStatusSchema,
            presentedOffers: v.pipe(
              PurchaseBumpOfferListSchema,
              v.description('Offers presented to a customer.'),
            ),
            selectedOffer: v.pipe(
              PurchaseBumpOfferSchema,
              v.description(
                'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
              ),
            ),
            version: v.pipe(
              PurchaseBumpSplitVersionNameSchema,
              v.description(
                'The name of the version that was picked (useful for measuring split tests).',
              ),
            ),
          }),
        ),
        v.description('Bump offer information. Null if hasBumpOffer is false.'),
        v.metadata({ readOnly: true }),
      ),
      dcc: v.pipe(
        v.partial(
          v.object({
            base: v.pipe(
              MoneySchema,
              v.description('Initial amount and currency to convert from.'),
            ),
            outcome: v.pipe(
              v.picklist(['rejected', 'selected', 'unknown']),
              v.description('Dynamic Currency Conversion outcome.'),
            ),
            quote: v.pipe(
              MoneySchema,
              v.description('Suggested amount and currency to convert to.'),
            ),
            usdMarkup: v.pipe(
              MoneyAmountSchema,
              v.description('The amount of markup translated to USD.'),
            ),
          }),
        ),
        v.description('Dynamic Currency Conversion detailed information. Null if hasDcc is false.'),
        v.metadata({ readOnly: true }),
      ),
      discrepancyTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time of the most recent discrepancy on the transaction.'),
        v.metadata({ readOnly: true }),
      ),
      disputeStatus: v.pipe(
        v.nullable(
          v.picklist(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown']),
        ),
        v.description("The dispute's status, else null."),
        v.metadata({ readOnly: true }),
      ),
      disputeTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Time the dispute was created, else null.'),
        v.metadata({ readOnly: true }),
      ),
      gateway: v.pipe(
        v.partial(
          v.object({
            avsResponse: v.pipe(
              v.partial(
                v.object({
                  code: v.pipe(v.string(), v.description('The response code.')),
                  message: v.pipe(v.string(), v.description('The response message.')),
                  originalCode: v.pipe(v.string(), v.description('The raw response code.')),
                  originalMessage: v.pipe(v.string(), v.description('The raw response message.')),
                }),
              ),
              v.description("The AVS gateway's response."),
            ),
            cvvResponse: v.pipe(
              v.partial(
                v.object({
                  code: v.pipe(v.string(), v.description('The response code.')),
                  message: v.pipe(v.string(), v.description('The response message.')),
                  originalCode: v.pipe(v.string(), v.description('The raw response code.')),
                  originalMessage: v.pipe(v.string(), v.description('The raw response message.')),
                }),
              ),
              v.description("The CVV gateway's response."),
            ),
            response: v.pipe(
              v.partial(
                v.object({
                  code: v.pipe(v.string(), v.description("The gateway's response code.")),
                  message: v.pipe(v.string(), v.description("The gateway's response message.")),
                  originalCode: v.pipe(
                    v.string(),
                    v.description("The raw, unmapped gateway's response code."),
                  ),
                  originalMessage: v.pipe(
                    v.string(),
                    v.description("The raw, unmapped gateway's response message."),
                  ),
                  type: v.pipe(v.string(), v.description("The gateway's response type.")),
                }),
              ),
              v.description("The gateway's response."),
            ),
          }),
        ),
        v.description('The related gateway information.'),
        v.metadata({ readOnly: true }),
      ),
      gatewayAccountId: v.pipe(
        ResourceIdSchema,
        v.description("The transaction's Gateway Account ID."),
        v.metadata({ readOnly: true }),
      ),
      gatewayTransactionId: v.pipe(
        ResourceIdSchema,
        v.description("The gateway's transaction ID."),
        v.metadata({ readOnly: true }),
      ),
      hadDiscrepancy: v.pipe(
        v.boolean(),
        v.description(
          'True if the transaction has been updated due to a discrepancy with its. source of truth.',
        ),
        v.metadata({ readOnly: true }),
      ),
      hasBumpOffer: v.pipe(
        v.boolean(),
        v.description('True if transaction has a Bump offer.'),
        v.metadata({ readOnly: true }),
      ),
      hasDcc: v.pipe(
        v.boolean(),
        v.description('True if transaction has Dynamic Currency Conversion applied.'),
        v.metadata({ readOnly: true }),
      ),
      isDisputed: v.pipe(
        v.boolean(),
        v.description('True if transaction is disputed.'),
        v.metadata({ readOnly: true }),
      ),
      isMerchantInitiated: v.pipe(
        v.boolean(),
        v.description('True if the transaction was initiated by the merchant.'),
      ),
      isProcessedOutside: v.pipe(
        v.boolean(),
        v.description('True if the transaction was processed outside of Rebilly.'),
      ),
      isReconciled: v.pipe(
        v.boolean(),
        v.description('True if the transaction has been verified with gateway batch data.'),
        v.metadata({ readOnly: true }),
      ),
      method: v.pipe(
        PaymentMethodSchema,
        v.description('Payment Method. Use `paymentInstrument.method` instead.'),
        v.metadata({ deprecated: true }),
      ),
      notificationUrl: TransactionNotificationUrlSchema,
      orderId: v.pipe(
        v.string(),
        v.description(
          "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
        ),
        v.metadata({ deprecated: true }),
      ),
      paymentInstrument: PaymentInstrumentSchema,
      referenceData: v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Transaction reference data.'),
        v.metadata({ examples: [{ gatewayTransactionId: 'GAT123' }], readOnly: true }),
      ),
      reportAmount: v.pipe(
        v.number(),
        v.description(
          'Transaction amount converted to organization&nbsp;selected report currency.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reportCurrency: v.pipe(CurrencyCodeSchema, v.metadata({ readOnly: true })),
      retriedTransactionId: v.pipe(
        ResourceIdSchema,
        v.description('The retried transaction ID.'),
        v.metadata({ readOnly: true }),
      ),
      retriesResult: v.pipe(
        v.picklist(['approved', 'canceled', 'declined', 'scheduled']),
        v.description('Retries sequence result.'),
        v.metadata({ readOnly: true }),
      ),
      retryInstruction: PaymentRetrySchema,
      revision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      riskMetadata: v.pipe(RiskMetadataSchema, v.description('Risk metadata.')),
      riskScore: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The transaction's risk score."),
        v.metadata({ readOnly: true }),
      ),
      scheduledTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the transaction is scheduled for collection.'),
      ),
      settlementTime: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The time that the transaction was settled by the banking instuition.'),
        v.metadata({ readOnly: true }),
      ),
      velocity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of transactions by the same customer in the past 24 hours.'),
      ),
    }),
  ),
])

export type Transaction = v.InferOutput<typeof TransactionSchema>

type ParentTransactionEmbedType = {
  parentTransaction?: v.InferOutput<typeof TransactionSchema> | undefined
}

export const ParentTransactionEmbedSchema: v.GenericSchema<ParentTransactionEmbedType> = v.pipe(
  v.partial(v.object({ parentTransaction: v.lazy(() => TransactionSchema) })),
  v.description('Retried Transaction object.'),
  v.metadata({ readOnly: true }),
)

export type ParentTransactionEmbed = v.InferOutput<typeof ParentTransactionEmbedSchema>

type RetriedTransactionEmbedType = {
  retriedTransaction?: v.InferOutput<typeof TransactionSchema> | undefined
}

export const RetriedTransactionEmbedSchema: v.GenericSchema<RetriedTransactionEmbedType> = v.pipe(
  v.partial(v.object({ retriedTransaction: v.lazy(() => TransactionSchema) })),
  v.description('Parent Transaction object.'),
  v.metadata({ readOnly: true }),
)

export type RetriedTransactionEmbed = v.InferOutput<typeof RetriedTransactionEmbedSchema>

type PaymentCardEmbedType = { paymentCard?: v.InferOutput<typeof PaymentCardSchema> | undefined }

export const PaymentCardEmbedSchema: v.GenericSchema<PaymentCardEmbedType> = v.pipe(
  v.partial(v.object({ paymentCard: v.lazy(() => PaymentCardSchema) })),
  v.description('Payment Card object.'),
  v.metadata({ readOnly: true }),
)

export type PaymentCardEmbed = v.InferOutput<typeof PaymentCardEmbedSchema>

type PaymentCardType = v.InferOutput<typeof CommonPaymentCardSchema> & {
  _embedded?:
    | (
        | v.InferOutput<typeof AuthTransactionEmbedSchema>
        | v.InferOutput<typeof CustomerEmbedSchema>
      )[]
    | undefined
  _links?:
    | (
        | v.InferOutput<typeof SelfLinkSchema>
        | v.InferOutput<typeof CustomerLinkSchema>
        | v.InferOutput<typeof AuthTransactionLinkSchema>
        | v.InferOutput<typeof ApprovalUrlLinkSchema>
      )[]
    | undefined
  expirationReminderNumber?: number | undefined
  expirationReminderTime?: v.InferOutput<typeof ServerTimestampSchema> | undefined
  stickyGatewayAccountId?: string | undefined
}

export const PaymentCardSchema: v.GenericSchema<PaymentCardType> = v.intersect([
  CommonPaymentCardSchema,
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.pipe(
          v.array(v.union([v.lazy(() => AuthTransactionEmbedSchema), CustomerEmbedSchema])),
          v.minLength(1),
        ),
        v.description(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
        v.metadata({ readOnly: true }),
      ),
      _links: v.pipe(
        v.pipe(
          v.array(
            v.union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
          ),
          v.minLength(1),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      expirationReminderNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of expiration reminder events triggered.'),
        v.metadata({ readOnly: true }),
      ),
      expirationReminderTime: v.pipe(
        v.nullable(ServerTimestampSchema),
        v.description('Time expiration reminder event will be triggered.'),
      ),
      stickyGatewayAccountId: v.pipe(
        v.string(),
        v.description('Default gateway account ID used for transactions.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type PaymentCard = v.InferOutput<typeof PaymentCardSchema>

type InvoicesEmbedType = { invoices?: v.InferOutput<typeof InvoiceSchema>[] | undefined }

export const InvoicesEmbedSchema: v.GenericSchema<InvoicesEmbedType> = v.pipe(
  v.partial(v.object({ invoices: v.array(v.lazy(() => InvoiceSchema)) })),
  v.description('Invoices collection.'),
  v.metadata({ readOnly: true }),
)

export type InvoicesEmbed = v.InferOutput<typeof InvoicesEmbedSchema>

type InvoiceType = v.InferOutput<typeof CommonInvoiceSchema> & { [key: string]: unknown } & {
  _embedded?:
    | (
        | v.InferOutput<typeof CustomerEmbedSchema>
        | v.InferOutput<typeof WebsiteEmbedSchema>
        | v.InferOutput<typeof OrganizationEmbedSchema>
        | v.InferOutput<typeof LeadSourceEmbedSchema>
      )[]
    | undefined
  _links?:
    | (
        | v.InferOutput<typeof SelfLinkSchema>
        | v.InferOutput<typeof CustomerLinkSchema>
        | v.InferOutput<typeof WebsiteLinkSchema>
        | v.InferOutput<typeof OrganizationLinkSchema>
        | v.InferOutput<typeof LeadSourceLinkSchema>
        | v.InferOutput<typeof TransactionAllocationsLinkSchema>
        | v.InferOutput<typeof RecalculateInvoiceLinkSchema>
        | v.InferOutput<typeof SubscriptionLinkSchema>
      )[]
    | undefined
  customerId?: v.InferOutput<typeof ResourceIdSchema> | undefined
  dueReminderNumber?: number | undefined
  dueReminderTime?: v.InferOutput<typeof ServerTimestampSchema> | undefined
  retryInstruction?:
    | {
        afterAttemptPolicies: 'change-subscription-renewal-time'[]
        afterRetryEndPolicies: ('abandon-invoice' | 'cancel-subscription')[]
        attempts: {
          scheduleInstruction: v.InferOutput<typeof InvoiceRetryScheduleInstructionSchema>
        }[]
      }
    | undefined
  revision?: number | undefined
  transactions?: v.InferOutput<typeof TransactionSchema>[] | undefined
  type?:
    | 'initial'
    | 'renewal'
    | 'interim'
    | 'cancellation'
    | 'one-time'
    | 'refund'
    | 'charge'
    | undefined
}

export const InvoiceSchema: v.GenericSchema<InvoiceType> = v.intersect([
  CommonInvoiceSchema,
  v.any(),
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.pipe(
          v.array(
            v.union([
              CustomerEmbedSchema,
              WebsiteEmbedSchema,
              OrganizationEmbedSchema,
              LeadSourceEmbedSchema,
            ]),
          ),
          v.minLength(1),
        ),
        v.description(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
        v.metadata({ readOnly: true }),
      ),
      _links: v.pipe(
        v.pipe(
          v.array(
            v.union([
              SelfLinkSchema,
              CustomerLinkSchema,
              WebsiteLinkSchema,
              OrganizationLinkSchema,
              LeadSourceLinkSchema,
              TransactionAllocationsLinkSchema,
              RecalculateInvoiceLinkSchema,
              SubscriptionLinkSchema,
            ]),
          ),
          v.minLength(1),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      customerId: v.pipe(ResourceIdSchema, v.description("The сustomer's ID.")),
      dueReminderNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of past due reminder events triggered.'),
        v.metadata({ readOnly: true }),
      ),
      dueReminderTime: v.pipe(
        v.nullable(ServerTimestampSchema),
        v.description('Time past due reminder event will be triggered.'),
      ),
      retryInstruction: v.pipe(
        v.object({
          afterAttemptPolicies: v.pipe(
            v.array(v.literal('change-subscription-renewal-time')),
            v.description('The policy on the attempt finishes.'),
          ),
          afterRetryEndPolicies: v.pipe(
            v.array(v.picklist(['abandon-invoice', 'cancel-subscription'])),
            v.description('The policy on the retry ends.'),
          ),
          attempts: v.pipe(
            v.array(v.object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema })),
            v.minLength(1),
          ),
        }),
        v.description('The invoice retry instruction.'),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
      transactions: v.pipe(
        v.array(v.lazy(() => TransactionSchema)),
        v.description('Invoice transactions array.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'initial',
          'renewal',
          'interim',
          'cancellation',
          'one-time',
          'refund',
          'charge',
        ]),
        v.description('Invoice type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const AuthenticationOptionsSchema = v.partial(
  v.object({
    authTokenTtl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The default lifetime of the auth-token in seconds.'),
    ),
    credentialTtl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The default lifetime of the credential in seconds.'),
    ),
    otpRequired: v.pipe(v.boolean(), v.description('Should OTP be required to exchange token.')),
    passwordPattern: v.pipe(v.string(), v.description('Allowed password pattern.')),
    resetTokenTtl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The default lifetime of the reset-token in seconds.'),
    ),
  }),
)

export type AuthenticationOptions = v.InferOutput<typeof AuthenticationOptionsSchema>

export const AuthenticationTokenSchema = v.object({
  credentialId: v.optional(
    v.pipe(ResourceIdSchema, v.description("The credential's ID."), v.metadata({ readOnly: true })),
  ),
  mode: v.pipe(
    v.optional(v.picklist(['password', 'passwordless']), 'password'),
    v.description("The token's generation mode."),
    v.metadata({ writeOnly: true }),
  ),
  otpRequired: v.optional(
    v.pipe(v.boolean(), v.description('Should OTP be required to exchange this token.')),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description('The token identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type AuthenticationToken = v.InferOutput<typeof AuthenticationTokenSchema>

export const AuthenticationTokenMetadataSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    expiredTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Token's expired time."),
    ),
  }),
)

export type AuthenticationTokenMetadata = v.InferOutput<typeof AuthenticationTokenMetadataSchema>

export const AuthorizeNetSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiLoginId: v.pipe(v.string(), v.description('AuthorizeNet Gateway api login ID.')),
        transactionKey: v.pipe(v.string(), v.description('AuthorizeNet Gateway Transaction Key.')),
      }),
    }),
  ]),
  v.description('AuthorizeNet Gateway config.'),
)

export type AuthorizeNet = v.InferOutput<typeof AuthorizeNetSchema>

export const BankAccountInstrumentSchema = v.pipe(
  v.object({
    accountNumberType: v.pipe(
      v.optional(v.picklist(['IBAN', 'BBAN']), 'BBAN'),
      v.description(
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
      ),
    ),
  }),
  v.description('The bank account BBAN or IBAN instrument.'),
)

export type BankAccountInstrument = v.InferOutput<typeof BankAccountInstrumentSchema>

export const BBANInstrumentSchema = v.pipe(
  v.intersect([
    BankAccountInstrumentSchema,
    v.object({
      accountNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Bank Account Number.'),
        v.metadata({ writeOnly: true }),
      ),
      accountType: v.pipe(
        v.picklist(['checking', 'savings', 'other']),
        v.description('Bank Account Type.'),
      ),
      bankName: v.optional(v.pipe(v.string(), v.description('Bank name.'))),
      bic: v.optional(v.pipe(v.string(), v.description('Bank Identifier Code.'))),
      last4: v.optional(
        v.pipe(
          v.string(),
          v.description("Bank Account Number's last 4 digits."),
          v.metadata({ readOnly: true }),
        ),
      ),
      routingNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Bank Routing Number.'),
      ),
    }),
  ]),
  v.description('Bank account BBAN instrument.'),
)

export type BBANInstrument = v.InferOutput<typeof BBANInstrumentSchema>

export const BBANTypeSchema = v.pipe(
  v.object({
    accountNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description("Bank's account number."),
    ),
    accountNumberType: v.pipe(
      v.optional(v.picklist(['IBAN', 'BBAN']), 'BBAN'),
      v.description(
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
      ),
    ),
    accountType: v.pipe(
      v.picklist(['checking', 'savings', 'other']),
      v.description("Bank's account type."),
    ),
    bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
    bic: v.optional(v.pipe(v.string(), v.description('Bank Identifier Code.'))),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    customFields: v.optional(ResourceCustomFieldsSchema),
    customerId: v.pipe(ResourceIdSchema, v.description("Customer's ID.")),
    method: v.pipe(v.literal('ach'), v.description('The method of payment instrument.')),
    riskMetadata: v.optional(RiskMetadataSchema),
    routingNumber: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description("Bank's routing number."),
    ),
  }),
  v.description('BBAN type object.'),
)

export type BBANType = v.InferOutput<typeof BBANTypeSchema>

export const BamboraSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiPasscode: v.pipe(v.string(), v.description('Bambora Gateway API Passcode.')),
        merchantId: v.pipe(v.string(), v.description('Bambora Gateway merchant ID.')),
      }),
    }),
  ]),
  v.description('Bambora Gateway config.'),
)

export type Bambora = v.InferOutput<typeof BamboraSchema>

export const IBANTypeSchema = v.pipe(
  v.object({
    accountNumber: v.pipe(
      v.string(),
      v.description(
        "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
      ),
    ),
    accountNumberType: v.pipe(
      v.optional(v.picklist(['IBAN', 'BBAN']), 'BBAN'),
      v.description(
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
      ),
    ),
    bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
    bic: v.optional(v.pipe(v.string(), v.description('Bank Identifier Code.'))),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    customFields: v.optional(ResourceCustomFieldsSchema),
    customerId: v.pipe(ResourceIdSchema, v.description("Customer's ID.")),
    method: v.pipe(v.literal('ach'), v.description('The method of payment instrument.')),
    riskMetadata: v.optional(RiskMetadataSchema),
  }),
  v.description('IBAN type object.'),
)

export type IBANType = v.InferOutput<typeof IBANTypeSchema>

export const BankAccountCreatePlainSchema = v.union([BBANTypeSchema, IBANTypeSchema])

export type BankAccountCreatePlain = v.InferOutput<typeof BankAccountCreatePlainSchema>

export const BankAccountCreateTokenSchema = v.object({
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description("The Customer's ID.")),
  token: v.pipe(v.string(), v.description('BankAccountToken ID.')),
})

export type BankAccountCreateToken = v.InferOutput<typeof BankAccountCreateTokenSchema>

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export type BankAccountToken = v.InferOutput<typeof BankAccountTokenSchema>

export const BankAccountUpdatePlainSchema = v.partial(
  v.object({
    accountType: v.pipe(
      v.picklist(['checking', 'savings', 'other']),
      v.description("Bank's account type."),
    ),
    bankName: v.pipe(v.string(), v.description("Bank's name.")),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    customFields: ResourceCustomFieldsSchema,
  }),
)

export type BankAccountUpdatePlain = v.InferOutput<typeof BankAccountUpdatePlainSchema>

export const BitPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ token: v.pipe(v.string(), v.description('BitPay merchant API token.')) }),
        v.description('BitPay credentials object.'),
      ),
    }),
  ]),
  v.description('BitPay Gateway config.'),
)

export type BitPay = v.InferOutput<typeof BitPaySchema>

export const BlankProblemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
          ),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].',
  ),
)

export type BlankProblem = v.InferOutput<typeof BlankProblemSchema>

export const BlocklistSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The blocklist created time.')),
  ),
  expirationTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The blocklist expiration time.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The blocklist identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description('The blocklist type.'),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The blocklist updated time.')),
  ),
  value: v.pipe(v.string(), v.description('The blocklist value.')),
})

export type Blocklist = v.InferOutput<typeof BlocklistSchema>

export const BlueSnapSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description("BlueSnap merchant's api password.")),
          username: v.pipe(v.string(), v.description("BlueSnap merchant's api username.")),
        }),
        v.description('BlueSnap credentials object.'),
      ),
    }),
  ]),
  v.description('BlueSnap config.'),
)

export type BlueSnap = v.InferOutput<typeof BlueSnapSchema>

export const BraintreePaymentsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantAccountId: v.pipe(
          v.string(),
          v.description('BraintreePayments merchant account ID.'),
        ),
        merchantId: v.pipe(v.string(), v.description('BraintreePayments merchant ID.')),
        privateKey: v.pipe(v.string(), v.description('BraintreePayments Private Key.')),
        publicKey: v.pipe(v.string(), v.description('BraintreePayments Public Key.')),
      }),
    }),
  ]),
  v.description('BraintreePayments Gateway config.'),
)

export type BraintreePayments = v.InferOutput<typeof BraintreePaymentsSchema>

export const CASHlibSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('CASHlib API Key.')),
          merchantId: v.pipe(v.string(), v.description('CASHlib merchant id.')),
        }),
        v.description('CASHlib credentials object.'),
      ),
    }),
  ]),
  v.description('CASHlib config.'),
)

export type CASHlib = v.InferOutput<typeof CASHlibSchema>

export const CCAvenueSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accessCode: v.pipe(v.string(), v.description('CCAvenue access code.')),
          merchantId: v.pipe(v.string(), v.description('CCAvenue merchant id.')),
          workingKey: v.pipe(v.string(), v.description('CCAvenue working key.')),
        }),
        v.description('CCAvenue credentials object.'),
      ),
    }),
  ]),
  v.description('CCAvenue config.'),
)

export type CCAvenue = v.InferOutput<typeof CCAvenueSchema>

export const CODVoucherSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('COD Voucher API key.')),
          apiSecret: v.pipe(v.string(), v.description('COD Voucher API secret.')),
        }),
        v.description('COD Voucher credentials object.'),
      ),
    }),
  ]),
  v.description('COD Voucher config.'),
)

export type CODVoucher = v.InferOutput<typeof CODVoucherSchema>

export const Payvision3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Payvision 3DS Servers.'),
)

export type Payvision3dsServers = v.InferOutput<typeof Payvision3dsServersSchema>

export const CardinalCommerce3dsServerSchema = v.pipe(
  v.intersect([
    Payvision3dsServersSchema,
    v.object({
      merchantId: v.pipe(v.string(), v.description('Cardinal MerchantId.')),
      processorId: v.pipe(v.string(), v.description('Cardinal ProcessorId.')),
      transactionPwd: v.pipe(v.string(), v.description('Cardinal TransactionPwd.')),
    }),
  ]),
  v.description('CardinalCommerce 3DS Server Credentials.'),
)

export type CardinalCommerce3dsServer = v.InferOutput<typeof CardinalCommerce3dsServerSchema>

export const CardknoxSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ xKey: v.pipe(v.string(), v.description('Cardknox xKey.')) }),
    }),
  ]),
  v.description('Cardknox Gateway config.'),
)

export type Cardknox = v.InferOutput<typeof CardknoxSchema>

export const CashToCodeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          cashToCodePassword: v.pipe(v.string(), v.description('CashToCode credentials password.')),
          cashToCodeUsername: v.pipe(v.string(), v.description('CashToCode credentials Username.')),
          merchantPassword: v.pipe(v.string(), v.description('Merchant credentials password.')),
          merchantUsername: v.pipe(v.string(), v.description('Merchant credentials Username.')),
        }),
        v.description('CashToCode credentials object.'),
      ),
      settings: v.optional(
        v.object({
          amounts: v.optional(
            v.pipe(
              v.array(v.pipe(v.number(), v.minValue(0))),
              v.description('Amounts for which to allow transactions.'),
            ),
          ),
          skipAmountSelection: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Skip amount selection screen.'),
          ),
        }),
      ),
    }),
  ]),
  v.description('CashToCode config.'),
)

export type CashToCode = v.InferOutput<typeof CashToCodeSchema>

export const CashflowsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        authId: v.pipe(v.string(), v.description('Cashflows Gateway auth ID.')),
        authPassword: v.pipe(v.string(), v.description('Cashflows Gateway auth password.')),
      }),
    }),
  ]),
  v.description('Cashflows Gateway config.'),
)

export type Cashflows = v.InferOutput<typeof CashflowsSchema>

export const CauriPaymentSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          privateKey: v.pipe(v.string(), v.description("CauriPayment merchant's private key.")),
          publicKey: v.pipe(v.string(), v.description("CauriPayment merchant's public key.")),
        }),
        v.description('CauriPayment credentials object.'),
      ),
    }),
  ]),
  v.description('CauriPayment config.'),
)

export type CauriPayment = v.InferOutput<typeof CauriPaymentSchema>

export const CayanSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantKey: v.pipe(v.string(), v.description('Cayan Gateway merchant key.')),
        merchantName: v.pipe(v.string(), v.description('Cayan Gateway merchant name.')),
        merchantSiteId: v.pipe(v.string(), v.description('Cayan Gateway merchant site ID.')),
      }),
    }),
  ]),
  v.description('Cayan Gateway config.'),
)

export type Cayan = v.InferOutput<typeof CayanSchema>

export const ChaseSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        coNumber: v.pipe(
          v.string(),
          v.description('Chase Gateway CO Number used for delimited file reports.'),
        ),
        divisionId: v.pipe(v.string(), v.description('Chase Gateway division ID.')),
        partialAuth: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Support for Partial Auths.'),
        ),
        password: v.pipe(v.string(), v.description('Chase Gateway Net Connect password.')),
        username: v.pipe(v.string(), v.description('Chase Gateway Net Connect username.')),
      }),
    }),
  ]),
  v.description('Chase Gateway config.'),
)

export type Chase = v.InferOutput<typeof ChaseSchema>

export const CircleSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.string() }),
        v.description('Circle credentials object.'),
      ),
    }),
  ]),
  v.description('Circle config.'),
)

export type Circle = v.InferOutput<typeof CircleSchema>

export const CitadelSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description('Password.')),
          storeId: v.pipe(v.string(), v.description('Store ID.')),
          storeName: v.pipe(v.string(), v.description('Store name.')),
          username: v.pipe(v.string(), v.description('Username.')),
        }),
        v.description('Citadel credentials object.'),
      ),
    }),
  ]),
  v.description('Citadel config.'),
)

export type Citadel = v.InferOutput<typeof CitadelSchema>

export const Clearhaus3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Clearhaus 3DS Servers.'),
)

export type Clearhaus3dsServers = v.InferOutput<typeof Clearhaus3dsServersSchema>

export const ClearhausSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ apiKey: v.pipe(v.string(), v.description('Clearhaus api key.')) }),
      threeDSecureServer: v.optional(Clearhaus3dsServersSchema),
    }),
  ]),
  v.description('Clearhaus Gateway config.'),
)

export type Clearhaus = v.InferOutput<typeof ClearhausSchema>

export const Clearhaus3dsServerSchema = v.pipe(
  v.intersect([
    Clearhaus3dsServersSchema,
    v.object({
      acquirerBin: v.pipe(v.string(), v.description('Acquiring institution identification code.')),
      apiKey: v.pipe(v.string(), v.description('3DS Server Api key.')),
      merchantId: v.pipe(
        v.string(),
        v.description('Merchant account ID or Card Acceptor ID provided by the acquiring bank.'),
      ),
    }),
  ]),
  v.description('Clearhaus 3DS Server Credentials.'),
)

export type Clearhaus3dsServer = v.InferOutput<typeof Clearhaus3dsServerSchema>

export const CoinPaymentsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ ipnSecret: v.string(), privateKey: v.string(), publicKey: v.string() }),
        v.description('CoinPayments credentials object.'),
      ),
    }),
  ]),
  v.description('CoinPayments config.'),
)

export type CoinPayments = v.InferOutput<typeof CoinPaymentsSchema>

export const KycDocumentSubtypesSchema = v.picklist([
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

export type KycDocumentSubtypes = v.InferOutput<typeof KycDocumentSubtypesSchema>

export const KycDocumentTypesSchema = v.picklist([
  'identity-proof',
  'address-proof',
  'funds-proof',
  'purchase-proof',
])

export type KycDocumentTypes = v.InferOutput<typeof KycDocumentTypesSchema>

export const KycDocumentRejectionSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('The rejection message.'),
        v.metadata({ examples: ['Provided document is unreadable'] }),
      ),
      type: v.picklist([
        'document-unreadable',
        'document-expired',
        'document-not-matching',
        'underage-person',
        'other',
      ]),
    }),
  ),
  v.metadata({ readOnly: true }),
)

export type KycDocumentRejection = v.InferOutput<typeof KycDocumentRejectionSchema>

export const CommonKycDocumentSchema = v.pipe(
  v.looseObject({
    _links: v.optional(
      v.pipe(
        v.pipe(v.array(v.union([SelfLinkSchema])), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Creation date/time.'))),
    documentSubtype: v.optional(
      v.pipe(
        KycDocumentSubtypesSchema,
        v.description('Document subtype submitted for validation.'),
      ),
    ),
    documentType: v.pipe(
      KycDocumentTypesSchema,
      v.description(
        'Document type submitted for validation, only identity-proof type is analyzed in an automated manner.',
      ),
    ),
    fileId: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description('Linked file object id.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    fileIds: v.optional(
      v.pipe(v.array(ResourceIdSchema), v.description("Linked file object id's.")),
    ),
    id: v.optional(v.pipe(ResourceIdSchema, v.metadata({ readOnly: true }))),
    processedTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description('Processing date/time.')),
    ),
    rejectionReason: v.optional(KycDocumentRejectionSchema),
    requestId: v.optional(
      v.pipe(
        v.nullable(ResourceIdSchema),
        v.description('KYC request identifier string.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    status: v.pipe(
      v.picklist(['pending', 'in-progress', 'accepted', 'rejected']),
      v.description('Status of the validation.'),
      v.metadata({ readOnly: true }),
    ),
    updatedTime: v.optional(
      v.pipe(ServerTimestampSchema, v.description('Latest update date/time.')),
    ),
  }),
  v.check((input) => ['customerId'].every((key) => key in input)),
)

export type CommonKycDocument = v.InferOutput<typeof CommonKycDocumentSchema>

export const CommonKycRequestSchema = v.object({
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Creation date/time.'))),
  documents: v.pipe(
    v.array(
      v.object({
        maxAttempts: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 3),
          v.description('The number of document upload attempts. `0` treated as unlimited.'),
        ),
        subtypes: v.optional(
          v.pipe(
            v.array(KycDocumentSubtypesSchema),
            v.description('Document subtype allowed for customer.'),
          ),
        ),
        type: v.pipe(
          KycDocumentTypesSchema,
          v.description('Document type to be requested from customer.'),
        ),
      }),
    ),
    v.description('Documents to be requested from customer.'),
  ),
  expirationTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date/time.'),
    ),
  ),
  id: v.optional(v.pipe(ResourceIdSchema, v.metadata({ readOnly: true }))),
  redirectUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL to redirect the customer when an upload is completed.'),
    ),
  ),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Latest update date/time.'))),
})

export type CommonKycRequest = v.InferOutput<typeof CommonKycRequestSchema>

export const FlexiblePlanSchema = CommonPlanSchema

export type FlexiblePlan = v.InferOutput<typeof FlexiblePlanSchema>

export const CommonSubscriptionSchema = v.object({
  activationTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Order activation time.')),
  ),
  billingAddress: v.optional(
    v.pipe(v.nullable(ContactObjectSchema), v.description('Order billing address.')),
  ),
  billingStatus: v.optional(
    v.pipe(
      v.picklist([
        'unpaid',
        'past-due',
        'delinquent',
        'paid',
        'voided',
        'refunded',
        'disputed',
        'voided',
      ]),
      v.description(
        'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  couponIds: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.description('Coupon ID.')))),
      v.description(
        'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
      ),
      v.metadata({ writeOnly: true }),
    ),
  ),
  deliveryAddress: v.optional(
    v.pipe(v.nullable(ContactObjectSchema), v.description('Order delivery address.')),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The order identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  initialInvoiceId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The initial invoice identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  items: v.optional(
    v.pipe(
      v.array(
        v.object({
          isGrandfathered: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Indicates if the plan's current revision is greater than this item's plan revision.",
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          isModified: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the plan information was modified for this subscription.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ),
          plan: FlexiblePlanSchema,
          planId: v.optional(
            v.pipe(
              ResourceIdSchema,
              v.description('The plan identifier string.'),
              v.metadata({ deprecated: true }),
            ),
          ),
          quantity: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of units of the product on the given plan.'),
            ),
          ),
          revision: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Increments with each override change to this specific item.'),
              v.metadata({ readOnly: true }),
            ),
          ),
        }),
      ),
      v.minLength(1),
    ),
  ),
  orderType: v.pipe(
    v.optional(v.picklist(['subscription-order', 'one-time-order']), 'subscription-order'),
    v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
  ),
  poNumber: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Purchase order number, will be displayed on the issued invoices.'),
      v.metadata({ examples: ['PO123456'] }),
    ),
  ),
  recentInvoiceId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Most recently issued invoice identifier string. It might not be `paid` yet.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  voidTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Order void time.'))),
  websiteId: v.optional(v.pipe(ResourceIdSchema, v.description('The website identifier string.'))),
})

export type CommonSubscription = v.InferOutput<typeof CommonSubscriptionSchema>

export const CommonOneTimeOrderSchema = v.intersect([
  CommonSubscriptionSchema,
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['pending', 'completed', 'abandoned']),
        v.description('One-time order status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type CommonOneTimeOrder = v.InferOutput<typeof CommonOneTimeOrderSchema>

export const CommonPayPalAccountSchema = v.object({
  billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('PayPal account created time.')),
  ),
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description("The customer's ID.")),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The payment instrument ID.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  method: v.pipe(v.literal('paypal'), v.description('The method of payment instrument.')),
  riskMetadata: v.optional(RiskMetadataSchema),
  status: v.optional(
    v.pipe(
      v.picklist(['inactive', 'active', 'deactivated']),
      v.description('PayPal account status.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('PayPal account updated time.')),
  ),
  username: v.optional(
    v.pipe(v.string(), v.description('PayPal username.'), v.metadata({ readOnly: true })),
  ),
})

export type CommonPayPalAccount = v.InferOutput<typeof CommonPayPalAccountSchema>

export const UpcomingInvoiceItemSchema = v.pipe(
  v.object({
    createdTime: v.optional(
      v.pipe(
        ServerTimestampSchema,
        v.description('Date-time when the item was added to the subscription.'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of line item.'))),
    periodEndTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date-time when the period ends for this item.'),
      ),
    ),
    periodStartTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date-time when the period begins for this item.'),
      ),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Quantity of line item.'),
      v.metadata({ examples: [1] }),
    ),
    type: v.pipe(v.picklist(['debit', 'credit']), v.description('Type of line item.')),
    unitPriceAmount: v.pipe(
      v.number(),
      v.description('Unit price of the line item.'),
      v.metadata({ examples: [49.95] }),
    ),
    unitPriceCurrency: CurrencyCodeSchema,
  }),
  v.description('Line item.'),
)

export type UpcomingInvoiceItem = v.InferOutput<typeof UpcomingInvoiceItemSchema>

export const UpcomingInvoiceItemCollectionSchema = v.array(UpcomingInvoiceItemSchema)

export type UpcomingInvoiceItemCollection = v.InferOutput<
  typeof UpcomingInvoiceItemCollectionSchema
>

export const ServicePeriodAnchorInstructionSchema = v.pipe(
  v.optional(
    v.object({
      method: v.optional(v.picklist(['immediately', 'day-of-month', 'day-of-week']), 'immediately'),
    }),
    { method: 'immediately' },
  ),
  v.description(
    'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
  ),
)

export type ServicePeriodAnchorInstruction = v.InferOutput<
  typeof ServicePeriodAnchorInstructionSchema
>

export const CommonSubscriptionOrderSchema = v.intersect([
  CommonSubscriptionSchema,
  v.object({
    autopay: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Autopay determines if a payment attempt will be automatic.'),
    ),
    endTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Subscription end time.'))),
    inTrial: v.optional(
      v.pipe(
        v.boolean(),
        v.description('True if the subscription is currently in a trial period.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    invoiceTimeShift: v.optional(
      v.pipe(
        v.nullable(InvoiceTimeShiftSchema),
        v.description(
          'You can shift issue time and due time of invoices for this subscription.\nThis setting overrides plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same billing period,\nthis property allows to subscribe to different plans.\n',
        ),
        v.metadata({
          examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
        }),
      ),
    ),
    isTrialOnly: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
      ),
    ),
    lineItemSubtotal: v.optional(
      v.pipe(
        v.partial(
          v.object({
            amount: v.pipe(v.number(), v.metadata({ examples: [49.95] })),
            currency: CurrencyCodeSchema,
          }),
        ),
        v.description(
          'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    lineItems: v.optional(
      v.pipe(
        UpcomingInvoiceItemCollectionSchema,
        v.description(
          'Subscription line items which queue until the next renewal (or interim) invoice is issued for the subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    rebillNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current period number.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    recurringInterval: v.optional(
      v.pipe(
        v.nullable(
          v.partial(v.object({ periodAnchorInstruction: ServicePeriodAnchorInstructionSchema })),
        ),
        v.description(
          'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
        ),
        v.metadata({
          examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
        }),
      ),
    ),
    renewalTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Subscription renewal time.'),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
        ),
        v.metadata({
          examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
        }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'pending',
          'active',
          'canceled',
          'churned',
          'suspended',
          'paused',
          'abandoned',
          'trial-ended',
        ]),
        v.description(
          'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    trial: v.optional(
      v.pipe(
        v.object({
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
              ),
            ),
          ),
          endTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time the trial should end.'),
          ),
        }),
        v.description(
          'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
        ),
      ),
    ),
  }),
])

export type CommonSubscriptionOrder = v.InferOutput<typeof CommonSubscriptionOrderSchema>

export const PaymentTokenSchema = v.object({
  token: v.pipe(v.string(), v.description('Payment Token ID.')),
})

export type PaymentToken = v.InferOutput<typeof PaymentTokenSchema>

export const PaymentInstrument3Schema = v.object({
  paymentInstrumentId: v.pipe(
    ResourceIdSchema,
    v.description('The Payment Instrument identifier string.'),
  ),
})

export type PaymentInstrument3 = v.InferOutput<typeof PaymentInstrument3Schema>

export const PaymentMethodsSchema = v.partial(
  v.object({
    methods: v.pipe(
      v.array(PaymentMethodSchema),
      v.description(
        'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
      ),
    ),
  }),
)

export type PaymentMethods = v.InferOutput<typeof PaymentMethodsSchema>

export const PaymentInstructionSchema = v.union([
  PaymentTokenSchema,
  PaymentInstrument3Schema,
  PaymentMethodsSchema,
])

export type PaymentInstruction = v.InferOutput<typeof PaymentInstructionSchema>

export const CommonTransactionRequestSchema = v.object({
  amount: v.pipe(
    v.number(),
    v.description('The transaction amount.'),
    v.metadata({ examples: [97.97] }),
  ),
  billingAddress: v.optional(
    v.pipe(
      v.nullable(ContactObjectSchema),
      v.description(
        'Billing address. If not supplied, we use the billing address associated with the payment instrument, and then customer.',
      ),
    ),
  ),
  currency: CurrencyCodeSchema,
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description('The customer identifier string.')),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('The payment description.'),
    ),
  ),
  gatewayAccountId: v.optional(
    v.pipe(
      v.nullable(ResourceIdSchema),
      v.description(
        'Rebilly will select the appropriate payment gateway account for the transaction based on the properties of the transaction and the `gateway-account-requested` event rules configurations. If you wish to prevent Rebilly from making the gateway account selection, you may supply a gateway account id here, and it will be used instead. Only use this field if you intend to override the settings.',
      ),
    ),
  ),
  invoiceIds: v.optional(
    v.pipe(
      v.nullable(v.array(ResourceIdSchema)),
      v.description('The array of invoice identifiers.'),
    ),
  ),
  isMerchantInitiated: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True if the transaction was initiated by the merchant.'),
  ),
  isProcessedOutside: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True if transaction was processed outside Rebilly.'),
  ),
  notificationUrl: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
      ),
    ),
  ),
  paymentInstruction: v.optional(
    v.pipe(
      PaymentInstructionSchema,
      v.description(
        "Payment instruction. If not supplied, customer's default payment instrument will be used.",
      ),
    ),
  ),
  paymentInstrument: v.optional(v.pipe(PaymentInstrumentSchema, v.metadata({ deprecated: true }))),
  processedTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
      ),
    ),
  ),
  redirectUrl: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
      ),
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[\-\w]+$/), v.maxCodePoints(50))),
      v.description(
        'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
      ),
      v.metadata({ examples: ['44433322-2c4y-483z-a0a9-158621f77a21'] }),
    ),
  ),
  riskMetadata: v.optional(RiskMetadataSchema),
  websiteId: v.pipe(ResourceIdSchema, v.description('The website identifier string.')),
})

export type CommonTransactionRequest = v.InferOutput<typeof CommonTransactionRequestSchema>

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export type PaymentCardToken = v.InferOutput<typeof PaymentCardTokenSchema>

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export type DigitalWalletToken = v.InferOutput<typeof DigitalWalletTokenSchema>

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export type PlaidAccountToken = v.InferOutput<typeof PlaidAccountTokenSchema>

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export type KhelocardCardToken = v.InferOutput<typeof KhelocardCardTokenSchema>

export const CompositeTokenSchema = v.union([
  PaymentCardTokenSchema,
  BankAccountTokenSchema,
  DigitalWalletTokenSchema,
  PlaidAccountTokenSchema,
  KhelocardCardTokenSchema,
  AlternativePaymentTokenSchema,
])

export type CompositeToken = v.InferOutput<typeof CompositeTokenSchema>

export const ConektaSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('Conekta private API key.')) }),
        v.description('Conekta credentials object.'),
      ),
    }),
  ]),
  v.description('Conekta config.'),
)

export type Conekta = v.InferOutput<typeof ConektaSchema>

export const CopprSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Coppr api key.')),
          organizationId: v.pipe(v.string(), v.description("Coppr Organization's ID.")),
        }),
        v.description('Coppr credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              rebillyPublishableKey: v.pipe(
                v.string(),
                v.description(
                  'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
                ),
              ),
            }),
          ),
          v.description('Coppr settings object.'),
        ),
      ),
    }),
  ]),
  v.description('Coppr config.'),
)

export type Coppr = v.InferOutput<typeof CopprSchema>

export const ReadyToPayAmountSchema = v.object({
  amount: v.pipe(v.number(), v.description('The amount.')),
  currency: CurrencyCodeSchema,
})

export type ReadyToPayAmount = v.InferOutput<typeof ReadyToPayAmountSchema>

export const ReadyToPayItemsSchema = v.object({
  items: v.pipe(
    v.array(
      v.object({
        planId: v.pipe(ResourceIdSchema, v.description('The plan identifier string.')),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of units of the product on the given plan.'),
        ),
      }),
    ),
    v.minLength(1),
  ),
})

export type ReadyToPayItems = v.InferOutput<typeof ReadyToPayItemsSchema>

export const ReadyToPaySchema = v.union([ReadyToPayAmountSchema, ReadyToPayItemsSchema])

export type ReadyToPay = v.InferOutput<typeof ReadyToPaySchema>

export const CoreReadyToPaySchema = v.intersect([
  v.partial(
    v.object({
      customerId: v.pipe(ResourceIdSchema, v.description('The customer identifier string.')),
    }),
  ),
  ReadyToPaySchema,
])

export type CoreReadyToPay = v.InferOutput<typeof CoreReadyToPaySchema>

export const DiscountSchema = v.partial(
  v.object({ type: v.pipe(v.picklist(['fixed', 'percent']), v.description('Discount type.')) }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const CouponRestrictionSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'discounts-per-redemption',
        'minimum-order-amount',
        'redemptions-per-customer',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'total-redemptions',
        'paid-by-time',
      ]),
      v.description("Coupon's restriction type."),
    ),
  }),
  v.description('Coupon restrictions.'),
)

export type CouponRestriction = v.InferOutput<typeof CouponRestrictionSchema>

export const CouponSchema = v.pipe(
  v.object({
    _links: v.optional(
      v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Coupon created time.'))),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
        ),
      ),
    ),
    discount: DiscountSchema,
    expiredTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Coupon's expire time (end time)."),
      ),
    ),
    id: v.optional(
      v.pipe(
        ResourceIdSchema,
        v.description("Coupon's ID a.k.a redemption code."),
        v.metadata({ readOnly: true }),
      ),
    ),
    issuedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Coupon's issued time (start time)."),
    ),
    redemptionsCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description("Coupon's redemptions count."),
        v.metadata({ readOnly: true }),
      ),
    ),
    restrictions: v.optional(
      v.pipe(v.array(CouponRestrictionSchema), v.description('Coupon restrictions.')),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['draft', 'issued', 'expired']),
        v.description('If coupon enabled.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Coupon updated time.'))),
  }),
  v.description('Coupons and Discounts.'),
)

export type Coupon = v.InferOutput<typeof CouponSchema>

export const CouponExpirationSchema = v.object({
  expiredTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
    ),
  ),
})

export type CouponExpiration = v.InferOutput<typeof CouponExpirationSchema>

export const RedemptionRestrictionSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'discounts-per-redemption',
        'minimum-order-amount',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'paid-by-time',
      ]),
      v.description("Redemption's additional restriction type."),
    ),
  }),
  v.description('Redemption restrictions.'),
)

export type RedemptionRestriction = v.InferOutput<typeof RedemptionRestrictionSchema>

export const CouponRedemptionSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      additionalRestrictions: v.pipe(
        v.array(RedemptionRestrictionSchema),
        v.description("Additional restrictions for coupon's redemptions."),
      ),
      canceledTime: v.pipe(
        ServerTimestampSchema,
        v.description('Coupon redemption canceled time.'),
        v.metadata({ readOnly: true }),
      ),
      couponId: v.pipe(ResourceIdSchema, v.description("Coupon's ID.")),
      createdTime: v.pipe(
        ServerTimestampSchema,
        v.description('Coupon redeem time.'),
        v.metadata({ readOnly: true }),
      ),
      customerId: v.pipe(ResourceIdSchema, v.description("Customer's ID.")),
      id: v.pipe(ResourceIdSchema, v.metadata({ readOnly: true })),
    }),
  ),
  v.description('Coupons redemption log.'),
)

export type CouponRedemption = v.InferOutput<typeof CouponRedemptionSchema>

export const CredentialSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  customerId: v.pipe(v.string(), v.description("The credential's customer ID.")),
  expiredTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The credential's expired time."),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The credential identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  password: v.pipe(
    v.string(),
    v.description("The credential's password."),
    v.metadata({ writeOnly: true }),
  ),
  username: v.pipe(v.string(), v.description("Credential's username.")),
})

export type Credential = v.InferOutput<typeof CredentialSchema>

export const CredoraxSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantId: v.pipe(v.string(), v.description('Credorax Gateway merchant ID.')),
        merchantMd5Signature: v.pipe(v.string(), v.description('Credorax Gateway md5 signature.')),
      }),
    }),
  ]),
  v.description('Credorax Gateway config.'),
)

export type Credorax = v.InferOutput<typeof CredoraxSchema>

export const CryptonatorSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchant_id: v.pipe(v.string(), v.description('Cryptonator merchant ID.')),
          secret: v.pipe(v.string(), v.description('Cryptonator secret.')),
        }),
        v.description('Cryptonator credentials object.'),
      ),
    }),
  ]),
  v.description('Cryptonator config.'),
)

export type Cryptonator = v.InferOutput<typeof CryptonatorSchema>

export const CustomEventScheduleInstructionSchema = v.pipe(
  v.object({ method: v.picklist(['date-interval', 'day-of-month', 'day-of-week']) }),
  v.description('The calculation instruction of scheduled time.'),
)

export type CustomEventScheduleInstruction = v.InferOutput<
  typeof CustomEventScheduleInstructionSchema
>

export const CustomFieldSchema = v.pipe(
  v.object({
    _links: v.optional(
      v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    additionalSchema: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The custom field description.'))),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the custom field.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.pipe(
      v.picklist(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary']),
      v.description(
        'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
      ),
    ),
  }),
  v.description('A separate Custom Field schema.'),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const CustomerJWTSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(CustomerLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  acl: v.optional(AclSchema),
  createdTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Session created time.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  customClaims: v.optional(
    v.pipe(
      v.any(),
      v.metadata({
        examples: [
          { documents: ['identity-proof', 'address-proof'], redirectUrl: 'https://mywebsite.com' },
        ],
      }),
    ),
  ),
  customerId: v.optional(
    v.pipe(ResourceIdSchema, v.description("The customer's ID."), v.metadata({ readOnly: true })),
  ),
  expiredTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Session expired time. Defaults to one hour.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The session identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  invalidate: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to invalidate token after exchange or not.'),
    v.metadata({ examples: [true], writeOnly: true }),
  ),
  oneTimePassword: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
      v.description('The one time password sent via an email. Should contain digits only.'),
      v.metadata({ examples: ['123456'], writeOnly: true }),
    ),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description("The session's token used for authentication."),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.optional(
    v.pipe(v.literal('customer'), v.description('Session type.'), v.metadata({ readOnly: true })),
  ),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Session updated time.'))),
})

export type CustomerJWT = v.InferOutput<typeof CustomerJWTSchema>

export const TimelineActionSchema = v.pipe(
  v.partial(
    v.object({ action: v.picklist(['resend-email', 'redemption-cancel', 'ruleset-restore']) }),
  ),
  v.metadata({ readOnly: true }),
)

export type TimelineAction = v.InferOutput<typeof TimelineActionSchema>

export const TimelineTableSchema = v.pipe(
  v.partial(
    v.object({
      footer: v.pipe(v.string(), v.description('Data table footer.')),
      title: v.pipe(v.string(), v.description('Data table title.')),
      type: v.picklist(['list', 'one-columns', 'two-columns', 'three-columns']),
    }),
  ),
  v.description('Additional information about Timeline message.'),
)

export type TimelineTable = v.InferOutput<typeof TimelineTableSchema>

export const TimelineExtraDataSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.pipe(
        v.pipe(v.array(TimelineActionSchema), v.minLength(0)),
        v.description(
          'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
        ),
      ),
      author: v.pipe(
        v.partial(v.object({ userFullName: v.string(), userId: v.string() })),
        v.description('Timeline comment author data.'),
      ),
      links: v.array(
        v.partial(
          v.object({
            placeholder: v.pipe(v.string(), v.metadata({ examples: ['KYC Document'] })),
            resourceId: ResourceIdSchema,
            resourceType: v.picklist([
              'kyc-document',
              'invoice',
              'subscription',
              'transaction',
              'email-message',
              'dispute',
              'coupon',
            ]),
          }),
        ),
      ),
      mentions: v.record(
        v.string(),
        v.pipe(v.string(), v.metadata({ examples: [{ '@test@mail.com': 'userId-1' }] })),
      ),
      tables: v.pipe(v.array(TimelineTableSchema), v.minLength(0)),
    }),
  ),
  v.description('Additional data.'),
  v.metadata({ readOnly: true }),
)

export type TimelineExtraData = v.InferOutput<typeof TimelineExtraDataSchema>

export const CustomerTimelineSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    customData: v.pipe(
      v.object({}),
      v.description(
        'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
      ),
      v.metadata({
        examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
        writeOnly: true,
      }),
    ),
    customEventType: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.description(
        'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
      ),
    ),
    extraData: TimelineExtraDataSchema,
    id: v.pipe(
      ResourceIdSchema,
      v.description('The Timeline message identifier string.'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(v.string(), v.description('The message that describes the message details.')),
    occurredTime: v.pipe(ServerTimestampSchema, v.description('Timeline message time.')),
    triggeredBy: v.pipe(
      v.picklist(['rebilly', 'app', 'direct-api']),
      v.description('Shows who or what triggered the Timeline message.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Timeline message type.'),
    ),
  }),
)

export type CustomerTimeline = v.InferOutput<typeof CustomerTimelineSchema>

export const CustomerTimelineCustomEventSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Customer Timeline Custom event created time.')),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Customer Timeline Custom Event identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description(
      'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Customer Timeline Custom event updated time.')),
  ),
})

export type CustomerTimelineCustomEvent = v.InferOutput<typeof CustomerTimelineCustomEventSchema>

export const CyberSourceSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accessKey: v.pipe(v.string(), v.description('CyberSource access key.')),
          profileId: v.pipe(v.string(), v.description('CyberSource profile ID.')),
          secretKey: v.pipe(v.string(), v.description('CyberSource secret key.')),
        }),
        v.description('CyberSource credentials object.'),
      ),
    }),
  ]),
  v.description('CyberSource config.'),
)

export type CyberSource = v.InferOutput<typeof CyberSourceSchema>

export const DataCash3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('DataCash 3DS Servers.'),
)

export type DataCash3dsServers = v.InferOutput<typeof DataCash3dsServersSchema>

export const DataCashSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        client: v.pipe(v.string(), v.description('DataCash Gateway client.')),
        masterCardPayoutsClient: v.optional(
          v.pipe(
            v.string(),
            v.description('DataCash Gateway client for MasterCard payouts (OCT).'),
          ),
        ),
        masterCardPayoutsPassword: v.optional(
          v.pipe(
            v.string(),
            v.description('DataCash Gateway password for MasterCard payouts (OCT).'),
          ),
        ),
        password: v.pipe(v.string(), v.description('DataCash Gateway password.')),
        reportGroup: v.optional(v.pipe(v.string(), v.description('DataCash report group.'))),
        reportPassword: v.optional(v.pipe(v.string(), v.description('DataCash report password.'))),
        reportUser: v.optional(v.pipe(v.string(), v.description('DataCash report user.'))),
        visaPayoutsClient: v.optional(
          v.pipe(v.string(), v.description('DataCash Gateway client for Visa payouts (OCT).')),
        ),
        visaPayoutsPassword: v.optional(
          v.pipe(v.string(), v.description('DataCash Gateway password for Visa payouts (OCT).')),
        ),
      }),
      settings: v.optional(
        v.pipe(
          v.object({
            delay: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
              v.description('Auto Capture delay (in hours).'),
            ),
            policy: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7)), 2),
              v.description('Policy.'),
            ),
          }),
          v.description('Datacash settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(DataCash3dsServersSchema),
    }),
  ]),
  v.description('DataCash Gateway config.'),
)

export type DataCash = v.InferOutput<typeof DataCashSchema>

export const DataCash3dsServerSchema = v.pipe(
  DataCash3dsServersSchema,
  v.description('DataCash Integrated.'),
)

export type DataCash3dsServer = v.InferOutput<typeof DataCash3dsServerSchema>

export const DayOfWeekLongSchema = v.picklist([
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
])

export type DayOfWeekLong = v.InferOutput<typeof DayOfWeekLongSchema>

export const DengiSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        projectId: v.pipe(v.string(), v.description('Dengi Gateway project ID.')),
        publicKey: v.pipe(v.string(), v.description('Dengi Gateway public key.')),
        refundKey: v.pipe(v.string(), v.description('Dengi Gateway refund key.')),
      }),
    }),
  ]),
  v.description('Dengi Gateway config.'),
)

export type Dengi = v.InferOutput<typeof DengiSchema>

export const DetailedProblemSchema = v.intersect([
  BlankProblemSchema,
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('A human-readable explanation specific to this occurrence of the problem.'),
      ),
    }),
  ),
])

export type DetailedProblem = v.InferOutput<typeof DetailedProblemSchema>

export const Directa24BanksSchema = v.picklist([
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

export type Directa24Banks = v.InferOutput<typeof Directa24BanksSchema>

export const Directa24Schema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          secret_key: v.pipe(v.string(), v.description('Directa24 secret key.')),
          web_pay_login: v.pipe(v.string(), v.description('Directa24 web pay status login.')),
          web_pay_tran_key: v.pipe(v.string(), v.description('Directa24 web pay status password.')),
          x_login: v.pipe(v.string(), v.description('Directa24 login.')),
          x_tran_key: v.pipe(v.string(), v.description('Directa24 transaction key.')),
        }),
        v.description('Directa24 credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              banks: v.pipe(
                v.array(Directa24BanksSchema),
                v.description('List of banks which will be shown to customers.'),
              ),
              skipStep: v.pipe(
                v.boolean(),
                v.description('Skip step for user to enter their personal information.'),
              ),
            }),
          ),
          v.description('Directa24 settings object.'),
        ),
      ),
    }),
  ]),
  v.description('Directa24 config.'),
)

export type Directa24 = v.InferOutput<typeof Directa24Schema>

export const TransactionEmbedSchema = v.pipe(
  v.partial(v.object({ transaction: TransactionSchema })),
  v.description('Transaction object.'),
  v.metadata({ readOnly: true }),
)

export type TransactionEmbed = v.InferOutput<typeof TransactionEmbedSchema>

export const TransactionLinkSchema = LinkSchema

export type TransactionLink = v.InferOutput<typeof TransactionLinkSchema>

export const DisputeSchema = v.object({
  _embedded: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([TransactionEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, TransactionLinkSchema])), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  acquirerReferenceNumber: v.optional(
    v.pipe(v.string(), v.description("The dispute's acquirer reference number.")),
  ),
  amount: v.pipe(v.number(), v.description('The dispute amount.')),
  caseId: v.optional(v.pipe(v.string(), v.description('The case ID for the dispute.'))),
  category: v.optional(
    v.pipe(
      v.picklist([
        'fraud',
        'unrecognized',
        'product-not-received',
        'product-unacceptable',
        'product-not-refunded',
        'duplicate',
        'subscription-canceled',
        'uncategorized',
      ]),
      v.description("The dispute's category."),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Dispute created time.'))),
  currency: CurrencyCodeSchema,
  customerId: v.optional(
    v.pipe(v.string(), v.description("The dispute's customer ID."), v.metadata({ readOnly: true })),
  ),
  deadlineTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Dispute deadline time.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The dispute identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  postedTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Dispute posted time.'),
  ),
  rawResponse: v.optional(
    v.pipe(
      v.string(),
      v.description('Dispute raw response from gateway.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reasonCode: v.pipe(
    v.picklist([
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
    ]),
    v.description("The dispute's reason code."),
  ),
  resolvedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Dispute resolved time.'))),
  status: v.pipe(
    v.picklist(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown']),
    v.description("The dispute's status."),
  ),
  transactionId: v.pipe(v.string(), v.description("The dispute's transaction ID.")),
  type: v.pipe(
    v.picklist([
      'information-request',
      'first-chargeback',
      'second-chargeback',
      'arbitration',
      'fraud',
      'ethoca-alert',
      'verifi-alert',
    ]),
    v.description("The dispute's type."),
  ),
  updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Dispute updated time.'))),
})

export type Dispute = v.InferOutput<typeof DisputeSchema>

export const DocumentedProblemSchema = v.intersect([
  v.partial(
    v.object({
      type: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
        ),
      ),
    }),
  ),
  BlankProblemSchema,
])

export type DocumentedProblem = v.InferOutput<typeof DocumentedProblemSchema>

export const DragonphoenixSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          rcode: v.pipe(v.string(), v.description('Dragonphoenix rcode.')),
          sid: v.pipe(v.string(), v.description('Dragonphoenix site ID.')),
        }),
        v.description('Dragonphoenix credentials object.'),
      ),
    }),
  ]),
  v.description('Dragonphoenix config.'),
)

export type Dragonphoenix = v.InferOutput<typeof DragonphoenixSchema>

export const EBANXSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ integrationKey: v.pipe(v.string(), v.description('EBANX integration key.')) }),
        v.description('EBANX credentials object.'),
      ),
    }),
  ]),
  v.description('EBANX config.'),
)

export type EBANX = v.InferOutput<typeof EBANXSchema>

export const EMS3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('EMS 3DS Servers.'),
)

export type EMS3dsServers = v.InferOutput<typeof EMS3dsServersSchema>

export const EMSSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          clientCertificate: v.pipe(v.string(), v.description('Client Certificate.')),
          clientCertificatePassword: v.pipe(
            v.string(),
            v.description('Client Certificate password.'),
          ),
          merchantName: v.optional(
            v.pipe(v.string(), v.description('Merchant Name for SFTP reconciliation.')),
          ),
          password: v.pipe(v.string(), v.description('EMS password.')),
          privateKey: v.pipe(v.string(), v.description('Private Key.')),
          privateKeyPassword: v.pipe(v.string(), v.description('Private key password.')),
          serverCertificate: v.pipe(v.string(), v.description('Server Certificate.')),
          sftpPrivateKey: v.optional(
            v.pipe(v.string(), v.description('SFTP reconciliation private key.')),
          ),
          storeId: v.pipe(v.string(), v.description('EMS store id.')),
          userId: v.pipe(v.string(), v.description('EMS account id.')),
        }),
        v.description('EMS credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              delay: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Automatic capture delay in hours.'),
              ),
            }),
          ),
          v.description('EMS settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(EMS3dsServersSchema),
    }),
  ]),
  v.description('EMS e-Commerce (XML) API config.'),
)

export type EMS = v.InferOutput<typeof EMSSchema>

export const EPGSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('Merchant ID.')),
          merchantKey: v.pipe(v.string(), v.description('Merchant key.')),
          merchantPassword: v.pipe(v.string(), v.description('Merchant password.')),
          productId: v.pipe(v.string(), v.description('Product ID.')),
        }),
        v.description('EPG credentials object.'),
      ),
    }),
  ]),
  v.description('EPG config.'),
)

export type EPG = v.InferOutput<typeof EPGSchema>

export const EProSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiSecretKey: v.pipe(v.string(), v.description('EPro API secret key.')) }),
        v.description('EPro credentials object.'),
      ),
    }),
  ]),
  v.description('EPro config.'),
)

export type EPro = v.InferOutput<typeof EProSchema>

export const EcorePaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        accountAuth: v.pipe(v.string(), v.description('EcorePay Account Auth.')),
        accountId: v.pipe(v.string(), v.description('EcorePay Account ID.')),
      }),
    }),
  ]),
  v.description('EcorePay Gateway config.'),
)

export type EcorePay = v.InferOutput<typeof EcorePaySchema>

export const ElavonSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          ssl_merchant_id: v.pipe(v.string(), v.description('Elavon merchant ID.')),
          ssl_pin: v.pipe(v.string(), v.description('Elavon pin.')),
          ssl_user_id: v.pipe(v.string(), v.description('Elavon user ID.')),
        }),
        v.description('Elavon credentials object.'),
      ),
    }),
  ]),
  v.description('Elavon config.'),
)

export type Elavon = v.InferOutput<typeof ElavonSchema>

export const ProblemSchema = v.intersect([DocumentedProblemSchema, DetailedProblemSchema])

export type Problem = v.InferOutput<typeof ProblemSchema>

export const ErrorSchema = v.intersect([
  ProblemSchema,
  v.partial(v.object({ error: v.pipe(v.string(), v.metadata({ deprecated: true })) })),
])

export type Error = v.InferOutput<typeof ErrorSchema>

export const EutellerSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ password: v.string(), username: v.string() }),
        v.description('Euteller credentials object.'),
      ),
    }),
  ]),
  v.description('Euteller config.'),
)

export type Euteller = v.InferOutput<typeof EutellerSchema>

export const FileCreateFromInlineSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The file description.'),
      v.metadata({ examples: ['My file description'] }),
    ),
  ),
  file: v.pipe(
    v.string(),
    v.description('The file in base64 encoded format.'),
    v.metadata({ examples: ['R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='] }),
  ),
  isPublic: v.optional(
    v.pipe(
      v.boolean(),
      v.description('The File visibility. If public a permalink is provided.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The file name used for downloading.'),
      v.metadata({ examples: ['logo.png'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The tags list.'),
      v.metadata({ examples: [['test', 'tags']] }),
    ),
  ),
})

export type FileCreateFromInline = v.InferOutput<typeof FileCreateFromInlineSchema>

export const FileCreateFromUrlSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The file description.'),
      v.metadata({ examples: ['My file description'] }),
    ),
  ),
  isPublic: v.optional(
    v.pipe(
      v.boolean(),
      v.description('The File visibility. If public a permalink is provided.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The file name used for downloading.'),
      v.metadata({ examples: ['logo.png'] }),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The tags list.'),
      v.metadata({ examples: [['test', 'tags']] }),
    ),
  ),
  url: v.pipe(
    v.string(),
    v.description('The URL of the file to upload.'),
    v.metadata({
      examples: ['https://blog.rebilly.com/wp-content/uploads/2017/09/rb_LogoInverted_Small.png'],
    }),
  ),
})

export type FileCreateFromUrl = v.InferOutput<typeof FileCreateFromUrlSchema>

export const FinTecSystemsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('FinTecSystems api key.')) }),
        v.description('FinTecSystems credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          recipientBIC: v.pipe(v.string(), v.description('BIC of the recipient account.')),
          recipientCountry: v.pipe(
            v.picklist(['AT', 'CH', 'DE']),
            v.description('Two letter country code.'),
          ),
          recipientHolder: v.pipe(
            v.string(),
            v.description('Account holder of the recipient account.'),
          ),
          recipientIBAN: v.pipe(v.string(), v.description('IBAN of the recipient account.')),
        }),
        v.description('FinTecSystems settings object.'),
      ),
    }),
  ]),
  v.description('FinTecSystems config.'),
)

export type FinTecSystems = v.InferOutput<typeof FinTecSystemsSchema>

export const FinraxSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Finrax API Key.')),
          apiSecret: v.pipe(v.string(), v.description('Finrax API Secret.')),
          businessId: v.pipe(v.string(), v.description('Finrax Business Id.')),
        }),
        v.description('Finrax credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({ tolerancePercentage: AmountAdjustmentToleranceSchema }),
          v.description('Finrax settings object.'),
        ),
      ),
    }),
  ]),
  v.description('Finrax config.'),
)

export type Finrax = v.InferOutput<typeof FinraxSchema>

export const FlexepinSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiKey: v.pipe(v.string(), v.description('Flexepin API Key.')),
        apiSecret: v.pipe(v.string(), v.description('Flexepin API Secret.')),
      }),
    }),
  ]),
  v.description('Flexepin Gateway config.'),
)

export type Flexepin = v.InferOutput<typeof FlexepinSchema>

export const ForteSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        accountId: v.pipe(v.string(), v.description('Forte Gateway account ID.')),
        apiAccessId: v.pipe(v.string(), v.description('Forte Gateway api access ID.')),
        apiSecretKey: v.pipe(v.string(), v.description('Forte Gateway api secret key.')),
        locationId: v.pipe(v.string(), v.description('Forte Gateway location ID.')),
      }),
    }),
  ]),
  v.description('Forte Gateway config.'),
)

export type Forte = v.InferOutput<typeof ForteSchema>

export const FundSendSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        clientId: v.pipe(v.string(), v.description('FundSend Gateway client ID.')),
        secretWord: v.pipe(v.string(), v.description('FundSend Gateway secret word.')),
      }),
    }),
  ]),
  v.description('FundSend Gateway config.'),
)

export type FundSend = v.InferOutput<typeof FundSendSchema>

export const GET3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('GET 3DS Servers.'),
)

export type GET3dsServers = v.InferOutput<typeof GET3dsServersSchema>

export const GETSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        accountId: v.pipe(v.string(), v.description('GET Gateway account ID.')),
      }),
      threeDSecureServer: v.optional(GET3dsServersSchema),
    }),
  ]),
  v.description('GET Gateway config.'),
)

export type GET = v.InferOutput<typeof GETSchema>

export const GatewayAccountLimitSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  cap: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
    ),
    v.metadata({ examples: [1000] }),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Gateway account limit created time.')),
  ),
  endTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The limit's current period end time. At this time, the limit will reset."),
      v.metadata({ readOnly: true }),
    ),
  ),
  frequency: v.optional(
    v.pipe(
      v.picklist(['daily', 'monthly']),
      v.description("The limit's period will reset according to the frequency."),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The gateway account limit identifier.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  startTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("The limit's current period start time."),
      v.metadata({ readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['monitoring', 'reached']),
      v.description('The gateway account limit status.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist(['count', 'money']),
      v.description(
        'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('Gateway account limit updated time.')),
  ),
  usage: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The limit's actual usage during this period."),
      v.metadata({ examples: [375], readOnly: true }),
    ),
  ),
})

export type GatewayAccountLimit = v.InferOutput<typeof GatewayAccountLimitSchema>

export const GatewayAccountLimitLinkSchema = LinkSchema

export type GatewayAccountLimitLink = v.InferOutput<typeof GatewayAccountLimitLinkSchema>

export const GigadatSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accessToken: v.pipe(v.string(), v.description('Gigadat access token.')),
          campaignId: v.pipe(v.string(), v.description('Gigadat campaign ID.')),
          securityToken: v.pipe(v.string(), v.description('Gigadat security token.')),
        }),
        v.description('Gigadat credentials object.'),
      ),
      settings: v.optional(
        v.object({
          sandbox: v.pipe(
            v.optional(v.boolean(), false),
            v.description('True if gateway account is in sandbox mode.'),
          ),
        }),
      ),
    }),
  ]),
  v.description('Gigadat config.'),
)

export type Gigadat = v.InferOutput<typeof GigadatSchema>

export const GlobalOneSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        sharedSecret: v.pipe(v.string(), v.description('GlobalOne Gateway shared secret.')),
        terminalId: v.pipe(v.string(), v.description('GlobalOne Gateway terminal ID.')),
      }),
    }),
  ]),
  v.description('GlobalOne Gateway config.'),
)

export type GlobalOne = v.InferOutput<typeof GlobalOneSchema>

export const GlobalWebhookEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Rebilly webhooks event type.'),
)

export type GlobalWebhookEventType = v.InferOutput<typeof GlobalWebhookEventTypeSchema>

export const GooneySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.pipe(
          v.looseObject({
            apiKey: v.pipe(v.string(), v.description('Gooney API key.')),
            apiPassword: v.optional(v.pipe(v.string(), v.description('Gooney API password.'))),
            apiSecret: v.pipe(v.string(), v.description('Gooney API secret.')),
            apiUser: v.optional(v.pipe(v.string(), v.description('Gooney API user.'))),
          }),
          v.check((input) => ['username', 'password'].every((key) => key in input)),
        ),
        v.description('Gooney credentials object.'),
      ),
    }),
  ]),
  v.description('Gooney config.'),
)

export type Gooney = v.InferOutput<typeof GooneySchema>

export const GpaysafeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ apiKey: v.pipe(v.string(), v.description('Gpaysafe apiKey.')) }),
    }),
  ]),
  v.description('Gpaysafe Gateway config.'),
)

export type Gpaysafe = v.InferOutput<typeof GpaysafeSchema>

export const GreenboxSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          clientId: v.pipe(v.string(), v.description('Greenbox client ID.')),
          clientSecret: v.pipe(v.string(), v.description('Greenbox client secret.')),
          locationId: v.pipe(v.string(), v.description('Greenbox location ID.')),
        }),
        v.description('Greenbox credentials object.'),
      ),
    }),
  ]),
  v.description('Greenbox config.'),
)

export type Greenbox = v.InferOutput<typeof GreenboxSchema>

export const HiPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiPassword: v.pipe(v.string(), v.description('HiPay API password.')),
          apiUsername: v.pipe(v.string(), v.description('HiPay API user name.')),
        }),
        v.description('HiPay credentials object.'),
      ),
    }),
  ]),
  v.description('HiPay config.'),
)

export type HiPay = v.InferOutput<typeof HiPaySchema>

export const IBANInstrumentSchema = v.pipe(
  v.intersect([
    BankAccountInstrumentSchema,
    v.object({
      accountNumber: v.pipe(
        v.string(),
        v.description(
          'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
        ),
        v.metadata({ writeOnly: true }),
      ),
      bankName: v.optional(v.pipe(v.string(), v.description('Bank name.'))),
      bic: v.optional(v.pipe(v.string(), v.description('Bank Identifier Code.'))),
      last4: v.optional(
        v.pipe(
          v.string(),
          v.description("Bank Account Number's last 4 digits."),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  ]),
  v.description('Bank account IBAN instrument.'),
)

export type IBANInstrument = v.InferOutput<typeof IBANInstrumentSchema>

export const ICEPAYSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('ICEPAY merchant ID.')),
          secretKey: v.pipe(v.string(), v.description('ICEPAY API secret key.')),
        }),
        v.description('ICEPAY credentials object.'),
      ),
    }),
  ]),
  v.description('ICEPAY config.'),
)

export type ICEPAY = v.InferOutput<typeof ICEPAYSchema>

export const INOVAPAYSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('INOVAPAY API key.')),
          apiSecret: v.pipe(v.string(), v.description('INOVAPAY API secret.')),
        }),
        v.description('INOVAPAY credentials object.'),
      ),
    }),
  ]),
  v.description('INOVAPAY config.'),
)

export type INOVAPAY = v.InferOutput<typeof INOVAPAYSchema>

export const IdentityMatchesSchema = v.partial(
  v.object({
    containsImage: v.pipe(
      v.boolean(),
      v.description('Flag that indicates if there is an image that contains a face on it.'),
      v.metadata({ examples: [true] }),
    ),
    dateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date of birth found on the document, null if not found.'),
    ),
    expiryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The expiry date found on the document, null if not found.'),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('The customer first name if it was matched, null otherwise.'),
      v.metadata({ examples: ['John'] }),
    ),
    hasMinimalAge: v.pipe(
      v.boolean(),
      v.description(
        'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    isIdentityDocument: v.pipe(
      v.boolean(),
      v.description('Flag that indicates if this looks like and ID.'),
      v.metadata({ examples: [true] }),
    ),
    isPublishedOnline: v.pipe(
      v.boolean(),
      v.description('If there is an exact match found online.'),
      v.metadata({ examples: [false] }),
    ),
    issueDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The issued date found on the document, null if not found.'),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('The customer last name if it was matched, null otherwise.'),
      v.metadata({ examples: ['Doe'] }),
    ),
    nationality: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(3)),
      v.description('The nationality found on the document, null otherwise.'),
      v.metadata({ examples: ['US'] }),
    ),
  }),
)

export type IdentityMatches = v.InferOutput<typeof IdentityMatchesSchema>

export const Ilixium3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Ilixium3dsServers 3DS Servers.'),
)

export type Ilixium3dsServers = v.InferOutput<typeof Ilixium3dsServersSchema>

export const IlixiumSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accountId: v.pipe(v.string(), v.description('Ilixium Gateway account ID.')),
          digestPassword: v.pipe(v.string(), v.description('Ilixium Gateway digest password.')),
          merchantId: v.pipe(v.string(), v.description('Ilixium Gateway merchant ID.')),
        }),
        v.description('Ilixium credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            platform: v.pipe(
              v.optional(v.picklist(['itix', 'tpg']), 'itix'),
              v.description('Direct API platform.'),
            ),
            useCreditEndpoint: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Use previous approval credit endpoint for payouts.'),
              ),
            ),
            useIpFrame: v.optional(
              v.pipe(v.boolean(), v.description('Force Ilixium to process via Ip Frame.')),
            ),
            useStandaloneCreditEndpoint: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Use standalone (token) credit endpoint for payouts.'),
              ),
            ),
          }),
          v.description('Ilixium settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(Ilixium3dsServersSchema),
    }),
  ]),
  v.description('Ilixium Gateway config.'),
)

export type Ilixium = v.InferOutput<typeof IlixiumSchema>

export const Ilixium3dsServerSchema = v.pipe(
  Ilixium3dsServersSchema,
  v.description('Ilixium Integrated.'),
)

export type Ilixium3dsServer = v.InferOutput<typeof Ilixium3dsServerSchema>

export const Ingenico3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Ingenico 3DS Servers.'),
)

export type Ingenico3dsServers = v.InferOutput<typeof Ingenico3dsServersSchema>

export const IngenicoSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiKeyId: v.pipe(v.string(), v.description('Ingenico Gateway api key ID.')),
        apiSecretKey: v.pipe(v.string(), v.description('Ingenico Gateway api secret key.')),
        merchantId: v.pipe(v.string(), v.description('Ingenico Gateway merchant ID.')),
        skipFraudService: v.optional(
          v.pipe(v.boolean(), v.description('Ingenico skip fraud service.')),
        ),
      }),
      threeDSecureServer: v.optional(Ingenico3dsServersSchema),
    }),
  ]),
  v.description('Ingenico Gateway config.'),
)

export type Ingenico = v.InferOutput<typeof IngenicoSchema>

export const Ingenico3dsServerSchema = v.pipe(
  Ingenico3dsServersSchema,
  v.description('Ingenico Integrated.'),
)

export type Ingenico3dsServer = v.InferOutput<typeof Ingenico3dsServerSchema>

export const InitialInvoiceEmbedSchema = v.pipe(
  v.partial(v.object({ initialInvoice: InvoiceSchema })),
  v.description('Initial Invoice object.'),
  v.metadata({ readOnly: true }),
)

export type InitialInvoiceEmbed = v.InferOutput<typeof InitialInvoiceEmbedSchema>

export const InitialInvoiceLinkSchema = LinkSchema

export type InitialInvoiceLink = v.InferOutput<typeof InitialInvoiceLinkSchema>

export const Inovio3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Inovio 3DS Servers.'),
)

export type Inovio3dsServers = v.InferOutput<typeof Inovio3dsServersSchema>

export const InovioSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description('Inovio password.')),
          username: v.pipe(v.string(), v.description('Inovio username.')),
        }),
        v.description('Inovio credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          merchantAccountId: v.pipe(v.string(), v.description('Inovio merchant account ID.')),
          productId: v.pipe(v.string(), v.description('Inovio product ID.')),
          websiteId: v.pipe(v.string(), v.description('Inovio website ID.')),
        }),
        v.description('Inovio settings object.'),
      ),
      threeDSecureServer: v.optional(Inovio3dsServersSchema),
    }),
  ]),
  v.description('Inovio config.'),
)

export type Inovio = v.InferOutput<typeof InovioSchema>

export const Inovio3dsServerSchema = v.pipe(
  Inovio3dsServersSchema,
  v.description('Inovio Integrated.'),
)

export type Inovio3dsServer = v.InferOutput<typeof Inovio3dsServerSchema>

export const InstaDebitSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('InstaDebit merchant account number.')),
          password: v.pipe(v.string(), v.description('InstaDebit merchant account password.')),
        }),
        v.description('InstaDebit credentials object.'),
      ),
    }),
  ]),
  v.description('InstaDebit config.'),
)

export type InstaDebit = v.InferOutput<typeof InstaDebitSchema>

export const IntuitSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        clientId: v.pipe(v.string(), v.description('The Intuit client_id key.')),
        clientSecret: v.pipe(v.string(), v.description('The Intuit client_secret key.')),
      }),
    }),
  ]),
  v.description('Intuit Gateway config.'),
)

export type Intuit = v.InferOutput<typeof IntuitSchema>

export const ValidationErrorExtensionsSchema = v.partial(
  v.object({
    invalidFields: v.pipe(
      v.array(
        v.partial(
          v.object({
            field: v.pipe(
              v.string(),
              v.description('The field name. Dot notation is used for nested object field names.'),
            ),
            message: v.string(),
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            { field: 'field1', message: 'field1 is invalid' },
            { field: 'subObject.field2', message: 'field2 is invalid' },
            { field: 'subObject.field2', message: 'another error in the field2' },
          ],
        ],
      }),
    ),
  }),
)

export type ValidationErrorExtensions = v.InferOutput<typeof ValidationErrorExtensionsSchema>

export const InvalidErrorSchema = v.pipe(
  v.intersect([ErrorSchema, ValidationErrorExtensionsSchema]),
  v.description('Invalid data was sent.'),
)

export type InvalidError = v.InferOutput<typeof InvalidErrorSchema>

export const InvoiceIssueSchema = v.partial(
  v.object({
    dueTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
    ),
    issuedTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
    ),
  }),
)

export type InvoiceIssue = v.InferOutput<typeof InvoiceIssueSchema>

export const InvoiceLinkSchema = LinkSchema

export type InvoiceLink = v.InferOutput<typeof InvoiceLinkSchema>

export const InvoiceReissueSchema = v.partial(
  v.object({
    dueTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Invoice due time. Will be set as current date-time if `null` or omitted.'),
    ),
  }),
)

export type InvoiceReissue = v.InferOutput<typeof InvoiceReissueSchema>

export const InvoiceTaxItemSchema = v.partial(
  v.object({
    amount: v.pipe(v.number(), v.description('Tax amount.')),
    description: v.pipe(v.string(), v.description('Tax description.')),
  }),
)

export type InvoiceTaxItem = v.InferOutput<typeof InvoiceTaxItemSchema>

export const InvoiceTimelineSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    extraData: TimelineExtraDataSchema,
    id: v.pipe(
      ResourceIdSchema,
      v.description('The Timeline message identifier string.'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(v.string(), v.description('The message that describes the message details.')),
    occurredTime: v.pipe(
      ServerTimestampSchema,
      v.description('Timeline message time.'),
      v.metadata({ readOnly: true }),
    ),
    triggeredBy: v.pipe(
      v.picklist(['rebilly', 'app', 'direct-api']),
      v.description('Shows who or what triggered the Timeline event.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Timeline message type.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type InvoiceTimeline = v.InferOutput<typeof InvoiceTimelineSchema>

export const InvoiceTransactionSchema = v.object({
  amount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
      ),
    ),
  ),
  transactionId: v.pipe(v.string(), v.description('Transaction to be applied to the invoice.')),
})

export type InvoiceTransaction = v.InferOutput<typeof InvoiceTransactionSchema>

export const InvoiceTransactionAllocationSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(v.union([InvoiceLinkSchema, TransactionLinkSchema])), v.length(2)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    amount: v.number(),
    currency: CurrencyCodeSchema,
    invoiceId: ResourceIdSchema,
    transactionId: ResourceIdSchema,
  }),
)

export type InvoiceTransactionAllocation = v.InferOutput<typeof InvoiceTransactionAllocationSchema>

export const IpayOptionsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          rcode: v.pipe(v.string(), v.description('Ipay Options rcode.')),
          sid: v.pipe(v.string(), v.description('Ipay Options website ID.')),
        }),
        v.description('Ipay Options credentials object.'),
      ),
      settings: v.pipe(
        v.partial(
          v.object({
            cardType: v.pipe(
              v.picklist(['ideal', 'idealqr', 'sofort']),
              v.description('Manually set the card_type for iDEAL.'),
            ),
            extraStep: v.pipe(
              v.boolean(),
              v.description('Show extra step for user to enter their email and DNI number.'),
            ),
            platform: v.pipe(
              v.picklist(['SOAP', 'TxHandler', 'SecureHosted']),
              v.description('Platform which IpayOptions will process.'),
            ),
            subdomain: v.pipe(
              v.picklist(['miglite', 'w88asiapay']),
              v.description('Subdomain to use when sending request to IpayOptions.'),
            ),
          }),
        ),
        v.description('Ipay Options settings object.'),
      ),
    }),
  ]),
  v.description('Ipay Options config.'),
)

export type IpayOptions = v.InferOutput<typeof IpayOptionsSchema>

export const JetPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        TerminalID: v.pipe(v.string(), v.description('JetPay Gateway terminal ID.')),
      }),
    }),
  ]),
  v.description('JetPay Gateway config.'),
)

export type JetPay = v.InferOutput<typeof JetPaySchema>

export const JetonSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ apiKey: v.pipe(v.string(), v.description('Jeton apiKey.')) }),
      settings: v.optional(
        v.object({
          method: v.pipe(
            v.picklist(['CHECKOUT', 'DIRECT', 'QR', 'JETGO']),
            v.description("Jeton's method."),
          ),
        }),
      ),
    }),
  ]),
  v.description('Jeton Gateway config.'),
)

export type Jeton = v.InferOutput<typeof JetonSchema>

export const KhelocardSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('API key.')),
          apiSecret: v.pipe(v.string(), v.description('API secret.')),
          merchantId: v.pipe(v.string(), v.description('Merchant ID.')),
          referrer: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The referrer URL registered on Khelocard.'),
          ),
        }),
        v.description('Credentials object.'),
      ),
    }),
  ]),
  v.description('Khelocard config.'),
)

export type Khelocard = v.InferOutput<typeof KhelocardSchema>

export const KhelocardCardSchema = v.partial(
  v.object({
    _embedded: v.pipe(
      v.pipe(v.array(v.union([CustomerEmbedSchema])), v.minLength(1)),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    _links: v.pipe(
      v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
      v.description('Links related to the resource.'),
      v.metadata({ readOnly: true }),
    ),
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    createdTime: v.pipe(
      ServerTimestampSchema,
      v.description('The payment instrument created time.'),
    ),
    customFields: ResourceCustomFieldsSchema,
    customerId: v.pipe(ResourceIdSchema, v.description("Customer's ID.")),
    expMonth: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Khelocard card's expiration month."),
    ),
    expYear: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Khelocard card's expiration year."),
    ),
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      ),
    ),
    id: v.pipe(ResourceIdSchema, v.description('The payment instrument ID.')),
    last4: v.pipe(v.string(), v.description("The number's last 4 digits.")),
    method: v.pipe(v.literal('Khelocard'), v.description('The method of payment instrument.')),
    number: v.pipe(v.string(), v.description("Khelocard card's masked number.")),
    riskMetadata: RiskMetadataSchema,
    status: v.pipe(
      v.picklist(['active', 'deactivated']),
      v.description('The payment instrument status.'),
    ),
    updatedTime: v.pipe(
      ServerTimestampSchema,
      v.description('The payment instrument updated time.'),
    ),
  }),
)

export type KhelocardCard = v.InferOutput<typeof KhelocardCardSchema>

export const KonnektiveSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          loginId: v.pipe(v.string(), v.description('Konnektive API login ID.')),
          password: v.pipe(v.string(), v.description('Konnektive API password.')),
        }),
        v.description('Credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          campaignId: v.pipe(
            v.string(),
            v.description('Konnektive campaign ID for which the order is being placed.'),
          ),
          productId: v.pipe(
            v.string(),
            v.description('Konnektive campaign product ID for which the order is being placed.'),
          ),
        }),
        v.description('Settings object.'),
      ),
    }),
  ]),
  v.description('Konnektive config.'),
)

export type Konnektive = v.InferOutput<typeof KonnektiveSchema>

export const KycDocumentSchema = v.intersect([
  CommonKycDocumentSchema,
  v.partial(
    v.object({
      customerId: v.pipe(ResourceIdSchema, v.description("The сustomer's ID.")),
      matchLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
        v.description('The level of strictness for the document matches.'),
        v.metadata({ examples: [2] }),
      ),
      notes: v.pipe(v.nullable(v.string()), v.description('Reviewer notes.')),
      reason: v.pipe(v.string(), v.description('Reason for uploading.')),
      reviewTime: v.pipe(
        v.nullable(ServerTimestampSchema),
        v.description('Date and time of manual review.'),
      ),
      reviewerId: v.pipe(
        v.nullable(ResourceIdSchema),
        v.description("Reviewer's user ID."),
        v.metadata({ readOnly: true }),
      ),
      reviewerName: v.pipe(
        v.nullable(v.string()),
        v.description("Reviewer's first and last name."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type KycDocument = v.InferOutput<typeof KycDocumentSchema>

export const ProofOfIdentitySchema = v.intersect([
  KycDocumentSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.pipe(
          v.array(v.union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema])),
          v.minLength(3),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      documentMatches: v.pipe(
        v.partial(
          v.object({
            data: IdentityMatchesSchema,
            score: v.pipe(
              v.number(),
              v.description(
                'The calculated score that represents the % of confidence that this ID represents the given customer.',
              ),
              v.metadata({ examples: [0.75] }),
            ),
          }),
        ),
        v.metadata({ readOnly: true }),
      ),
      parsedData: v.pipe(
        v.partial(
          v.object({
            data: IdentityMatchesSchema,
            score: v.pipe(
              v.number(),
              v.description(
                'The calculated score that represents the % of confidence that this ID represents the given customer.',
              ),
              v.metadata({ examples: [0.75] }),
            ),
          }),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ProofOfIdentity = v.InferOutput<typeof ProofOfIdentitySchema>

export const ProofOfAddressSchema = v.intersect([
  KycDocumentSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.pipe(
          v.array(v.union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema])),
          v.minLength(3),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
      documentMatches: v.pipe(
        v.partial(
          v.object({
            data: AddressMatchesSchema,
            score: v.pipe(
              v.number(),
              v.description(
                'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
              ),
              v.metadata({ examples: [0.75] }),
            ),
          }),
        ),
        v.metadata({ readOnly: true }),
      ),
      parsedData: v.pipe(
        v.partial(
          v.object({
            data: AddressMatchesSchema,
            score: v.pipe(
              v.number(),
              v.description(
                'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
              ),
              v.metadata({ examples: [0.75] }),
            ),
          }),
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ProofOfAddress = v.InferOutput<typeof ProofOfAddressSchema>

export const ProofOfFundsSchema = KycDocumentSchema

export type ProofOfFunds = v.InferOutput<typeof ProofOfFundsSchema>

export const ProofOfPurchaseSchema = KycDocumentSchema

export type ProofOfPurchase = v.InferOutput<typeof ProofOfPurchaseSchema>

export const KycDocument2Schema = v.union([
  v.intersect([ProofOfIdentitySchema, v.object({ documentType: v.literal('identity-proof') })]),
  v.intersect([ProofOfAddressSchema, v.object({ documentType: v.literal('address-proof') })]),
  v.intersect([ProofOfFundsSchema, v.object({ documentType: v.literal('funds-proof') })]),
  v.intersect([ProofOfPurchaseSchema, v.object({ documentType: v.literal('purchase-proof') })]),
])

export type KycDocument2 = v.InferOutput<typeof KycDocument2Schema>

export const KycDocumentLinkSchema = LinkSchema

export type KycDocumentLink = v.InferOutput<typeof KycDocumentLinkSchema>

export const KycDocumentsLinkSchema = LinkSchema

export type KycDocumentsLink = v.InferOutput<typeof KycDocumentsLinkSchema>

export const KycGathererLinkSchema = LinkSchema

export type KycGathererLink = v.InferOutput<typeof KycGathererLinkSchema>

export const KycRequestSchema = v.intersect([
  CommonKycRequestSchema,
  v.object({
    _links: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.union([SelfLinkSchema, KycDocumentsLinkSchema, KycGathererLinkSchema])),
          v.minLength(1),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    customerId: v.pipe(ResourceIdSchema, v.description("The сustomer's ID.")),
    matchLevel: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
        v.description('The level of strictness for the document matches.'),
        v.metadata({ examples: [2] }),
      ),
    ),
    reason: v.optional(v.pipe(v.string(), v.description('Reason for uploading.'))),
  }),
])

export type KycRequest = v.InferOutput<typeof KycRequestSchema>

export const LPGSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          payoutPassword: v.optional(
            v.pipe(v.string(), v.description('LPG payout account password.')),
          ),
          payoutUsername: v.optional(
            v.pipe(v.string(), v.description('LPG payout account username.')),
          ),
          publicKey: v.pipe(v.string(), v.description('LPG public API key.')),
          secureKey: v.pipe(v.string(), v.description('LPG secure API key.')),
        }),
        v.description('LPG credentials object.'),
      ),
    }),
  ]),
  v.description('LPG config.'),
)

export type LPG = v.InferOutput<typeof LPGSchema>

export const MiFinitySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accountHolderId: v.string(),
          apiKey: v.string(),
          mifinityAccountNumber: v.string(),
        }),
        v.description('MiFinity credentials object.'),
      ),
    }),
  ]),
  v.description('MiFinity config.'),
)

export type MiFinity = v.InferOutput<typeof MiFinitySchema>

export const MonerisSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiToken: v.pipe(v.string(), v.description('Moneris Gateway api token.')),
        storeId: v.pipe(v.string(), v.description('Moneris Gateway store ID.')),
      }),
    }),
  ]),
  v.description('Moneris Gateway config.'),
)

export type Moneris = v.InferOutput<typeof MonerisSchema>

export const MtaPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        accountId: v.pipe(v.string(), v.description('MTA Pay Gateway account ID.')),
        md5key: v.pipe(v.string(), v.description('MTA Pay Gateway md5key.')),
        partyId: v.pipe(v.string(), v.description('MTA Pay Gateway party ID.')),
      }),
      settings: v.pipe(
        v.object({
          goods: v.pipe(v.string(), v.description('MTA Pay Gateway goods.')),
          mobilePay: v.pipe(v.string(), v.description('MTA Pay Gateway mobile pay param.')),
        }),
        v.description('MTA Pay settings object.'),
      ),
    }),
  ]),
  v.description('MTA Pay Gateway config.'),
)

export type MtaPay = v.InferOutput<typeof MtaPaySchema>

export const MuchBetterSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('MuchBetter api key.')),
          merchantAccountId: v.pipe(v.string(), v.description('MuchBetter merchant account ID.')),
        }),
        v.description('MuchBetter credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            brandName: v.optional(
              v.pipe(
                v.string(),
                v.description('MuchBetter brand name used for reporting and logo.'),
              ),
            ),
            hasPhoneNumberRequest: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Request phone number before submitting the request to MuchBetter.'),
            ),
          }),
          v.description('MuchBetter settings object.'),
        ),
      ),
    }),
  ]),
  v.description('MuchBetter config.'),
)

export type MuchBetter = v.InferOutput<typeof MuchBetterSchema>

export const MyFatoorahSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('MyFatoorah api key.')) }),
        v.description('MyFatoorah credentials object.'),
      ),
    }),
  ]),
  v.description('MyFatoorah config.'),
)

export type MyFatoorah = v.InferOutput<typeof MyFatoorahSchema>

export const NGenius3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('NGenius 3DS Servers.'),
)

export type NGenius3dsServers = v.InferOutput<typeof NGenius3dsServersSchema>

export const NGeniusSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('NGenius API key.')),
          outletId: v.pipe(v.string(), v.description('NGenius outlet ID.')),
        }),
        v.description('NGenius credentials object.'),
      ),
      threeDSecureServer: v.optional(NGenius3dsServersSchema),
    }),
  ]),
  v.description('NGenius config.'),
)

export type NGenius = v.InferOutput<typeof NGeniusSchema>

export const NGenius3dsServerSchema = v.pipe(
  NGenius3dsServersSchema,
  v.description('NGenius Integrated.'),
)

export type NGenius3dsServer = v.InferOutput<typeof NGenius3dsServerSchema>

export const NMI3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('NMI 3DS Servers.'),
)

export type NMI3dsServers = v.InferOutput<typeof NMI3dsServersSchema>

export const NMISchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        password: v.pipe(v.string(), v.description('NMI Gateway store ID.')),
        username: v.pipe(v.string(), v.description('NMI Gateway api token.')),
      }),
      settings: v.optional(
        v.object({
          disableStoredCredentials: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Disable NMI Stored Credentials (CIT/MIT).'),
          ),
        }),
      ),
      threeDSecureServer: v.optional(NMI3dsServersSchema),
    }),
  ]),
  v.description('NMI Gateway config.'),
)

export type NMI = v.InferOutput<typeof NMISchema>

export const NeosurfSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('Neosurf merchant ID.')),
          secretKey: v.pipe(v.string(), v.description('Neosurf API secret key.')),
        }),
        v.description('Neosurf credentials object.'),
      ),
    }),
  ]),
  v.description('Neosurf config.'),
)

export type Neosurf = v.InferOutput<typeof NeosurfSchema>

export const NetbankingSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          midcode: v.pipe(v.string(), v.description('Netbanking MID code.')),
          midsecret: v.pipe(v.string(), v.description('Netbanking MID secret key.')),
        }),
        v.description('Netbanking credentials object.'),
      ),
    }),
  ]),
  v.description('Netbanking config.'),
)

export type Netbanking = v.InferOutput<typeof NetbankingSchema>

export const NetellerSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          paysafePaymentsApiPassword: v.pipe(
            v.string(),
            v.description('Neteller App Paysafe Payments API Password for a private key.'),
          ),
          paysafePaymentsApiUsername: v.pipe(
            v.string(),
            v.description('Neteller App Paysafe Payments API Username for a private key.'),
          ),
        }),
        v.description('Neteller credentials object.'),
      ),
      settings: v.optional(
        v.partial(
          v.object({
            populateCustomerEmail: v.pipe(
              v.boolean(),
              v.description('Populate customer email for payment.'),
            ),
          }),
        ),
      ),
    }),
  ]),
  v.description('Neteller Gateway config.'),
)

export type Neteller = v.InferOutput<typeof NetellerSchema>

export const NinjaWalletSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('NinjaWallet api key.')),
          passphrase: v.pipe(v.string(), v.description('NinjaWallet passphrase.')),
          secret: v.pipe(v.string(), v.description('NinjaWallet secret.')),
        }),
        v.description('NinjaWallet credentials object.'),
      ),
    }),
  ]),
  v.description('NinjaWallet config.'),
)

export type NinjaWallet = v.InferOutput<typeof NinjaWalletSchema>

export const NuaPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          nuaPayAccountId: v.pipe(v.string(), v.description('NuaPay account ID.')),
          nuaPayApiKey: v.pipe(v.string(), v.description('NuaPay api key.')),
          nuaPayCommonName: v.pipe(v.string(), v.description('NuaPay common name.')),
          nuaPayOriginatorIban: v.pipe(v.string(), v.description('NuaPay origiantor IBAN.')),
          nuaPayPrivateKey: v.pipe(v.string(), v.description('NuaPay private key.')),
          nuaPaySerialNumber: v.pipe(v.string(), v.description('NuaPay serial number.')),
        }),
        v.description('NuaPay credentials object.'),
      ),
    }),
  ]),
  v.description('NuaPay Gateway config.'),
)

export type NuaPay = v.InferOutput<typeof NuaPaySchema>

export const OchaPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiPassword: v.pipe(v.string(), v.description('OchaPay Gateway api password.')),
        apiUsername: v.pipe(v.string(), v.description('OchaPay Gateway username.')),
        secretWord: v.pipe(v.string(), v.description('OchaPay Gateway secret word.')),
      }),
    }),
  ]),
  v.description('OchaPay Gateway config.'),
)

export type OchaPay = v.InferOutput<typeof OchaPaySchema>

export const OnRampSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.string() }),
        v.description('OnRamp credentials object.'),
      ),
    }),
  ]),
  v.description('OnRamp config.'),
)

export type OnRamp = v.InferOutput<typeof OnRampSchema>

export const RecentInvoiceEmbedSchema = v.pipe(
  v.partial(v.object({ recentInvoice: InvoiceSchema })),
  v.description('Recent Invoice object.'),
  v.metadata({ readOnly: true }),
)

export type RecentInvoiceEmbed = v.InferOutput<typeof RecentInvoiceEmbedSchema>

export const RecentInvoiceLinkSchema = LinkSchema

export type RecentInvoiceLink = v.InferOutput<typeof RecentInvoiceLinkSchema>

export const SubscriptionMetadataSchema = v.partial(
  v.object({
    _embedded: v.pipe(
      v.pipe(
        v.array(
          v.union([
            RecentInvoiceEmbedSchema,
            InitialInvoiceEmbedSchema,
            CustomerEmbedSchema,
            WebsiteEmbedSchema,
            LeadSourceEmbedSchema,
          ]),
        ),
        v.minLength(1),
      ),
      v.description(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
    _links: v.pipe(
      v.pipe(
        v.array(
          v.union([
            SelfLinkSchema,
            CustomerLinkSchema,
            InitialInvoiceLinkSchema,
            RecentInvoiceLinkSchema,
            WebsiteLinkSchema,
            ApprovalUrlLinkSchema,
          ]),
        ),
        v.minLength(1),
      ),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    createdTime: v.pipe(ServerTimestampSchema, v.description('Order created time.')),
    customFields: ResourceCustomFieldsSchema,
    revision: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ),
      v.metadata({ readOnly: true }),
    ),
    riskMetadata: v.pipe(
      v.nullable(RiskMetadataSchema),
      v.description(
        'Risk metadata. If null, the value would coalesce to the risk metadata captured when creating the payment token.',
      ),
      v.metadata({
        examples: [{ $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' }],
      }),
    ),
    updatedTime: v.pipe(ServerTimestampSchema, v.description('Order updated time.')),
  }),
)

export type SubscriptionMetadata = v.InferOutput<typeof SubscriptionMetadataSchema>

export const OneTimeOrderSchema = v.intersect([
  CommonOneTimeOrderSchema,
  v.partial(
    v.object({
      customerId: v.pipe(ResourceIdSchema, v.description('The customer identifier string.')),
    }),
  ),
  SubscriptionMetadataSchema,
])

export type OneTimeOrder = v.InferOutput<typeof OneTimeOrderSchema>

export const OnlineueberweisenSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Onlineueberweisen API Key.')),
          nuaPayAccountId: v.optional(
            v.pipe(v.string(), v.description('NuaPay account ID for reconciliation.')),
          ),
          nuaPayApiKey: v.optional(
            v.pipe(v.string(), v.description('NuaPay API Key for reconciliation.')),
          ),
        }),
        v.description('Onlineueberweisen credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          payformCode: v.pipe(
            v.optional(v.string(), 'default'),
            v.description('Onlineueberweisen payform code to use customized Payform template.'),
          ),
        }),
        v.description('Onlineueberweisen settings object.'),
      ),
    }),
  ]),
  v.description('Onlineueberweisen config.'),
)

export type Onlineueberweisen = v.InferOutput<typeof OnlineueberweisenSchema>

export const OrderTimelineSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    extraData: TimelineExtraDataSchema,
    id: v.pipe(
      ResourceIdSchema,
      v.description('The Timeline message identifier string.'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(v.string(), v.description('The message that describes the message details.')),
    occurredTime: v.pipe(
      ServerTimestampSchema,
      v.description('Timeline message time.'),
      v.metadata({ readOnly: true }),
    ),
    triggeredBy: v.pipe(
      v.picklist(['rebilly', 'app', 'direct-api']),
      v.description('Shows who or what triggered the Timeline message.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Timeline message type.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type OrderTimeline = v.InferOutput<typeof OrderTimelineSchema>

export const EMerchantPay3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('eMerchantPay 3DS Servers.'),
)

export type EMerchantPay3dsServers = v.InferOutput<typeof EMerchantPay3dsServersSchema>

export const VantivLitle3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('VantivLitle 3DS Servers.'),
)

export type VantivLitle3dsServers = v.InferOutput<typeof VantivLitle3dsServersSchema>

export const Walpay3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Walpay 3DS Servers.'),
)

export type Walpay3dsServers = v.InferOutput<typeof Walpay3dsServersSchema>

export const Worldpay3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Worldpay 3DS Servers.'),
)

export type Worldpay3dsServers = v.InferOutput<typeof Worldpay3dsServersSchema>

export const OtherSchema = v.pipe(
  v.intersect([
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
  ]),
  v.description('Other.'),
)

export type Other = v.InferOutput<typeof OtherSchema>

export const Paay3dsServerSchema = v.pipe(
  v.intersect([
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
    v.object({
      apiKey: v.pipe(v.string(), v.description('Paay ApiKey.')),
      mpiUrl: v.pipe(v.string(), v.description('Paay 3DS Server url.')),
      sandboxMpiUrl: v.pipe(v.string(), v.description('Paay sandbox 3DS Server url.')),
      secret: v.pipe(v.string(), v.description('Paay secret.')),
    }),
  ]),
  v.description('Paay.'),
)

export type Paay3dsServer = v.InferOutput<typeof Paay3dsServerSchema>

export const PagsmileSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        appId: v.pipe(v.string(), v.description('Pagsmile app ID.')),
        merchantId: v.pipe(v.string(), v.description('Pagsmile merchant ID.')),
        secretKey: v.pipe(v.string(), v.description('Pagsmile secret key.')),
      }),
    }),
  ]),
  v.description('Pagsmile Gateway config.'),
)

export type Pagsmile = v.InferOutput<typeof PagsmileSchema>

export const Panamerican3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Panamerican 3DS Servers.'),
)

export type Panamerican3dsServers = v.InferOutput<typeof Panamerican3dsServersSchema>

export const PanamericanSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          key: v.pipe(v.string(), v.description("Panamerican's key.")),
          password: v.pipe(v.string(), v.description("Panamerican's Password.")),
        }),
        v.description('Panamerican credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          convertToAscii: v.optional(
            v.pipe(v.boolean(), v.description('Will convert all chars to ascii.')),
          ),
          extraStep: v.pipe(
            v.boolean(),
            v.description('Show extra step for user to enter their ID number.'),
          ),
        }),
        v.description('Panamerican settings object.'),
      ),
      threeDSecureServer: v.optional(Panamerican3dsServersSchema),
    }),
  ]),
  v.description('Panamerican config.'),
)

export type Panamerican = v.InferOutput<typeof PanamericanSchema>

export const Panamerican3dsServerSchema = v.pipe(
  Panamerican3dsServersSchema,
  v.description('Panamerican Integrated.'),
)

export type Panamerican3dsServer = v.InferOutput<typeof Panamerican3dsServerSchema>

export const PandaGatewaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiCode: v.pipe(v.string(), v.description('Panda Gateway api code.')),
        merchantCode: v.pipe(v.string(), v.description('Panda Gateway merchant code.')),
        signKey: v.pipe(v.string(), v.description('Panda Gateway sign key.')),
      }),
    }),
  ]),
  v.description('Panda Gateway config.'),
)

export type PandaGateway = v.InferOutput<typeof PandaGatewaySchema>

export const ParamountEftSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchant_id: v.pipe(v.string(), v.description('Merchant account ID.')),
          merchant_pass: v.pipe(v.string(), v.description('Merchant account password.')),
          payee: v.pipe(v.string(), v.description('Merchant name/descriptor.')),
        }),
        v.description('Paramount credentials object.'),
      ),
    }),
  ]),
  v.description('Paramount config.'),
)

export type ParamountEft = v.InferOutput<typeof ParamountEftSchema>

export const ParamountInteracSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          encryptionKey: v.pipe(v.string(), v.description('ParamountInterac encryption key.')),
          merchantId: v.pipe(v.string(), v.description('ParamountInterac merchant ID.')),
          password: v.pipe(v.string(), v.description('ParamountInterac password for query.')),
        }),
        v.description('ParamountInterac credentials object.'),
      ),
      settings: v.optional(
        v.object({
          sandbox: v.pipe(
            v.optional(v.boolean(), false),
            v.description('True if gateway account is in sandbox mode.'),
          ),
        }),
      ),
    }),
  ]),
  v.description('ParamountInterac config.'),
)

export type ParamountInterac = v.InferOutput<typeof ParamountInteracSchema>

export const Pay4FunSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('Pay4Fun merchant ID.')),
          merchantKey: v.pipe(v.string(), v.description('Pay4Fun merchant key.')),
          merchantSecret: v.pipe(v.string(), v.description('Pay4Fun merchant secret.')),
        }),
        v.description('Pay4Fun credentials object.'),
      ),
    }),
  ]),
  v.description('Pay4Fun config.'),
)

export type Pay4Fun = v.InferOutput<typeof Pay4FunSchema>

export const PayCashSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          emisor: v.pipe(v.string(), v.description('Identify of the company.')),
          token: v.pipe(v.string(), v.description('Token.')),
        }),
        v.description('PayCash credentials object.'),
      ),
    }),
  ]),
  v.description('PayCash config.'),
)

export type PayCash = v.InferOutput<typeof PayCashSchema>

export const PayClubSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.pipe(
          v.looseObject({
            accountNumber: v.string(),
            merchantId: v.optional(v.string()),
            signKey: v.string(),
          }),
          v.check((input) => ['apiKey'].every((key) => key in input)),
        ),
        v.description('PayClub credentials object.'),
      ),
      settings: v.optional(
        v.partial(
          v.object({ use3DSChannel: v.pipe(v.boolean(), v.description('Use 3DS channel.')) }),
        ),
      ),
    }),
  ]),
  v.description('PayClub config.'),
)

export type PayClub = v.InferOutput<typeof PayClubSchema>

export const PayPalSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      settings: v.pipe(
        v.object({
          enableGuestCheckout: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow users without PayPal accounts to pay using credit or debit cards.',
            ),
          ),
          redirectUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL where the user will be redirected after authorizing the account on PayPal.',
            ),
          ),
        }),
        v.description('PayPal settings object.'),
      ),
    }),
  ]),
  v.description('PayPal Gateway config.'),
)

export type PayPal = v.InferOutput<typeof PayPalSchema>

export const PayPalAccountSchema = v.intersect([
  CommonPayPalAccountSchema,
  v.partial(
    v.object({
      _embedded: v.pipe(
        v.pipe(v.array(v.union([AuthTransactionEmbedSchema, CustomerEmbedSchema])), v.minLength(1)),
        v.description(
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        ),
        v.metadata({ readOnly: true }),
      ),
      _links: v.pipe(
        v.pipe(
          v.array(
            v.union([
              SelfLinkSchema,
              CustomerLinkSchema,
              AuthTransactionLinkSchema,
              ApprovalUrlLinkSchema,
            ]),
          ),
          v.minLength(1),
        ),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type PayPalAccount = v.InferOutput<typeof PayPalAccountSchema>

export const PayTabsSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ clientKey: v.string(), profileId: v.string(), serverKey: v.string() }),
        v.description('PayTabs credentials object.'),
      ),
    }),
  ]),
  v.description('PayTabs config.'),
)

export type PayTabs = v.InferOutput<typeof PayTabsSchema>

export const PayULatamSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accountId: v.pipe(v.string(), v.description('PayULatam account id.')),
          apiKey: v.pipe(v.string(), v.description('PayULatam API key.')),
          apiLogin: v.pipe(v.string(), v.description('PayULatam API login.')),
          merchantId: v.pipe(v.string(), v.description('PayULatam merchant id.')),
        }),
        v.description('PayULatam credentials object.'),
      ),
    }),
  ]),
  v.description('PayULatam config.'),
)

export type PayULatam = v.InferOutput<typeof PayULatamSchema>

export const PayeezySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiKey: v.pipe(v.string(), v.description('API Key.')),
        apiSecret: v.pipe(v.string(), v.description('API Secret.')),
        merchantId: v.pipe(v.string(), v.description('Payeezy Merchant ID.')),
        merchantToken: v.pipe(v.string(), v.description('Merchant Token.')),
      }),
    }),
  ]),
  v.description('Payeezy Gateway config.'),
)

export type Payeezy = v.InferOutput<typeof PayeezySchema>

export const PayflowSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(
            v.string(),
            v.description('The password you defined while registering for the account.'),
          ),
          user: v.pipe(
            v.string(),
            v.description(
              'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
            ),
          ),
          vendor: v.pipe(
            v.string(),
            v.description('Your merchant login ID created when you registered for the account.'),
          ),
        }),
        v.description('Payflow credentials object.'),
      ),
    }),
  ]),
  v.description('Payflow config.'),
)

export type Payflow = v.InferOutput<typeof PayflowSchema>

export const PaymenTechnologiesSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiKey: v.pipe(
          v.string(),
          v.description('PaymenTechnologies API key required for query operations.'),
        ),
        authenticateId: v.pipe(
          v.string(),
          v.description('PaymenTechnologies Gateway authenticate ID.'),
        ),
        authenticatePw: v.pipe(
          v.string(),
          v.description('PaymenTechnologies Gateway authenticate password.'),
        ),
        publicKey: v.pipe(v.string(), v.description('PaymenTechnologies Gateway API public key.')),
        secretKey: v.pipe(v.string(), v.description('PaymenTechnologies Gateway API secret key.')),
      }),
      settings: v.optional(
        v.partial(
          v.object({ use3DSEndpoint: v.pipe(v.boolean(), v.description('Use 3DS endpoint.')) }),
        ),
      ),
    }),
  ]),
  v.description('PaymenTechnologies Gateway config.'),
)

export type PaymenTechnologies = v.InferOutput<typeof PaymenTechnologiesSchema>

export const PaymentAsiaSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.string() }),
        v.description('PaymentAsia credentials object.'),
      ),
    }),
  ]),
  v.description('PaymentAsia config.'),
)

export type PaymentAsia = v.InferOutput<typeof PaymentAsiaSchema>

export const PaymentCardCreatePlainSchema = v.object({
  billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description("The Customer's ID.")),
  cvv: v.optional(
    v.pipe(
      v.string(),
      v.description("Card's cvv (card verification value)."),
      v.metadata({ writeOnly: true }),
    ),
  ),
  expMonth: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
  expYear: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
  method: v.pipe(v.literal('payment-card'), v.description('The method of payment instrument.')),
  pan: v.pipe(
    v.string(),
    v.description('The card PAN (Primary Account Number).'),
    v.metadata({ writeOnly: true }),
  ),
  riskMetadata: v.optional(RiskMetadataSchema),
})

export type PaymentCardCreatePlain = v.InferOutput<typeof PaymentCardCreatePlainSchema>

export const PaymentCardCreateTokenSchema = v.object({
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description("The Customer's ID.")),
  token: v.pipe(v.string(), v.description('PaymentCardToken ID.')),
})

export type PaymentCardCreateToken = v.InferOutput<typeof PaymentCardCreateTokenSchema>

export const PaymentCardDigitalWalletFeatureSchema = v.partial(
  v.object({
    name: v.pipe(v.picklist(['Google Pay', 'Apple Pay']), v.description('The feature name.')),
  }),
)

export type PaymentCardDigitalWalletFeature = v.InferOutput<
  typeof PaymentCardDigitalWalletFeatureSchema
>

export const PaymentCardUpdatePlainSchema = v.partial(
  v.object({
    billingAddress: v.pipe(ContactObjectSchema, v.description('The billing address.')),
    customFields: ResourceCustomFieldsSchema,
    cvv: v.pipe(v.string(), v.description("Card's cvv (card verification value).")),
    expMonth: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
    expYear: v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
    stickyGatewayAccountId: v.pipe(ResourceIdSchema, v.description('Sticky gateway account ID.')),
  }),
)

export type PaymentCardUpdatePlain = v.InferOutput<typeof PaymentCardUpdatePlainSchema>

export const PaymentInstrument2Schema = v.union([
  PaymentCardSchema,
  BankAccountSchema,
  PayPalAccountSchema,
  KhelocardCardSchema,
  AlternativePaymentInstrument2Schema,
])

export type PaymentInstrument2 = v.InferOutput<typeof PaymentInstrument2Schema>

export const PaymentInstrumentCreateTokenSchema = v.object({
  customFields: v.optional(ResourceCustomFieldsSchema),
  customerId: v.pipe(ResourceIdSchema, v.description("The customer's ID.")),
  token: v.pipe(v.string(), v.description('Payment token ID.')),
})

export type PaymentInstrumentCreateToken = v.InferOutput<typeof PaymentInstrumentCreateTokenSchema>

export const PaymentInstrumentUpdateTokenSchema = v.partial(
  v.object({
    billingAddress: v.pipe(
      ContactObjectSchema,
      v.description('The billing address (if supplied – overrides billing address from token).'),
    ),
    customFields: ResourceCustomFieldsSchema,
    token: v.pipe(v.string(), v.description('Payment token ID.')),
  }),
)

export type PaymentInstrumentUpdateToken = v.InferOutput<typeof PaymentInstrumentUpdateTokenSchema>

export const PaymentsOSSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({ credentials: v.object({ appId: v.string(), privateKey: v.string() }) }),
  ]),
  v.description('PaymentsOS config.'),
)

export type PaymentsOS = v.InferOutput<typeof PaymentsOSSchema>

export const PaymeroSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('Paymero API key.')) }),
        v.description('Paymero credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            amountExceeded: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Decline transactions when the amount received exceeds the amount requested.',
              ),
            ),
            mainCurrency: v.optional(
              v.pipe(
                v.picklist(['TRX', 'ETH']),
                v.description('This will be the blockchain on which currency runs.'),
              ),
            ),
            targetCurrency: v.optional(
              v.pipe(
                v.pipe(v.string(), v.codePoints(3)),
                v.description(
                  'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
                ),
                v.metadata({ examples: ['USD'] }),
              ),
            ),
          }),
          v.description('Paymero settings object.'),
        ),
      ),
    }),
  ]),
  v.description('Paymero config.'),
)

export type Paymero = v.InferOutput<typeof PaymeroSchema>

export const PayoutRequestSchema = CommonTransactionRequestSchema

export type PayoutRequest = v.InferOutput<typeof PayoutRequestSchema>

export const PayrSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiSecurityToken: v.optional(
          v.pipe(
            v.string(),
            v.description('Hash of the password for the Alliance API (transaction reporting).'),
          ),
        ),
        apiUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Username for the Alliance API (transaction reporting).'),
          ),
        ),
        clientId: v.pipe(v.string(), v.description('Payr Gateway client ID.')),
        secretWord: v.pipe(v.string(), v.description('Payr Gateway secret word.')),
      }),
    }),
  ]),
  v.description('Payr Gateway config.'),
)

export type Payr = v.InferOutput<typeof PayrSchema>

export const Paysafe3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Paysafe 3DS Servers.'),
)

export type Paysafe3dsServers = v.InferOutput<typeof Paysafe3dsServersSchema>

export const PaysafeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        accountNum: v.pipe(v.string(), v.description('Paysafe Gateway account number.')),
        storeId: v.pipe(v.string(), v.description('Paysafe Gateway store ID.')),
        storePwd: v.pipe(v.string(), v.description('Paysafe Gateway store password.')),
      }),
      threeDSecureServer: v.optional(Paysafe3dsServersSchema),
    }),
  ]),
  v.description('Paysafe Gateway config.'),
)

export type Paysafe = v.InferOutput<typeof PaysafeSchema>

export const Paysafe3dsServerSchema = v.pipe(
  Paysafe3dsServersSchema,
  v.description('Paysafe Integrated.'),
)

export type Paysafe3dsServer = v.InferOutput<typeof Paysafe3dsServerSchema>

export const PaysafecashSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ apiKey: v.pipe(v.string(), v.description('Paysafecash API key.')) }),
    }),
  ]),
  v.description('Paysafecash Gateway config.'),
)

export type Paysafecash = v.InferOutput<typeof PaysafecashSchema>

export const PayvisionSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        memberGuid: v.pipe(v.string(), v.description('Payvision Gateway member guid.')),
        memberId: v.pipe(v.string(), v.description('Payvision Gateway member id.')),
      }),
      settings: v.optional(
        v.pipe(
          v.object({
            avs: v.optional(v.pipe(v.boolean(), v.description('Payvision Gateway avs.'))),
            delay: v.optional(
              v.pipe(v.pipe(v.number(), v.integer()), v.description('Payvision Gateway delay.')),
            ),
            merchantAccountType: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Payvision merchant account type.'),
            ),
          }),
          v.description('Payvision settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(Payvision3dsServersSchema),
    }),
  ]),
  v.description('Payvision Gateway config.'),
)

export type Payvision = v.InferOutput<typeof PayvisionSchema>

export const Payvision3dsServerSchema = v.pipe(
  Payvision3dsServersSchema,
  v.description('Payvision Integrated.'),
)

export type Payvision3dsServer = v.InferOutput<typeof Payvision3dsServerSchema>

export const Piastrix3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Piastrix 3DS Servers.'),
)

export type Piastrix3dsServers = v.InferOutput<typeof Piastrix3dsServersSchema>

export const PiastrixSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          secretKey: v.pipe(v.string(), v.description('Secret Key.')),
          shopId: v.pipe(v.string(), v.description('Shop ID.')),
        }),
        v.description('Piastrix credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              tolerancePercentage: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(5)),
                v.description('Tolerance percentage for settled amount.'),
                v.metadata({ examples: [5] }),
              ),
            }),
          ),
          v.description('Piastrix settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(Piastrix3dsServersSchema),
    }),
  ]),
  v.description('Piastrix config.'),
)

export type Piastrix = v.InferOutput<typeof PiastrixSchema>

export const Piastrix3dsServerSchema = v.pipe(
  Piastrix3dsServersSchema,
  v.description('Piastrix Integrated.'),
)

export type Piastrix3dsServer = v.InferOutput<typeof Piastrix3dsServerSchema>

export const PlugnpaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        'publisher-name': v.pipe(v.string(), v.description('Plugnpay Gateway member id.')),
        'publisher-password': v.pipe(v.string(), v.description('Plugnpay Gateway avs.')),
      }),
    }),
  ]),
  v.description('Plugnpay Gateway config.'),
)

export type Plugnpay = v.InferOutput<typeof PlugnpaySchema>

export const PostFinanceSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          keyPassphrase: v.string(),
          merchantId: v.string(),
          privateKey: v.string(),
          pspId: v.string(),
          publicKey: v.string(),
          sftpKeyPassphrase: v.string(),
          sftpPrivateKey: v.string(),
          sftpUsername: v.string(),
        }),
        v.description('PostFinance credentials object.'),
      ),
    }),
  ]),
  v.description('PostFinance config.'),
)

export type PostFinance = v.InferOutput<typeof PostFinanceSchema>

export const PriceBasedShippingRateSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  currency: CurrencyCodeSchema,
  maxOrderSubtotal: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
      ),
    ),
  ),
  minOrderSubtotal: v.pipe(
    v.optional(v.number(), 0),
    v.description(
      'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
    ),
  ),
  name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The shipping rate name.')),
  price: v.pipe(v.number(), v.description('The shipping price - 0 is a valid value (for free).')),
})

export type PriceBasedShippingRate = v.InferOutput<typeof PriceBasedShippingRateSchema>

export const ProsaSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accessToken: v.pipe(v.string(), v.description('Access token.')),
          entityId: v.pipe(v.string(), v.description('Entity ID.')),
        }),
        v.description('Prosa credentials object.'),
      ),
    }),
  ]),
  v.description('Prosa config.'),
)

export type Prosa = v.InferOutput<typeof ProsaSchema>

export const RPNSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        key: v.pipe(v.string(), v.description('RPN Key.')),
        mid: v.pipe(v.string(), v.description('RPN MID.')),
      }),
    }),
  ]),
  v.description('RPN Gateway config.'),
)

export type RPN = v.InferOutput<typeof RPNSchema>

export const RapydSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ accessKey: v.string(), secretKey: v.string() }),
        v.description('Rapyd credentials object.'),
      ),
    }),
  ]),
  v.description('Rapyd config.'),
)

export type Rapyd = v.InferOutput<typeof RapydSchema>

export const ReadyToPayAchMethodSchema = v.object({
  feature: v.optional(
    v.pipe(
      v.nullable(v.union([AchPlaidFeatureSchema])),
      v.description(
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
      ),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      ),
    ),
  ),
  method: v.pipe(v.literal('ach'), v.description('The payment method.')),
})

export type ReadyToPayAchMethod = v.InferOutput<typeof ReadyToPayAchMethodSchema>

export const ReadyToPayGenericMethodSchema = v.object({
  filters: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      ),
    ),
  ),
  method: v.pipe(AlternativePaymentMethodsSchema, v.description('The payment method.')),
})

export type ReadyToPayGenericMethod = v.InferOutput<typeof ReadyToPayGenericMethodSchema>

export const ReadyToPayPaymentCardMethodSchema = v.object({
  brands: v.optional(
    v.pipe(
      v.pipe(v.array(PaymentCardBrandSchema), v.minLength(1)),
      v.description('The list of supported brands.'),
    ),
  ),
  feature: v.optional(
    v.pipe(
      v.nullable(v.union([PaymentCardDigitalWalletFeatureSchema])),
      v.description(
        "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
      ),
    ),
  ),
  filters: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      ),
    ),
  ),
  method: v.pipe(v.literal('payment-card'), v.description('The payment method.')),
})

export type ReadyToPayPaymentCardMethod = v.InferOutput<typeof ReadyToPayPaymentCardMethodSchema>

export const ReadyToPayMethodsSchema = v.pipe(
  v.array(
    v.union([
      ReadyToPayPaymentCardMethodSchema,
      ReadyToPayAchMethodSchema,
      ReadyToPayGenericMethodSchema,
    ]),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type ReadyToPayMethods = v.InferOutput<typeof ReadyToPayMethodsSchema>

export const RealexSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        account: v.pipe(v.string(), v.description('Realex Gateway account.')),
        merchantId: v.pipe(v.string(), v.description('Realex Gateway merchant id.')),
        rebatePassword: v.pipe(v.string(), v.description('Realex Gateway rebate password.')),
        secretKey: v.pipe(v.string(), v.description('Realex Gateway secret key.')),
      }),
    }),
  ]),
  v.description('Realex Gateway config.'),
)

export type Realex = v.InferOutput<typeof RealexSchema>

export const RealtimeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        clientId: v.pipe(v.string(), v.description('Realtime Gateway client ID.')),
        secretWord: v.pipe(v.string(), v.description('Realtime Gateway secret word.')),
      }),
    }),
  ]),
  v.description('Realtime Gateway config.'),
)

export type Realtime = v.InferOutput<typeof RealtimeSchema>

export const RedsysSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantCode: v.pipe(v.string(), v.description('Redsys Gateway merchant code.')),
        secretCode: v.pipe(v.string(), v.description('Redsys Gateway secret code.')),
      }),
    }),
  ]),
  v.description('Redsys Gateway config.'),
)

export type Redsys = v.InferOutput<typeof RedsysSchema>

export const ResetPasswordTokenSchema = v.pipe(
  v.looseObject({
    _links: v.optional(
      v.pipe(
        v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
        v.description('The links related to resource.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    credentialId: v.optional(
      v.pipe(v.string(), v.description("Token's credential ID."), v.metadata({ readOnly: true })),
    ),
    expiredTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Password expired time.'),
      ),
    ),
    token: v.optional(
      v.pipe(
        v.string(),
        v.description("The token's identifier string."),
        v.metadata({ readOnly: true }),
      ),
    ),
    username: v.pipe(v.string(), v.description("The token's username.")),
  }),
  v.check((input) => ['password'].every((key) => key in input)),
)

export type ResetPasswordToken = v.InferOutput<typeof ResetPasswordTokenSchema>

export const RotessaSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('Rotessa api key.')) }),
        v.description('Rotessa credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          delay: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Rotessa Gateway time delay for them to process transaction.'),
          ),
        }),
        v.description('Rotessa settings object.'),
      ),
    }),
  ]),
  v.description('Rotessa config.'),
)

export type Rotessa = v.InferOutput<typeof RotessaSchema>

export const SMSVoucherSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ AppId: v.pipe(v.string(), v.description('SMSVoucher AppId.')) }),
    }),
  ]),
  v.description('SMSVoucher Gateway config.'),
)

export type SMSVoucher = v.InferOutput<typeof SMSVoucherSchema>

export const SagepaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        M_ID: v.pipe(v.string(), v.description('Sagepay Gateway merchant ID.')),
        M_KEY: v.pipe(v.string(), v.description('Sagepay Gateway merchant key.')),
      }),
    }),
  ]),
  v.description('Sagepay Gateway config.'),
)

export type Sagepay = v.InferOutput<typeof SagepaySchema>

export const SaltarPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('SaltarPay API key.')),
          secretKey: v.pipe(v.string(), v.description('SaltarPay secret key.')),
        }),
        v.description('SaltarPay credentials object.'),
      ),
    }),
  ]),
  v.description('SaltarPay config.'),
)

export type SaltarPay = v.InferOutput<typeof SaltarPaySchema>

export const SeamlessChexSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          publicKey: v.pipe(v.string(), v.description('SeamlessChex publishable key.')),
          secretKey: v.pipe(v.string(), v.description('SeamlessChex secret key.')),
        }),
        v.description('SeamlessChex credentials object.'),
      ),
    }),
  ]),
  v.description('SeamlessChex config.'),
)

export type SeamlessChex = v.InferOutput<typeof SeamlessChexSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    orderType: v.pipe(
      v.picklist(['subscription-order', 'one-time-order']),
      v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
    ),
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SearchSchema = v.partial(
  v.object({
    customers: v.pipe(
      v.array(CustomerSchema),
      v.description('List of returned customers.'),
      v.metadata({ readOnly: true }),
    ),
    invoices: v.pipe(
      v.array(InvoiceSchema),
      v.description('List of returned invoices.'),
      v.metadata({ readOnly: true }),
    ),
    orders: v.pipe(
      v.array(SubscriptionSchema),
      v.description('List of returned orders.'),
      v.metadata({ readOnly: true }),
    ),
    searched: v.pipe(
      v.array(v.string()),
      v.description('Names of searched resources, even if they returned nothing.'),
      v.metadata({ readOnly: true }),
    ),
    transactions: v.pipe(
      v.array(TransactionSchema),
      v.description('List of returned transactions.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Search = v.InferOutput<typeof SearchSchema>

export const SecureTrading3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('SecureTrading 3DS Servers.'),
)

export type SecureTrading3dsServers = v.InferOutput<typeof SecureTrading3dsServersSchema>

export const SecureTradingSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description('SecureTrading web service password.')),
          username: v.pipe(v.string(), v.description('SecureTrading web service username.')),
          websiteId: v.pipe(v.string(), v.description('Website ID.')),
        }),
        v.description('SecureTrading credentials object.'),
      ),
      threeDSecureServer: v.optional(SecureTrading3dsServersSchema),
    }),
  ]),
  v.description('SecureTrading config.'),
)

export type SecureTrading = v.InferOutput<typeof SecureTradingSchema>

export const SecureTrading3dsServerSchema = v.pipe(
  SecureTrading3dsServersSchema,
  v.description('SecureTrading 3DS Server.'),
)

export type SecureTrading3dsServer = v.InferOutput<typeof SecureTrading3dsServerSchema>

export const SecurionPay3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('SecurionPay 3DS Servers.'),
)

export type SecurionPay3dsServers = v.InferOutput<typeof SecurionPay3dsServersSchema>

export const SecurionPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ secretApiKey: v.string() }),
        v.description('SecurionPay credentials object.'),
      ),
      threeDSecureServer: v.optional(SecurionPay3dsServersSchema),
    }),
  ]),
  v.description('SecurionPay config.'),
)

export type SecurionPay = v.InferOutput<typeof SecurionPaySchema>

export const ShippingZoneSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  countries: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
          v.description('Country ISO Alpha-2 code.'),
        ),
      ),
      v.description(
        'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
      ),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The shipping zone created time.')),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The shipping zone identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  isDefault: v.optional(
    v.pipe(
      v.any(),
      v.description('Is this Shipping Zone default.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  name: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The shipping zone name.')),
  rates: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          PriceBasedShippingRateSchema,
          v.description('Price based shipping rate instruction.'),
        ),
      ),
      v.description('Price-based shipping rate instructions.'),
    ),
  ),
  updatedTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The shipping zone updated time.')),
  ),
})

export type ShippingZone = v.InferOutput<typeof ShippingZoneSchema>

export const SkrillSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          accountEmail: v.pipe(
            v.string(),
            v.description('Email address of your Skrill merchant account.'),
          ),
          mqiPassword: v.optional(
            v.pipe(v.string(), v.description('Password used during MQI/API requests.')),
          ),
          secretWord: v.pipe(
            v.string(),
            v.description('Secret word used for MD5 signature verifications.'),
          ),
        }),
        v.description('Skrill credentials object.'),
      ),
    }),
  ]),
  v.description('Skrill config.'),
)

export type Skrill = v.InferOutput<typeof SkrillSchema>

export const SmartInvoice3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('SmartInvoice 3DS Servers.'),
)

export type SmartInvoice3dsServers = v.InferOutput<typeof SmartInvoice3dsServersSchema>

export const SmartInvoiceSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          applicationId: v.pipe(v.string(), v.description('SmartInvoice application UID.')),
          merchantId: v.pipe(v.string(), v.description('SmartInvoice merchant account UID.')),
        }),
        v.description('SmartInvoice credentials object.'),
      ),
      threeDSecureServer: v.optional(SmartInvoice3dsServersSchema),
    }),
  ]),
  v.description('SmartInvoice config.'),
)

export type SmartInvoice = v.InferOutput<typeof SmartInvoiceSchema>

export const SmartInvoice3dsServerSchema = v.pipe(
  SmartInvoice3dsServersSchema,
  v.description('SmartInvoice Integrated.'),
)

export type SmartInvoice3dsServer = v.InferOutput<typeof SmartInvoice3dsServerSchema>

export const SofortSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          configKey: v.pipe(v.string(), v.description('Sofort configuration key.')),
          nuaPayAccountId: v.optional(
            v.pipe(v.string(), v.description('NuaPay account ID for reconciliation.')),
          ),
          nuaPayApiKey: v.optional(
            v.pipe(v.string(), v.description('NuaPay API Key for reconciliation.')),
          ),
        }),
        v.description('Sofort credentials object.'),
      ),
    }),
  ]),
  v.description('Sofort config.'),
)

export type Sofort = v.InferOutput<typeof SofortSchema>

export const SparkPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          secretKey: v.pipe(v.string(), v.description('SparkPay secret key.')),
          shopId: v.pipe(v.string(), v.description('SparkPay shop ID.')),
        }),
        v.description('SparkPay credentials object.'),
      ),
    }),
  ]),
  v.description('SparkPay config.'),
)

export type SparkPay = v.InferOutput<typeof SparkPaySchema>

export const StaticGatewaySchema = v.pipe(
  v.intersect([GatewayAccountSchema, v.object({})]),
  v.description('StaticGateway Gateway config.'),
)

export type StaticGateway = v.InferOutput<typeof StaticGatewaySchema>

export const Stripe3dsServersSchema = v.pipe(
  v.partial(v.object({ name: ThreeDSecureServerNameSchema })),
  v.description('Stripe 3DS Servers.'),
)

export type Stripe3dsServers = v.InferOutput<typeof Stripe3dsServersSchema>

export const StripeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      settings: v.pipe(
        v.object({
          enforceOffSession: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true`, `off_session` param will always be `true` in Stripe requests.',
            ),
          ),
          redirectUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL where the user will be redirected after authorizing the account on Stripe.',
            ),
          ),
          usePaymentIntents: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
            ),
          ),
        }),
        v.description('Stripe settings object.'),
      ),
      threeDSecureServer: v.optional(Stripe3dsServersSchema),
    }),
  ]),
  v.description('Stripe Gateway config.'),
)

export type Stripe = v.InferOutput<typeof StripeSchema>

export const Stripe3dsServerSchema = v.pipe(
  v.intersect([
    Stripe3dsServersSchema,
    v.partial(
      v.object({
        enforceThreeDSecure: v.pipe(
          v.boolean(),
          v.description(
            'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
          ),
        ),
      }),
    ),
  ]),
  v.description('Stripe Integrated.'),
)

export type Stripe3dsServer = v.InferOutput<typeof Stripe3dsServerSchema>

export const SubscriptionCancellationSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  appliedInvoiceId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description(
        'The identifier of the invoice where the cancellation fees or credits are applied.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  canceledBy: v.pipe(
    v.optional(v.picklist(['merchant', 'customer']), 'customer'),
    v.description('Who did the cancellation.'),
  ),
  canceledTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  churnTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time when the subscription will be deactivated.'),
  ),
  createdTime: v.optional(
    v.pipe(
      ServerTimestampSchema,
      v.description('The time of resource creation (when it is posted).'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Cancel reason description in free form.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Cancellation identifier.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  lineItemSubtotal: v.optional(
    v.pipe(
      v.number(),
      v.description(
        "Subtotal of the line items which will be added after the subscription's cancellation.",
      ),
      v.metadata({ examples: [49.95], readOnly: true }),
    ),
  ),
  lineItems: v.optional(
    v.pipe(
      UpcomingInvoiceItemCollectionSchema,
      v.description(
        'Items to be added to the new invoice. Proration item is generated and added automatically.',
      ),
    ),
  ),
  prorated: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
    ),
  ),
  proratedInvoiceId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Identifier of the invoice on which the cancellation proration is calculated.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  reason: v.pipe(
    v.optional(
      v.picklist([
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
      ]),
      'other',
    ),
    v.description('Cancellation reason.'),
  ),
  status: v.pipe(
    v.optional(v.picklist(['draft', 'confirmed', 'completed', 'revoked']), 'confirmed'),
    v.description(
      '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
    ),
  ),
  subscriptionId: v.pipe(
    ResourceIdSchema,
    v.description('Identifier of the canceled subscription order.'),
  ),
})

export type SubscriptionCancellation = v.InferOutput<typeof SubscriptionCancellationSchema>

export const SubscriptionCancellationStateSchema = v.partial(
  v.object({
    cancelCategory: v.pipe(
      v.picklist([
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
      ]),
      v.description('Cancel category.'),
      v.metadata({ readOnly: true }),
    ),
    cancelDescription: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Cancel reason description in free form.'),
      v.metadata({ readOnly: true }),
    ),
    canceledBy: v.pipe(
      v.picklist(['merchant', 'customer', 'rebilly']),
      v.description('Canceled by.'),
      v.metadata({ readOnly: true }),
    ),
    canceledTime: v.pipe(ServerTimestampSchema, v.description('Subscription order canceled time.')),
  }),
)

export type SubscriptionCancellationState = v.InferOutput<
  typeof SubscriptionCancellationStateSchema
>

export const SubscriptionChangeSchema = v.object({
  effectiveTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
      ),
    ),
  ),
  items: v.pipe(
    v.array(
      v.pipe(
        v.object({
          plan: FlexiblePlanSchema,
          quantity: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of units of the product on the given plan.'),
          ),
        }),
        v.description(
          'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
        ),
      ),
    ),
    v.minLength(1),
  ),
  keepTrial: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
    ),
  ),
  preview: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
    ),
  ),
  prorated: v.pipe(
    v.boolean(),
    v.description(
      'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
    ),
  ),
  renewalPolicy: v.pipe(
    v.picklist(['reset', 'retain']),
    v.description(
      'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
    ),
  ),
})

export type SubscriptionChange = v.InferOutput<typeof SubscriptionChangeSchema>

export const SubscriptionInvoiceSchema = v.partial(
  v.object({
    transactionId: v.pipe(
      ResourceIdSchema,
      v.description(
        'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
      ),
    ),
  }),
)

export type SubscriptionInvoice = v.InferOutput<typeof SubscriptionInvoiceSchema>

export const SubscriptionOrderSchema = v.intersect([
  CommonSubscriptionOrderSchema,
  v.partial(
    v.object({
      customerId: v.pipe(ResourceIdSchema, v.description('The customer identifier string.')),
      renewalReminderNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of renewal reminder events triggered.'),
        v.metadata({ readOnly: true }),
      ),
      renewalReminderTime: v.pipe(
        v.nullable(ServerTimestampSchema),
        v.description('Time renewal reminder event will be triggered.'),
      ),
      trialReminderNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of renewal reminder events triggered.'),
        v.metadata({ readOnly: true }),
      ),
      trialReminderTime: v.pipe(
        v.nullable(ServerTimestampSchema),
        v.description('Time renewal reminder event will be triggered.'),
      ),
    }),
  ),
  SubscriptionCancellationStateSchema,
  SubscriptionMetadataSchema,
])

export type SubscriptionOrder = v.InferOutput<typeof SubscriptionOrderSchema>

export const SubscriptionReactivationSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  cancellationId: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Identifier of the related cancellation.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time of resource creation (when it is posted).'),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('Reactivation reason description in free form.'),
    ),
  ),
  effectiveTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('Reactivation identifier.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  renewalTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
      ),
    ),
  ),
  subscriptionId: v.pipe(
    ResourceIdSchema,
    v.description('Identifier of the reactivated subscription.'),
  ),
})

export type SubscriptionReactivation = v.InferOutput<typeof SubscriptionReactivationSchema>

export const TWINTSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          cashRegisterId: v.pipe(v.string(), v.description('Cash register ID.')),
          keyPassphrase: v.pipe(v.string(), v.description("TWINT key's passphrase.")),
          privateKey: v.pipe(v.string(), v.description('TWINT private key.')),
          publicKey: v.pipe(v.string(), v.description('TWINT public key.')),
          storeUuid: v.pipe(v.string(), v.description('TWINT store UUID.')),
        }),
        v.description('TWINT credentials object.'),
      ),
      settings: v.pipe(
        v.object({
          cashRegisterType: v.pipe(v.string(), v.description('TWINT cash register type.')),
        }),
        v.description('TWINT settings object.'),
      ),
    }),
  ]),
  v.description('TWINT config.'),
)

export type TWINT = v.InferOutput<typeof TWINTSchema>

export const TestProcessor3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('TestProcessor3dsServers 3DS Servers.'),
)

export type TestProcessor3dsServers = v.InferOutput<typeof TestProcessor3dsServersSchema>

export const TestProcessorSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.partial(v.object({ threeDSecureServer: TestProcessor3dsServersSchema })),
  ]),
  v.description('TestProcessor Gateway config.'),
)

export type TestProcessor = v.InferOutput<typeof TestProcessorSchema>

export const TestProcessor3dsServerSchema = v.pipe(
  TestProcessor3dsServersSchema,
  v.description('TestProcessor Integrated.'),
)

export type TestProcessor3dsServer = v.InferOutput<typeof TestProcessor3dsServerSchema>

export const ThreeDSecureSchema = v.object({
  _links: v.optional(
    v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  amount: v.pipe(v.number(), v.description('Transaction amount.')),
  cavv: v.optional(
    v.pipe(
      v.string(),
      v.description('The 3D Secure entry cardholder authentication verification value.'),
    ),
  ),
  createdTime: v.optional(
    v.pipe(ServerTimestampSchema, v.description('The 3D Secure entry created time.')),
  ),
  currency: CurrencyCodeSchema,
  customerId: v.pipe(ResourceIdSchema, v.description('Related customer ID.')),
  eci: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The 3D Secure entry electronic commerce indicator.'),
    ),
  ),
  enrolled: v.pipe(
    v.picklist(['Y', 'N', 'U']),
    v.description('Is the cardholder enrolled in 3DSecure.'),
  ),
  enrollmentEci: v.pipe(v.string(), v.description('The 3D Secure entry enrollment eci.')),
  gatewayAccountId: v.pipe(ResourceIdSchema, v.description('Related gateway account ID.')),
  id: v.optional(
    v.pipe(
      ResourceIdSchema,
      v.description('The 3D Secure entry identifier string.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  payerAuthResponseStatus: v.optional(
    v.pipe(
      v.picklist(['Y', 'N', 'U', 'A']),
      v.description('The 3D Secure entry Auth Response Status.'),
    ),
  ),
  paymentCardId: v.pipe(ResourceIdSchema, v.description('Related payment card ID.')),
  signatureVerification: v.optional(
    v.pipe(v.picklist(['Y', 'N']), v.description('If signature was verified.')),
  ),
  websiteId: v.pipe(ResourceIdSchema, v.description('Related Website ID.')),
  xid: v.optional(v.pipe(v.string(), v.description('The 3D Secure entry transaction Id.'))),
})

export type ThreeDSecure = v.InferOutput<typeof ThreeDSecureSchema>

export const WorldlineAtosFrankfurt3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('WorldlineAtosFrankfurt 3DS Servers.'),
)

export type WorldlineAtosFrankfurt3dsServers = v.InferOutput<
  typeof WorldlineAtosFrankfurt3dsServersSchema
>

export const ThreeDSecureIO3dsServerSchema = v.pipe(
  v.intersect([
    WorldlineAtosFrankfurt3dsServersSchema,
    TestProcessor3dsServersSchema,
    EMS3dsServersSchema,
    v.object({
      merchantAcquirerBinMastercard: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(11)),
        v.description('Mastercard Acquirer BIN.'),
      ),
      merchantAcquirerBinVisa: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(11)),
        v.description('Visa Acquirer BIN.'),
      ),
      merchantCountry: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2)),
        v.description('Merchant Country ISO Alpha-2 Code.'),
        v.metadata({ examples: ['US'] }),
      ),
      merchantId: v.pipe(v.pipe(v.string(), v.maxCodePoints(35)), v.description('Merchant Id.')),
      merchantName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description('Merchant Name.'),
      ),
      merchantUrl: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(2048)),
        v.description('Merchant URL.'),
      ),
      transactionType: v.optional(
        v.pipe(
          v.picklist(['01', '03', '10', '11', '28']),
          v.description(
            '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
          ),
        ),
      ),
      v1: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
          ),
        ),
      ),
      v2: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
          ),
        ),
      ),
    }),
  ]),
  v.description('ThreeDSecureIO3dsServer.'),
)

export type ThreeDSecureIO3dsServer = v.InferOutput<typeof ThreeDSecureIO3dsServerSchema>

export const TimeIso8601ExtendedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$/,
    ),
  ),
  v.description('Extended ISO-8601 format of time.'),
)

export type TimeIso8601Extended = v.InferOutput<typeof TimeIso8601ExtendedSchema>

export const ToditoCashSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ apiKey: v.pipe(v.string(), v.description('ToditoCash API key.')) }),
        v.description('ToditoCash credentials object.'),
      ),
    }),
  ]),
  v.description('ToditoCash config.'),
)

export type ToditoCash = v.InferOutput<typeof ToditoCashSchema>

export const TransactionQuerySchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description("The transaction's amount."),
      v.metadata({ readOnly: true }),
    ),
    currency: v.pipe(CurrencyCodeSchema, v.metadata({ readOnly: true })),
    result: v.pipe(
      v.picklist(['abandoned', 'approved', 'canceled', 'declined', 'unknown']),
      v.description('Transaction result.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      v.picklist([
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
      ]),
      v.description('Transaction status.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type TransactionQuery = v.InferOutput<typeof TransactionQuerySchema>

export const TransactionRefundSchema = v.object({
  amount: v.pipe(v.number(), v.description('Refund amount.')),
})

export type TransactionRefund = v.InferOutput<typeof TransactionRefundSchema>

export const TransactionRequestSchema = v.intersect([
  CommonTransactionRequestSchema,
  v.any(),
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['3ds-authentication', 'sale', 'authorize']),
        v.description(
          'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
        ),
      ),
    }),
  ),
])

export type TransactionRequest = v.InferOutput<typeof TransactionRequestSchema>

export const TransactionTimelineSchema = v.partial(
  v.object({
    _links: v.pipe(
      v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
      v.description('The links related to resource.'),
      v.metadata({ readOnly: true }),
    ),
    extraData: TimelineExtraDataSchema,
    id: v.pipe(
      ResourceIdSchema,
      v.description('The Timeline message identifier string.'),
      v.metadata({ readOnly: true }),
    ),
    message: v.pipe(v.string(), v.description('The message that describes the message details.')),
    occurredTime: v.pipe(
      ServerTimestampSchema,
      v.description('Timeline message time.'),
      v.metadata({ readOnly: true }),
    ),
    triggeredBy: v.pipe(
      v.picklist(['rebilly', 'app', 'direct-api']),
      v.description('Shows who or what triggered the Timeline message.'),
      v.metadata({ readOnly: true }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Timeline message type.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type TransactionTimeline = v.InferOutput<typeof TransactionTimelineSchema>

export const TransactionUpdateSchema = v.pipe(
  v.object({
    amount: v.optional(v.pipe(v.number(), v.description('The transaction amount.'))),
    currency: v.optional(v.pipe(CurrencyCodeSchema, v.description('The transaction currency.'))),
    result: v.pipe(
      v.picklist(['abandoned', 'approved', 'canceled', 'declined']),
      v.description('Transaction result.'),
    ),
  }),
  v.description(
    'Update a Transaction manually to completed status with given result with optional currency and amount.',
  ),
)

export type TransactionUpdate = v.InferOutput<typeof TransactionUpdateSchema>

export const TrustPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ accessToken: v.string(), entityId: v.string() }),
        v.description('TrustPay credentials object.'),
      ),
    }),
  ]),
  v.description('TrustPay config.'),
)

export type TrustPay = v.InferOutput<typeof TrustPaySchema>

export const TrustlySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.pipe(
          v.looseObject({
            password: v.pipe(v.string(), v.description('Trustly password.')),
            privateKey: v.pipe(v.string(), v.description('Trustly private key.')),
            publicKey: v.pipe(v.string(), v.description('Trustly public key.')),
            username: v.optional(v.pipe(v.string(), v.description('Trustly username.'))),
          }),
          v.check((input) => ['usernmae'].every((key) => key in input)),
        ),
        v.description('Trustly credentials object.'),
      ),
    }),
  ]),
  v.description('Trustly config.'),
)

export type Trustly = v.InferOutput<typeof TrustlySchema>

export const TrustsPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ gatewayNo: v.string(), merchantNo: v.string(), signkey: v.string() }),
        v.description('TrustsPay credentials object.'),
      ),
    }),
  ]),
  v.description('TrustsPay config.'),
)

export type TrustsPay = v.InferOutput<typeof TrustsPaySchema>

export const UPayCardSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        key: v.pipe(v.string(), v.description('merchant key.')),
        receiver_account: v.pipe(v.string(), v.description('merchant receiver account.')),
        secret: v.pipe(v.string(), v.description('merchant secret.')),
      }),
      settings: v.optional(
        v.pipe(
          v.object({ tolerancePercentage: AmountAdjustmentToleranceSchema }),
          v.description('UpayCard settings object.'),
        ),
      ),
    }),
  ]),
  v.description('UPayCard Gateway config.'),
)

export type UPayCard = v.InferOutput<typeof UPayCardSchema>

export const USAePaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        pin: v.pipe(v.string(), v.description('USAePay Gateway pin.')),
        sourceKey: v.pipe(v.string(), v.description('USAePay Gateway source key.')),
      }),
    }),
  ]),
  v.description('USAePay Gateway config.'),
)

export type USAePay = v.InferOutput<typeof USAePaySchema>

export const VCreditosSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          publicKey: v.pipe(v.string(), v.description('VCreditos API public key.')),
          secretKey: v.pipe(v.string(), v.description('VCreditos API secret key.')),
        }),
        v.description('VCreditos credentials object.'),
      ),
    }),
  ]),
  v.description('VCreditos config.'),
)

export type VCreditos = v.InferOutput<typeof VCreditosSchema>

export const VantivLitleSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantId: v.pipe(v.string(), v.description('VantivLitle Gateway merchant ID.')),
        password: v.pipe(v.string(), v.description('VantivLitle Gateway password.')),
        username: v.pipe(v.string(), v.description('VantivLitle Gateway username.')),
      }),
      threeDSecureServer: v.optional(VantivLitle3dsServersSchema),
    }),
  ]),
  v.description('VantivLitle Gateway config.'),
)

export type VantivLitle = v.InferOutput<typeof VantivLitleSchema>

export const Wallet88Schema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          password: v.pipe(v.string(), v.description('Wallet88 API password.')),
          username: v.pipe(v.string(), v.description('Wallet88 API user.')),
        }),
        v.description('Wallet88 credentials object.'),
      ),
    }),
  ]),
  v.description('Wallet88 config.'),
)

export type Wallet88 = v.InferOutput<typeof Wallet88Schema>

export const WalpaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantName: v.pipe(v.string(), v.description('Walpay Gateway merchant name.')),
        merchantPin: v.pipe(v.string(), v.description('Walpay Gateway merchant pin.')),
      }),
      threeDSecureServer: v.optional(Walpay3dsServersSchema),
    }),
  ]),
  v.description('Walpay Gateway config.'),
)

export type Walpay = v.InferOutput<typeof WalpaySchema>

export const Wirecard3dsServersSchema = v.pipe(
  v.object({ name: ThreeDSecureServerNameSchema }),
  v.description('Wirecard 3DS Servers.'),
)

export type Wirecard3dsServers = v.InferOutput<typeof Wirecard3dsServersSchema>

export const WirecardSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        businessSignature: v.pipe(
          v.string(),
          v.description('Wirecard Gateway merchant business case signature.'),
        ),
        delay: v.pipe(v.pipe(v.number(), v.integer()), v.description('Wirecard Gateway delay.')),
        merchantPassword: v.pipe(v.string(), v.description('Wirecard Gateway merchant password.')),
        merchantUsername: v.pipe(v.string(), v.description('Wirecard Gateway merchant username.')),
        sftpPrivateKey: v.optional(v.pipe(v.string(), v.description('Wirecard sftp private key.'))),
        sftpUsername: v.optional(v.pipe(v.string(), v.description('Wirecard sftp username.'))),
      }),
      threeDSecureServer: v.optional(Wirecard3dsServersSchema),
    }),
  ]),
  v.description('Wirecard Gateway config.'),
)

export type Wirecard = v.InferOutput<typeof WirecardSchema>

export const Wirecard3dsServerSchema = v.pipe(
  Wirecard3dsServersSchema,
  v.description('Wirecard Integrated.'),
)

export type Wirecard3dsServer = v.InferOutput<typeof Wirecard3dsServerSchema>

export const WorldlineAtosFrankfurtSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          acquiringInstitutionIdentificationCode: v.pipe(
            v.string(),
            v.description('Acquiring Institution Identification Code.'),
          ),
          cardAcceptorIdCode: v.pipe(v.string(), v.description('Card Acceptor ID Code.')),
        }),
        v.description('WorldlineAtosFrankfurt credentials.'),
      ),
      settings: v.pipe(
        v.object({
          cardAcceptorCountryCode: v.pipe(v.string(), v.description('Card Acceptor Country Code.')),
          cardAcceptorLocation: v.pipe(v.string(), v.description('Card Acceptor Location.')),
          cardAcceptorName: v.pipe(v.string(), v.description('Card Acceptor Name.')),
        }),
        v.description('WorldlineAtosFrankfurt settings.'),
      ),
      threeDSecureServer: v.optional(WorldlineAtosFrankfurt3dsServersSchema),
    }),
  ]),
  v.description('WorldlineAtosFrankfurt Gateway config.'),
)

export type WorldlineAtosFrankfurt = v.InferOutput<typeof WorldlineAtosFrankfurtSchema>

export const WorldpaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        merchantCode: v.pipe(v.string(), v.description('Worldpay Gateway merchant code.')),
        merchantPassword: v.pipe(v.string(), v.description('Worldpay Gateway merchant password.')),
        payoutMerchantCode: v.optional(
          v.pipe(v.string(), v.description('Optional alternate merchant code for payouts.')),
        ),
        payoutMerchantPassword: v.optional(
          v.pipe(v.string(), v.description('Optional alternate merchant password for payouts.')),
        ),
      }),
      settings: v.optional(
        v.object({
          delay: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
            v.description('Auto Capture delay (in hours).'),
          ),
          enableStoredCredentials: v.pipe(
            v.optional(v.boolean(), false),
            v.description('True to enable Stored Credentials.'),
          ),
          merchantInitiatedReason: v.pipe(
            v.optional(
              v.picklist([
                'UNSCHEDULED',
                'RECURRING',
                'INSTALMENT',
                'REAUTH',
                'DELAYED',
                'INCREMENTAL',
                'RESUBMISSION',
                'NOSHOW',
              ]),
              'UNSCHEDULED',
            ),
            v.description(
              'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
            ),
          ),
        }),
      ),
      threeDSecureServer: v.optional(Worldpay3dsServersSchema),
    }),
  ]),
  v.description('Worldpay Gateway config.'),
)

export type Worldpay = v.InferOutput<typeof WorldpaySchema>

export const XPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ encryptionKey: v.string(), merchantId: v.string() }),
        v.description('XPay credentials object.'),
      ),
    }),
  ]),
  v.description('XPay config.'),
)

export type XPay = v.InferOutput<typeof XPaySchema>

export const ZimplerSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiKey: v.pipe(v.string(), v.description('Zimpler API key.')),
          merchantId: v.pipe(v.string(), v.description('Zimpler merchant id.')),
        }),
        v.description('Zimpler credentials object.'),
      ),
    }),
  ]),
  v.description('Zimpler config.'),
)

export type Zimpler = v.InferOutput<typeof ZimplerSchema>

export const ZotapaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        endpointId: v.pipe(v.string(), v.description("Zotapay's endpoint ID.")),
        merchantId: v.pipe(v.string(), v.description("Zotapay's merchant ID.")),
        merchantSecretKey: v.pipe(v.string(), v.description("Zotapay's merchant secret key.")),
      }),
    }),
  ]),
  v.description('Zotapay Gateway config.'),
)

export type Zotapay = v.InferOutput<typeof ZotapaySchema>

export const AutoSchema = CommonScheduleInstructionSchema

export type Auto = v.InferOutput<typeof AutoSchema>

export const DLocalSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({ secretKey: v.string(), xLogin: v.string(), xTransKey: v.string() }),
      settings: v.optional(
        v.pipe(
          v.object({
            createInstallmentPlan: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Create installment plan and use it for payment.'),
            ),
          }),
          v.description('dLocal settings object.'),
        ),
      ),
    }),
  ]),
  v.description('dLocal config.'),
)

export type DLocal = v.InferOutput<typeof DLocalSchema>

export const DateIntervalSchema = v.intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  v.object({
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The number of the units.'),
    ),
    unit: v.union([TimeUnitSchema, TimePluralUnitSchema]),
  }),
])

export type DateInterval = v.InferOutput<typeof DateIntervalSchema>

export const DayOfMonthSchema = v.intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  v.object({
    day: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31)),
      v.description(
        'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
      ),
    ),
    time: v.optional(TimeIso8601ExtendedSchema),
  }),
])

export type DayOfMonth = v.InferOutput<typeof DayOfMonthSchema>

export const DayOfWeekSchema = v.intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  v.object({
    day: DayOfWeekLongSchema,
    time: v.optional(TimeIso8601ExtendedSchema),
    week: v.optional(v.picklist(['next', 'first-in-month', 'last-in-month']), 'next'),
  }),
])

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const Discount2Schema = v.intersect([
  AmountAdjustmentSchema,
  v.object({
    type: v.pipe(
      v.picklist(['percent', 'fixed']),
      v.description('The payment amount discount type.'),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The payment amount discount.'),
    ),
  }),
])

export type Discount2 = v.InferOutput<typeof Discount2Schema>

export const DiscountsPerRedemptionSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Restriction quantity.')),
    }),
  ]),
  v.description('discounts-per-redemption restrictions.'),
)

export type DiscountsPerRedemption = v.InferOutput<typeof DiscountsPerRedemptionSchema>

export const EMerchantPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.partial(
        v.object({
          apiKey: v.pipe(v.string(), v.description('eMerchantPay Gateway api key.')),
          clientId: v.pipe(v.string(), v.description('eMerchantPay Gateway client ID.')),
          password: v.pipe(
            v.string(),
            v.description('eMerchantPay password for Genesis platform.'),
          ),
          token: v.pipe(v.string(), v.description('eMerchantPay token for Genesis platform.')),
          username: v.pipe(
            v.string(),
            v.description('eMerchantPay username for Genesis platform.'),
          ),
        }),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            platform: v.pipe(
              v.optional(v.picklist(['IPG', 'Genesis']), 'IPG'),
              v.description('eMerchantPay platform to process payment.'),
            ),
          }),
          v.description('eMerchantPay settings object.'),
        ),
      ),
      threeDSecureServer: v.optional(EMerchantPay3dsServersSchema),
    }),
  ]),
  v.description('eMerchantPay Gateway config.'),
)

export type EMerchantPay = v.InferOutput<typeof EMerchantPaySchema>

export const EMerchantPay3dsServerSchema = v.pipe(
  EMerchantPay3dsServersSchema,
  v.description('eMerchantPay 3DS Server.'),
)

export type EMerchantPay3dsServer = v.InferOutput<typeof EMerchantPay3dsServerSchema>

export const EZeeWalletSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          apiPassword: v.pipe(v.string(), v.description('eZeeWallet API password.')),
          apiUsername: v.pipe(v.string(), v.description('eZeeWallet API username.')),
        }),
        v.description('eZeeWallet credentials object.'),
      ),
    }),
  ]),
  v.description('eZeeWallet config.'),
)

export type EZeeWallet = v.InferOutput<typeof EZeeWalletSchema>

export const EcoPayzSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantAccountNumber: v.pipe(
            v.string(),
            v.description('ecoPayz merchant account number.'),
          ),
          merchantPassword: v.pipe(v.string(), v.description('ecoPayz merchant password.')),
          paymentPageId: v.pipe(v.string(), v.description('ecoPayz payment page ID.')),
        }),
        v.description('ecoPayz credentials object.'),
      ),
      settings: v.optional(
        v.pipe(
          v.object({
            validCurrency: v.pipe(
              v.picklist(['CAD', 'EUR', 'GBP', 'USD']),
              v.description('Three letter currency code.'),
            ),
          }),
          v.description('ecoPayz settings object.'),
        ),
      ),
    }),
  ]),
  v.description('ecoPayz config.'),
)

export type EcoPayz = v.InferOutput<typeof EcoPayzSchema>

export const EzyEFTSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ merchantId: v.string(), merchantToken: v.string() }),
        v.description('ezyEFT credentials object.'),
      ),
    }),
  ]),
  v.description('ezyEFT config.'),
)

export type EzyEFT = v.InferOutput<typeof EzyEFTSchema>

export const FixedSchema = v.pipe(
  v.intersect([
    DiscountSchema,
    v.object({
      amount: v.pipe(v.pipe(v.number(), v.gtValue(0)), v.description('Discount amount.')),
      currency: CurrencyCodeSchema,
    }),
  ]),
  v.description('Coupon fixed amount discount.'),
)

export type Fixed = v.InferOutput<typeof FixedSchema>

export const FixedFeeSchema = v.intersect([
  PlanPriceFormulaSchema,
  v.object({
    price: v.pipe(
      v.number(),
      v.description(
        "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
      ),
      v.metadata({ examples: [99.95] }),
    ),
  }),
])

export type FixedFee = v.InferOutput<typeof FixedFeeSchema>

export const FlatRateSchema = v.intersect([
  PlanPriceFormulaSchema,
  v.object({
    maxQuantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("If the value is `null`, it''s assumed to be infinite."),
        v.metadata({ examples: [1] }),
      ),
    ),
    price: v.pipe(
      v.number(),
      v.description(
        "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
      ),
      v.metadata({ examples: [99.95] }),
    ),
  }),
])

export type FlatRate = v.InferOutput<typeof FlatRateSchema>

export const ICanPaySchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        authenticateId: v.pipe(v.string(), v.description('iCanPay Gateway authenticate ID.')),
        authenticatePw: v.pipe(v.string(), v.description('iCanPay Gateway authenticate password.')),
        publicKey: v.pipe(v.string(), v.description('iCanPay Gateway API public key.')),
        secretKey: v.pipe(v.string(), v.description('iCanPay Gateway API secret key.')),
      }),
      settings: v.optional(
        v.partial(
          v.object({ use3DSEndpoint: v.pipe(v.boolean(), v.description('Use 3DS endpoint.')) }),
        ),
      ),
    }),
  ]),
  v.description('iCanPay Gateway config.'),
)

export type ICanPay = v.InferOutput<typeof ICanPaySchema>

export const IChequeSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        apiSecurityToken: v.optional(
          v.pipe(
            v.string(),
            v.description('Hash of the password for the Alliance API (transaction reporting).'),
          ),
        ),
        apiUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Username for the Alliance API (transaction reporting).'),
          ),
        ),
        clientId: v.pipe(v.string(), v.description('iCheque Gateway client ID.')),
        secretWord: v.pipe(v.string(), v.description('iCheque Gateway secret word.')),
      }),
    }),
  ]),
  v.description('iCheque Gateway config.'),
)

export type ICheque = v.InferOutput<typeof IChequeSchema>

export const IDebitSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({
          merchantId: v.pipe(v.string(), v.description('iDebit merchant account number.')),
          password: v.pipe(v.string(), v.description('iDebit merchant account password.')),
        }),
        v.description('iDebit credentials object.'),
      ),
    }),
  ]),
  v.description('iDebit config.'),
)

export type IDebit = v.InferOutput<typeof IDebitSchema>

export const ImmediatelySchema = v.intersect([
  CommonScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
])

export type Immediately = v.InferOutput<typeof ImmediatelySchema>

export const IntelligentSchema = v.intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  v.object({
    duration: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The number of the units.'),
    ),
    unit: v.union([TimeUnitSchema, TimePluralUnitSchema]),
  }),
])

export type Intelligent = v.InferOutput<typeof IntelligentSchema>

export const ListSchema = v.intersect([
  TimelineTableSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.array(v.string()),
        v.description('Table data. Each array element represents a line.'),
      ),
    }),
  ),
])

export type List = v.InferOutput<typeof ListSchema>

export const LoonieSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.pipe(
        v.object({ merchantId: v.string(), merchantToken: v.string() }),
        v.description('loonie credentials object.'),
      ),
    }),
  ]),
  v.description('loonie config.'),
)

export type Loonie = v.InferOutput<typeof LoonieSchema>

export const ManualSchema = v.pipe(
  v.intersect([
    InvoiceShippingSchema,
    v.object({
      amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The invoice's shipping amount."),
      ),
    }),
  ]),
  v.description('Manually set shipping amount.'),
)

export type Manual = v.InferOutput<typeof ManualSchema>

export const Manual2Schema = v.pipe(
  v.intersect([
    InvoiceTaxSchema,
    v.pipe(
      v.looseObject({
        items: v.optional(
          v.pipe(v.array(InvoiceTaxItemSchema), v.description('Taxes applied to this invoice.')),
        ),
      }),
      v.check((input) => ['amount'].every((key) => key in input)),
    ),
  ]),
  v.description('Manually set tax items.'),
)

export type Manual2 = v.InferOutput<typeof Manual2Schema>

export const MinimumOrderAmountSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('Minimum order quantity.')),
      currency: CurrencyCodeSchema,
    }),
  ]),
  v.description('minimum-order-amount restrictions.'),
)

export type MinimumOrderAmount = v.InferOutput<typeof MinimumOrderAmountSchema>

export const OneColumnSchema = v.intersect([
  TimelineTableSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.pipe(
            v.partial(v.object({ attribute: v.string(), value: v.string() })),
            v.metadata({ examples: [{ attribute: 'Who', value: 'John Doe' }] }),
          ),
        ),
        v.description('Table data. Each array element represents a table row.'),
      ),
    }),
  ),
])

export type OneColumn = v.InferOutput<typeof OneColumnSchema>

export const PaidByTimeSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
        ),
      ),
    }),
  ]),
  v.description('paid-by-time restrictions.'),
)

export type PaidByTime = v.InferOutput<typeof PaidByTimeSchema>

export const PartialSchema = v.intersect([
  AmountAdjustmentSchema,
  v.object({
    type: v.pipe(v.picklist(['percent', 'fixed']), v.description('The payment amount type.')),
    value: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The payment amount.'),
    ),
  }),
])

export type Partial = v.InferOutput<typeof PartialSchema>

export const PasswordSchema = v.intersect([
  AuthenticationTokenSchema,
  v.partial(
    v.object({
      customerId: v.pipe(
        ResourceIdSchema,
        v.description("The token's customer ID."),
        v.metadata({ readOnly: true }),
      ),
      password: v.pipe(
        v.string(),
        v.description("The token's password."),
        v.metadata({ writeOnly: true }),
      ),
      username: v.pipe(v.string(), v.description("The token's username.")),
    }),
  ),
  AuthenticationTokenMetadataSchema,
])

export type Password = v.InferOutput<typeof PasswordSchema>

export const PasswordlessSchema = v.intersect([
  AuthenticationTokenSchema,
  v.partial(
    v.object({ customerId: v.pipe(ResourceIdSchema, v.description("The token's customer ID.")) }),
  ),
  AuthenticationTokenMetadataSchema,
])

export type Passwordless = v.InferOutput<typeof PasswordlessSchema>

export const PercentSchema = v.pipe(
  v.intersect([
    DiscountSchema,
    v.object({
      value: v.pipe(
        v.pipe(v.number(), v.gtValue(0), v.maxValue(100)),
        v.description('Discount percent.'),
      ),
    }),
  ]),
  v.description('Coupon percent discount.'),
)

export type Percent = v.InferOutput<typeof PercentSchema>

export const RebillySchema = v.pipe(
  v.intersect([
    InvoiceShippingSchema,
    v.partial(
      v.object({
        amount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.description('Rebilly-based shipping which is calculated by shipping zones.'),
)

export type Rebilly = v.InferOutput<typeof RebillySchema>

export const RebillyTaxjarSchema = v.pipe(
  v.intersect([
    InvoiceTaxSchema,
    v.partial(
      v.object({
        items: v.pipe(
          v.array(InvoiceTaxItemSchema),
          v.description(
            "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  ]),
  v.description('Taxjar-based taxes.'),
)

export type RebillyTaxjar = v.InferOutput<typeof RebillyTaxjarSchema>

export const RedemptionCancelSchema = v.pipe(
  v.intersect([TimelineActionSchema, v.partial(v.object({ redemptionId: ResourceIdSchema }))]),
  v.description('Cancel Redemption.'),
)

export type RedemptionCancel = v.InferOutput<typeof RedemptionCancelSchema>

export const RedemptionsPerCustomerSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Restriction value.')),
    }),
  ]),
  v.description('Quantity per Customer restrictions.'),
)

export type RedemptionsPerCustomer = v.InferOutput<typeof RedemptionsPerCustomerSchema>

export const ResendEmailSchema = v.pipe(
  v.intersect([TimelineActionSchema, v.partial(v.object({ messageId: ResourceIdSchema }))]),
  v.description('Resend Email action.'),
)

export type ResendEmail = v.InferOutput<typeof ResendEmailSchema>

export const RestrictToInvoicesSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      invoiceIds: v.pipe(
        v.array(v.string()),
        v.description('Invoice IDs coupon can be applied to.'),
      ),
    }),
  ]),
  v.description('restrict-to-invoices restrictions.'),
)

export type RestrictToInvoices = v.InferOutput<typeof RestrictToInvoicesSchema>

export const RestrictToPlansSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      planIds: v.pipe(v.array(v.string()), v.description('Plan IDs coupon can be applied to.')),
    }),
  ]),
  v.description('restrict-to-plans restrictions.'),
)

export type RestrictToPlans = v.InferOutput<typeof RestrictToPlansSchema>

export const RestrictToProductsSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      productIds: v.pipe(
        v.array(v.string()),
        v.description('Product IDs coupon can be applied to.'),
      ),
    }),
  ]),
  v.description('restrict-to-products restrictions.'),
)

export type RestrictToProducts = v.InferOutput<typeof RestrictToProductsSchema>

export const RestrictToSubscriptionsSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      subscriptionIds: v.pipe(
        v.array(v.string()),
        v.description('Order IDs coupon can be applied to.'),
      ),
    }),
  ]),
  v.description('restrict-to-subscriptions restrictions.'),
)

export type RestrictToSubscriptions = v.InferOutput<typeof RestrictToSubscriptionsSchema>

export const RulesetRestoreSchema = v.pipe(
  v.intersect([
    TimelineActionSchema,
    v.partial(
      v.object({
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Rulset version to restore.'),
        ),
      }),
    ),
  ]),
  v.description('Restore ruleset version.'),
)

export type RulesetRestore = v.InferOutput<typeof RulesetRestoreSchema>

export const StairstepSchema = v.intersect([
  PlanPriceFormulaSchema,
  v.object({
    brackets: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              maxQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
                ),
                v.metadata({ examples: [1] }),
              ),
              price: v.pipe(
                v.number(),
                v.description('If the price is 0, it is free.'),
                v.metadata({ examples: [99.95] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
      ),
    ),
  }),
])

export type Stairstep = v.InferOutput<typeof StairstepSchema>

export const ThreeColumnsSchema = v.intersect([
  TimelineTableSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({ attribute: v.string(), newValue: v.string(), previousValue: v.string() }),
            ),
            v.metadata({
              examples: [
                { attribute: 'Descriptor', newValue: 'new-test.com', previousValue: 'test.com' },
              ],
            }),
          ),
        ),
        v.description('Table data. Each array element represents a table row.'),
      ),
    }),
  ),
])

export type ThreeColumns = v.InferOutput<typeof ThreeColumnsSchema>

export const TieredSchema = v.intersect([
  PlanPriceFormulaSchema,
  v.object({
    brackets: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              maxQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
                ),
                v.metadata({ examples: [1] }),
              ),
              price: v.pipe(
                v.number(),
                v.description('If the price is 0, it is free.'),
                v.metadata({ examples: [99.95] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
      ),
    ),
  }),
])

export type Tiered = v.InferOutput<typeof TieredSchema>

export const TotalRedemptionsSchema = v.pipe(
  v.intersect([
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total redemptions quantity.'),
      ),
    }),
  ]),
  v.description('total-redemptions restrictions.'),
)

export type TotalRedemptions = v.InferOutput<typeof TotalRedemptionsSchema>

export const TwoColumnsSchema = v.intersect([
  TimelineTableSchema,
  v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.pipe(
            v.partial(v.object({ attribute: v.string(), value: v.string() })),
            v.metadata({ examples: [{ attribute: 'Who', value: 'John Doe' }] }),
          ),
        ),
        v.description('Table data. Each array element represents a table row.'),
      ),
    }),
  ),
])

export type TwoColumns = v.InferOutput<typeof TwoColumnsSchema>

export const VegaaHSchema = v.pipe(
  v.intersect([
    GatewayAccountSchema,
    v.object({
      credentials: v.object({
        password: v.pipe(v.string(), v.description('vegaaH Gateway password.')),
        terminalId: v.pipe(v.string(), v.description('vegaaH Gateway terminal ID.')),
      }),
    }),
  ]),
  v.description('vegaaH Gateway config.'),
)

export type VegaaH = v.InferOutput<typeof VegaaHSchema>

export const VolumeSchema = v.intersect([
  PlanPriceFormulaSchema,
  v.object({
    brackets: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              maxQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
                ),
                v.metadata({ examples: [1] }),
              ),
              price: v.pipe(
                v.number(),
                v.description('If the price is 0, it is free.'),
                v.metadata({ examples: [99.95] }),
              ),
            }),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
      ),
    ),
  }),
])

export type Volume = v.InferOutput<typeof VolumeSchema>

export const CollectionExpandParamsSchema = v.string()
export const CollectionFieldsParamsSchema = v.string()
export const CollectionFilterParamsSchema = v.string()
export const CollectionLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
  v.maxValue(1000),
)
export const CollectionOffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const CollectionQueryParamsSchema = v.string()
export const CollectionSortParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const CustomFieldResourceParamsSchema = v.picklist([
  'customers',
  'payment-instruments',
  'subscriptions',
  'transactions',
  'websites',
  'products',
  'plans',
  'bump-offers',
])
export const CustomerIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[@~\-\.\w]+$/),
  v.maxCodePoints(50),
)
export const ImageSizeParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
  v.metadata({ examples: ['700x700'] }),
)
export const MediaTypeJsonPdfParamsSchema = v.optional(
  v.picklist(['application/json', 'application/pdf']),
  'application/json',
)
export const OrganizationIdParamsSchema = ResourceIdSchema
export const ResourceIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^[@~\-\.\w]+$/),
  v.maxCodePoints(50),
)
export const SubscriptionExpandParamsSchema = v.string()
export const TagParamsSchema = v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/))

export const LocationHeaderSchema = v.pipe(v.string(), v.url())
export const PaginationLimitHeaderSchema = v.pipe(v.number(), v.integer())
export const PaginationOffsetHeaderSchema = v.pipe(v.number(), v.integer())
export const PaginationTotalHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitLimitHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitRemainingHeaderSchema = v.pipe(v.number(), v.integer())
export const RateLimitResetHeaderSchema = v.string()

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
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ customer: CustomerSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([CustomerLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          customerId: v.pipe(v.string(), v.description('The customer ID.')),
          eventType: GlobalWebhookEventTypeSchema,
        }),
      ),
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
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ dispute: DisputeSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([DisputeLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          disputeId: v.pipe(v.string(), v.description('The dispute ID.')),
          eventType: GlobalWebhookEventTypeSchema,
        }),
      ),
    },
  },
  description: 'Dispute webhook request body resource.',
}
export const ExperianCheckPerformedRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.pipe(
            v.partial(v.object({ customer: CustomerSchema })),
            v.description('Customer object.'),
          ),
          _links: v.pipe(
            v.pipe(v.array(v.union([CustomerLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          customerId: v.pipe(v.string(), v.description('The ID of the checked customer.')),
          errorCode: v.pipe(
            v.string(),
            v.description('Error code produced by the Experian system.'),
            v.metadata({ examples: ['001'] }),
          ),
          errorMessage: v.pipe(
            v.string(),
            v.description('Error message produced by the Experian system.'),
            v.metadata({ examples: ['Authentication Error: Bad Username or Password'] }),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          outcome: v.pipe(
            v.union([v.literal(-1), v.literal(0), v.literal(1)]),
            v.description(
              'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
            ),
            v.metadata({ examples: [1] }),
          ),
          reason: v.pipe(
            v.string(),
            v.description('The text representation of the outcome.'),
            v.metadata({
              examples: [
                'Individual has a 90 percent or greater match to forename surname premise postcode with ID verified and DOB',
              ],
            }),
          ),
        }),
      ),
    },
  },
  description: 'Experian check performed webhook request body resource.',
}
export const GatewayAccountRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ gatewayAccount: GatewayAccountSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([GatewayAccountLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          gatewayAccountId: v.pipe(v.string(), v.description('The gateway account ID.')),
        }),
      ),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const GatewayAccountAndGatewayAccountLimitRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(
            v.object({
              gatewayAccount: GatewayAccountSchema,
              gatewayAccountLimit: GatewayAccountLimitSchema,
            }),
          ),
          _links: v.pipe(
            v.pipe(
              v.array(v.union([GatewayAccountLinkSchema, GatewayAccountLimitLinkSchema])),
              v.minLength(2),
            ),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          gatewayAccountId: v.pipe(v.string(), v.description('The gateway account ID.')),
        }),
      ),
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
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ invoice: InvoiceSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([InvoiceLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          invoiceId: v.pipe(v.string(), v.description('The invoice ID.')),
        }),
      ),
    },
  },
  description: 'Invoice webhook request body resource.',
}
export const InvoiceAndSubscriptionRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(
            v.object({ invoice: InvoiceSchema, subscription: SubscriptionSchema }),
          ),
          _links: v.pipe(
            v.pipe(v.array(v.union([SubscriptionLinkSchema, InvoiceLinkSchema])), v.minLength(2)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          invoiceId: v.pipe(v.string(), v.description('The invoice ID.')),
          subscriptionId: v.pipe(v.string(), v.description('The order ID.')),
        }),
      ),
    },
  },
  description: 'Invoice and Order webhook request body resource.',
}
export const InvoiceAndTransactionRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(
            v.object({ invoice: InvoiceSchema, transaction: TransactionSchema }),
          ),
          _links: v.pipe(
            v.pipe(v.array(v.union([TransactionLinkSchema, InvoiceLinkSchema])), v.minLength(2)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          invoiceId: v.pipe(v.string(), v.description('The invoice ID.')),
          transactionId: v.pipe(v.string(), v.description('The transaction ID.')),
        }),
      ),
    },
  },
  description: 'Invoice and Transaction webhook request body resource.',
}
export const KycDocumentRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(
            v.object({ customer: CustomerSchema, kycDocument: KycDocument2Schema }),
          ),
          _links: v.pipe(
            v.pipe(
              v.array(v.union([CustomerLinkSchema, FileLinkSchema, KycDocumentLinkSchema])),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
          ),
          customerId: v.pipe(v.string(), v.description('The customer ID.')),
          eventType: GlobalWebhookEventTypeSchema,
          fileId: v.pipe(v.string(), v.description('The file ID.')),
          kycDocumentId: v.pipe(v.string(), v.description('The KYC document ID.')),
        }),
      ),
    },
  },
  description: 'KYC document webhook request body resource.',
}
export const MergedCustomerRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.pipe(
            v.partial(v.object({ targetCustomer: CustomerSchema })),
            v.description('Customer object.'),
          ),
          _links: v.pipe(
            v.pipe(v.array(v.union([CustomerLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          duplicatedCustomer: CustomerSchema,
          eventType: GlobalWebhookEventTypeSchema,
          targetCustomerId: v.pipe(
            v.string(),
            v.description('The ID of the customer containing the merged data.'),
          ),
        }),
      ),
    },
  },
  description: 'Merged customer webhook request body resource.',
}
export const PatchKycRequestRequestBody = {
  content: {
    'application/json': {
      schema: v.intersect([
        v.partial(v.object({ customerId: v.pipe(v.any(), v.metadata({ readOnly: true })) })),
        KycRequestSchema,
      ]),
    },
  },
}
export const PatchPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: v.union([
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
      schema: v.partial(v.object({ customFields: ResourceCustomFieldsSchema })),
    },
  },
  description: 'Use the patch transaction request to modify custom fields.',
  required: true,
}
export const PaymentCardRequestBody = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ paymentCard: PaymentCardSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([PaymentCardLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          paymentCardId: v.pipe(v.string(), v.description('The payment card ID.')),
        }),
      ),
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
      schema: v.union([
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
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ subscription: SubscriptionSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([SubscriptionLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          subscriptionId: v.pipe(v.string(), v.description('The order ID.')),
        }),
      ),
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
      schema: v.partial(
        v.object({
          _embedded: v.partial(v.object({ transaction: TransactionSchema })),
          _links: v.pipe(
            v.pipe(v.array(v.union([TransactionLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
          ),
          eventType: GlobalWebhookEventTypeSchema,
          transactionId: v.pipe(v.string(), v.description('The transaction ID.')),
        }),
      ),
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
  headers: { Location: { schema: v.string() } },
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
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(ThreeDSecureSchema),
})

export const post3dsecureHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ThreeDSecureSchema,
  response: ThreeDSecureSchema,
})

export const get3dsecureIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: ThreeDSecureSchema,
})

export const getAmlHandler = defineHandler({
  query: v.object({
    firstName: v.string(),
    lastName: v.string(),
    dob: v.optional(v.string()),
    country: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(AMLSchema),
})

export const getAttachmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      expand: v.string(),
      fields: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(AttachmentSchema),
})

export const postAttachmentsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const getAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: AttachmentSchema,
})

export const putAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: AttachmentSchema,
  response: AttachmentSchema,
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getAuthenticationOptionsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(AuthenticationOptionsSchema),
})

export const putAuthenticationOptionsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: AuthenticationOptionsSchema,
  response: AuthenticationOptionsSchema,
})

export const getAuthenticationTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(AuthenticationTokenSchema),
})

export const postAuthenticationTokensHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: AuthenticationTokenSchema,
  response: AuthenticationTokenSchema,
})

export const getAuthenticationTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: AuthenticationTokenSchema,
})

export const deleteAuthenticationTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const postAuthenticationTokensTokenExchangeHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomerJWTSchema,
  response: CustomerJWTSchema,
})

export const getBankAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      filter: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(BankAccountSchema),
})

export const postBankAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  response: BankAccountSchema,
})

export const getBankAccountsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: BankAccountSchema,
})

export const putBankAccountsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]),
  response: BankAccountSchema,
})

export const patchBankAccountsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: BankAccountUpdatePlainSchema,
  response: BankAccountSchema,
})

export const postBankAccountsIdDeactivationHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: BankAccountSchema,
})

export const getBlocklistsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      filter: v.string(),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(BlocklistSchema),
})

export const postBlocklistsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: BlocklistSchema,
  response: BlocklistSchema,
})

export const getBlocklistsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: BlocklistSchema,
})

export const putBlocklistsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: BlocklistSchema,
  response: BlocklistSchema,
})

export const deleteBlocklistsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCouponsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CouponSchema),
})

export const postCouponsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CouponSchema,
  response: CouponSchema,
})

export const getCouponsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CouponSchema,
})

export const putCouponsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CouponSchema,
  response: CouponSchema,
})

export const postCouponsIdExpirationHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CouponExpirationSchema,
  response: CouponSchema,
})

export const getCouponsRedemptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CouponRedemptionSchema),
})

export const postCouponsRedemptionsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CouponRedemptionSchema,
  response: CouponRedemptionSchema,
})

export const getCouponsRedemptionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CouponRedemptionSchema,
})

export const postCouponsRedemptionsIdCancelHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCredentialsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CredentialSchema),
})

export const postCredentialsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CredentialSchema,
  response: CredentialSchema,
})

export const getCredentialsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CredentialSchema,
})

export const putCredentialsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CredentialSchema,
  response: CredentialSchema,
})

export const deleteCredentialsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCustomFieldsResourceHandler = defineHandler({
  param: v.object({
    resource: v.picklist([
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
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.pipe(v.array(CustomFieldSchema), v.description('The list of custom fields.')),
})

export const getCustomFieldsResourceNameHandler = defineHandler({
  param: v.object({
    resource: v.picklist([
      'customers',
      'payment-instruments',
      'subscriptions',
      'transactions',
      'websites',
      'products',
      'plans',
      'bump-offers',
    ]),
    name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CustomFieldSchema,
})

export const putCustomFieldsResourceNameHandler = defineHandler({
  param: v.object({
    resource: v.picklist([
      'customers',
      'payment-instruments',
      'subscriptions',
      'transactions',
      'websites',
      'products',
      'plans',
      'bump-offers',
    ]),
    name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomFieldSchema,
  response: CustomFieldSchema,
})

export const getCustomerTimelineCustomEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CustomerTimelineCustomEventSchema),
})

export const postCustomerTimelineCustomEventsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomerTimelineCustomEventSchema,
  response: CustomerTimelineCustomEventSchema,
})

export const getCustomerTimelineCustomEventsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CustomerTimelineCustomEventSchema,
})

export const getCustomerTimelineEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CustomerTimelineSchema),
})

export const getCustomersHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      expand: v.string(),
      fields: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CustomerSchema),
})

export const postCustomersHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const getCustomersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string(), fields: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CustomerSchema,
})

export const putCustomersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomerSchema,
  response: CustomerSchema,
})

export const deleteCustomersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.object({ targetCustomerId: v.string() }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCustomersIdLeadSourceHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: LeadSourceSchema,
})

export const putCustomersIdLeadSourceHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: LeadSourceSchema,
  response: LeadSourceSchema,
})

export const deleteCustomersIdLeadSourceHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCustomersIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CustomerTimelineSchema),
})

export const postCustomersIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CustomerTimelineSchema,
  response: CustomerTimelineSchema,
})

export const getCustomersIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CustomerTimelineSchema,
})

export const deleteCustomersIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getCustomersIdUpcomingInvoicesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceSchema),
})

export const postDigitalWalletsValidationHandler = defineHandler({
  json: DigitalWalletValidationSchema,
  response: DigitalWalletValidationSchema,
})

export const getDisputesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(DisputeSchema),
})

export const postDisputesHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: DisputeSchema,
  response: DisputeSchema,
})

export const getDisputesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: DisputeSchema,
})

export const putDisputesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: DisputeSchema,
  response: DisputeSchema,
})

export const getFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      expand: v.string(),
      fields: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(FileSchema),
})

export const postFilesHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]),
  response: FileSchema,
})

export const getFilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: FileSchema,
})

export const putFilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: FileSchema,
  response: FileSchema,
})

export const deleteFilesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getFilesIdDownloadHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      imageSize: v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
        v.metadata({ examples: ['700x700'] }),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.pipe(v.string(), v.metadata({ readOnly: true })),
})

export const getFilesIdDownloadExtensionHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    extension: v.picklist(['.png', '.jpg', '.gif']),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.pipe(v.string(), v.metadata({ readOnly: true })),
})

export const getInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceSchema),
})

export const postInvoicesHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.object({
    'organization-id': v.optional(ResourceIdSchema),
    accept: v.optional(v.picklist(['application/json', 'application/pdf']), 'application/json'),
  }),
  response: InvoiceSchema,
})

export const putInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceSchema,
  response: InvoiceSchema,
})

export const postInvoicesIdAbandonHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: InvoiceSchema,
})

export const postInvoicesIdIssueHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceIssueSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdItemsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceItemSchema),
})

export const postInvoicesIdItemsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceItemSchema,
  response: InvoiceItemSchema,
})

export const postInvoicesIdRecalculateHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: InvoiceSchema,
})

export const postInvoicesIdReissueHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceReissueSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceTimelineSchema),
})

export const postInvoicesIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceTimelineSchema,
  response: InvoiceTimelineSchema,
})

export const getInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: InvoiceTimelineSchema,
})

export const deleteInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const postInvoicesIdTransactionHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceTransactionSchema,
  response: InvoiceSchema,
})

export const getInvoicesIdTransactionAllocationsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceTransactionAllocationSchema),
})

export const postInvoicesIdVoidHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: InvoiceSchema,
})

export const getKycDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(KycDocument2Schema),
})

export const postKycDocumentsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: KycDocument2Schema,
  response: KycDocument2Schema,
})

export const getKycDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: KycDocument2Schema,
})

export const putKycDocumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: KycDocument2Schema,
  response: KycDocument2Schema,
})

export const postKycDocumentsIdAcceptanceHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: KycDocument2Schema,
})

export const postKycDocumentsIdMatchesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([IdentityMatchesSchema, AddressMatchesSchema]),
})

export const postKycDocumentsIdRejectionHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: KycDocumentRejectionSchema,
  response: KycDocument2Schema,
})

export const postKycDocumentsIdReviewHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: KycDocument2Schema,
})

export const getKycRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(KycRequestSchema),
})

export const postKycRequestsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: KycRequestSchema,
  response: KycRequestSchema,
})

export const getKycRequestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: KycRequestSchema,
})

export const deleteKycRequestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const patchKycRequestsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.intersect([
    v.partial(v.object({ customerId: v.pipe(v.any(), v.metadata({ readOnly: true })) })),
    KycRequestSchema,
  ]),
  response: KycRequestSchema,
})

export const getPasswordTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(ResetPasswordTokenSchema),
})

export const postPasswordTokensHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ResetPasswordTokenSchema,
  response: ResetPasswordTokenSchema,
})

export const getPasswordTokensIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: ResetPasswordTokenSchema,
})

export const deletePasswordTokensIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getPaymentCardsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(PaymentCardSchema),
})

export const postPaymentCardsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  response: PaymentCardSchema,
})

export const getPaymentCardsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PaymentCardSchema,
})

export const putPaymentCardsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]),
  response: PaymentCardSchema,
})

export const patchPaymentCardsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PaymentCardUpdatePlainSchema,
  response: PaymentCardSchema,
})

export const postPaymentCardsIdDeactivationHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PaymentCardSchema,
})

export const getPaymentInstrumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(PaymentInstrument2Schema),
})

export const postPaymentInstrumentsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([
    PaymentInstrumentCreateTokenSchema,
    PaymentCardCreatePlainSchema,
    BankAccountCreatePlainSchema,
    PayPalAccountSchema,
  ]),
  response: PaymentInstrument2Schema,
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PaymentInstrument2Schema,
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.union([
    PaymentInstrumentUpdateTokenSchema,
    PaymentCardUpdatePlainSchema,
    BankAccountUpdatePlainSchema,
  ]),
  response: PaymentInstrument2Schema,
})

export const postPaymentInstrumentsIdDeactivationHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PaymentInstrument2Schema,
})

export const postPayoutsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PayoutRequestSchema,
  response: TransactionSchema,
})

export const getPaypalAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(PayPalAccountSchema),
})

export const postPaypalAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PayPalAccountSchema,
  response: PayPalAccountSchema,
})

export const getPaypalAccountsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PayPalAccountSchema,
})

export const putPaypalAccountsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PayPalAccountSchema,
  response: PayPalAccountSchema,
})

export const postPaypalAccountsIdDeactivationHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PayPalAccountSchema,
})

export const getPlansHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(PlanSchema),
})

export const postPlansHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PlanSchema,
  response: PlanSchema,
})

export const getPlansIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: PlanSchema,
})

export const putPlansIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: PlanSchema,
  response: PlanSchema,
})

export const deletePlansIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(ProductSchema),
})

export const postProductsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ProductSchema,
  response: ProductSchema,
})

export const getProductsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: ProductSchema,
})

export const putProductsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ProductSchema,
  response: ProductSchema,
})

export const deleteProductsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const postReadyToPayHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CoreReadyToPaySchema,
  response: ReadyToPayMethodsSchema,
})

export const getSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(SearchSchema),
})

export const getShippingZonesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(ShippingZoneSchema),
})

export const postShippingZonesHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ShippingZoneSchema,
  response: ShippingZoneSchema,
})

export const getShippingZonesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: ShippingZoneSchema,
})

export const putShippingZonesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: ShippingZoneSchema,
  response: ShippingZoneSchema,
})

export const deleteShippingZonesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getSubscriptionCancellationsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(SubscriptionCancellationSchema),
})

export const postSubscriptionCancellationsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionCancellationSchema,
  response: SubscriptionCancellationSchema,
})

export const getSubscriptionCancellationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: SubscriptionCancellationSchema,
})

export const putSubscriptionCancellationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionCancellationSchema,
  response: SubscriptionCancellationSchema,
})

export const deleteSubscriptionCancellationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getSubscriptionReactivationsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(SubscriptionReactivationSchema),
})

export const postSubscriptionReactivationsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionReactivationSchema,
  response: SubscriptionReactivationSchema,
})

export const getSubscriptionReactivationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: SubscriptionReactivationSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      q: v.string(),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(SubscriptionSchema),
})

export const postSubscriptionsHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const getSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: SubscriptionSchema,
})

export const putSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionSchema,
  response: SubscriptionSchema,
})

export const postSubscriptionsIdChangeItemsHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionChangeSchema,
  response: SubscriptionSchema,
})

export const postSubscriptionsIdInterimInvoiceHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: SubscriptionInvoiceSchema,
  response: InvoiceSchema,
})

export const getSubscriptionsIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      q: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(OrderTimelineSchema),
})

export const postSubscriptionsIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: OrderTimelineSchema,
  response: OrderTimelineSchema,
})

export const getSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: OrderTimelineSchema,
})

export const deleteSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getSubscriptionsIdUpcomingInvoicesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(InvoiceSchema),
})

export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    invoiceId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: InvoiceIssueSchema,
  response: InvoiceSchema,
})

export const getTagsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(TagSchema),
})

export const postTagsHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TagSchema,
  response: TagSchema,
})

export const getTagsTagHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: TagSchema,
})

export const deleteTagsTagHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const patchTagsTagHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TagSchema,
  response: TagSchema,
})

export const postTagsTagCustomersHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.object({
    customerIds: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
      v.description('The list of customer IDs.'),
    ),
  }),
})

export const deleteTagsTagCustomersHandler = defineHandler({
  param: v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.object({
    customerIds: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
      v.description('The list of customer IDs.'),
    ),
  }),
})

export const postTagsTagCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
    customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const deleteTagsTagCustomersCustomerIdHandler = defineHandler({
  param: v.object({
    tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
    customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const getTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(CompositeTokenSchema),
})

export const postTokensHandler = defineHandler({
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: CompositeTokenSchema,
  response: CompositeTokenSchema,
})

export const getTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: CompositeTokenSchema,
})

export const getTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
      q: v.string(),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(TransactionSchema),
})

export const postTransactionsHandler = defineHandler({
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TransactionRequestSchema,
  response: TransactionSchema,
})

export const getTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(v.object({ expand: v.string() })),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: TransactionSchema,
})

export const patchTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: v.partial(v.object({ customFields: ResourceCustomFieldsSchema })),
  response: TransactionSchema,
})

export const postTransactionsIdQueryHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: TransactionQuerySchema,
})

export const postTransactionsIdRefundHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TransactionRefundSchema,
  response: TransactionSchema,
})

export const getTransactionsIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(1000),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      filter: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: v.array(TransactionTimelineSchema),
})

export const postTransactionsIdTimelineHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TransactionTimelineSchema,
  response: TransactionTimelineSchema,
})

export const getTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  response: TransactionTimelineSchema,
})

export const deleteTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
    messageId: v.string(),
  }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
})

export const postTransactionsIdUpdateHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }),
  header: v.partial(v.object({ 'organization-id': ResourceIdSchema })),
  json: TransactionUpdateSchema,
  response: TransactionSchema,
})

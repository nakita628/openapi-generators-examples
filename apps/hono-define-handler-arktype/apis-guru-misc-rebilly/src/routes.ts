import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const LinkSchema = type({ href: type('string').describe('The link URL.') })

export type Link = typeof LinkSchema.infer

export const SelfLinkSchema = LinkSchema

export type SelfLink = typeof SelfLinkSchema.infer

export const OnBoardingUrlLinkSchema = LinkSchema

export type OnBoardingUrlLink = typeof OnBoardingUrlLinkSchema.infer

export const DynamicIpnLinkSchema = LinkSchema

export type DynamicIpnLink = typeof DynamicIpnLinkSchema.infer

export const StaticIpnLinkSchema = LinkSchema

export type StaticIpnLink = typeof StaticIpnLinkSchema.infer

export const AcquirerNameSchema = type
  .enumerated(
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
  )
  .describe('The acquirer name.')

export type AcquirerName = typeof AcquirerNameSchema.infer

export const ServerTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Read-only timestamp, automatically assigned on back-end.')

export type ServerTimestamp = typeof ServerTimestampSchema.infer

export const DigitalWalletsSchema = type({
  'applePay?': type({
    isEnabled: type('boolean').describe('Set true if Apple Pay is enabled.'),
  }).describe('The Apple Pay digital wallet configuration. Skip if not using Apple Pay.'),
  'googlePay?': type({
    isEnabled: type('boolean').describe('Set true if Google Pay is enabled.'),
    'merchantName?': type('string').describe(
      'The merchant name in Google Pay. Leave blank if using FramePay.',
    ),
    'merchantOrigin?': type('string').describe(
      'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
    ),
  }).describe('The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.'),
}).describe('Configure which digital wallets are enabled.')

export type DigitalWallets = typeof DigitalWalletsSchema.infer

export const GatewayNameSchema = type
  .enumerated(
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
  )
  .describe('The payment gateway name.')

export type GatewayName = typeof GatewayNameSchema.infer

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The resource ID. Defaults to UUID v4.')

export type ResourceId = typeof ResourceIdSchema.infer

export const PaymentMethodSchema = type
  .enumerated(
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
  )
  .describe('The payment method.')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentCardBrandSchema = type(
  "'Visa' | 'MasterCard' | 'American Express' | 'Discover' | 'Maestro' | 'Solo' | 'Electron' | 'JCB' | 'Voyager' | 'Diners Club' | 'Switch' | 'Laser' | 'China UnionPay' | 'AstroPay Card'",
).describe('Payment Card brand.')

export type PaymentCardBrand = typeof PaymentCardBrandSchema.infer

export const GatewayAccountSchema = type({
  '_links?': type(
    type(
      type(type(type(SelfLinkSchema).or(OnBoardingUrlLinkSchema)).or(DynamicIpnLinkSchema)).or(
        StaticIpnLinkSchema,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  acceptedCurrencies: type('string[]').describe(
    'Accepted currencies (array of the currency three letter codes).',
  ),
  'acquirerName?': AcquirerNameSchema,
  'additionalFilters?': type('string').describe(
    "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
  ),
  'approvalWindowTtl?': type('number.integer >= 300 & number.integer <= 16777215').describe(
    'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
  ),
  'cityField?': type('string').describe(
    "The gateway account's city field (also known as line 2 descriptor).",
  ),
  'createdTime?': ServerTimestampSchema.describe('Gateway Account created time.'),
  'dccForceCurrency?': type('string').describe(
    'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
  ),
  'dccMarkup?': type('number.integer >= -10000 & number.integer <= 10000').describe(
    'Dynamic currency conversion markup in basis points.',
  ),
  'descriptor?': type('string').describe("The gateway account's descriptor."),
  'digitalWallets?': DigitalWalletsSchema,
  'dynamicDescriptor?': type('boolean').describe(
    'True, if Gateway Account allows dynamic descriptor.',
  ),
  'excludedDccQuoteCurrencies?': type('string[]').describe(
    'Excluded Dynamic Currency Conversion Quote Currencies.',
  ),
  gatewayName: GatewayNameSchema,
  'id?': ResourceIdSchema.describe('The gateway identifier string.'),
  'isDown?': type('boolean').describe('True if gateway is currently in downtime period.'),
  'merchantCategoryCode?': type('string')
    .and(/^[0-9]{4}$/)
    .describe("The gateway account's merchant category code."),
  method: PaymentMethodSchema,
  'monthlyLimit?': type('number >= 0').describe('Monthly Limit.'),
  'organizationId?': ResourceIdSchema.describe('Organization ID.'),
  'paymentCardSchemes?': type(PaymentCardBrandSchema)
    .array()
    .describe('Accepted payment card brands.'),
  'reconciliationWindowEnabled?': type('boolean').describe(
    'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
  ),
  'reconciliationWindowTtl?': type('number.integer >= 300 & number.integer <= 16777215').describe(
    'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
  ),
  'status?': type("'active' | 'inactive' | 'pending' | 'closed'").describe(
    "The gateway account's status.",
  ),
  'sticky?': type('boolean').describe(
    'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
  ),
  'threeDSecure?': type('boolean').describe('True, if Gateway Account allows 3DSecure.'),
  'timeout?': type('number.integer >= 10 & number.integer <= 120 | null').describe(
    'Gateway Account request timeout in seconds.',
  ),
  'token?': type('string').describe('Gateway Account token.'),
  'updatedTime?': ServerTimestampSchema.describe('Gateway Account updated time.'),
})

export type GatewayAccount = typeof GatewayAccountSchema.infer

export const ThreeDSecureServerNameSchema = type
  .enumerated(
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
  )
  .describe('The Merchant plug-in Name.')

export type ThreeDSecureServerName = typeof ThreeDSecureServerNameSchema.infer

export const A1Gateway3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'A1Gateway 3DS Servers.',
)

export type A1Gateway3dsServers = typeof A1Gateway3dsServersSchema.infer

export const A1GatewaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountId: type('string').describe('A1Gateway account ID.'),
        password: type('string').describe('A1Gateway password.'),
      }).describe('A1Gateway credentials object.'),
      'threeDSecureServer?': A1Gateway3dsServersSchema,
    }),
  )
  .describe('A1Gateway config.')

export type A1Gateway = typeof A1GatewaySchema.infer

export const AMLSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource, including links provided by the list.'),
  'address?': type(
    type({
      'address?': type('string | null').describe('Street Address Line 1.'),
      'address2?': type('string | null').describe('Street Address Line 2.'),
      'birthplace?': type('boolean').describe('This address is their birth place.'),
      'city?': type('string | null').describe('City.'),
      'country?': type('string | null').describe('Country.'),
      'region?': type('string | null').describe('State/Province/Region.'),
    }),
  )
    .array()
    .describe('Addresses related to the identity.'),
  'aliases?': type(
    type({
      'authenticity?': type("'strong' | 'weak' | 'unknown'").describe(
        'The level of confidence in the alias.',
      ),
      'firstName?': type('string').describe('First name of alias.'),
      'lastName?': type('string').describe('Last name of alias.'),
    }),
  )
    .array()
    .describe('List of aliases, if any.'),
  'comments?': type('string | null').describe('Extra information (the content varies per list).'),
  'confidence?': type("'weak' | 'medium' | 'strong' | 'very-strong'").describe(
    "The source list's confidence in information.",
  ),
  'dob?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('Date of birth.'),
  )
    .array()
    .describe('One or more possible dates of birth.'),
  'firstName?': type('string').describe('First Name.'),
  'gender?': type('string | null').describe(
    'Gender of returned identity (if `type` is `individual`).',
  ),
  'lastName?': type('string | null').describe('Last Name. `null` if it is a single-name entity.'),
  'legalBasis?': type('string[]').describe('List of references to legal documents if they exist.'),
  'nationality?': type('string').describe('The nationality of the identity.'),
  'passport?': type(
    type({
      'number?': type('string').describe('Passport number.'),
      'registrationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Passport registration date.'),
    }),
  )
    .array()
    .describe('Passport information.'),
  'regime?': type('string | null').describe('Regime.'),
  'source?': type('string').describe('Which list this came from.'),
  'sourceType?': type("'pep' | 'sanctions' | 'adverse-media'").describe('The list type.'),
  'title?': type('string[] | null').describe('The title of their position.'),
  'type?': type("'individual' | 'entity'").describe('The record type.'),
})

export type AML = typeof AMLSchema.infer

export const AchPlaidFeatureSchema = type({
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiration time of a `linkToken`.'),
  'linkToken?': type('string').describe('The Plaid `linkToken` for frontend integrations.'),
  'name?': type("'Plaid'").describe('The feature name.'),
})

export type AchPlaidFeature = typeof AchPlaidFeatureSchema.infer

export const AclPermissionsSchema = type('string[]')

export type AclPermissions = typeof AclPermissionsSchema.infer

export const ApiKeyScopeSchema = type({
  'customFieldName?': type(
    type('string')
      .and(/^[\w-]+$/)
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
  )
    .array()
    .describe('The array of custom field names.'),
  'organizationId?': type(ResourceIdSchema)
    .array()
    .describe('The array of account identifier strings.'),
  'planId?': type(ResourceIdSchema).array().describe('The array of plan identifier strings.'),
  'productId?': type(ResourceIdSchema).array().describe('The array of product identifier strings.'),
})

export type ApiKeyScope = typeof ApiKeyScopeSchema.infer

export const AclSchema = type(
  type({
    permissions: AclPermissionsSchema.describe(
      'Specify individual permission here if creating a restricted API key. Use wildcard `*` for full access.',
    ),
    scope: ApiKeyScopeSchema.describe('Api Key scope.'),
  }),
).array()

export type Acl = typeof AclSchema.infer

export const AddressMatchesSchema = type({
  'city?': type('string').describe('The customer city if it was matched, null otherwise.'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on the document proving the document is recent.'),
  'firstName?': type('string').describe(
    'The customer first name if it was matched, null otherwise.',
  ),
  'lastName?': type('string').describe('The customer last name if it was matched, null otherwise.'),
  'line1?': type('string').describe('The customer address if it was matched, null otherwise.'),
  'phone?': type('string').describe('The phone of the company or agency that sent the document.'),
  'postalCode?': type('string').describe(
    'The customer postal code if it was matched, null otherwise.',
  ),
  'region?': type('string').describe('The customer region if it was matched, null otherwise.'),
  'uniqueWords?': type('number.integer').describe('The number of unique words in the document.'),
  'uniqueWordsResult?': type('boolean').describe(
    'Flag that indicates if the unique words passed the threshold.',
  ),
  'wordCount?': type('number.integer').describe('The number of words in the document.'),
  'wordCountResult?': type('boolean').describe(
    'Flag that indicates if the word count passed the threshold.',
  ),
})

export type AddressMatches = typeof AddressMatchesSchema.infer

export const AdyenSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Adyen api key.'),
        merchantAccount: type('string').describe('Adyen merchant account.'),
      }).describe('Adyen credentials object.'),
      settings: type({ url: type('string').describe('Adyen post URL.') }).describe(
        'Adyen settings object.',
      ),
    }),
  )
  .describe('Adyen config.')

export type Adyen = typeof AdyenSchema.infer

export const AirpaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Airpay api key.'),
        merchantId: type('string').describe('Airpay merchant ID.'),
        password: type('string').describe('Airpay password.'),
        username: type('string').describe('Airpay username.'),
      }).describe('Airpay credentials object.'),
    }),
  )
  .describe('Airpay config.')

export type Airpay = typeof AirpaySchema.infer

export const AlternativePaymentInstrumentSchema = type({
  method: PaymentMethodSchema,
  'paymentInstrumentId?': type('unknown').describe('The payment instrument ID.'),
}).describe('Alternative payment method instrument.')

export type AlternativePaymentInstrument = typeof AlternativePaymentInstrumentSchema.infer

export const CustomerLinkSchema = LinkSchema

export type CustomerLink = typeof CustomerLinkSchema.infer

export const LeadSourceDataSchema = type({
  '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'affiliate?': type('string').describe('Lead source affiliate (eg 123, Bob Smith).'),
  'campaign?': type('string').describe('Lead source campaign (eg go-big-123).'),
  'clickId?': type('string').describe('Lead source click id (may come from an ad server).'),
  'content?': type('string').describe('Lead source content (eg smiley faces).'),
  'createdTime?': ServerTimestampSchema.describe('Lead source created time.'),
  'medium?': type('string').describe('Lead source medium (eg search, display).'),
  'path?': type('string').describe('Lead source path url (eg www.example.com/some/landing/path).'),
  'referrer?': type('string').describe(
    'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
  ),
  'salesAgent?': type('string').describe('Lead source sales agent (eg James Bond).'),
  'source?': type('string').describe('Lead source origin (eg google, yahoo).'),
  'subAffiliate?': type('string').describe(
    'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
  ),
  'term?': type('string').describe('Lead source term (eg salt shakers).'),
})

export type LeadSourceData = typeof LeadSourceDataSchema.infer

export const LeadSourceSchema = type(LeadSourceDataSchema).and(
  type({ 'original?': LeadSourceDataSchema }),
)

export type LeadSource = typeof LeadSourceSchema.infer

export const LeadSourceEmbedSchema = type({ 'leadSource?': LeadSourceSchema }).describe(
  'Lead Source object.',
)

export type LeadSourceEmbed = typeof LeadSourceEmbedSchema.infer

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export type DefaultPaymentInstrumentLink = typeof DefaultPaymentInstrumentLinkSchema.infer

export const LeadSourceLinkSchema = LinkSchema

export type LeadSourceLink = typeof LeadSourceLinkSchema.infer

export const WebsiteLinkSchema = LinkSchema

export type WebsiteLink = typeof WebsiteLinkSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe('ISO 4217 alphabetic currency code.')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const CustomerAverageValueSchema = type({
  'amount?': type('number').describe(
    "Average approved payment amount in Merchant's reporting currency.",
  ),
  'amountUsd?': type('number').describe('Average approved payment amount in USD.'),
  'currency?': CurrencyCodeSchema.describe("Merchant's reporting currency."),
})

export type CustomerAverageValue = typeof CustomerAverageValueSchema.infer

export const ResourceCustomFieldsSchema = type({}).describe(
  'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
)

export type ResourceCustomFields = typeof ResourceCustomFieldsSchema.infer

export const VaultedInstrumentSchema = type({
  method: PaymentMethodSchema.describe(
    'The payment method supported vault.\nSee [Payment Instruments API](https://api-reference.rebilly.com/tag/Payment-Instruments).\n',
  ),
  paymentInstrumentId: ResourceIdSchema.describe('The payment instrument identifier.'),
}).describe('Vaulted payment instrument.')

export type VaultedInstrument = typeof VaultedInstrumentSchema.infer

export const CashInstrumentSchema = type({
  method: "'cash'",
  'receivedBy?': type('string').describe("The receiver's name."),
}).describe('Cash payment instrument object.')

export type CashInstrument = typeof CashInstrumentSchema.infer

export const CheckInstrumentSchema = type({
  method: "'cash'",
  'reference?': type('string').describe('Reference data.'),
}).describe('Check payment instrument object.')

export type CheckInstrument = typeof CheckInstrumentSchema.infer

export const PaymentInstrumentSchema = type(
  type(type(VaultedInstrumentSchema).or(AlternativePaymentInstrumentSchema)).or(
    CashInstrumentSchema,
  ),
).or(CheckInstrumentSchema)

export type PaymentInstrument = typeof PaymentInstrumentSchema.infer

export const CustomerLifetimeRevenueSchema = type({
  'amount?': type('number').describe("Revenue amount in Merchant's reporting currency."),
  'amountUsd?': type('number').describe('Revenue amount in USD.'),
  'currency?': CurrencyCodeSchema.describe("Merchant's reporting currency."),
})

export type CustomerLifetimeRevenue = typeof CustomerLifetimeRevenueSchema.infer

export const ContactEmailsSchema = type(
  type({
    label: type('string')
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
      .describe('The email label.'),
    'primary?': type('boolean').describe('True if email is primary.'),
    value: type('string.email')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('The email value.'),
  }),
)
  .array()
  .describe('The list of emails.')

export type ContactEmails = typeof ContactEmailsSchema.infer

export const ContactPhoneNumbersSchema = type(
  type({
    label: type('string')
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
      .describe('The phone label.'),
    'primary?': type('boolean').describe('True if phone is primary.'),
    value: type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('The phone value.'),
  }),
)
  .array()
  .describe('The list of phone numbers.')

export type ContactPhoneNumbers = typeof ContactPhoneNumbersSchema.infer

export const ContactObjectSchema = type({
  'address?': type(
    type('string')
      .and(/^[\w\s\-\/\pL,.#;:()']+$/)
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
  )
    .or('null')
    .describe('The contact street address.'),
  'address2?': type(
    type('string')
      .and(/^[\w\s\-\/\pL,.#;:()']+$/)
      .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
  )
    .or('null')
    .describe('The contact street address (second line).'),
  'city?': type(
    type('string')
      .and(/^[\w\s\-\pL,.']+$/)
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
  )
    .or('null')
    .describe('The contact city.'),
  'country?': type(
    type('string')
      .and(/^[A-Z]{2}$/)
      .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
  )
    .or('null')
    .describe('The contact country ISO Alpha-2 code.'),
  'emails?': ContactEmailsSchema,
  'firstName?': type(
    type('string')
      .and(/^[\w\s\-\pL,.']+$/)
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
  )
    .or('null')
    .describe('The contact first name.'),
  'hash?': type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A hash that can be used to compare multiple contacts for identical attribute values.',
    ),
  'lastName?': type(
    type('string')
      .and(/^[\w\s\-\pL,.']+$/)
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
  )
    .or('null')
    .describe('The contact last name.'),
  'organization?': type(
    type('string')
      .and(/^[\w\s\-\pL,.']+$/)
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('The contact organization.'),
  'phoneNumbers?': ContactPhoneNumbersSchema,
  'postalCode?': type(
    type('string')
      .and(/^[\w\s\-]+$/)
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  )
    .or('null')
    .describe('The contact postal code.'),
  'region?': type(
    type('string')
      .and(/^[\w\s\-\/\pL,.#;:()']+$/)
      .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
  )
    .or('null')
    .describe('The contact region (state).'),
})

export type ContactObject = typeof ContactObjectSchema.infer

export const TagSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe("The tag's created time."),
  'id?': ResourceIdSchema.describe("The tag's identifier string."),
  name: type('string')
    .and(/^[@~\-\.\w\s]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The tag is unique name, which is case-insensitive.'),
  'updatedTime?': ServerTimestampSchema.describe("The tag's updated time."),
}).describe('Tag.')

export type Tag = typeof TagSchema.infer

export const CustomerSchema = type({
  '_embedded?': type(type(LeadSourceEmbedSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(
    type(
      type(
        type(type(SelfLinkSchema).or(DefaultPaymentInstrumentLinkSchema)).or(LeadSourceLinkSchema),
      ).or(WebsiteLinkSchema),
    ).array(),
  )
    .and(type('unknown[] >= 3'))
    .describe('The links related to resource.'),
  'averageValue?': CustomerAverageValueSchema,
  'createdTime?': ServerTimestampSchema.describe('The customer created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'defaultPaymentInstrument?': PaymentInstrumentSchema,
  'email?': type('string.email').describe("The customer's email."),
  'firstName?': type('string').describe("The customer's first name."),
  'id?': ResourceIdSchema.describe('The customer identifier string.'),
  'invoiceCount?': type('number.integer').describe(
    'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
  ),
  'lastName?': type('string').describe("The customer's last name."),
  'lastPaymentTime?': ServerTimestampSchema.describe(
    'The most recent time of an approved payment for the customer.',
  ),
  'lifetimeRevenue?': CustomerLifetimeRevenueSchema,
  'paymentCount?': type('number.integer').describe(
    'The number of approved payments for the customer.',
  ),
  'paymentToken?': type('string').describe(
    'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
  ),
  'primaryAddress?': ContactObjectSchema,
  'revision?': type('number.integer').describe(
    'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
  ),
  'tags?': type(TagSchema).array().describe("A list of customer's tags."),
  'updatedTime?': ServerTimestampSchema.describe('The customer updated time.'),
  'websiteId?': ResourceIdSchema.describe("The website's ID."),
})

export type Customer = typeof CustomerSchema.infer

export const CustomerEmbedSchema = type({ 'customer?': CustomerSchema }).describe(
  'Customer object.',
)

export type CustomerEmbed = typeof CustomerEmbedSchema.infer

export const AlternativePaymentMethodsSchema = type.enumerated(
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
)

export type AlternativePaymentMethods = typeof AlternativePaymentMethodsSchema.infer

export const BrowserDataSchema = type({
  colorDepth: type('number.integer >= 1 & number.integer <= 48').describe(
    "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
  ),
  isJavaEnabled: type('boolean').describe(
    'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
  ),
  language: type('string')
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe("The browser's language settings returned from the `navigator.language` property."),
  screenHeight: type('number.integer >= 0 & number.integer <= 65535').describe(
    "The browser's screen height returned from the `screen.height` property.",
  ),
  screenWidth: type('number.integer >= 0 & number.integer <= 65535').describe(
    "The browser's screen width returned from the `screen.width` property.",
  ),
  timeZoneOffset: type('number.integer >= -1410 & number.integer <= 1410').describe(
    "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
  ),
}).describe('Browser data used for 3DS and risk scoring.')

export type BrowserData = typeof BrowserDataSchema.infer

export const HttpHeadersSchema = type({ '[string]': 'string' }).describe('The HTTP headers.')

export type HttpHeaders = typeof HttpHeadersSchema.infer

export const RiskMetadataSchema = type({
  'accuracyRadius?': type('number.integer').describe(
    'Accuracy radius for specified ipAddress (kilometers).',
  ),
  'browserData?': BrowserDataSchema,
  'city?': type('string').describe('City for specified ipAddress.'),
  'country?': type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe('Country ISO Alpha-2 code for specified ipAddress.'),
  'deviceVelocity?': type('number.integer').describe(
    'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
  ),
  'distance?': type('number.integer').describe(
    'Distance between IP Address and Billing Address geolocation (kilometers).',
  ),
  'fingerprint?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The fingerprint.'),
  'hasMismatchedBankCountry?': type('boolean').describe(
    'True if the bank country and geo-IP address are not the same.',
  ),
  'hasMismatchedBillingAddressCountry?': type('boolean').describe(
    'True if the billing address country and geo-IP address are not the same.',
  ),
  'hasMismatchedHolderName?': type('boolean').describe(
    "True if the customer's name from billing address and from customer's primary address are not the same.",
  ),
  'hasMismatchedTimeZone?': type('boolean').describe(
    'True if the browser time zone and IP address associated time zone are not the same.',
  ),
  'httpHeaders?': HttpHeadersSchema,
  'ipAddress?': type('string').describe("The customer's IP."),
  'isHosting?': type('boolean').describe("True if customer's ip address is related to hosting."),
  'isProxy?': type('boolean').describe("True if customer's ip address is related to proxy."),
  'isTor?': type('boolean').describe("True if customer's ip address is related to TOR."),
  'isVpn?': type('boolean').describe("True if customer's ip address is related to VPN."),
  'isp?': type('string').describe('Internet Service Provider name, if available.'),
  'latitude?': type('number').describe('Latitude for specified ipAddress.'),
  'longitude?': type('number').describe('Longitude for specified ipAddress.'),
  'paymentInstrumentVelocity?': type('number.integer').describe(
    'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
  ),
  'postalCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('Postal code for specified ipAddress.'),
  'region?': type('string').describe('Region for specified ipAddress.'),
  'score?': type('number.integer').describe('Risk score computed per all the factors.'),
  'timeZone?': type('string').describe('Time zone for specified ipAddress.'),
  'vpnServiceName?': type('string').describe('VPN service name, if available.'),
}).describe('Risk metadata used for 3DS and risk scoring.')

export type RiskMetadata = typeof RiskMetadataSchema.infer

export const AlternativePaymentInstrument2Schema = type({
  '_embedded?': type(type(CustomerEmbedSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('Links related to the resource.'),
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'createdTime?': ServerTimestampSchema.describe('The payment instrument created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'customerId?': ResourceIdSchema.describe("Customer's ID."),
  'id?': ResourceIdSchema.describe('The payment instrument ID.'),
  'method?': AlternativePaymentMethodsSchema.describe('The method of payment instrument.'),
  'riskMetadata?': RiskMetadataSchema,
  'status?': type("'active' | 'deactivated'").describe('The payment instrument status.'),
  'updatedTime?': ServerTimestampSchema.describe('The payment instrument updated time.'),
})

export type AlternativePaymentInstrument2 = typeof AlternativePaymentInstrument2Schema.infer

export const CommonPaymentTokenSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Token created time.'),
  'expirationTime?': ServerTimestampSchema.describe('Token expiration time.'),
  'id?': ResourceIdSchema.describe('The token identifier string.'),
  'isUsed?': type('boolean').describe('Whether the token was already used.'),
  'leadSource?': LeadSourceSchema,
  method: 'string',
  'riskMetadata?': RiskMetadataSchema,
  'updatedTime?': ServerTimestampSchema.describe('Token updated time.'),
  'usageTime?': ServerTimestampSchema.describe('Token usage time.'),
})

export type CommonPaymentToken = typeof CommonPaymentTokenSchema.infer

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export type AlternativePaymentToken = typeof AlternativePaymentTokenSchema.infer

export const AmexVPCSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accessCode: type('string').describe('Access Code.'),
        merchantId: type('string').describe('Merchant ID.'),
        password: type('string').describe('Password (used for refund, void and capture).'),
        user: type('string').describe('User (used for refund, void and capture).'),
      }).describe('AmexVPC credentials object.'),
      settings: type({ url: type('string').describe('Virtual Payment Client URL.') }).describe(
        'AmexVPC settings object.',
      ),
    }),
  )
  .describe('AmexVPC config.')

export type AmexVPC = typeof AmexVPCSchema.infer

export const AmountAdjustmentSchema = type({ method: "'none' | 'partial' | 'discount'" })

export type AmountAdjustment = typeof AmountAdjustmentSchema.infer

export const AmountAdjustmentToleranceSchema = type(
  'number.integer >= 0 & number.integer <= 5',
).describe('Tolerance percentage for settled amount.')

export type AmountAdjustmentTolerance = typeof AmountAdjustmentToleranceSchema.infer

export const ApcoPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        MerchantID: type('string').describe('ApcoPay merchant ID.'),
        MerchantPassword: type('string').describe('ApcoPay merchant password.'),
        profileID: type('string').describe('ApcoPay profile ID.'),
        secretWord: type('string').describe('ApcoPay secret word.'),
      }).describe('ApcoPay credentials object.'),
      'settings?': type({
        method: type(
          "'AFTERPAY' | 'IDEAL' | 'CREDITCLICK' | 'BANCONTACT' | 'ONLINEUBERWEISEN'",
        ).describe("ApcoPay's method."),
      }),
    }),
  )
  .describe('ApcoPay config.')

export type ApcoPay = typeof ApcoPaySchema.infer

export const DigitalWalletValidationSchema = type({
  type: type("'Apple Pay'").describe('Type of the digital wallet to validate.'),
})

export type DigitalWalletValidation = typeof DigitalWalletValidationSchema.infer

export const ApplePayValidationSchema = type(DigitalWalletValidationSchema)
  .and(
    type({
      'type?': 'string',
      validationRequest: type({
        'displayName?': type('string').describe('A name of your store, suitable for display.'),
        'domainName?': type('string').describe(
          'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
        ),
        'validationURL?': type('string').describe(
          'The URL provided by the Apple Pay SDK to perform the validation.',
        ),
      }).describe('The validation request.'),
      'validationResponse?': type({}).describe(
        'The validation response to use by the Apple Pay SDK to proceed.',
      ),
    }),
  )
  .describe('Apple Pay session validation.')

export type ApplePayValidation = typeof ApplePayValidationSchema.infer

export const ApprovalUrlLinkSchema = LinkSchema

export type ApprovalUrlLink = typeof ApprovalUrlLinkSchema.infer

export const AsiaPaymentGatewaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantNumber: type('string').describe('AsiaPaymentGateway merchant number.'),
        secretKey: type('string').describe('AsiaPaymentGateway secret key for hash.'),
      }).describe('AsiaPaymentGateway credentials object.'),
    }),
  )
  .describe('AsiaPaymentGateway config.')

export type AsiaPaymentGateway = typeof AsiaPaymentGatewaySchema.infer

export const AstroPayCardSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'api_key?': type('string').describe('One Touch Astropay API key.'),
        secret_key: type('string').describe('AstroPay Card secret key.'),
        x_login: type('string').describe('AstroPay Card login.'),
        x_tran_key: type('string').describe('AstroPay Card transaction key.'),
      }).describe('AstroPay Card credentials object.'),
      'settings?': type({
        'oneTouchApi?': type('boolean').describe('Use One Touch Astropay API.'),
      }).describe('AstroPay Card settings object.'),
    }),
  )
  .describe('AstroPay Card config.')

export type AstroPayCard = typeof AstroPayCardSchema.infer

export const FileDownloadLinkSchema = LinkSchema

export type FileDownloadLink = typeof FileDownloadLinkSchema.infer

export const SignedLinkLinkSchema = LinkSchema

export type SignedLinkLink = typeof SignedLinkLinkSchema.infer

export const PermalinkLinkSchema = LinkSchema

export type PermalinkLink = typeof PermalinkLinkSchema.infer

export const FileSchema = type({
  '_links?': type(
    type(
      type(type(type(SelfLinkSchema).or(FileDownloadLinkSchema)).or(SignedLinkLinkSchema)).or(
        PermalinkLinkSchema,
      ),
    ).array(),
  )
    .and(type('unknown[] >= 3'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('The upload date/time.'),
  'description?': type('string').describe('The File description.'),
  'extension?': type('string').describe('The File extension.'),
  'height?': type('number.integer').describe('Image height, applicable to images only.'),
  'id?': ResourceIdSchema,
  'isPublic?': type('boolean').describe(
    'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
  ),
  'mime?': type(
    "'image/png' | 'image/jpeg' | 'image/gif' | 'application/pdf' | 'audio/mpeg'",
  ).describe('The mime type.'),
  'name?': type('string').describe('Original File name.'),
  'sha1?': type('string').describe('Hash sum of the file.'),
  'size?': type('number.integer').describe('The File size in bytes.'),
  'tags?': type('string[]').describe('The tags list.'),
  'updatedTime?': ServerTimestampSchema.describe('The latest update date/time.'),
  'width?': type('number.integer').describe('Image width, applicable to images only.'),
})

export type File = typeof FileSchema.infer

export const FileEmbedSchema = type({ 'file?': FileSchema }).describe('File object.')

export type FileEmbed = typeof FileEmbedSchema.infer

export const FileLinkSchema = LinkSchema

export type FileLink = typeof FileLinkSchema.infer

export const AttachmentResourceLinkSchema = LinkSchema

export type AttachmentResourceLink = typeof AttachmentResourceLinkSchema.infer

export const AttachmentSchema = type({
  '_embedded?': type(type(FileEmbedSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(
    type(type(type(SelfLinkSchema).or(FileLinkSchema)).or(AttachmentResourceLinkSchema)).array(),
  )
    .and(type('unknown[] >= 3'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
  'description?': type('string').describe('The Attachment description.'),
  fileId: type('string').describe('Linked File object id.'),
  'id?': ResourceIdSchema,
  'name?': type('string').describe('The Original Attachment name.'),
  relatedId: type('string').describe('Linked object Id.'),
  relatedType: type(
    "'customer' | 'dispute' | 'gateway-timeline-comment' | 'invoice' | 'organization' | 'payment' | 'plan' | 'product' | 'subscription' | 'transaction' | 'customer-timeline-comment' | 'transaction-timeline-comment' | 'order-timeline-comment'",
  ).describe('Linked object type.'),
  'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
})

export type Attachment = typeof AttachmentSchema.infer

export const ThreeDSecureResultSchema = type({
  authenticated: type("'yes' | 'no' | 'not applicable' | 'attempted'").describe(
    '3D Secure authentication response status.',
  ),
  enrolled: type("'yes' | 'no' | 'invalid card/timeout' | 'unavailable'").describe(
    'Is the cardholder enrolled in 3D Secure.',
  ),
  'flow?': type("'frictionless' | 'challenge'").describe('3D Secure 2 authentication flow.'),
  isDowngraded: type('boolean').describe(
    'If 3D Secure 2 was attempted but downgraded to 3D Secure 1.',
  ),
  liability: "'protected' | 'not protected' | 'protected (attempt)'",
  'version?': type("'1.0.2' | '2.1.0' | '2.2.0'").describe('3D Secure version.'),
})

export type ThreeDSecureResult = typeof ThreeDSecureResultSchema.infer

export const InstrumentReferenceSchema = type({
  method: PaymentMethodSchema,
  'paymentInstrumentId?': ResourceIdSchema.describe('The payment instrument ID.'),
})

export type InstrumentReference = typeof InstrumentReferenceSchema.infer

export const CommonTransactionSchema = type({
  '3ds?': ThreeDSecureResultSchema,
  'amount?': type('number').describe("The transaction's amount."),
  'billingAddress?': ContactObjectSchema.describe('Billing address.'),
  'billingDescriptor?': type('string').describe(
    'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
  ),
  'childTransactions?': type(ResourceIdSchema).array().describe('The child transaction IDs.'),
  'createdTime?': ServerTimestampSchema.describe('Transaction created time.'),
  'currency?': CurrencyCodeSchema,
  'customFields?': ResourceCustomFieldsSchema,
  'customerId?': ResourceIdSchema.describe("The сustomer's ID."),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The payment description.'),
  'gatewayName?': GatewayNameSchema.describe(
    'Payment Gateway name, available only after the gateway is selected for the transaction.\n',
  ),
  'has3ds?': 'boolean',
  'hasAmountAdjustment?': type('boolean').describe('True if transaction has amount adjustment.'),
  'id?': ResourceIdSchema.describe('The transaction ID.'),
  'invoiceIds?': type(ResourceIdSchema).array().describe('The invoice IDs related to transaction.'),
  'isRebill?': 'boolean',
  'isRetry?': type('boolean').describe('True if this transaction is retry.'),
  'parentTransactionId?': ResourceIdSchema.describe("The parent's transaction ID."),
  'paymentInstrument?': InstrumentReferenceSchema,
  'planIds?': type(ResourceIdSchema)
    .array()
    .describe("The plan IDs related to transaction's order(s)."),
  'processedTime?': ServerTimestampSchema.describe('Transaction processed time.'),
  'purchaseAmount?': type('number').describe(
    'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
  ),
  'purchaseCurrency?': CurrencyCodeSchema,
  'rebillNumber?': type('number.integer').describe("The transaction's rebill number."),
  'redirectUrl?': type('string.url').describe(
    "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
  ),
  'requestAmount?': type('number').describe(
    'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
  ),
  'requestCurrency?': CurrencyCodeSchema,
  'requestId?': type('string').describe(
    "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
  ),
  'result?': type("'abandoned' | 'approved' | 'canceled' | 'declined' | 'unknown'").describe(
    'Transaction result.',
  ),
  'retryNumber?': type('number.integer').describe('The position in the sequence of retries.'),
  'status?': type(
    "'completed' | 'conn-error' | 'disputed' | 'never-sent' | 'offsite' | 'partially-refunded' | 'pending' | 'refunded' | 'sending' | 'suspended' | 'timeout' | 'voided' | 'waiting-approval' | 'waiting-capture' | 'waiting-gateway' | 'waiting-refund'",
  ).describe('Transaction status.'),
  'subscriptionIds?': type(ResourceIdSchema)
    .array()
    .describe("The orders IDs related to transaction's invoice(s)."),
  'type?': type(
    "'3ds-authentication' | 'authorize' | 'capture' | 'credit' | 'refund' | 'sale' | 'void'",
  ).describe('Transaction type.'),
  'updatedTime?': ServerTimestampSchema.describe('Transaction updated time.'),
  'websiteId?': ResourceIdSchema.describe('The website ID.'),
})

export type CommonTransaction = typeof CommonTransactionSchema.infer

export const GatewayAccountEmbedSchema = type({ 'gatewayAccount?': GatewayAccountSchema }).describe(
  'Gateway Account object.',
)

export type GatewayAccountEmbed = typeof GatewayAccountEmbedSchema.infer

export const WebsiteEmbedSchema = type({ 'website?': type({}) }).describe('Website object.')

export type WebsiteEmbed = typeof WebsiteEmbedSchema.infer

export const CommonPaymentCardSchema = type({
  'bankCountry?': type('string').describe('Payment instrument bank country.'),
  'bankName?': type('string').describe('Payment instrument bank name.'),
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'bin?': type('string').describe("The card's bin (the PAN's first 6 digits)."),
  'brand?': PaymentCardBrandSchema,
  'createdTime?': ServerTimestampSchema.describe('Payment instrument created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'customerId?': ResourceIdSchema.describe("The сustomer's ID."),
  'cvv?': type('string').describe("Card's cvv (card verification value)."),
  'expMonth?': type('number.integer').describe("Card's expiration month."),
  'expYear?': type('number.integer').describe("Card's expiration year."),
  'fingerprint?': type('string').describe(
    'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
  ),
  'id?': ResourceIdSchema.describe('The payment instrument ID.'),
  'last4?': type('string').describe("The PAN's last 4 digits."),
  'method?': type("'payment-card'").describe('The method of payment instrument.'),
  'pan?': type('string').describe('The card PAN (primary account number).'),
  'riskMetadata?': RiskMetadataSchema,
  'status?': type(
    "'active' | 'inactive' | 'expired' | 'deactivated' | 'verification-needed'",
  ).describe(
    'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
  ),
  'updatedTime?': ServerTimestampSchema.describe('Payment instrument updated time.'),
})

export type CommonPaymentCard = typeof CommonPaymentCardSchema.infer

export const AuthTransactionLinkSchema = LinkSchema

export type AuthTransactionLink = typeof AuthTransactionLinkSchema.infer

export const CommonBankAccountSchema = type({
  'accountNumberType?': type("'BBAN' | 'IBAN'").describe(
    "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
  ),
  'accountType?': type("'checking' | 'savings' | 'other'").describe("Bank's account type."),
  'bankName?': type('string').describe("Bank's name."),
  'bic?': type('string').describe('Bank Identifier Code.'),
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'createdTime?': ServerTimestampSchema.describe('Bank account created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'customerId?': ResourceIdSchema.describe("The customer's ID."),
  'fingerprint?': type('string').describe(
    'A unique value to identify the bank account. It contains alphanumeric values.',
  ),
  'id?': ResourceIdSchema.describe('The payment instrument ID.'),
  'last4?': type('string').describe('The last 4 digits of the bank account.'),
  'method?': type("'ach'").describe('The method of payment instrument.'),
  'riskMetadata?': RiskMetadataSchema,
  'routingNumber?': type('string').describe("Bank's routing number."),
  'status?': type("'active' | 'deactivated'").describe('Bank account status.'),
  'updatedTime?': ServerTimestampSchema.describe('Bank account updated time.'),
})

export type CommonBankAccount = typeof CommonBankAccountSchema.infer

export const BankAccountSchema = type(CommonBankAccountSchema).and(
  type({
    '_embedded?': type(type(CustomerEmbedSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
    '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
      .and(type('unknown[] >= 1'))
      .describe('The links related to resource.'),
  }),
)

export type BankAccount = typeof BankAccountSchema.infer

export const BankAccountEmbedSchema = type({ 'bankAccount?': BankAccountSchema }).describe(
  'Bank Account object.',
)

export type BankAccountEmbed = typeof BankAccountEmbedSchema.infer

export const InvoiceDiscountSchema = type({
  'amount?': type('number').describe('Total amount that was discounted by this Coupon.'),
  'couponId?': ResourceIdSchema.describe("Coupon's ID."),
  'description?': type('string').describe('Discount description.'),
  'redemptionId?': ResourceIdSchema.describe('Redemption ID.'),
})

export type InvoiceDiscount = typeof InvoiceDiscountSchema.infer

export const CommonProductSchema = type({
  'createdTime?': ServerTimestampSchema.describe('The product created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe('The product description.'),
  'id?': ResourceIdSchema.describe('The product ID.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The product name.'),
  'options?': type('string[]').describe(
    'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
  ),
  'requiresShipping?': type('boolean').describe(
    'If the product requires shipping, shipping calculations will be applied.',
  ),
  'unitLabel?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The unit label, such as per `seat` or per `unit`.'),
  'updatedTime?': ServerTimestampSchema.describe('The product updated time.'),
}).describe(
  'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
)

export type CommonProduct = typeof CommonProductSchema.infer

export const ProductSchema = type(CommonProductSchema).and(
  type({
    '_links?': type(type(SelfLinkSchema).array())
      .and(type('unknown[] >= 1'))
      .describe('The links related to resource.'),
    'accountingCode?': type('string').describe('The product accounting code.'),
    'taxCategoryId?': type(
      "'00000' | '99999' | '20010' | '40030' | '51020' | '51010' | '31000' | '30070'",
    ).describe("The product's tax category identifier string."),
  }),
)

export type Product = typeof ProductSchema.infer

export const ProductEmbedSchema = type({ 'product?': ProductSchema }).describe('Product object.')

export type ProductEmbed = typeof ProductEmbedSchema.infer

export const PlanPriceFormulaSchema = type({
  formula: type("'fixed-fee' | 'flat-rate' | 'stairstep' | 'tiered' | 'volume'").describe(
    'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
  ),
})

export type PlanPriceFormula = typeof PlanPriceFormulaSchema.infer

export const PlanPeriodSchema = type({
  length: type('number.integer').describe('The length of time.'),
  unit: type("'day' | 'week' | 'month' | 'year'").describe('The unit of time.'),
})

export type PlanPeriod = typeof PlanPeriodSchema.infer

export const PlanBillingTimingSchema = type("'prepaid' | 'postpaid'").describe(
  'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
)

export type PlanBillingTiming = typeof PlanBillingTimingSchema.infer

export const CommonPlanSchema = type({
  'createdTime?': ServerTimestampSchema.describe('Plan created time.'),
  currency: CurrencyCodeSchema,
  'currencySign?': type('string').describe('Currency sign.'),
  'customFields?': ResourceCustomFieldsSchema,
  'id?': ResourceIdSchema.describe('The plan ID.'),
  'isTrialOnly?': type('boolean').describe(
    'Whether a plan has a trial without recurring instructions.',
  ),
  name: type('string').describe('The plan name, displayed on invoices and receipts.'),
  pricing: PlanPriceFormulaSchema,
  productId: ResourceIdSchema.describe('The related product ID.'),
  'productOptions?': type({ '[string]': 'string' }).describe(
    'Name-value pairs to specify the product options.',
  ),
  'recurringInterval?': type(PlanPeriodSchema)
    .and(
      type({
        'billingTiming?': PlanBillingTimingSchema,
        'limit?': type('number.integer').describe(
          'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
        ),
      }),
    )
    .describe('The service interval. For a one-time item, use `null`.'),
  'revision?': type('number.integer').describe(
    'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
  ),
  'setup?': type({
    price: type('number').describe('The price of a setup - 0 is a valid value (for free).'),
  }).describe('The setup. Set `null` if no setup.'),
  'trial?': type({
    period: PlanPeriodSchema,
    price: type('number').describe('The price of the trial. For a free trial, use `0`.'),
  }).describe('The trial. Set `null` if no trial.'),
  'updatedTime?': ServerTimestampSchema.describe('Plan updated time.'),
})

export type CommonPlan = typeof CommonPlanSchema.infer

export const TimeUnitSchema = type("'second' | 'minute' | 'hour' | 'day' | 'month' | 'year'")

export type TimeUnit = typeof TimeUnitSchema.infer

export const TimePluralUnitSchema = type(
  "'seconds' | 'minutes' | 'hours' | 'days' | 'months' | 'years'",
)

export type TimePluralUnit = typeof TimePluralUnitSchema.infer

export const DueTimeShiftInstructionSchema = type({
  duration: type('number.integer >= 1').describe('The number of the units.'),
  unit: type(TimeUnitSchema).or(TimePluralUnitSchema),
}).describe(
  'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
)

export type DueTimeShiftInstruction = typeof DueTimeShiftInstructionSchema.infer

export const IssueTimeShiftInstructionSchema = type({
  chronology: type("'before'").describe(
    'The chronology of the billing time relatively to the service period start.',
  ),
  duration: type('number.integer >= 1').describe('The number of the units.'),
  unit: type(TimeUnitSchema).or(TimePluralUnitSchema),
}).describe(
  'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
)

export type IssueTimeShiftInstruction = typeof IssueTimeShiftInstructionSchema.infer

export const InvoiceTimeShiftSchema = type({
  'dueTimeShift?': DueTimeShiftInstructionSchema,
  'issueTimeShift?': IssueTimeShiftInstructionSchema,
}).describe(
  'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
)

export type InvoiceTimeShift = typeof InvoiceTimeShiftSchema.infer

export const PlanSchema = type(CommonPlanSchema).and(
  type({
    '_links?': type(type(SelfLinkSchema).array())
      .and(type('unknown[] >= 1'))
      .describe('The links related to resource.'),
    'invoiceTimeShift?': InvoiceTimeShiftSchema.describe(
      'You can shift issue time and due time of invoices for this plan.',
    ),
  }),
)

export type Plan = typeof PlanSchema.infer

export const PlanEmbedSchema = type({ 'plan?': PlanSchema }).describe('Plan object.')

export type PlanEmbed = typeof PlanEmbedSchema.infer

export const ProductLinkSchema = LinkSchema

export type ProductLink = typeof ProductLinkSchema.infer

export const InvoiceItemSchema = type({
  '_embedded?': type(type(type(ProductEmbedSchema).or(PlanEmbedSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(type(type(SelfLinkSchema).or(ProductLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Invoice item created time.'),
  'description?': type('string').describe("Invoice item's description."),
  'discountAmount?': type('number').describe('Invoice item discount amount.'),
  'id?': ResourceIdSchema.describe('The website identifier string.'),
  'periodEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End time.'),
  'periodNumber?': type('number.integer').describe(
    'Invoice item subscription order period number.',
  ),
  'periodStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start time.'),
  'price?': type('number').describe("Invoice item's total price."),
  'productId?': ResourceIdSchema.describe("The product's ID."),
  'quantity?': type('number.integer').describe("Invoice item's quantity."),
  type: type("'debit' | 'credit'").describe("Invoice item's type."),
  unitPrice: type('number').describe("Invoice item's price."),
  'updatedTime?': ServerTimestampSchema.describe('Invoice item updated time.'),
})

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const InvoiceShippingSchema = type({
  calculator: type("'manual' | 'rebilly'").describe('Shipping calculator.'),
}).describe('Invoice shipping.')

export type InvoiceShipping = typeof InvoiceShippingSchema.infer

export const InvoiceTaxSchema = type({
  'amount?': type('number.integer').describe('A sum of all invoice taxes.'),
  calculator: type("'manual' | 'rebilly-taxjar'").describe('Tax calculator.'),
}).describe('Invoice taxes.')

export type InvoiceTax = typeof InvoiceTaxSchema.infer

export const CommonInvoiceSchema = type({
  'abandonedTime?': ServerTimestampSchema.describe('Invoice abandoned time.'),
  'amount?': type('number').describe("The invoice's amount."),
  'amountDue?': type('number').describe("The invoice's due amount."),
  'autopayRetryNumber?': type('number.integer >= 0').describe('Invoice autopay retry number.'),
  'autopayScheduledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invoice autopay scheduled time.'),
  'billingAddress?': ContactObjectSchema.describe("Invoice's billing address."),
  'collectionPeriod?': type('number.integer').describe(
    'Collection period - difference between paidTime and issuedTime in days.',
  ),
  'createdTime?': ServerTimestampSchema.describe('Invoice created time.'),
  currency: CurrencyCodeSchema,
  'delinquentCollectionPeriod?': type('number.integer').describe(
    'Delinquent collection period - difference between paidTime and dueTime in days.',
  ),
  'deliveryAddress?': ContactObjectSchema.describe("Invoice's delivery address."),
  'discountAmount?': type('number').describe("The invoice's discounts amount."),
  'discounts?': type(InvoiceDiscountSchema).array().describe('Discounts applied.'),
  'dueTime?': ServerTimestampSchema.describe('Invoice due time.'),
  'id?': ResourceIdSchema.describe('The invoice ID.'),
  'invoiceNumber?': type('number.integer').describe(
    'An auto-incrementing number based on the sequence of invoices for any particular customer.',
  ),
  'issuedTime?': ServerTimestampSchema.describe('Invoice issued time.'),
  'items?': type(InvoiceItemSchema).array().describe('Invoice items array.'),
  'notes?': type('string').describe(
    'Notes for the customer which will be displayed on the invoice.',
  ),
  'paidTime?': ServerTimestampSchema.describe('Invoice paid time.'),
  'paymentFormUrl?': type('string.url').describe(
    "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
  ),
  'poNumber?': type('string | null').describe(
    'Purchase order number which will be displayed on the invoice.',
  ),
  'shipping?': InvoiceShippingSchema,
  'status?': type(
    "'draft' | 'unpaid' | 'paid' | 'past-due' | 'delinquent' | 'abandoned' | 'voided' | 'partially-refunded' | 'refunded' | 'disputed'",
  ).describe('Invoice status.'),
  'subscriptionId?': ResourceIdSchema.describe(
    "The related order's ID if available, otherwise null.",
  ),
  'subtotalAmount?': type('number').describe("The invoice's subtotal amount."),
  'tax?': InvoiceTaxSchema,
  'updatedTime?': ServerTimestampSchema.describe('Invoice updated time.'),
  'voidedTime?': ServerTimestampSchema.describe('Invoice voided time.'),
  websiteId: ResourceIdSchema.describe('The website ID.'),
})

export type CommonInvoice = typeof CommonInvoiceSchema.infer

export const OrganizationQuestionnaireSchema = type({
  'integrationType?': type('string').describe('What kind of integration organization looks for.'),
  'launchTiming?': type('string').describe('Desired time to go live.'),
  'monthlyTransactions?': type('string').describe('The amount of monthly processed transaction.'),
  'products?': type('string[]').describe('The list of products organization is interested in.'),
  'role?': type('string').describe('The role of the owner.'),
})

export type OrganizationQuestionnaire = typeof OrganizationQuestionnaireSchema.infer

export const OrganizationSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The organization street address.'),
  'address2?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The organization street address.'),
  'city?': type('string')
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe('The organization city.'),
  country: type('string')
    .and(/^[A-Z]{2}$/)
    .describe('The organization country ISO Alpha-2 code.'),
  'createdTime?': ServerTimestampSchema.describe('The organization created time.'),
  'emails?': ContactEmailsSchema,
  'id?': ResourceIdSchema.describe('The organization identifier string.'),
  'invoiceTimeZone?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
    ),
  'isPrimary?': type('boolean').describe(
    'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The organization name.'),
  'phoneNumbers?': ContactPhoneNumbersSchema,
  'postalCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The organization postal code.'),
  'questionnaire?': OrganizationQuestionnaireSchema,
  'region?': type('string')
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe('The organization region (state).'),
  'taxDescriptor?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("The organization's tax label. This will be displayed on the invoice."),
  'updatedTime?': ServerTimestampSchema.describe('The organization updated time.'),
})

export type Organization = typeof OrganizationSchema.infer

export const OrganizationEmbedSchema = type({ 'organization?': OrganizationSchema }).describe(
  'Organization object.',
)

export type OrganizationEmbed = typeof OrganizationEmbedSchema.infer

export const OrganizationLinkSchema = LinkSchema

export type OrganizationLink = typeof OrganizationLinkSchema.infer

export const TransactionAllocationsLinkSchema = LinkSchema

export type TransactionAllocationsLink = typeof TransactionAllocationsLinkSchema.infer

export const RecalculateInvoiceLinkSchema = LinkSchema

export type RecalculateInvoiceLink = typeof RecalculateInvoiceLinkSchema.infer

export const SubscriptionLinkSchema = LinkSchema

export type SubscriptionLink = typeof SubscriptionLinkSchema.infer

export const InvoiceRetryScheduleInstructionSchema = type({
  method: "'intelligent' | 'immediately' | 'date-interval' | 'day-of-month' | 'day-of-week'",
}).describe('The calculation instruction of scheduled time.')

export type InvoiceRetryScheduleInstruction = typeof InvoiceRetryScheduleInstructionSchema.infer

export const GatewayAccountLinkSchema = LinkSchema

export type GatewayAccountLink = typeof GatewayAccountLinkSchema.infer

export const PaymentCardLinkSchema = LinkSchema

export type PaymentCardLink = typeof PaymentCardLinkSchema.infer

export const ParentTransactionLinkSchema = LinkSchema

export type ParentTransactionLink = typeof ParentTransactionLinkSchema.infer

export const RetriedTransactionLinkSchema = LinkSchema

export type RetriedTransactionLink = typeof RetriedTransactionLinkSchema.infer

export const RefundUrlLinkSchema = LinkSchema

export type RefundUrlLink = typeof RefundUrlLinkSchema.infer

export const TransactionUpdateUrlLinkSchema = LinkSchema

export type TransactionUpdateUrlLink = typeof TransactionUpdateUrlLinkSchema.infer

export const DisputeLinkSchema = LinkSchema

export type DisputeLink = typeof DisputeLinkSchema.infer

export const InvoicesLinkSchema = LinkSchema

export type InvoicesLink = typeof InvoicesLinkSchema.infer

export const QueryUrlLinkSchema = LinkSchema

export type QueryUrlLink = typeof QueryUrlLinkSchema.infer

export const LanguageIsoCodeSchema = type('string')
  .and(/[a-zA-Z]{2}/)
  .describe('Language (two letter ISO 639-1 code).')

export type LanguageIsoCode = typeof LanguageIsoCodeSchema.infer

export const MoneyAmountSchema = type('number')

export type MoneyAmount = typeof MoneyAmountSchema.infer

export const MoneySchema = type({ amount: MoneyAmountSchema, currency: CurrencyCodeSchema })

export type Money = typeof MoneySchema.infer

export const PurchaseBumpStatusSchema = type(
  "'presented' | 'rejected' | 'selected' | 'unknown'",
).describe('Bump offer status.')

export type PurchaseBumpStatus = typeof PurchaseBumpStatusSchema.infer

export const PurchaseBumpOfferSchema = type({
  bumpAmount: MoneyAmountSchema.describe('Bump amount.'),
  'bumpAmountInUsd?': MoneyAmountSchema.describe('Bump amount in USD.'),
  'customFields?': ResourceCustomFieldsSchema,
  offerId: type('string').describe('Offer ID.'),
  offerType: type('string').describe('Offer Type.'),
})

export type PurchaseBumpOffer = typeof PurchaseBumpOfferSchema.infer

export const PurchaseBumpOfferListSchema = type(type(PurchaseBumpOfferSchema).array()).and(
  type('unknown[] >= 1'),
)

export type PurchaseBumpOfferList = typeof PurchaseBumpOfferListSchema.infer

export const PurchaseBumpSplitVersionNameSchema = type('string').describe(
  'The name of bump offer version, useful to make split tests.',
)

export type PurchaseBumpSplitVersionName = typeof PurchaseBumpSplitVersionNameSchema.infer

export const TransactionNotificationUrlSchema = type('string.url').describe(
  "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
)

export type TransactionNotificationUrl = typeof TransactionNotificationUrlSchema.infer

export const CommonScheduleInstructionSchema = type({
  method:
    "'auto' | 'intelligent' | 'immediately' | 'date-interval' | 'day-of-month' | 'day-of-week'",
}).describe('The calculation instruction of scheduled time.')

export type CommonScheduleInstruction = typeof CommonScheduleInstructionSchema.infer

export const PaymentRetrySchema = type({
  afterAttemptPolicy: type("'none' | 'change-subscription-renewal-time'").describe(
    'The policy on the attempt finishes.',
  ),
  afterRetryEndPolicy: type("'none' | 'cancel-subscription'").describe(
    'The policy on the retry ends.',
  ),
  attempts: type(
    type(
      type({
        paymentInstruction: AmountAdjustmentSchema,
        scheduleInstruction: CommonScheduleInstructionSchema,
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
})

export type PaymentRetry = typeof PaymentRetrySchema.infer

export const AuthTransactionEmbedSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().AuthTransactionEmbedSchema

export type AuthTransactionEmbed = typeof AuthTransactionEmbedSchema.infer

export const TransactionSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().TransactionSchema

export type Transaction = typeof TransactionSchema.infer

export const ParentTransactionEmbedSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().ParentTransactionEmbedSchema

export type ParentTransactionEmbed = typeof ParentTransactionEmbedSchema.infer

export const RetriedTransactionEmbedSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().RetriedTransactionEmbedSchema

export type RetriedTransactionEmbed = typeof RetriedTransactionEmbedSchema.infer

export const PaymentCardEmbedSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().PaymentCardEmbedSchema

export type PaymentCardEmbed = typeof PaymentCardEmbedSchema.infer

export const PaymentCardSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().PaymentCardSchema

export type PaymentCard = typeof PaymentCardSchema.infer

export const InvoicesEmbedSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().InvoicesEmbedSchema

export type InvoicesEmbed = typeof InvoicesEmbedSchema.infer

export const InvoiceSchema = scope({
  CommonTransactionSchema: CommonTransactionSchema,
  GatewayAccountEmbedSchema: GatewayAccountEmbedSchema,
  CustomerEmbedSchema: CustomerEmbedSchema,
  LeadSourceEmbedSchema: LeadSourceEmbedSchema,
  WebsiteEmbedSchema: WebsiteEmbedSchema,
  BankAccountEmbedSchema: BankAccountEmbedSchema,
  SelfLinkSchema: SelfLinkSchema,
  WebsiteLinkSchema: WebsiteLinkSchema,
  CustomerLinkSchema: CustomerLinkSchema,
  GatewayAccountLinkSchema: GatewayAccountLinkSchema,
  PaymentCardLinkSchema: PaymentCardLinkSchema,
  ParentTransactionLinkSchema: ParentTransactionLinkSchema,
  RetriedTransactionLinkSchema: RetriedTransactionLinkSchema,
  LeadSourceLinkSchema: LeadSourceLinkSchema,
  ApprovalUrlLinkSchema: ApprovalUrlLinkSchema,
  RefundUrlLinkSchema: RefundUrlLinkSchema,
  TransactionUpdateUrlLinkSchema: TransactionUpdateUrlLinkSchema,
  DisputeLinkSchema: DisputeLinkSchema,
  InvoicesLinkSchema: InvoicesLinkSchema,
  QueryUrlLinkSchema: QueryUrlLinkSchema,
  AcquirerNameSchema: AcquirerNameSchema,
  LanguageIsoCodeSchema: LanguageIsoCodeSchema,
  MoneySchema: MoneySchema,
  PurchaseBumpStatusSchema: PurchaseBumpStatusSchema,
  PurchaseBumpOfferListSchema: PurchaseBumpOfferListSchema,
  PurchaseBumpOfferSchema: PurchaseBumpOfferSchema,
  PurchaseBumpSplitVersionNameSchema: PurchaseBumpSplitVersionNameSchema,
  MoneyAmountSchema: MoneyAmountSchema,
  ResourceIdSchema: ResourceIdSchema,
  PaymentMethodSchema: PaymentMethodSchema,
  TransactionNotificationUrlSchema: TransactionNotificationUrlSchema,
  PaymentInstrumentSchema: PaymentInstrumentSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  PaymentRetrySchema: PaymentRetrySchema,
  RiskMetadataSchema: RiskMetadataSchema,
  CommonPaymentCardSchema: CommonPaymentCardSchema,
  AuthTransactionLinkSchema: AuthTransactionLinkSchema,
  ServerTimestampSchema: ServerTimestampSchema,
  CommonInvoiceSchema: CommonInvoiceSchema,
  OrganizationEmbedSchema: OrganizationEmbedSchema,
  OrganizationLinkSchema: OrganizationLinkSchema,
  TransactionAllocationsLinkSchema: TransactionAllocationsLinkSchema,
  RecalculateInvoiceLinkSchema: RecalculateInvoiceLinkSchema,
  SubscriptionLinkSchema: SubscriptionLinkSchema,
  InvoiceRetryScheduleInstructionSchema: InvoiceRetryScheduleInstructionSchema,
  InvoiceSchema: [
    ['CommonInvoiceSchema', '&', 'unknown'],
    '&',
    {
      '_embedded?': [
        [
          [
            'CustomerEmbedSchema | WebsiteEmbedSchema | OrganizationEmbedSchema | LeadSourceEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | WebsiteLinkSchema | OrganizationLinkSchema | LeadSourceLinkSchema | TransactionAllocationsLinkSchema | RecalculateInvoiceLinkSchema | SubscriptionLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'customerId?': ['ResourceIdSchema', '@', "The сustomer's ID."],
      'dueReminderNumber?': [
        'number.integer',
        '@',
        'Number of past due reminder events triggered.',
      ],
      'dueReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time past due reminder event will be triggered.',
      ],
      'retryInstruction?': [
        {
          afterAttemptPolicies: [
            "'change-subscription-renewal-time'[]",
            '@',
            'The policy on the attempt finishes.',
          ],
          afterRetryEndPolicies: [
            ["'abandon-invoice' | 'cancel-subscription'", '[]'],
            '@',
            'The policy on the retry ends.',
          ],
          attempts: [
            [{ scheduleInstruction: 'InvoiceRetryScheduleInstructionSchema' }, '[]'],
            '&',
            'unknown[] >= 1',
          ],
        },
        '@',
        'The invoice retry instruction.',
      ],
      'revision?': [
        'number.integer',
        '@',
        'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'transactions?': ['TransactionSchema[]', '@', 'Invoice transactions array.'],
      'type?': [
        "'initial' | 'renewal' | 'interim' | 'cancellation' | 'one-time' | 'refund' | 'charge'",
        '@',
        'Invoice type.',
      ],
    },
  ],
  InvoicesEmbedSchema: [{ 'invoices?': 'InvoiceSchema[]' }, '@', 'Invoices collection.'],
  ParentTransactionEmbedSchema: [
    { 'parentTransaction?': 'TransactionSchema' },
    '@',
    'Retried Transaction object.',
  ],
  PaymentCardSchema: [
    'CommonPaymentCardSchema',
    '&',
    {
      '_embedded?': [
        [['AuthTransactionEmbedSchema | CustomerEmbedSchema', '[]'], '&', 'unknown[] >= 1'],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            'SelfLinkSchema | CustomerLinkSchema | AuthTransactionLinkSchema | ApprovalUrlLinkSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'expirationReminderNumber?': [
        'number.integer',
        '@',
        'Number of expiration reminder events triggered.',
      ],
      'expirationReminderTime?': [
        'ServerTimestampSchema | null',
        '@',
        'Time expiration reminder event will be triggered.',
      ],
      'stickyGatewayAccountId?': [
        'string',
        '@',
        'Default gateway account ID used for transactions.',
      ],
    },
  ],
  PaymentCardEmbedSchema: [{ 'paymentCard?': 'PaymentCardSchema' }, '@', 'Payment Card object.'],
  RetriedTransactionEmbedSchema: [
    { 'retriedTransaction?': 'TransactionSchema' },
    '@',
    'Parent Transaction object.',
  ],
  TransactionSchema: [
    'CommonTransactionSchema',
    '&',
    {
      '_embedded?': [
        [
          [
            'ParentTransactionEmbedSchema | RetriedTransactionEmbedSchema | GatewayAccountEmbedSchema | CustomerEmbedSchema | LeadSourceEmbedSchema | WebsiteEmbedSchema | PaymentCardEmbedSchema | BankAccountEmbedSchema | InvoicesEmbedSchema',
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ],
      '_links?': [
        [
          [
            [
              'SelfLinkSchema | WebsiteLinkSchema | CustomerLinkSchema | GatewayAccountLinkSchema | PaymentCardLinkSchema | ParentTransactionLinkSchema | RetriedTransactionLinkSchema | LeadSourceLinkSchema | ApprovalUrlLinkSchema | RefundUrlLinkSchema | TransactionUpdateUrlLinkSchema | DisputeLinkSchema',
              '|',
              'InvoicesLinkSchema | QueryUrlLinkSchema',
            ],
            '[]',
          ],
          '&',
          'unknown[] >= 1',
        ],
        '@',
        'The links related to resource.',
      ],
      'acquirerName?': [
        'AcquirerNameSchema',
        '@',
        'Acquirer name, available only when transaction use gateway, else null.',
      ],
      'arn?': ['string', '@', 'The acquirer reference number.'],
      'bin?': ['string', '@', 'Payment Card BIN.'],
      'bumpOffer?': [
        {
          'language?': [
            'LanguageIsoCodeSchema',
            '@',
            'The language of the bump offer that was displayed to user (useful for finding any translation problems).',
          ],
          'order?': ['MoneySchema', '@', 'Initial amount and currency.'],
          'outcome?': 'PurchaseBumpStatusSchema',
          'presentedOffers?': [
            'PurchaseBumpOfferListSchema',
            '@',
            'Offers presented to a customer.',
          ],
          'selectedOffer?': [
            'PurchaseBumpOfferSchema',
            '@',
            'Offer selected by a customer. Null if bump offer outcome is not `selected`.',
          ],
          'version?': [
            'PurchaseBumpSplitVersionNameSchema',
            '@',
            'The name of the version that was picked (useful for measuring split tests).',
          ],
        },
        '@',
        'Bump offer information. Null if hasBumpOffer is false.',
      ],
      'dcc?': [
        {
          'base?': ['MoneySchema', '@', 'Initial amount and currency to convert from.'],
          'outcome?': [
            "'rejected' | 'selected' | 'unknown'",
            '@',
            'Dynamic Currency Conversion outcome.',
          ],
          'quote?': ['MoneySchema', '@', 'Suggested amount and currency to convert to.'],
          'usdMarkup?': ['MoneyAmountSchema', '@', 'The amount of markup translated to USD.'],
        },
        '@',
        'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
      ],
      'discrepancyTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time of the most recent discrepancy on the transaction.'),
      'disputeStatus?': [
        "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown' | null",
        '@',
        "The dispute's status, else null.",
      ],
      'disputeTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Time the dispute was created, else null.'),
      'gateway?': [
        {
          'avsResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The AVS gateway's response.",
          ],
          'cvvResponse?': [
            {
              'code?': ['string', '@', 'The response code.'],
              'message?': ['string', '@', 'The response message.'],
              'originalCode?': ['string', '@', 'The raw response code.'],
              'originalMessage?': ['string', '@', 'The raw response message.'],
            },
            '@',
            "The CVV gateway's response.",
          ],
          'response?': [
            {
              'code?': ['string', '@', "The gateway's response code."],
              'message?': ['string', '@', "The gateway's response message."],
              'originalCode?': ['string', '@', "The raw, unmapped gateway's response code."],
              'originalMessage?': ['string', '@', "The raw, unmapped gateway's response message."],
              'type?': ['string', '@', "The gateway's response type."],
            },
            '@',
            "The gateway's response.",
          ],
        },
        '@',
        'The related gateway information.',
      ],
      'gatewayAccountId?': ['ResourceIdSchema', '@', "The transaction's Gateway Account ID."],
      'gatewayTransactionId?': ['ResourceIdSchema', '@', "The gateway's transaction ID."],
      'hadDiscrepancy?': [
        'boolean',
        '@',
        'True if the transaction has been updated due to a discrepancy with its. source of truth.',
      ],
      'hasBumpOffer?': ['boolean', '@', 'True if transaction has a Bump offer.'],
      'hasDcc?': ['boolean', '@', 'True if transaction has Dynamic Currency Conversion applied.'],
      'isDisputed?': ['boolean', '@', 'True if transaction is disputed.'],
      'isMerchantInitiated?': [
        'boolean',
        '@',
        'True if the transaction was initiated by the merchant.',
      ],
      'isProcessedOutside?': [
        'boolean',
        '@',
        'True if the transaction was processed outside of Rebilly.',
      ],
      'isReconciled?': [
        'boolean',
        '@',
        'True if the transaction has been verified with gateway batch data.',
      ],
      'method?': [
        'PaymentMethodSchema',
        '@',
        'Payment Method. Use `paymentInstrument.method` instead.',
      ],
      'notificationUrl?': 'TransactionNotificationUrlSchema',
      'orderId?': [
        'string',
        '@',
        "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
      ],
      'paymentInstrument?': 'PaymentInstrumentSchema',
      'referenceData?': [
        [{ '[string]': 'string' }, '|', 'null'],
        '@',
        'Transaction reference data.',
      ],
      'reportAmount?': [
        'number',
        '@',
        'Transaction amount converted to organization&nbsp;selected report currency.',
      ],
      'reportCurrency?': 'CurrencyCodeSchema',
      'retriedTransactionId?': ['ResourceIdSchema', '@', 'The retried transaction ID.'],
      'retriesResult?': [
        "'approved' | 'canceled' | 'declined' | 'scheduled'",
        '@',
        'Retries sequence result.',
      ],
      'retryInstruction?': 'PaymentRetrySchema',
      'revision?': [
        'number.integer',
        '@',
        'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      ],
      'riskMetadata?': ['RiskMetadataSchema', '@', 'Risk metadata.'],
      'riskScore?': ['number.integer', '@', "The transaction's risk score."],
      'scheduledTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the transaction is scheduled for collection.'),
      'settlementTime?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The time that the transaction was settled by the banking instuition.'),
      'velocity?': [
        'number.integer',
        '@',
        'The number of transactions by the same customer in the past 24 hours.',
      ],
    },
  ],
  AuthTransactionEmbedSchema: [
    { 'authTransaction?': 'TransactionSchema' },
    '@',
    'Auth Transaction object.',
  ],
}).export().InvoiceSchema

export type Invoice = typeof InvoiceSchema.infer

export const AuthenticationOptionsSchema = type({
  'authTokenTtl?': type('number.integer').describe(
    'The default lifetime of the auth-token in seconds.',
  ),
  'credentialTtl?': type('number.integer').describe(
    'The default lifetime of the credential in seconds.',
  ),
  'otpRequired?': type('boolean').describe('Should OTP be required to exchange token.'),
  'passwordPattern?': type('string').describe('Allowed password pattern.'),
  'resetTokenTtl?': type('number.integer').describe(
    'The default lifetime of the reset-token in seconds.',
  ),
})

export type AuthenticationOptions = typeof AuthenticationOptionsSchema.infer

export const AuthenticationTokenSchema = type({
  'credentialId?': ResourceIdSchema.describe("The credential's ID."),
  'mode?': type("'password' | 'passwordless'").describe("The token's generation mode."),
  'otpRequired?': type('boolean').describe('Should OTP be required to exchange this token.'),
  'token?': type('string').describe('The token identifier string.'),
})

export type AuthenticationToken = typeof AuthenticationTokenSchema.infer

export const AuthenticationTokenMetadataSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'expiredTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Token's expired time."),
})

export type AuthenticationTokenMetadata = typeof AuthenticationTokenMetadataSchema.infer

export const AuthorizeNetSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiLoginId: type('string').describe('AuthorizeNet Gateway api login ID.'),
        transactionKey: type('string').describe('AuthorizeNet Gateway Transaction Key.'),
      }),
    }),
  )
  .describe('AuthorizeNet Gateway config.')

export type AuthorizeNet = typeof AuthorizeNetSchema.infer

export const BankAccountInstrumentSchema = type({
  accountNumberType: type("'IBAN' | 'BBAN'").describe(
    "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
  ),
}).describe('The bank account BBAN or IBAN instrument.')

export type BankAccountInstrument = typeof BankAccountInstrumentSchema.infer

export const BBANInstrumentSchema = type(BankAccountInstrumentSchema)
  .and(
    type({
      accountNumber: type('string')
        .and(/^[0-9]+$/)
        .describe('Bank Account Number.'),
      accountType: type("'checking' | 'savings' | 'other'").describe('Bank Account Type.'),
      'bankName?': type('string').describe('Bank name.'),
      'bic?': type('string').describe('Bank Identifier Code.'),
      'last4?': type('string').describe("Bank Account Number's last 4 digits."),
      routingNumber: type('string')
        .and(/^[0-9]+$/)
        .describe('Bank Routing Number.'),
    }),
  )
  .describe('Bank account BBAN instrument.')

export type BBANInstrument = typeof BBANInstrumentSchema.infer

export const BBANTypeSchema = type({
  accountNumber: type('string')
    .and(/^[0-9]+$/)
    .describe("Bank's account number."),
  accountNumberType: type("'IBAN' | 'BBAN'").describe(
    "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
  ),
  accountType: type("'checking' | 'savings' | 'other'").describe("Bank's account type."),
  'bankName?': type('string').describe("Bank's name."),
  'bic?': type('string').describe('Bank Identifier Code.'),
  billingAddress: ContactObjectSchema.describe('The billing address.'),
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("Customer's ID."),
  method: type("'ach'").describe('The method of payment instrument.'),
  'riskMetadata?': RiskMetadataSchema,
  routingNumber: type('string')
    .and(/^[0-9]+$/)
    .describe("Bank's routing number."),
}).describe('BBAN type object.')

export type BBANType = typeof BBANTypeSchema.infer

export const BamboraSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiPasscode: type('string').describe('Bambora Gateway API Passcode.'),
        merchantId: type('string').describe('Bambora Gateway merchant ID.'),
      }),
    }),
  )
  .describe('Bambora Gateway config.')

export type Bambora = typeof BamboraSchema.infer

export const IBANTypeSchema = type({
  accountNumber: type('string').describe(
    "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
  ),
  accountNumberType: type("'IBAN' | 'BBAN'").describe(
    "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
  ),
  'bankName?': type('string').describe("Bank's name."),
  'bic?': type('string').describe('Bank Identifier Code.'),
  billingAddress: ContactObjectSchema.describe('The billing address.'),
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("Customer's ID."),
  method: type("'ach'").describe('The method of payment instrument.'),
  'riskMetadata?': RiskMetadataSchema,
}).describe('IBAN type object.')

export type IBANType = typeof IBANTypeSchema.infer

export const BankAccountCreatePlainSchema = type(BBANTypeSchema).or(IBANTypeSchema)

export type BankAccountCreatePlain = typeof BankAccountCreatePlainSchema.infer

export const BankAccountCreateTokenSchema = type({
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("The Customer's ID."),
  token: type('string').describe('BankAccountToken ID.'),
})

export type BankAccountCreateToken = typeof BankAccountCreateTokenSchema.infer

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export type BankAccountToken = typeof BankAccountTokenSchema.infer

export const BankAccountUpdatePlainSchema = type({
  'accountType?': type("'checking' | 'savings' | 'other'").describe("Bank's account type."),
  'bankName?': type('string').describe("Bank's name."),
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'customFields?': ResourceCustomFieldsSchema,
})

export type BankAccountUpdatePlain = typeof BankAccountUpdatePlainSchema.infer

export const BitPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ token: type('string').describe('BitPay merchant API token.') }).describe(
        'BitPay credentials object.',
      ),
    }),
  )
  .describe('BitPay Gateway config.')

export type BitPay = typeof BitPaySchema.infer

export const BlankProblemSchema = type({
  'status?': type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe(
    'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
  ),
  '+': 'delete',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].')

export type BlankProblem = typeof BlankProblemSchema.infer

export const BlocklistSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('The blocklist created time.'),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The blocklist expiration time.'),
  'id?': ResourceIdSchema.describe('The blocklist identifier string.'),
  type: type(
    "'payment-card' | 'bank-account' | 'customer-id' | 'email' | 'email-domain' | 'ip-address' | 'country' | 'fingerprint' | 'bin' | 'address'",
  ).describe('The blocklist type.'),
  'updatedTime?': ServerTimestampSchema.describe('The blocklist updated time.'),
  value: type('string').describe('The blocklist value.'),
})

export type Blocklist = typeof BlocklistSchema.infer

export const BlueSnapSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe("BlueSnap merchant's api password."),
        username: type('string').describe("BlueSnap merchant's api username."),
      }).describe('BlueSnap credentials object.'),
    }),
  )
  .describe('BlueSnap config.')

export type BlueSnap = typeof BlueSnapSchema.infer

export const BraintreePaymentsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantAccountId: type('string').describe('BraintreePayments merchant account ID.'),
        merchantId: type('string').describe('BraintreePayments merchant ID.'),
        privateKey: type('string').describe('BraintreePayments Private Key.'),
        publicKey: type('string').describe('BraintreePayments Public Key.'),
      }),
    }),
  )
  .describe('BraintreePayments Gateway config.')

export type BraintreePayments = typeof BraintreePaymentsSchema.infer

export const CASHlibSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('CASHlib API Key.'),
        merchantId: type('string').describe('CASHlib merchant id.'),
      }).describe('CASHlib credentials object.'),
    }),
  )
  .describe('CASHlib config.')

export type CASHlib = typeof CASHlibSchema.infer

export const CCAvenueSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accessCode: type('string').describe('CCAvenue access code.'),
        merchantId: type('string').describe('CCAvenue merchant id.'),
        workingKey: type('string').describe('CCAvenue working key.'),
      }).describe('CCAvenue credentials object.'),
    }),
  )
  .describe('CCAvenue config.')

export type CCAvenue = typeof CCAvenueSchema.infer

export const CODVoucherSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('COD Voucher API key.'),
        apiSecret: type('string').describe('COD Voucher API secret.'),
      }).describe('COD Voucher credentials object.'),
    }),
  )
  .describe('COD Voucher config.')

export type CODVoucher = typeof CODVoucherSchema.infer

export const Payvision3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Payvision 3DS Servers.',
)

export type Payvision3dsServers = typeof Payvision3dsServersSchema.infer

export const CardinalCommerce3dsServerSchema = type(Payvision3dsServersSchema)
  .and(
    type({
      merchantId: type('string').describe('Cardinal MerchantId.'),
      processorId: type('string').describe('Cardinal ProcessorId.'),
      transactionPwd: type('string').describe('Cardinal TransactionPwd.'),
    }),
  )
  .describe('CardinalCommerce 3DS Server Credentials.')

export type CardinalCommerce3dsServer = typeof CardinalCommerce3dsServerSchema.infer

export const CardknoxSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ xKey: type('string').describe('Cardknox xKey.') }) }))
  .describe('Cardknox Gateway config.')

export type Cardknox = typeof CardknoxSchema.infer

export const CashToCodeSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        cashToCodePassword: type('string').describe('CashToCode credentials password.'),
        cashToCodeUsername: type('string').describe('CashToCode credentials Username.'),
        merchantPassword: type('string').describe('Merchant credentials password.'),
        merchantUsername: type('string').describe('Merchant credentials Username.'),
      }).describe('CashToCode credentials object.'),
      'settings?': type({
        'amounts?': type('number >= 0[]').describe('Amounts for which to allow transactions.'),
        'skipAmountSelection?': type('boolean').describe('Skip amount selection screen.'),
      }),
    }),
  )
  .describe('CashToCode config.')

export type CashToCode = typeof CashToCodeSchema.infer

export const CashflowsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        authId: type('string').describe('Cashflows Gateway auth ID.'),
        authPassword: type('string').describe('Cashflows Gateway auth password.'),
      }),
    }),
  )
  .describe('Cashflows Gateway config.')

export type Cashflows = typeof CashflowsSchema.infer

export const CauriPaymentSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        privateKey: type('string').describe("CauriPayment merchant's private key."),
        publicKey: type('string').describe("CauriPayment merchant's public key."),
      }).describe('CauriPayment credentials object.'),
    }),
  )
  .describe('CauriPayment config.')

export type CauriPayment = typeof CauriPaymentSchema.infer

export const CayanSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantKey: type('string').describe('Cayan Gateway merchant key.'),
        merchantName: type('string').describe('Cayan Gateway merchant name.'),
        merchantSiteId: type('string').describe('Cayan Gateway merchant site ID.'),
      }),
    }),
  )
  .describe('Cayan Gateway config.')

export type Cayan = typeof CayanSchema.infer

export const ChaseSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        coNumber: type('string').describe(
          'Chase Gateway CO Number used for delimited file reports.',
        ),
        divisionId: type('string').describe('Chase Gateway division ID.'),
        partialAuth: type('boolean').describe('Support for Partial Auths.'),
        password: type('string').describe('Chase Gateway Net Connect password.'),
        username: type('string').describe('Chase Gateway Net Connect username.'),
      }),
    }),
  )
  .describe('Chase Gateway config.')

export type Chase = typeof ChaseSchema.infer

export const CircleSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ apiKey: 'string' }).describe('Circle credentials object.') }))
  .describe('Circle config.')

export type Circle = typeof CircleSchema.infer

export const CitadelSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('Password.'),
        storeId: type('string').describe('Store ID.'),
        storeName: type('string').describe('Store name.'),
        username: type('string').describe('Username.'),
      }).describe('Citadel credentials object.'),
    }),
  )
  .describe('Citadel config.')

export type Citadel = typeof CitadelSchema.infer

export const Clearhaus3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Clearhaus 3DS Servers.',
)

export type Clearhaus3dsServers = typeof Clearhaus3dsServersSchema.infer

export const ClearhausSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('Clearhaus api key.') }),
      'threeDSecureServer?': Clearhaus3dsServersSchema,
    }),
  )
  .describe('Clearhaus Gateway config.')

export type Clearhaus = typeof ClearhausSchema.infer

export const Clearhaus3dsServerSchema = type(Clearhaus3dsServersSchema)
  .and(
    type({
      acquirerBin: type('string').describe('Acquiring institution identification code.'),
      apiKey: type('string').describe('3DS Server Api key.'),
      merchantId: type('string').describe(
        'Merchant account ID or Card Acceptor ID provided by the acquiring bank.',
      ),
    }),
  )
  .describe('Clearhaus 3DS Server Credentials.')

export type Clearhaus3dsServer = typeof Clearhaus3dsServerSchema.infer

export const CoinPaymentsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        ipnSecret: 'string',
        privateKey: 'string',
        publicKey: 'string',
      }).describe('CoinPayments credentials object.'),
    }),
  )
  .describe('CoinPayments config.')

export type CoinPayments = typeof CoinPaymentsSchema.infer

export const KycDocumentSubtypesSchema = type.enumerated(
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
)

export type KycDocumentSubtypes = typeof KycDocumentSubtypesSchema.infer

export const KycDocumentTypesSchema = type(
  "'identity-proof' | 'address-proof' | 'funds-proof' | 'purchase-proof'",
)

export type KycDocumentTypes = typeof KycDocumentTypesSchema.infer

export const KycDocumentRejectionSchema = type({
  'message?': type('string').describe('The rejection message.'),
  'type?':
    "'document-unreadable' | 'document-expired' | 'document-not-matching' | 'underage-person' | 'other'",
})

export type KycDocumentRejection = typeof KycDocumentRejectionSchema.infer

export const CommonKycDocumentSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
  'documentSubtype?': KycDocumentSubtypesSchema.describe(
    'Document subtype submitted for validation.',
  ),
  documentType: KycDocumentTypesSchema.describe(
    'Document type submitted for validation, only identity-proof type is analyzed in an automated manner.',
  ),
  'fileId?': ResourceIdSchema.describe('Linked file object id.'),
  'fileIds?': type(ResourceIdSchema).array().describe("Linked file object id's."),
  'id?': ResourceIdSchema,
  'processedTime?': ServerTimestampSchema.describe('Processing date/time.'),
  'rejectionReason?': KycDocumentRejectionSchema,
  'requestId?': type(ResourceIdSchema).or('null').describe('KYC request identifier string.'),
  status: type("'pending' | 'in-progress' | 'accepted' | 'rejected'").describe(
    'Status of the validation.',
  ),
  'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
  customerId: 'unknown',
})

export type CommonKycDocument = typeof CommonKycDocumentSchema.infer

export const CommonKycRequestSchema = type({
  'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
  documents: type(
    type({
      'maxAttempts?': type('number.integer >= 0 & number.integer <= 100').describe(
        'The number of document upload attempts. `0` treated as unlimited.',
      ),
      'subtypes?': type(KycDocumentSubtypesSchema)
        .array()
        .describe('Document subtype allowed for customer.'),
      type: KycDocumentTypesSchema.describe('Document type to be requested from customer.'),
    }),
  )
    .array()
    .describe('Documents to be requested from customer.'),
  'expirationTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date/time.'),
  'id?': ResourceIdSchema,
  'redirectUrl?': type('string.url').describe(
    'The URL to redirect the customer when an upload is completed.',
  ),
  'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
})

export type CommonKycRequest = typeof CommonKycRequestSchema.infer

export const FlexiblePlanSchema = CommonPlanSchema

export type FlexiblePlan = typeof FlexiblePlanSchema.infer

export const CommonSubscriptionSchema = type({
  'activationTime?': ServerTimestampSchema.describe('Order activation time.'),
  'billingAddress?': type(ContactObjectSchema).or('null').describe('Order billing address.'),
  'billingStatus?': type(
    "'unpaid' | 'past-due' | 'delinquent' | 'paid' | 'voided' | 'refunded' | 'disputed' | 'voided'",
  ).describe(
    'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
  ),
  'couponIds?': type(type(type('string').describe('Coupon ID.')).array())
    .or('null')
    .describe(
      'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
    ),
  'deliveryAddress?': type(ContactObjectSchema).or('null').describe('Order delivery address.'),
  'id?': ResourceIdSchema.describe('The order identifier string.'),
  'initialInvoiceId?': ResourceIdSchema.describe('The initial invoice identifier string.'),
  'items?': type(
    type(
      type({
        'isGrandfathered?': type('boolean').describe(
          "Indicates if the plan's current revision is greater than this item's plan revision.",
        ),
        'isModified?': type('boolean').describe(
          'Indicates if the plan information was modified for this subscription.',
        ),
        plan: FlexiblePlanSchema,
        'planId?': ResourceIdSchema.describe('The plan identifier string.'),
        'quantity?': type('number.integer').describe(
          'Number of units of the product on the given plan.',
        ),
        'revision?': type('number.integer').describe(
          'Increments with each override change to this specific item.',
        ),
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'orderType?': type("'subscription-order' | 'one-time-order'").describe(
    'Specifies the type of order, a subscription or a one-time purchase.\n',
  ),
  'poNumber?': type('string | null').describe(
    'Purchase order number, will be displayed on the issued invoices.',
  ),
  'recentInvoiceId?': ResourceIdSchema.describe(
    'Most recently issued invoice identifier string. It might not be `paid` yet.',
  ),
  'voidTime?': ServerTimestampSchema.describe('Order void time.'),
  'websiteId?': ResourceIdSchema.describe('The website identifier string.'),
})

export type CommonSubscription = typeof CommonSubscriptionSchema.infer

export const CommonOneTimeOrderSchema = type(CommonSubscriptionSchema).and(
  type({
    'status?': type("'pending' | 'completed' | 'abandoned'").describe('One-time order status.'),
  }),
)

export type CommonOneTimeOrder = typeof CommonOneTimeOrderSchema.infer

export const CommonPayPalAccountSchema = type({
  billingAddress: ContactObjectSchema.describe('The billing address.'),
  'createdTime?': ServerTimestampSchema.describe('PayPal account created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("The customer's ID."),
  'id?': ResourceIdSchema.describe('The payment instrument ID.'),
  method: type("'paypal'").describe('The method of payment instrument.'),
  'riskMetadata?': RiskMetadataSchema,
  'status?': type("'inactive' | 'active' | 'deactivated'").describe('PayPal account status.'),
  'updatedTime?': ServerTimestampSchema.describe('PayPal account updated time.'),
  'username?': type('string').describe('PayPal username.'),
})

export type CommonPayPalAccount = typeof CommonPayPalAccountSchema.infer

export const UpcomingInvoiceItemSchema = type({
  'createdTime?': ServerTimestampSchema.describe(
    'Date-time when the item was added to the subscription.',
  ),
  'description?': type('string').describe('Description of line item.'),
  'periodEndTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time when the period ends for this item.'),
  'periodStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time when the period begins for this item.'),
  quantity: type('number.integer').describe('Quantity of line item.'),
  type: type("'debit' | 'credit'").describe('Type of line item.'),
  unitPriceAmount: type('number').describe('Unit price of the line item.'),
  unitPriceCurrency: CurrencyCodeSchema,
}).describe('Line item.')

export type UpcomingInvoiceItem = typeof UpcomingInvoiceItemSchema.infer

export const UpcomingInvoiceItemCollectionSchema = type(UpcomingInvoiceItemSchema).array()

export type UpcomingInvoiceItemCollection = typeof UpcomingInvoiceItemCollectionSchema.infer

export const ServicePeriodAnchorInstructionSchema = type({
  method: "'immediately' | 'day-of-month' | 'day-of-week'",
}).describe(
  'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
)

export type ServicePeriodAnchorInstruction = typeof ServicePeriodAnchorInstructionSchema.infer

export const CommonSubscriptionOrderSchema = type(CommonSubscriptionSchema).and(
  type({
    'autopay?': type('boolean').describe(
      'Autopay determines if a payment attempt will be automatic.',
    ),
    'endTime?': ServerTimestampSchema.describe('Subscription end time.'),
    'inTrial?': type('boolean').describe(
      'True if the subscription is currently in a trial period.',
    ),
    'invoiceTimeShift?': type(InvoiceTimeShiftSchema)
      .or('null')
      .describe(
        'You can shift issue time and due time of invoices for this subscription.\nThis setting overrides plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same billing period,\nthis property allows to subscribe to different plans.\n',
      ),
    'isTrialOnly?': type('boolean').describe(
      "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
    ),
    'lineItemSubtotal?': type({ 'amount?': 'number', 'currency?': CurrencyCodeSchema }).describe(
      'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
    ),
    'lineItems?': UpcomingInvoiceItemCollectionSchema.describe(
      'Subscription line items which queue until the next renewal (or interim) invoice is issued for the subscription.',
    ),
    'rebillNumber?': type('number.integer').describe('The current period number.'),
    'recurringInterval?': type(
      type({ 'periodAnchorInstruction?': ServicePeriodAnchorInstructionSchema }),
    )
      .or('null')
      .describe(
        'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
      ),
    'renewalTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Subscription renewal time.'),
    'startTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
      ),
    'status?': type(
      "'pending' | 'active' | 'canceled' | 'churned' | 'suspended' | 'paused' | 'abandoned' | 'trial-ended'",
    ).describe(
      'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
    ),
    'trial?': type({
      'enabled?': type('boolean').describe(
        'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
      ),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the trial should end.'),
    }).describe(
      'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
    ),
  }),
)

export type CommonSubscriptionOrder = typeof CommonSubscriptionOrderSchema.infer

export const PaymentTokenSchema = type({ token: type('string').describe('Payment Token ID.') })

export type PaymentToken = typeof PaymentTokenSchema.infer

export const PaymentInstrument3Schema = type({
  paymentInstrumentId: ResourceIdSchema.describe('The Payment Instrument identifier string.'),
})

export type PaymentInstrument3 = typeof PaymentInstrument3Schema.infer

export const PaymentMethodsSchema = type({
  'methods?': type(PaymentMethodSchema)
    .array()
    .describe(
      'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
    ),
})

export type PaymentMethods = typeof PaymentMethodsSchema.infer

export const PaymentInstructionSchema = type(
  type(PaymentTokenSchema).or(PaymentInstrument3Schema),
).or(PaymentMethodsSchema)

export type PaymentInstruction = typeof PaymentInstructionSchema.infer

export const CommonTransactionRequestSchema = type({
  amount: type('number').describe('The transaction amount.'),
  'billingAddress?': type(ContactObjectSchema)
    .or('null')
    .describe(
      'Billing address. If not supplied, we use the billing address associated with the payment instrument, and then customer.',
    ),
  currency: CurrencyCodeSchema,
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe('The customer identifier string.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The payment description.'),
  'gatewayAccountId?': type(ResourceIdSchema)
    .or('null')
    .describe(
      'Rebilly will select the appropriate payment gateway account for the transaction based on the properties of the transaction and the `gateway-account-requested` event rules configurations. If you wish to prevent Rebilly from making the gateway account selection, you may supply a gateway account id here, and it will be used instead. Only use this field if you intend to override the settings.',
    ),
  'invoiceIds?': type(type(ResourceIdSchema).array())
    .or('null')
    .describe('The array of invoice identifiers.'),
  'isMerchantInitiated?': type('boolean').describe(
    'True if the transaction was initiated by the merchant.',
  ),
  'isProcessedOutside?': type('boolean').describe(
    'True if transaction was processed outside Rebilly.',
  ),
  'notificationUrl?': type('string.url | null').describe(
    "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
  ),
  'paymentInstruction?': PaymentInstructionSchema.describe(
    "Payment instruction. If not supplied, customer's default payment instrument will be used.",
  ),
  'paymentInstrument?': PaymentInstrumentSchema,
  'processedTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
  ),
  'redirectUrl?': type('string.url | null').describe(
    "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
  ),
  'requestId?': type(
    type('string')
      .and(/^[\-\w]+$/)
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
  )
    .or('null')
    .describe(
      'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
    ),
  'riskMetadata?': RiskMetadataSchema,
  websiteId: ResourceIdSchema.describe('The website identifier string.'),
})

export type CommonTransactionRequest = typeof CommonTransactionRequestSchema.infer

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export type PaymentCardToken = typeof PaymentCardTokenSchema.infer

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export type DigitalWalletToken = typeof DigitalWalletTokenSchema.infer

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export type PlaidAccountToken = typeof PlaidAccountTokenSchema.infer

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export type KhelocardCardToken = typeof KhelocardCardTokenSchema.infer

export const CompositeTokenSchema = type(
  type(
    type(
      type(type(PaymentCardTokenSchema).or(BankAccountTokenSchema)).or(DigitalWalletTokenSchema),
    ).or(PlaidAccountTokenSchema),
  ).or(KhelocardCardTokenSchema),
).or(AlternativePaymentTokenSchema)

export type CompositeToken = typeof CompositeTokenSchema.infer

export const ConektaSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('Conekta private API key.') }).describe(
        'Conekta credentials object.',
      ),
    }),
  )
  .describe('Conekta config.')

export type Conekta = typeof ConektaSchema.infer

export const CopprSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Coppr api key.'),
        organizationId: type('string').describe("Coppr Organization's ID."),
      }).describe('Coppr credentials object.'),
      'settings?': type({
        'rebillyPublishableKey?': type('string').describe(
          'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
        ),
      }).describe('Coppr settings object.'),
    }),
  )
  .describe('Coppr config.')

export type Coppr = typeof CopprSchema.infer

export const ReadyToPayAmountSchema = type({
  amount: type('number').describe('The amount.'),
  currency: CurrencyCodeSchema,
})

export type ReadyToPayAmount = typeof ReadyToPayAmountSchema.infer

export const ReadyToPayItemsSchema = type({
  items: type(
    type(
      type({
        planId: ResourceIdSchema.describe('The plan identifier string.'),
        quantity: type('number.integer').describe(
          'Number of units of the product on the given plan.',
        ),
      }),
    ).array(),
  ).and(type('unknown[] >= 1')),
})

export type ReadyToPayItems = typeof ReadyToPayItemsSchema.infer

export const ReadyToPaySchema = type(ReadyToPayAmountSchema).or(ReadyToPayItemsSchema)

export type ReadyToPay = typeof ReadyToPaySchema.infer

export const CoreReadyToPaySchema = type(
  type({ 'customerId?': ResourceIdSchema.describe('The customer identifier string.') }),
).and(ReadyToPaySchema)

export type CoreReadyToPay = typeof CoreReadyToPaySchema.infer

export const DiscountSchema = type({
  'type?': type("'fixed' | 'percent'").describe('Discount type.'),
})

export type Discount = typeof DiscountSchema.infer

export const CouponRestrictionSchema = type({
  type: type(
    "'discounts-per-redemption' | 'minimum-order-amount' | 'redemptions-per-customer' | 'restrict-to-invoices' | 'restrict-to-plans' | 'restrict-to-subscriptions' | 'restrict-to-products' | 'total-redemptions' | 'paid-by-time'",
  ).describe("Coupon's restriction type."),
}).describe('Coupon restrictions.')

export type CouponRestriction = typeof CouponRestrictionSchema.infer

export const CouponSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Coupon created time.'),
  'description?': type('string').describe(
    "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
  ),
  discount: DiscountSchema,
  'expiredTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Coupon's expire time (end time)."),
  'id?': ResourceIdSchema.describe("Coupon's ID a.k.a redemption code."),
  issuedTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Coupon's issued time (start time)."),
  'redemptionsCount?': type('number.integer >= 0').describe("Coupon's redemptions count."),
  'restrictions?': type(CouponRestrictionSchema).array().describe('Coupon restrictions.'),
  'status?': type("'draft' | 'issued' | 'expired'").describe('If coupon enabled.'),
  'updatedTime?': ServerTimestampSchema.describe('Coupon updated time.'),
}).describe('Coupons and Discounts.')

export type Coupon = typeof CouponSchema.infer

export const CouponExpirationSchema = type({
  expiredTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
  ),
})

export type CouponExpiration = typeof CouponExpirationSchema.infer

export const RedemptionRestrictionSchema = type({
  type: type(
    "'discounts-per-redemption' | 'minimum-order-amount' | 'restrict-to-invoices' | 'restrict-to-plans' | 'restrict-to-subscriptions' | 'restrict-to-products' | 'paid-by-time'",
  ).describe("Redemption's additional restriction type."),
}).describe('Redemption restrictions.')

export type RedemptionRestriction = typeof RedemptionRestrictionSchema.infer

export const CouponRedemptionSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'additionalRestrictions?': type(RedemptionRestrictionSchema)
    .array()
    .describe("Additional restrictions for coupon's redemptions."),
  'canceledTime?': ServerTimestampSchema.describe('Coupon redemption canceled time.'),
  'couponId?': ResourceIdSchema.describe("Coupon's ID."),
  'createdTime?': ServerTimestampSchema.describe('Coupon redeem time.'),
  'customerId?': ResourceIdSchema.describe("Customer's ID."),
  'id?': ResourceIdSchema,
}).describe('Coupons redemption log.')

export type CouponRedemption = typeof CouponRedemptionSchema.infer

export const CredentialSchema = type({
  '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  customerId: type('string').describe("The credential's customer ID."),
  'expiredTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The credential's expired time."),
  'id?': ResourceIdSchema.describe('The credential identifier string.'),
  password: type('string').describe("The credential's password."),
  username: type('string').describe("Credential's username."),
})

export type Credential = typeof CredentialSchema.infer

export const CredoraxSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('Credorax Gateway merchant ID.'),
        merchantMd5Signature: type('string').describe('Credorax Gateway md5 signature.'),
      }),
    }),
  )
  .describe('Credorax Gateway config.')

export type Credorax = typeof CredoraxSchema.infer

export const CryptonatorSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchant_id: type('string').describe('Cryptonator merchant ID.'),
        secret: type('string').describe('Cryptonator secret.'),
      }).describe('Cryptonator credentials object.'),
    }),
  )
  .describe('Cryptonator config.')

export type Cryptonator = typeof CryptonatorSchema.infer

export const CustomEventScheduleInstructionSchema = type({
  method: "'date-interval' | 'day-of-month' | 'day-of-week'",
}).describe('The calculation instruction of scheduled time.')

export type CustomEventScheduleInstruction = typeof CustomEventScheduleInstructionSchema.infer

export const CustomFieldSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'additionalSchema?': type('unknown').describe(
    'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
  ),
  'description?': type('string').describe('The custom field description.'),
  'name?': type('string').describe('The name of the custom field.'),
  type: type(
    "'array' | 'boolean' | 'datetime' | 'integer' | 'number' | 'string' | 'monetary'",
  ).describe(
    'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
  ),
}).describe('A separate Custom Field schema.')

export type CustomField = typeof CustomFieldSchema.infer

export const CustomerJWTSchema = type({
  '_links?': type(type(CustomerLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'acl?': AclSchema,
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Session created time.'),
  'customClaims?': 'unknown',
  'customerId?': ResourceIdSchema.describe("The customer's ID."),
  'expiredTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Session expired time. Defaults to one hour.'),
  'id?': ResourceIdSchema.describe('The session identifier string.'),
  'invalidate?': type('boolean').describe('Whether to invalidate token after exchange or not.'),
  'oneTimePassword?': type('string')
    .and(/^[0-9]{6}$/)
    .describe('The one time password sent via an email. Should contain digits only.'),
  'token?': type('string').describe("The session's token used for authentication."),
  'type?': type("'customer'").describe('Session type.'),
  'updatedTime?': ServerTimestampSchema.describe('Session updated time.'),
})

export type CustomerJWT = typeof CustomerJWTSchema.infer

export const TimelineActionSchema = type({
  'action?': "'resend-email' | 'redemption-cancel' | 'ruleset-restore'",
})

export type TimelineAction = typeof TimelineActionSchema.infer

export const TimelineTableSchema = type({
  'footer?': type('string').describe('Data table footer.'),
  'title?': type('string').describe('Data table title.'),
  'type?': "'list' | 'one-columns' | 'two-columns' | 'three-columns'",
}).describe('Additional information about Timeline message.')

export type TimelineTable = typeof TimelineTableSchema.infer

export const TimelineExtraDataSchema = type({
  'actions?': type(type(TimelineActionSchema).array())
    .and(type('unknown[] >= 0'))
    .describe(
      'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
    ),
  'author?': type({ 'userFullName?': 'string', 'userId?': 'string' }).describe(
    'Timeline comment author data.',
  ),
  'links?': type(
    type({
      'placeholder?': 'string',
      'resourceId?': ResourceIdSchema,
      'resourceType?':
        "'kyc-document' | 'invoice' | 'subscription' | 'transaction' | 'email-message' | 'dispute' | 'coupon'",
    }),
  ).array(),
  'mentions?': type({ '[string]': 'string' }),
  'tables?': type(type(TimelineTableSchema).array()).and(type('unknown[] >= 0')),
}).describe('Additional data.')

export type TimelineExtraData = typeof TimelineExtraDataSchema.infer

export const CustomerTimelineSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'customData?': type({}).describe(
    'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
  ),
  'customEventType?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe(
      'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
    ),
  'extraData?': TimelineExtraDataSchema,
  'id?': ResourceIdSchema.describe('The Timeline message identifier string.'),
  'message?': type('string').describe('The message that describes the message details.'),
  'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
  'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
    'Shows who or what triggered the Timeline message.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Timeline message type.'),
})

export type CustomerTimeline = typeof CustomerTimelineSchema.infer

export const CustomerTimelineCustomEventSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Customer Timeline Custom event created time.'),
  'id?': ResourceIdSchema.describe('Customer Timeline Custom Event identifier string.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
    ),
  'updatedTime?': ServerTimestampSchema.describe('Customer Timeline Custom event updated time.'),
})

export type CustomerTimelineCustomEvent = typeof CustomerTimelineCustomEventSchema.infer

export const CyberSourceSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accessKey: type('string').describe('CyberSource access key.'),
        profileId: type('string').describe('CyberSource profile ID.'),
        secretKey: type('string').describe('CyberSource secret key.'),
      }).describe('CyberSource credentials object.'),
    }),
  )
  .describe('CyberSource config.')

export type CyberSource = typeof CyberSourceSchema.infer

export const DataCash3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'DataCash 3DS Servers.',
)

export type DataCash3dsServers = typeof DataCash3dsServersSchema.infer

export const DataCashSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        client: type('string').describe('DataCash Gateway client.'),
        'masterCardPayoutsClient?': type('string').describe(
          'DataCash Gateway client for MasterCard payouts (OCT).',
        ),
        'masterCardPayoutsPassword?': type('string').describe(
          'DataCash Gateway password for MasterCard payouts (OCT).',
        ),
        password: type('string').describe('DataCash Gateway password.'),
        'reportGroup?': type('string').describe('DataCash report group.'),
        'reportPassword?': type('string').describe('DataCash report password.'),
        'reportUser?': type('string').describe('DataCash report user.'),
        'visaPayoutsClient?': type('string').describe(
          'DataCash Gateway client for Visa payouts (OCT).',
        ),
        'visaPayoutsPassword?': type('string').describe(
          'DataCash Gateway password for Visa payouts (OCT).',
        ),
      }),
      'settings?': type({
        'delay?': type('number.integer >= 0').describe('Auto Capture delay (in hours).'),
        'policy?': type('number.integer >= 0 & number.integer <= 7').describe('Policy.'),
      }).describe('Datacash settings object.'),
      'threeDSecureServer?': DataCash3dsServersSchema,
    }),
  )
  .describe('DataCash Gateway config.')

export type DataCash = typeof DataCashSchema.infer

export const DataCash3dsServerSchema = DataCash3dsServersSchema.describe('DataCash Integrated.')

export type DataCash3dsServer = typeof DataCash3dsServerSchema.infer

export const DayOfWeekLongSchema = type(
  "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
)

export type DayOfWeekLong = typeof DayOfWeekLongSchema.infer

export const DengiSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        projectId: type('string').describe('Dengi Gateway project ID.'),
        publicKey: type('string').describe('Dengi Gateway public key.'),
        refundKey: type('string').describe('Dengi Gateway refund key.'),
      }),
    }),
  )
  .describe('Dengi Gateway config.')

export type Dengi = typeof DengiSchema.infer

export const DetailedProblemSchema = type(BlankProblemSchema).and(
  type({
    'detail?': type('string').describe(
      'A human-readable explanation specific to this occurrence of the problem.',
    ),
  }),
)

export type DetailedProblem = typeof DetailedProblemSchema.infer

export const Directa24BanksSchema = type.enumerated(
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
)

export type Directa24Banks = typeof Directa24BanksSchema.infer

export const Directa24Schema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        secret_key: type('string').describe('Directa24 secret key.'),
        web_pay_login: type('string').describe('Directa24 web pay status login.'),
        web_pay_tran_key: type('string').describe('Directa24 web pay status password.'),
        x_login: type('string').describe('Directa24 login.'),
        x_tran_key: type('string').describe('Directa24 transaction key.'),
      }).describe('Directa24 credentials object.'),
      'settings?': type({
        'banks?': type(Directa24BanksSchema)
          .array()
          .describe('List of banks which will be shown to customers.'),
        'skipStep?': type('boolean').describe(
          'Skip step for user to enter their personal information.',
        ),
      }).describe('Directa24 settings object.'),
    }),
  )
  .describe('Directa24 config.')

export type Directa24 = typeof Directa24Schema.infer

export const TransactionEmbedSchema = type({ 'transaction?': TransactionSchema }).describe(
  'Transaction object.',
)

export type TransactionEmbed = typeof TransactionEmbedSchema.infer

export const TransactionLinkSchema = LinkSchema

export type TransactionLink = typeof TransactionLinkSchema.infer

export const DisputeSchema = type({
  '_embedded?': type(type(TransactionEmbedSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(type(type(SelfLinkSchema).or(TransactionLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'acquirerReferenceNumber?': type('string').describe("The dispute's acquirer reference number."),
  amount: type('number').describe('The dispute amount.'),
  'caseId?': type('string').describe('The case ID for the dispute.'),
  'category?': type(
    "'fraud' | 'unrecognized' | 'product-not-received' | 'product-unacceptable' | 'product-not-refunded' | 'duplicate' | 'subscription-canceled' | 'uncategorized'",
  ).describe("The dispute's category."),
  'createdTime?': ServerTimestampSchema.describe('Dispute created time.'),
  currency: CurrencyCodeSchema,
  'customerId?': type('string').describe("The dispute's customer ID."),
  'deadlineTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Dispute deadline time.'),
  'id?': ResourceIdSchema.describe('The dispute identifier string.'),
  postedTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Dispute posted time.'),
  'rawResponse?': type('string').describe('Dispute raw response from gateway.'),
  reasonCode: type
    .enumerated(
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
    )
    .describe("The dispute's reason code."),
  'resolvedTime?': ServerTimestampSchema.describe('Dispute resolved time.'),
  status: type(
    "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'",
  ).describe("The dispute's status."),
  transactionId: type('string').describe("The dispute's transaction ID."),
  type: type(
    "'information-request' | 'first-chargeback' | 'second-chargeback' | 'arbitration' | 'fraud' | 'ethoca-alert' | 'verifi-alert'",
  ).describe("The dispute's type."),
  'updatedTime?': ServerTimestampSchema.describe('Dispute updated time.'),
})

export type Dispute = typeof DisputeSchema.infer

export const DocumentedProblemSchema = type(
  type({
    'type?': type('string.url').describe(
      'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
    ),
  }),
).and(BlankProblemSchema)

export type DocumentedProblem = typeof DocumentedProblemSchema.infer

export const DragonphoenixSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        rcode: type('string').describe('Dragonphoenix rcode.'),
        sid: type('string').describe('Dragonphoenix site ID.'),
      }).describe('Dragonphoenix credentials object.'),
    }),
  )
  .describe('Dragonphoenix config.')

export type Dragonphoenix = typeof DragonphoenixSchema.infer

export const EBANXSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        integrationKey: type('string').describe('EBANX integration key.'),
      }).describe('EBANX credentials object.'),
    }),
  )
  .describe('EBANX config.')

export type EBANX = typeof EBANXSchema.infer

export const EMS3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'EMS 3DS Servers.',
)

export type EMS3dsServers = typeof EMS3dsServersSchema.infer

export const EMSSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        clientCertificate: type('string').describe('Client Certificate.'),
        clientCertificatePassword: type('string').describe('Client Certificate password.'),
        'merchantName?': type('string').describe('Merchant Name for SFTP reconciliation.'),
        password: type('string').describe('EMS password.'),
        privateKey: type('string').describe('Private Key.'),
        privateKeyPassword: type('string').describe('Private key password.'),
        serverCertificate: type('string').describe('Server Certificate.'),
        'sftpPrivateKey?': type('string').describe('SFTP reconciliation private key.'),
        storeId: type('string').describe('EMS store id.'),
        userId: type('string').describe('EMS account id.'),
      }).describe('EMS credentials object.'),
      'settings?': type({
        'delay?': type('number.integer').describe('Automatic capture delay in hours.'),
      }).describe('EMS settings object.'),
      'threeDSecureServer?': EMS3dsServersSchema,
    }),
  )
  .describe('EMS e-Commerce (XML) API config.')

export type EMS = typeof EMSSchema.infer

export const EPGSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('Merchant ID.'),
        merchantKey: type('string').describe('Merchant key.'),
        merchantPassword: type('string').describe('Merchant password.'),
        productId: type('string').describe('Product ID.'),
      }).describe('EPG credentials object.'),
    }),
  )
  .describe('EPG config.')

export type EPG = typeof EPGSchema.infer

export const EProSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiSecretKey: type('string').describe('EPro API secret key.') }).describe(
        'EPro credentials object.',
      ),
    }),
  )
  .describe('EPro config.')

export type EPro = typeof EProSchema.infer

export const EcorePaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountAuth: type('string').describe('EcorePay Account Auth.'),
        accountId: type('string').describe('EcorePay Account ID.'),
      }),
    }),
  )
  .describe('EcorePay Gateway config.')

export type EcorePay = typeof EcorePaySchema.infer

export const ElavonSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        ssl_merchant_id: type('string').describe('Elavon merchant ID.'),
        ssl_pin: type('string').describe('Elavon pin.'),
        ssl_user_id: type('string').describe('Elavon user ID.'),
      }).describe('Elavon credentials object.'),
    }),
  )
  .describe('Elavon config.')

export type Elavon = typeof ElavonSchema.infer

export const ProblemSchema = type(DocumentedProblemSchema).and(DetailedProblemSchema)

export type Problem = typeof ProblemSchema.infer

export const ErrorSchema = type(ProblemSchema).and(type({ 'error?': 'string' }))

export type Error = typeof ErrorSchema.infer

export const EutellerSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ password: 'string', username: 'string' }).describe(
        'Euteller credentials object.',
      ),
    }),
  )
  .describe('Euteller config.')

export type Euteller = typeof EutellerSchema.infer

export const FileCreateFromInlineSchema = type({
  'description?': type('string').describe('The file description.'),
  file: type('string').describe('The file in base64 encoded format.'),
  'isPublic?': type('boolean').describe('The File visibility. If public a permalink is provided.'),
  'name?': type('string').describe('The file name used for downloading.'),
  'tags?': type('string[]').describe('The tags list.'),
})

export type FileCreateFromInline = typeof FileCreateFromInlineSchema.infer

export const FileCreateFromUrlSchema = type({
  'description?': type('string').describe('The file description.'),
  'isPublic?': type('boolean').describe('The File visibility. If public a permalink is provided.'),
  'name?': type('string').describe('The file name used for downloading.'),
  'tags?': type('string[]').describe('The tags list.'),
  url: type('string').describe('The URL of the file to upload.'),
})

export type FileCreateFromUrl = typeof FileCreateFromUrlSchema.infer

export const FinTecSystemsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('FinTecSystems api key.') }).describe(
        'FinTecSystems credentials object.',
      ),
      settings: type({
        recipientBIC: type('string').describe('BIC of the recipient account.'),
        recipientCountry: type("'AT' | 'CH' | 'DE'").describe('Two letter country code.'),
        recipientHolder: type('string').describe('Account holder of the recipient account.'),
        recipientIBAN: type('string').describe('IBAN of the recipient account.'),
      }).describe('FinTecSystems settings object.'),
    }),
  )
  .describe('FinTecSystems config.')

export type FinTecSystems = typeof FinTecSystemsSchema.infer

export const FinraxSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Finrax API Key.'),
        apiSecret: type('string').describe('Finrax API Secret.'),
        businessId: type('string').describe('Finrax Business Id.'),
      }).describe('Finrax credentials object.'),
      'settings?': type({ tolerancePercentage: AmountAdjustmentToleranceSchema }).describe(
        'Finrax settings object.',
      ),
    }),
  )
  .describe('Finrax config.')

export type Finrax = typeof FinraxSchema.infer

export const FlexepinSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Flexepin API Key.'),
        apiSecret: type('string').describe('Flexepin API Secret.'),
      }),
    }),
  )
  .describe('Flexepin Gateway config.')

export type Flexepin = typeof FlexepinSchema.infer

export const ForteSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountId: type('string').describe('Forte Gateway account ID.'),
        apiAccessId: type('string').describe('Forte Gateway api access ID.'),
        apiSecretKey: type('string').describe('Forte Gateway api secret key.'),
        locationId: type('string').describe('Forte Gateway location ID.'),
      }),
    }),
  )
  .describe('Forte Gateway config.')

export type Forte = typeof ForteSchema.infer

export const FundSendSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        clientId: type('string').describe('FundSend Gateway client ID.'),
        secretWord: type('string').describe('FundSend Gateway secret word.'),
      }),
    }),
  )
  .describe('FundSend Gateway config.')

export type FundSend = typeof FundSendSchema.infer

export const GET3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'GET 3DS Servers.',
)

export type GET3dsServers = typeof GET3dsServersSchema.infer

export const GETSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ accountId: type('string').describe('GET Gateway account ID.') }),
      'threeDSecureServer?': GET3dsServersSchema,
    }),
  )
  .describe('GET Gateway config.')

export type GET = typeof GETSchema.infer

export const GatewayAccountLimitSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  cap: type('number.integer').describe(
    "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
  ),
  'createdTime?': ServerTimestampSchema.describe('Gateway account limit created time.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The limit's current period end time. At this time, the limit will reset."),
  'frequency?': type("'daily' | 'monthly'").describe(
    "The limit's period will reset according to the frequency.",
  ),
  'id?': ResourceIdSchema.describe('The gateway account limit identifier.'),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The limit's current period start time."),
  'status?': type("'monitoring' | 'reached'").describe('The gateway account limit status.'),
  'type?': type("'count' | 'money'").describe(
    'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
  ),
  'updatedTime?': ServerTimestampSchema.describe('Gateway account limit updated time.'),
  'usage?': type('number.integer').describe("The limit's actual usage during this period."),
})

export type GatewayAccountLimit = typeof GatewayAccountLimitSchema.infer

export const GatewayAccountLimitLinkSchema = LinkSchema

export type GatewayAccountLimitLink = typeof GatewayAccountLimitLinkSchema.infer

export const GigadatSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accessToken: type('string').describe('Gigadat access token.'),
        campaignId: type('string').describe('Gigadat campaign ID.'),
        securityToken: type('string').describe('Gigadat security token.'),
      }).describe('Gigadat credentials object.'),
      'settings?': type({
        sandbox: type('boolean').describe('True if gateway account is in sandbox mode.'),
      }),
    }),
  )
  .describe('Gigadat config.')

export type Gigadat = typeof GigadatSchema.infer

export const GlobalOneSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        sharedSecret: type('string').describe('GlobalOne Gateway shared secret.'),
        terminalId: type('string').describe('GlobalOne Gateway terminal ID.'),
      }),
    }),
  )
  .describe('GlobalOne Gateway config.')

export type GlobalOne = typeof GlobalOneSchema.infer

export const GlobalWebhookEventTypeSchema = type
  .enumerated(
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
  )
  .describe('Rebilly webhooks event type.')

export type GlobalWebhookEventType = typeof GlobalWebhookEventTypeSchema.infer

export const GooneySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Gooney API key.'),
        'apiPassword?': type('string').describe('Gooney API password.'),
        apiSecret: type('string').describe('Gooney API secret.'),
        'apiUser?': type('string').describe('Gooney API user.'),
        username: 'unknown',
        password: 'unknown',
      }).describe('Gooney credentials object.'),
    }),
  )
  .describe('Gooney config.')

export type Gooney = typeof GooneySchema.infer

export const GpaysafeSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ apiKey: type('string').describe('Gpaysafe apiKey.') }) }))
  .describe('Gpaysafe Gateway config.')

export type Gpaysafe = typeof GpaysafeSchema.infer

export const GreenboxSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        clientId: type('string').describe('Greenbox client ID.'),
        clientSecret: type('string').describe('Greenbox client secret.'),
        locationId: type('string').describe('Greenbox location ID.'),
      }).describe('Greenbox credentials object.'),
    }),
  )
  .describe('Greenbox config.')

export type Greenbox = typeof GreenboxSchema.infer

export const HiPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiPassword: type('string').describe('HiPay API password.'),
        apiUsername: type('string').describe('HiPay API user name.'),
      }).describe('HiPay credentials object.'),
    }),
  )
  .describe('HiPay config.')

export type HiPay = typeof HiPaySchema.infer

export const IBANInstrumentSchema = type(BankAccountInstrumentSchema)
  .and(
    type({
      accountNumber: type('string').describe(
        'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
      ),
      'bankName?': type('string').describe('Bank name.'),
      'bic?': type('string').describe('Bank Identifier Code.'),
      'last4?': type('string').describe("Bank Account Number's last 4 digits."),
    }),
  )
  .describe('Bank account IBAN instrument.')

export type IBANInstrument = typeof IBANInstrumentSchema.infer

export const ICEPAYSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('ICEPAY merchant ID.'),
        secretKey: type('string').describe('ICEPAY API secret key.'),
      }).describe('ICEPAY credentials object.'),
    }),
  )
  .describe('ICEPAY config.')

export type ICEPAY = typeof ICEPAYSchema.infer

export const INOVAPAYSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('INOVAPAY API key.'),
        apiSecret: type('string').describe('INOVAPAY API secret.'),
      }).describe('INOVAPAY credentials object.'),
    }),
  )
  .describe('INOVAPAY config.')

export type INOVAPAY = typeof INOVAPAYSchema.infer

export const IdentityMatchesSchema = type({
  'containsImage?': type('boolean').describe(
    'Flag that indicates if there is an image that contains a face on it.',
  ),
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date of birth found on the document, null if not found.'),
  'expiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry date found on the document, null if not found.'),
  'firstName?': type('string').describe(
    'The customer first name if it was matched, null otherwise.',
  ),
  'hasMinimalAge?': type('boolean').describe(
    'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
  ),
  'isIdentityDocument?': type('boolean').describe('Flag that indicates if this looks like and ID.'),
  'isPublishedOnline?': type('boolean').describe('If there is an exact match found online.'),
  'issueDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The issued date found on the document, null if not found.'),
  'lastName?': type('string').describe('The customer last name if it was matched, null otherwise.'),
  'nationality?': type('string')
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('The nationality found on the document, null otherwise.'),
})

export type IdentityMatches = typeof IdentityMatchesSchema.infer

export const Ilixium3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Ilixium3dsServers 3DS Servers.',
)

export type Ilixium3dsServers = typeof Ilixium3dsServersSchema.infer

export const IlixiumSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountId: type('string').describe('Ilixium Gateway account ID.'),
        digestPassword: type('string').describe('Ilixium Gateway digest password.'),
        merchantId: type('string').describe('Ilixium Gateway merchant ID.'),
      }).describe('Ilixium credentials object.'),
      'settings?': type({
        'platform?': type("'itix' | 'tpg'").describe('Direct API platform.'),
        'useCreditEndpoint?': type('boolean').describe(
          'Use previous approval credit endpoint for payouts.',
        ),
        'useIpFrame?': type('boolean').describe('Force Ilixium to process via Ip Frame.'),
        'useStandaloneCreditEndpoint?': type('boolean').describe(
          'Use standalone (token) credit endpoint for payouts.',
        ),
      }).describe('Ilixium settings object.'),
      'threeDSecureServer?': Ilixium3dsServersSchema,
    }),
  )
  .describe('Ilixium Gateway config.')

export type Ilixium = typeof IlixiumSchema.infer

export const Ilixium3dsServerSchema = Ilixium3dsServersSchema.describe('Ilixium Integrated.')

export type Ilixium3dsServer = typeof Ilixium3dsServerSchema.infer

export const Ingenico3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Ingenico 3DS Servers.',
)

export type Ingenico3dsServers = typeof Ingenico3dsServersSchema.infer

export const IngenicoSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKeyId: type('string').describe('Ingenico Gateway api key ID.'),
        apiSecretKey: type('string').describe('Ingenico Gateway api secret key.'),
        merchantId: type('string').describe('Ingenico Gateway merchant ID.'),
        'skipFraudService?': type('boolean').describe('Ingenico skip fraud service.'),
      }),
      'threeDSecureServer?': Ingenico3dsServersSchema,
    }),
  )
  .describe('Ingenico Gateway config.')

export type Ingenico = typeof IngenicoSchema.infer

export const Ingenico3dsServerSchema = Ingenico3dsServersSchema.describe('Ingenico Integrated.')

export type Ingenico3dsServer = typeof Ingenico3dsServerSchema.infer

export const InitialInvoiceEmbedSchema = type({ 'initialInvoice?': InvoiceSchema }).describe(
  'Initial Invoice object.',
)

export type InitialInvoiceEmbed = typeof InitialInvoiceEmbedSchema.infer

export const InitialInvoiceLinkSchema = LinkSchema

export type InitialInvoiceLink = typeof InitialInvoiceLinkSchema.infer

export const Inovio3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Inovio 3DS Servers.',
)

export type Inovio3dsServers = typeof Inovio3dsServersSchema.infer

export const InovioSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('Inovio password.'),
        username: type('string').describe('Inovio username.'),
      }).describe('Inovio credentials object.'),
      settings: type({
        merchantAccountId: type('string').describe('Inovio merchant account ID.'),
        productId: type('string').describe('Inovio product ID.'),
        websiteId: type('string').describe('Inovio website ID.'),
      }).describe('Inovio settings object.'),
      'threeDSecureServer?': Inovio3dsServersSchema,
    }),
  )
  .describe('Inovio config.')

export type Inovio = typeof InovioSchema.infer

export const Inovio3dsServerSchema = Inovio3dsServersSchema.describe('Inovio Integrated.')

export type Inovio3dsServer = typeof Inovio3dsServerSchema.infer

export const InstaDebitSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('InstaDebit merchant account number.'),
        password: type('string').describe('InstaDebit merchant account password.'),
      }).describe('InstaDebit credentials object.'),
    }),
  )
  .describe('InstaDebit config.')

export type InstaDebit = typeof InstaDebitSchema.infer

export const IntuitSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        clientId: type('string').describe('The Intuit client_id key.'),
        clientSecret: type('string').describe('The Intuit client_secret key.'),
      }),
    }),
  )
  .describe('Intuit Gateway config.')

export type Intuit = typeof IntuitSchema.infer

export const ValidationErrorExtensionsSchema = type({
  'invalidFields?': type(
    type({
      'field?': type('string').describe(
        'The field name. Dot notation is used for nested object field names.',
      ),
      'message?': 'string',
    }),
  ).array(),
})

export type ValidationErrorExtensions = typeof ValidationErrorExtensionsSchema.infer

export const InvalidErrorSchema = type(ErrorSchema)
  .and(ValidationErrorExtensionsSchema)
  .describe('Invalid data was sent.')

export type InvalidError = typeof InvalidErrorSchema.infer

export const InvoiceIssueSchema = type({
  'dueTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
  'issuedTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
})

export type InvoiceIssue = typeof InvoiceIssueSchema.infer

export const InvoiceLinkSchema = LinkSchema

export type InvoiceLink = typeof InvoiceLinkSchema.infer

export const InvoiceReissueSchema = type({
  'dueTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Invoice due time. Will be set as current date-time if `null` or omitted.'),
})

export type InvoiceReissue = typeof InvoiceReissueSchema.infer

export const InvoiceTaxItemSchema = type({
  'amount?': type('number').describe('Tax amount.'),
  'description?': type('string').describe('Tax description.'),
})

export type InvoiceTaxItem = typeof InvoiceTaxItemSchema.infer

export const InvoiceTimelineSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'extraData?': TimelineExtraDataSchema,
  'id?': ResourceIdSchema.describe('The Timeline message identifier string.'),
  'message?': type('string').describe('The message that describes the message details.'),
  'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
  'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
    'Shows who or what triggered the Timeline event.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Timeline message type.'),
})

export type InvoiceTimeline = typeof InvoiceTimelineSchema.infer

export const InvoiceTransactionSchema = type({
  'amount?': type('number').describe(
    "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
  ),
  transactionId: type('string').describe('Transaction to be applied to the invoice.'),
})

export type InvoiceTransaction = typeof InvoiceTransactionSchema.infer

export const InvoiceTransactionAllocationSchema = type({
  '_links?': type(type(type(InvoiceLinkSchema).or(TransactionLinkSchema)).array())
    .and(type('unknown[] == 2'))
    .describe('The links related to resource.'),
  'amount?': 'number',
  'currency?': CurrencyCodeSchema,
  'invoiceId?': ResourceIdSchema,
  'transactionId?': ResourceIdSchema,
})

export type InvoiceTransactionAllocation = typeof InvoiceTransactionAllocationSchema.infer

export const IpayOptionsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        rcode: type('string').describe('Ipay Options rcode.'),
        sid: type('string').describe('Ipay Options website ID.'),
      }).describe('Ipay Options credentials object.'),
      settings: type({
        'cardType?': type("'ideal' | 'idealqr' | 'sofort'").describe(
          'Manually set the card_type for iDEAL.',
        ),
        'extraStep?': type('boolean').describe(
          'Show extra step for user to enter their email and DNI number.',
        ),
        'platform?': type("'SOAP' | 'TxHandler' | 'SecureHosted'").describe(
          'Platform which IpayOptions will process.',
        ),
        'subdomain?': type("'miglite' | 'w88asiapay'").describe(
          'Subdomain to use when sending request to IpayOptions.',
        ),
      }).describe('Ipay Options settings object.'),
    }),
  )
  .describe('Ipay Options config.')

export type IpayOptions = typeof IpayOptionsSchema.infer

export const JetPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ TerminalID: type('string').describe('JetPay Gateway terminal ID.') }),
    }),
  )
  .describe('JetPay Gateway config.')

export type JetPay = typeof JetPaySchema.infer

export const JetonSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('Jeton apiKey.') }),
      'settings?': type({
        method: type("'CHECKOUT' | 'DIRECT' | 'QR' | 'JETGO'").describe("Jeton's method."),
      }),
    }),
  )
  .describe('Jeton Gateway config.')

export type Jeton = typeof JetonSchema.infer

export const KhelocardSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('API key.'),
        apiSecret: type('string').describe('API secret.'),
        merchantId: type('string').describe('Merchant ID.'),
        referrer: type('string.url').describe('The referrer URL registered on Khelocard.'),
      }).describe('Credentials object.'),
    }),
  )
  .describe('Khelocard config.')

export type Khelocard = typeof KhelocardSchema.infer

export const KhelocardCardSchema = type({
  '_embedded?': type(type(CustomerEmbedSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
    .and(type('unknown[] >= 1'))
    .describe('Links related to the resource.'),
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'createdTime?': ServerTimestampSchema.describe('The payment instrument created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'customerId?': ResourceIdSchema.describe("Customer's ID."),
  'expMonth?': type('number.integer').describe("Khelocard card's expiration month."),
  'expYear?': type('number.integer').describe("Khelocard card's expiration year."),
  'fingerprint?': type('string').describe(
    'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
  ),
  'id?': ResourceIdSchema.describe('The payment instrument ID.'),
  'last4?': type('string').describe("The number's last 4 digits."),
  'method?': type("'Khelocard'").describe('The method of payment instrument.'),
  'number?': type('string').describe("Khelocard card's masked number."),
  'riskMetadata?': RiskMetadataSchema,
  'status?': type("'active' | 'deactivated'").describe('The payment instrument status.'),
  'updatedTime?': ServerTimestampSchema.describe('The payment instrument updated time.'),
})

export type KhelocardCard = typeof KhelocardCardSchema.infer

export const KonnektiveSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        loginId: type('string').describe('Konnektive API login ID.'),
        password: type('string').describe('Konnektive API password.'),
      }).describe('Credentials object.'),
      settings: type({
        campaignId: type('string').describe(
          'Konnektive campaign ID for which the order is being placed.',
        ),
        productId: type('string').describe(
          'Konnektive campaign product ID for which the order is being placed.',
        ),
      }).describe('Settings object.'),
    }),
  )
  .describe('Konnektive config.')

export type Konnektive = typeof KonnektiveSchema.infer

export const KycDocumentSchema = type(CommonKycDocumentSchema).and(
  type({
    'customerId?': ResourceIdSchema.describe("The сustomer's ID."),
    'matchLevel?': type('number.integer >= 1 & number.integer <= 2').describe(
      'The level of strictness for the document matches.',
    ),
    'notes?': type('string | null').describe('Reviewer notes.'),
    'reason?': type('string').describe('Reason for uploading.'),
    'reviewTime?': type(ServerTimestampSchema)
      .or('null')
      .describe('Date and time of manual review.'),
    'reviewerId?': type(ResourceIdSchema).or('null').describe("Reviewer's user ID."),
    'reviewerName?': type('string | null').describe("Reviewer's first and last name."),
  }),
)

export type KycDocument = typeof KycDocumentSchema.infer

export const ProofOfIdentitySchema = type(KycDocumentSchema).and(
  type({
    '_links?': type(
      type(type(type(SelfLinkSchema).or(FileLinkSchema)).or(CustomerLinkSchema)).array(),
    )
      .and(type('unknown[] >= 3'))
      .describe('The links related to resource.'),
    'documentMatches?': type({
      'data?': IdentityMatchesSchema,
      'score?': type('number').describe(
        'The calculated score that represents the % of confidence that this ID represents the given customer.',
      ),
    }),
    'parsedData?': type({
      'data?': IdentityMatchesSchema,
      'score?': type('number').describe(
        'The calculated score that represents the % of confidence that this ID represents the given customer.',
      ),
    }),
  }),
)

export type ProofOfIdentity = typeof ProofOfIdentitySchema.infer

export const ProofOfAddressSchema = type(KycDocumentSchema).and(
  type({
    '_links?': type(
      type(type(type(SelfLinkSchema).or(FileLinkSchema)).or(CustomerLinkSchema)).array(),
    )
      .and(type('unknown[] >= 3'))
      .describe('The links related to resource.'),
    'documentMatches?': type({
      'data?': AddressMatchesSchema,
      'score?': type('number').describe(
        'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
      ),
    }),
    'parsedData?': type({
      'data?': AddressMatchesSchema,
      'score?': type('number').describe(
        'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
      ),
    }),
  }),
)

export type ProofOfAddress = typeof ProofOfAddressSchema.infer

export const ProofOfFundsSchema = KycDocumentSchema

export type ProofOfFunds = typeof ProofOfFundsSchema.infer

export const ProofOfPurchaseSchema = KycDocumentSchema

export type ProofOfPurchase = typeof ProofOfPurchaseSchema.infer

export const KycDocument2Schema = type(
  type(
    type(type(ProofOfIdentitySchema).and({ documentType: "'identity-proof'" })).or(
      type(ProofOfAddressSchema).and({ documentType: "'address-proof'" }),
    ),
  ).or(type(ProofOfFundsSchema).and({ documentType: "'funds-proof'" })),
).or(type(ProofOfPurchaseSchema).and({ documentType: "'purchase-proof'" }))

export type KycDocument2 = typeof KycDocument2Schema.infer

export const KycDocumentLinkSchema = LinkSchema

export type KycDocumentLink = typeof KycDocumentLinkSchema.infer

export const KycDocumentsLinkSchema = LinkSchema

export type KycDocumentsLink = typeof KycDocumentsLinkSchema.infer

export const KycGathererLinkSchema = LinkSchema

export type KycGathererLink = typeof KycGathererLinkSchema.infer

export const KycRequestSchema = type(CommonKycRequestSchema).and(
  type({
    '_links?': type(
      type(type(type(SelfLinkSchema).or(KycDocumentsLinkSchema)).or(KycGathererLinkSchema)).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The links related to resource.'),
    customerId: ResourceIdSchema.describe("The сustomer's ID."),
    'matchLevel?': type('number.integer >= 1 & number.integer <= 2').describe(
      'The level of strictness for the document matches.',
    ),
    'reason?': type('string').describe('Reason for uploading.'),
  }),
)

export type KycRequest = typeof KycRequestSchema.infer

export const LPGSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'payoutPassword?': type('string').describe('LPG payout account password.'),
        'payoutUsername?': type('string').describe('LPG payout account username.'),
        publicKey: type('string').describe('LPG public API key.'),
        secureKey: type('string').describe('LPG secure API key.'),
      }).describe('LPG credentials object.'),
    }),
  )
  .describe('LPG config.')

export type LPG = typeof LPGSchema.infer

export const MiFinitySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountHolderId: 'string',
        apiKey: 'string',
        mifinityAccountNumber: 'string',
      }).describe('MiFinity credentials object.'),
    }),
  )
  .describe('MiFinity config.')

export type MiFinity = typeof MiFinitySchema.infer

export const MonerisSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiToken: type('string').describe('Moneris Gateway api token.'),
        storeId: type('string').describe('Moneris Gateway store ID.'),
      }),
    }),
  )
  .describe('Moneris Gateway config.')

export type Moneris = typeof MonerisSchema.infer

export const MtaPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountId: type('string').describe('MTA Pay Gateway account ID.'),
        md5key: type('string').describe('MTA Pay Gateway md5key.'),
        partyId: type('string').describe('MTA Pay Gateway party ID.'),
      }),
      settings: type({
        goods: type('string').describe('MTA Pay Gateway goods.'),
        mobilePay: type('string').describe('MTA Pay Gateway mobile pay param.'),
      }).describe('MTA Pay settings object.'),
    }),
  )
  .describe('MTA Pay Gateway config.')

export type MtaPay = typeof MtaPaySchema.infer

export const MuchBetterSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('MuchBetter api key.'),
        merchantAccountId: type('string').describe('MuchBetter merchant account ID.'),
      }).describe('MuchBetter credentials object.'),
      'settings?': type({
        'brandName?': type('string').describe('MuchBetter brand name used for reporting and logo.'),
        'hasPhoneNumberRequest?': type('boolean').describe(
          'Request phone number before submitting the request to MuchBetter.',
        ),
      }).describe('MuchBetter settings object.'),
    }),
  )
  .describe('MuchBetter config.')

export type MuchBetter = typeof MuchBetterSchema.infer

export const MyFatoorahSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('MyFatoorah api key.') }).describe(
        'MyFatoorah credentials object.',
      ),
    }),
  )
  .describe('MyFatoorah config.')

export type MyFatoorah = typeof MyFatoorahSchema.infer

export const NGenius3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'NGenius 3DS Servers.',
)

export type NGenius3dsServers = typeof NGenius3dsServersSchema.infer

export const NGeniusSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('NGenius API key.'),
        outletId: type('string').describe('NGenius outlet ID.'),
      }).describe('NGenius credentials object.'),
      'threeDSecureServer?': NGenius3dsServersSchema,
    }),
  )
  .describe('NGenius config.')

export type NGenius = typeof NGeniusSchema.infer

export const NGenius3dsServerSchema = NGenius3dsServersSchema.describe('NGenius Integrated.')

export type NGenius3dsServer = typeof NGenius3dsServerSchema.infer

export const NMI3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'NMI 3DS Servers.',
)

export type NMI3dsServers = typeof NMI3dsServersSchema.infer

export const NMISchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('NMI Gateway store ID.'),
        username: type('string').describe('NMI Gateway api token.'),
      }),
      'settings?': type({
        'disableStoredCredentials?': type('boolean').describe(
          'Disable NMI Stored Credentials (CIT/MIT).',
        ),
      }),
      'threeDSecureServer?': NMI3dsServersSchema,
    }),
  )
  .describe('NMI Gateway config.')

export type NMI = typeof NMISchema.infer

export const NeosurfSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('Neosurf merchant ID.'),
        secretKey: type('string').describe('Neosurf API secret key.'),
      }).describe('Neosurf credentials object.'),
    }),
  )
  .describe('Neosurf config.')

export type Neosurf = typeof NeosurfSchema.infer

export const NetbankingSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        midcode: type('string').describe('Netbanking MID code.'),
        midsecret: type('string').describe('Netbanking MID secret key.'),
      }).describe('Netbanking credentials object.'),
    }),
  )
  .describe('Netbanking config.')

export type Netbanking = typeof NetbankingSchema.infer

export const NetellerSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        paysafePaymentsApiPassword: type('string').describe(
          'Neteller App Paysafe Payments API Password for a private key.',
        ),
        paysafePaymentsApiUsername: type('string').describe(
          'Neteller App Paysafe Payments API Username for a private key.',
        ),
      }).describe('Neteller credentials object.'),
      'settings?': type({
        'populateCustomerEmail?': type('boolean').describe('Populate customer email for payment.'),
      }),
    }),
  )
  .describe('Neteller Gateway config.')

export type Neteller = typeof NetellerSchema.infer

export const NinjaWalletSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('NinjaWallet api key.'),
        passphrase: type('string').describe('NinjaWallet passphrase.'),
        secret: type('string').describe('NinjaWallet secret.'),
      }).describe('NinjaWallet credentials object.'),
    }),
  )
  .describe('NinjaWallet config.')

export type NinjaWallet = typeof NinjaWalletSchema.infer

export const NuaPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        nuaPayAccountId: type('string').describe('NuaPay account ID.'),
        nuaPayApiKey: type('string').describe('NuaPay api key.'),
        nuaPayCommonName: type('string').describe('NuaPay common name.'),
        nuaPayOriginatorIban: type('string').describe('NuaPay origiantor IBAN.'),
        nuaPayPrivateKey: type('string').describe('NuaPay private key.'),
        nuaPaySerialNumber: type('string').describe('NuaPay serial number.'),
      }).describe('NuaPay credentials object.'),
    }),
  )
  .describe('NuaPay Gateway config.')

export type NuaPay = typeof NuaPaySchema.infer

export const OchaPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiPassword: type('string').describe('OchaPay Gateway api password.'),
        apiUsername: type('string').describe('OchaPay Gateway username.'),
        secretWord: type('string').describe('OchaPay Gateway secret word.'),
      }),
    }),
  )
  .describe('OchaPay Gateway config.')

export type OchaPay = typeof OchaPaySchema.infer

export const OnRampSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ apiKey: 'string' }).describe('OnRamp credentials object.') }))
  .describe('OnRamp config.')

export type OnRamp = typeof OnRampSchema.infer

export const RecentInvoiceEmbedSchema = type({ 'recentInvoice?': InvoiceSchema }).describe(
  'Recent Invoice object.',
)

export type RecentInvoiceEmbed = typeof RecentInvoiceEmbedSchema.infer

export const RecentInvoiceLinkSchema = LinkSchema

export type RecentInvoiceLink = typeof RecentInvoiceLinkSchema.infer

export const SubscriptionMetadataSchema = type({
  '_embedded?': type(
    type(
      type(
        type(
          type(type(RecentInvoiceEmbedSchema).or(InitialInvoiceEmbedSchema)).or(
            CustomerEmbedSchema,
          ),
        ).or(WebsiteEmbedSchema),
      ).or(LeadSourceEmbedSchema),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'Any embedded objects available that are requested by the `expand` querystring parameter.',
    ),
  '_links?': type(
    type(
      type(
        type(
          type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).or(InitialInvoiceLinkSchema)).or(
            RecentInvoiceLinkSchema,
          ),
        ).or(WebsiteLinkSchema),
      ).or(ApprovalUrlLinkSchema),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'createdTime?': ServerTimestampSchema.describe('Order created time.'),
  'customFields?': ResourceCustomFieldsSchema,
  'revision?': type('number.integer').describe(
    'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
  ),
  'riskMetadata?': type(RiskMetadataSchema)
    .or('null')
    .describe(
      'Risk metadata. If null, the value would coalesce to the risk metadata captured when creating the payment token.',
    ),
  'updatedTime?': ServerTimestampSchema.describe('Order updated time.'),
})

export type SubscriptionMetadata = typeof SubscriptionMetadataSchema.infer

export const OneTimeOrderSchema = type(
  type(CommonOneTimeOrderSchema).and(
    type({ 'customerId?': ResourceIdSchema.describe('The customer identifier string.') }),
  ),
).and(SubscriptionMetadataSchema)

export type OneTimeOrder = typeof OneTimeOrderSchema.infer

export const OnlineueberweisenSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Onlineueberweisen API Key.'),
        'nuaPayAccountId?': type('string').describe('NuaPay account ID for reconciliation.'),
        'nuaPayApiKey?': type('string').describe('NuaPay API Key for reconciliation.'),
      }).describe('Onlineueberweisen credentials object.'),
      settings: type({
        'payformCode?': type('string').describe(
          'Onlineueberweisen payform code to use customized Payform template.',
        ),
      }).describe('Onlineueberweisen settings object.'),
    }),
  )
  .describe('Onlineueberweisen config.')

export type Onlineueberweisen = typeof OnlineueberweisenSchema.infer

export const OrderTimelineSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'extraData?': TimelineExtraDataSchema,
  'id?': ResourceIdSchema.describe('The Timeline message identifier string.'),
  'message?': type('string').describe('The message that describes the message details.'),
  'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
  'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
    'Shows who or what triggered the Timeline message.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Timeline message type.'),
})

export type OrderTimeline = typeof OrderTimelineSchema.infer

export const EMerchantPay3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'eMerchantPay 3DS Servers.',
)

export type EMerchantPay3dsServers = typeof EMerchantPay3dsServersSchema.infer

export const VantivLitle3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'VantivLitle 3DS Servers.',
)

export type VantivLitle3dsServers = typeof VantivLitle3dsServersSchema.infer

export const Walpay3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Walpay 3DS Servers.',
)

export type Walpay3dsServers = typeof Walpay3dsServersSchema.infer

export const Worldpay3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Worldpay 3DS Servers.',
)

export type Worldpay3dsServers = typeof Worldpay3dsServersSchema.infer

export const OtherSchema = type(
  type(
    type(
      type(
        type(
          type(type(A1Gateway3dsServersSchema).and(EMerchantPay3dsServersSchema)).and(
            GET3dsServersSchema,
          ),
        ).and(NMI3dsServersSchema),
      ).and(Payvision3dsServersSchema),
    ).and(VantivLitle3dsServersSchema),
  ).and(Walpay3dsServersSchema),
)
  .and(Worldpay3dsServersSchema)
  .describe('Other.')

export type Other = typeof OtherSchema.infer

export const Paay3dsServerSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(A1Gateway3dsServersSchema).and(EMerchantPay3dsServersSchema)).and(
              GET3dsServersSchema,
            ),
          ).and(NMI3dsServersSchema),
        ).and(Payvision3dsServersSchema),
      ).and(VantivLitle3dsServersSchema),
    ).and(Walpay3dsServersSchema),
  ).and(Worldpay3dsServersSchema),
)
  .and(
    type({
      apiKey: type('string').describe('Paay ApiKey.'),
      mpiUrl: type('string').describe('Paay 3DS Server url.'),
      sandboxMpiUrl: type('string').describe('Paay sandbox 3DS Server url.'),
      secret: type('string').describe('Paay secret.'),
    }),
  )
  .describe('Paay.')

export type Paay3dsServer = typeof Paay3dsServerSchema.infer

export const PagsmileSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        appId: type('string').describe('Pagsmile app ID.'),
        merchantId: type('string').describe('Pagsmile merchant ID.'),
        secretKey: type('string').describe('Pagsmile secret key.'),
      }),
    }),
  )
  .describe('Pagsmile Gateway config.')

export type Pagsmile = typeof PagsmileSchema.infer

export const Panamerican3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Panamerican 3DS Servers.',
)

export type Panamerican3dsServers = typeof Panamerican3dsServersSchema.infer

export const PanamericanSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        key: type('string').describe("Panamerican's key."),
        password: type('string').describe("Panamerican's Password."),
      }).describe('Panamerican credentials object.'),
      settings: type({
        'convertToAscii?': type('boolean').describe('Will convert all chars to ascii.'),
        extraStep: type('boolean').describe('Show extra step for user to enter their ID number.'),
      }).describe('Panamerican settings object.'),
      'threeDSecureServer?': Panamerican3dsServersSchema,
    }),
  )
  .describe('Panamerican config.')

export type Panamerican = typeof PanamericanSchema.infer

export const Panamerican3dsServerSchema =
  Panamerican3dsServersSchema.describe('Panamerican Integrated.')

export type Panamerican3dsServer = typeof Panamerican3dsServerSchema.infer

export const PandaGatewaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiCode: type('string').describe('Panda Gateway api code.'),
        merchantCode: type('string').describe('Panda Gateway merchant code.'),
        signKey: type('string').describe('Panda Gateway sign key.'),
      }),
    }),
  )
  .describe('Panda Gateway config.')

export type PandaGateway = typeof PandaGatewaySchema.infer

export const ParamountEftSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchant_id: type('string').describe('Merchant account ID.'),
        merchant_pass: type('string').describe('Merchant account password.'),
        payee: type('string').describe('Merchant name/descriptor.'),
      }).describe('Paramount credentials object.'),
    }),
  )
  .describe('Paramount config.')

export type ParamountEft = typeof ParamountEftSchema.infer

export const ParamountInteracSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        encryptionKey: type('string').describe('ParamountInterac encryption key.'),
        merchantId: type('string').describe('ParamountInterac merchant ID.'),
        password: type('string').describe('ParamountInterac password for query.'),
      }).describe('ParamountInterac credentials object.'),
      'settings?': type({
        sandbox: type('boolean').describe('True if gateway account is in sandbox mode.'),
      }),
    }),
  )
  .describe('ParamountInterac config.')

export type ParamountInterac = typeof ParamountInteracSchema.infer

export const Pay4FunSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('Pay4Fun merchant ID.'),
        merchantKey: type('string').describe('Pay4Fun merchant key.'),
        merchantSecret: type('string').describe('Pay4Fun merchant secret.'),
      }).describe('Pay4Fun credentials object.'),
    }),
  )
  .describe('Pay4Fun config.')

export type Pay4Fun = typeof Pay4FunSchema.infer

export const PayCashSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        emisor: type('string').describe('Identify of the company.'),
        token: type('string').describe('Token.'),
      }).describe('PayCash credentials object.'),
    }),
  )
  .describe('PayCash config.')

export type PayCash = typeof PayCashSchema.infer

export const PayClubSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountNumber: 'string',
        'merchantId?': 'string',
        signKey: 'string',
        apiKey: 'unknown',
      }).describe('PayClub credentials object.'),
      'settings?': type({ 'use3DSChannel?': type('boolean').describe('Use 3DS channel.') }),
    }),
  )
  .describe('PayClub config.')

export type PayClub = typeof PayClubSchema.infer

export const PayPalSchema = type(GatewayAccountSchema)
  .and(
    type({
      settings: type({
        'enableGuestCheckout?': type('boolean').describe(
          'Allow users without PayPal accounts to pay using credit or debit cards.',
        ),
        redirectUrl: type('string.url').describe(
          'The URL where the user will be redirected after authorizing the account on PayPal.',
        ),
      }).describe('PayPal settings object.'),
    }),
  )
  .describe('PayPal Gateway config.')

export type PayPal = typeof PayPalSchema.infer

export const PayPalAccountSchema = type(CommonPayPalAccountSchema).and(
  type({
    '_embedded?': type(type(type(AuthTransactionEmbedSchema).or(CustomerEmbedSchema)).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      ),
    '_links?': type(
      type(
        type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).or(AuthTransactionLinkSchema)).or(
          ApprovalUrlLinkSchema,
        ),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe('The links related to resource.'),
  }),
)

export type PayPalAccount = typeof PayPalAccountSchema.infer

export const PayTabsSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ clientKey: 'string', profileId: 'string', serverKey: 'string' }).describe(
        'PayTabs credentials object.',
      ),
    }),
  )
  .describe('PayTabs config.')

export type PayTabs = typeof PayTabsSchema.infer

export const PayULatamSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountId: type('string').describe('PayULatam account id.'),
        apiKey: type('string').describe('PayULatam API key.'),
        apiLogin: type('string').describe('PayULatam API login.'),
        merchantId: type('string').describe('PayULatam merchant id.'),
      }).describe('PayULatam credentials object.'),
    }),
  )
  .describe('PayULatam config.')

export type PayULatam = typeof PayULatamSchema.infer

export const PayeezySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('API Key.'),
        apiSecret: type('string').describe('API Secret.'),
        merchantId: type('string').describe('Payeezy Merchant ID.'),
        merchantToken: type('string').describe('Merchant Token.'),
      }),
    }),
  )
  .describe('Payeezy Gateway config.')

export type Payeezy = typeof PayeezySchema.infer

export const PayflowSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe(
          'The password you defined while registering for the account.',
        ),
        user: type('string').describe(
          'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
        ),
        vendor: type('string').describe(
          'Your merchant login ID created when you registered for the account.',
        ),
      }).describe('Payflow credentials object.'),
    }),
  )
  .describe('Payflow config.')

export type Payflow = typeof PayflowSchema.infer

export const PaymenTechnologiesSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe(
          'PaymenTechnologies API key required for query operations.',
        ),
        authenticateId: type('string').describe('PaymenTechnologies Gateway authenticate ID.'),
        authenticatePw: type('string').describe(
          'PaymenTechnologies Gateway authenticate password.',
        ),
        publicKey: type('string').describe('PaymenTechnologies Gateway API public key.'),
        secretKey: type('string').describe('PaymenTechnologies Gateway API secret key.'),
      }),
      'settings?': type({ 'use3DSEndpoint?': type('boolean').describe('Use 3DS endpoint.') }),
    }),
  )
  .describe('PaymenTechnologies Gateway config.')

export type PaymenTechnologies = typeof PaymenTechnologiesSchema.infer

export const PaymentAsiaSchema = type(GatewayAccountSchema)
  .and(
    type({ credentials: type({ apiKey: 'string' }).describe('PaymentAsia credentials object.') }),
  )
  .describe('PaymentAsia config.')

export type PaymentAsia = typeof PaymentAsiaSchema.infer

export const PaymentCardCreatePlainSchema = type({
  billingAddress: ContactObjectSchema.describe('The billing address.'),
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("The Customer's ID."),
  'cvv?': type('string').describe("Card's cvv (card verification value)."),
  expMonth: type('number.integer').describe("Card's expiration month."),
  expYear: type('number.integer').describe("Card's expiration year."),
  method: type("'payment-card'").describe('The method of payment instrument.'),
  pan: type('string').describe('The card PAN (Primary Account Number).'),
  'riskMetadata?': RiskMetadataSchema,
})

export type PaymentCardCreatePlain = typeof PaymentCardCreatePlainSchema.infer

export const PaymentCardCreateTokenSchema = type({
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("The Customer's ID."),
  token: type('string').describe('PaymentCardToken ID.'),
})

export type PaymentCardCreateToken = typeof PaymentCardCreateTokenSchema.infer

export const PaymentCardDigitalWalletFeatureSchema = type({
  'name?': type("'Google Pay' | 'Apple Pay'").describe('The feature name.'),
})

export type PaymentCardDigitalWalletFeature = typeof PaymentCardDigitalWalletFeatureSchema.infer

export const PaymentCardUpdatePlainSchema = type({
  'billingAddress?': ContactObjectSchema.describe('The billing address.'),
  'customFields?': ResourceCustomFieldsSchema,
  'cvv?': type('string').describe("Card's cvv (card verification value)."),
  'expMonth?': type('number.integer').describe("Card's expiration month."),
  'expYear?': type('number.integer').describe("Card's expiration year."),
  'stickyGatewayAccountId?': ResourceIdSchema.describe('Sticky gateway account ID.'),
})

export type PaymentCardUpdatePlain = typeof PaymentCardUpdatePlainSchema.infer

export const PaymentInstrument2Schema = type(
  type(type(type(PaymentCardSchema).or(BankAccountSchema)).or(PayPalAccountSchema)).or(
    KhelocardCardSchema,
  ),
).or(AlternativePaymentInstrument2Schema)

export type PaymentInstrument2 = typeof PaymentInstrument2Schema.infer

export const PaymentInstrumentCreateTokenSchema = type({
  'customFields?': ResourceCustomFieldsSchema,
  customerId: ResourceIdSchema.describe("The customer's ID."),
  token: type('string').describe('Payment token ID.'),
})

export type PaymentInstrumentCreateToken = typeof PaymentInstrumentCreateTokenSchema.infer

export const PaymentInstrumentUpdateTokenSchema = type({
  'billingAddress?': ContactObjectSchema.describe(
    'The billing address (if supplied – overrides billing address from token).',
  ),
  'customFields?': ResourceCustomFieldsSchema,
  'token?': type('string').describe('Payment token ID.'),
})

export type PaymentInstrumentUpdateToken = typeof PaymentInstrumentUpdateTokenSchema.infer

export const PaymentsOSSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ appId: 'string', privateKey: 'string' }) }))
  .describe('PaymentsOS config.')

export type PaymentsOS = typeof PaymentsOSSchema.infer

export const PaymeroSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('Paymero API key.') }).describe(
        'Paymero credentials object.',
      ),
      'settings?': type({
        'amountExceeded?': type('boolean').describe(
          'Decline transactions when the amount received exceeds the amount requested.',
        ),
        'mainCurrency?': type("'TRX' | 'ETH'").describe(
          'This will be the blockchain on which currency runs.',
        ),
        'targetCurrency?': type('string')
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
          .describe(
            'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
          ),
      }).describe('Paymero settings object.'),
    }),
  )
  .describe('Paymero config.')

export type Paymero = typeof PaymeroSchema.infer

export const PayoutRequestSchema = CommonTransactionRequestSchema

export type PayoutRequest = typeof PayoutRequestSchema.infer

export const PayrSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'apiSecurityToken?': type('string').describe(
          'Hash of the password for the Alliance API (transaction reporting).',
        ),
        'apiUserId?': type('string').describe(
          'Username for the Alliance API (transaction reporting).',
        ),
        clientId: type('string').describe('Payr Gateway client ID.'),
        secretWord: type('string').describe('Payr Gateway secret word.'),
      }),
    }),
  )
  .describe('Payr Gateway config.')

export type Payr = typeof PayrSchema.infer

export const Paysafe3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Paysafe 3DS Servers.',
)

export type Paysafe3dsServers = typeof Paysafe3dsServersSchema.infer

export const PaysafeSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountNum: type('string').describe('Paysafe Gateway account number.'),
        storeId: type('string').describe('Paysafe Gateway store ID.'),
        storePwd: type('string').describe('Paysafe Gateway store password.'),
      }),
      'threeDSecureServer?': Paysafe3dsServersSchema,
    }),
  )
  .describe('Paysafe Gateway config.')

export type Paysafe = typeof PaysafeSchema.infer

export const Paysafe3dsServerSchema = Paysafe3dsServersSchema.describe('Paysafe Integrated.')

export type Paysafe3dsServer = typeof Paysafe3dsServerSchema.infer

export const PaysafecashSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ apiKey: type('string').describe('Paysafecash API key.') }) }))
  .describe('Paysafecash Gateway config.')

export type Paysafecash = typeof PaysafecashSchema.infer

export const PayvisionSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        memberGuid: type('string').describe('Payvision Gateway member guid.'),
        memberId: type('string').describe('Payvision Gateway member id.'),
      }),
      'settings?': type({
        'avs?': type('boolean').describe('Payvision Gateway avs.'),
        'delay?': type('number.integer').describe('Payvision Gateway delay.'),
        merchantAccountType: type('number.integer').describe('Payvision merchant account type.'),
      }).describe('Payvision settings object.'),
      'threeDSecureServer?': Payvision3dsServersSchema,
    }),
  )
  .describe('Payvision Gateway config.')

export type Payvision = typeof PayvisionSchema.infer

export const Payvision3dsServerSchema = Payvision3dsServersSchema.describe('Payvision Integrated.')

export type Payvision3dsServer = typeof Payvision3dsServerSchema.infer

export const Piastrix3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Piastrix 3DS Servers.',
)

export type Piastrix3dsServers = typeof Piastrix3dsServersSchema.infer

export const PiastrixSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        secretKey: type('string').describe('Secret Key.'),
        shopId: type('string').describe('Shop ID.'),
      }).describe('Piastrix credentials object.'),
      'settings?': type({
        'tolerancePercentage?': type('number.integer >= 0 & number.integer <= 5').describe(
          'Tolerance percentage for settled amount.',
        ),
      }).describe('Piastrix settings object.'),
      'threeDSecureServer?': Piastrix3dsServersSchema,
    }),
  )
  .describe('Piastrix config.')

export type Piastrix = typeof PiastrixSchema.infer

export const Piastrix3dsServerSchema = Piastrix3dsServersSchema.describe('Piastrix Integrated.')

export type Piastrix3dsServer = typeof Piastrix3dsServerSchema.infer

export const PlugnpaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'publisher-name': type('string').describe('Plugnpay Gateway member id.'),
        'publisher-password': type('string').describe('Plugnpay Gateway avs.'),
      }),
    }),
  )
  .describe('Plugnpay Gateway config.')

export type Plugnpay = typeof PlugnpaySchema.infer

export const PostFinanceSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        keyPassphrase: 'string',
        merchantId: 'string',
        privateKey: 'string',
        pspId: 'string',
        publicKey: 'string',
        sftpKeyPassphrase: 'string',
        sftpPrivateKey: 'string',
        sftpUsername: 'string',
      }).describe('PostFinance credentials object.'),
    }),
  )
  .describe('PostFinance config.')

export type PostFinance = typeof PostFinanceSchema.infer

export const PriceBasedShippingRateSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  currency: CurrencyCodeSchema,
  'maxOrderSubtotal?': type('number').describe(
    'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
  ),
  'minOrderSubtotal?': type('number').describe(
    'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The shipping rate name.'),
  price: type('number').describe('The shipping price - 0 is a valid value (for free).'),
})

export type PriceBasedShippingRate = typeof PriceBasedShippingRateSchema.infer

export const ProsaSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accessToken: type('string').describe('Access token.'),
        entityId: type('string').describe('Entity ID.'),
      }).describe('Prosa credentials object.'),
    }),
  )
  .describe('Prosa config.')

export type Prosa = typeof ProsaSchema.infer

export const RPNSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        key: type('string').describe('RPN Key.'),
        mid: type('string').describe('RPN MID.'),
      }),
    }),
  )
  .describe('RPN Gateway config.')

export type RPN = typeof RPNSchema.infer

export const RapydSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ accessKey: 'string', secretKey: 'string' }).describe(
        'Rapyd credentials object.',
      ),
    }),
  )
  .describe('Rapyd config.')

export type Rapyd = typeof RapydSchema.infer

export const ReadyToPayAchMethodSchema = type({
  'feature?': type(AchPlaidFeatureSchema)
    .or('null')
    .describe(
      "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    ),
  'filters?': type('string[]').describe(
    'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
  ),
  method: type("'ach'").describe('The payment method.'),
})

export type ReadyToPayAchMethod = typeof ReadyToPayAchMethodSchema.infer

export const ReadyToPayGenericMethodSchema = type({
  'filters?': type('string[]').describe(
    'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
  ),
  method: AlternativePaymentMethodsSchema.describe('The payment method.'),
})

export type ReadyToPayGenericMethod = typeof ReadyToPayGenericMethodSchema.infer

export const ReadyToPayPaymentCardMethodSchema = type({
  'brands?': type(type(PaymentCardBrandSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The list of supported brands.'),
  'feature?': type(PaymentCardDigitalWalletFeatureSchema)
    .or('null')
    .describe(
      "The specific feature (eg. digital wallet or a processor) of this method. If method doesn't have any features – will be null.\n",
    ),
  'filters?': type('string[]').describe(
    'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
  ),
  method: type("'payment-card'").describe('The payment method.'),
})

export type ReadyToPayPaymentCardMethod = typeof ReadyToPayPaymentCardMethodSchema.infer

export const ReadyToPayMethodsSchema = type(
  type(type(ReadyToPayPaymentCardMethodSchema).or(ReadyToPayAchMethodSchema)).or(
    ReadyToPayGenericMethodSchema,
  ),
).array()

export type ReadyToPayMethods = typeof ReadyToPayMethodsSchema.infer

export const RealexSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        account: type('string').describe('Realex Gateway account.'),
        merchantId: type('string').describe('Realex Gateway merchant id.'),
        rebatePassword: type('string').describe('Realex Gateway rebate password.'),
        secretKey: type('string').describe('Realex Gateway secret key.'),
      }),
    }),
  )
  .describe('Realex Gateway config.')

export type Realex = typeof RealexSchema.infer

export const RealtimeSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        clientId: type('string').describe('Realtime Gateway client ID.'),
        secretWord: type('string').describe('Realtime Gateway secret word.'),
      }),
    }),
  )
  .describe('Realtime Gateway config.')

export type Realtime = typeof RealtimeSchema.infer

export const RedsysSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantCode: type('string').describe('Redsys Gateway merchant code.'),
        secretCode: type('string').describe('Redsys Gateway secret code.'),
      }),
    }),
  )
  .describe('Redsys Gateway config.')

export type Redsys = typeof RedsysSchema.infer

export const ResetPasswordTokenSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'credentialId?': type('string').describe("Token's credential ID."),
  'expiredTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Password expired time.'),
  'token?': type('string').describe("The token's identifier string."),
  username: type('string').describe("The token's username."),
  password: 'unknown',
})

export type ResetPasswordToken = typeof ResetPasswordTokenSchema.infer

export const RotessaSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('Rotessa api key.') }).describe(
        'Rotessa credentials object.',
      ),
      settings: type({
        delay: type('number.integer').describe(
          'Rotessa Gateway time delay for them to process transaction.',
        ),
      }).describe('Rotessa settings object.'),
    }),
  )
  .describe('Rotessa config.')

export type Rotessa = typeof RotessaSchema.infer

export const SMSVoucherSchema = type(GatewayAccountSchema)
  .and(type({ credentials: type({ AppId: type('string').describe('SMSVoucher AppId.') }) }))
  .describe('SMSVoucher Gateway config.')

export type SMSVoucher = typeof SMSVoucherSchema.infer

export const SagepaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        M_ID: type('string').describe('Sagepay Gateway merchant ID.'),
        M_KEY: type('string').describe('Sagepay Gateway merchant key.'),
      }),
    }),
  )
  .describe('Sagepay Gateway config.')

export type Sagepay = typeof SagepaySchema.infer

export const SaltarPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('SaltarPay API key.'),
        secretKey: type('string').describe('SaltarPay secret key.'),
      }).describe('SaltarPay credentials object.'),
    }),
  )
  .describe('SaltarPay config.')

export type SaltarPay = typeof SaltarPaySchema.infer

export const SeamlessChexSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        publicKey: type('string').describe('SeamlessChex publishable key.'),
        secretKey: type('string').describe('SeamlessChex secret key.'),
      }).describe('SeamlessChex credentials object.'),
    }),
  )
  .describe('SeamlessChex config.')

export type SeamlessChex = typeof SeamlessChexSchema.infer

export const SubscriptionSchema = type({
  'orderType?': type("'subscription-order' | 'one-time-order'").describe(
    'Specifies the type of order, a subscription or a one-time purchase.\n',
  ),
})

export type Subscription = typeof SubscriptionSchema.infer

export const SearchSchema = type({
  'customers?': type(CustomerSchema).array().describe('List of returned customers.'),
  'invoices?': type(InvoiceSchema).array().describe('List of returned invoices.'),
  'orders?': type(SubscriptionSchema).array().describe('List of returned orders.'),
  'searched?': type('string[]').describe(
    'Names of searched resources, even if they returned nothing.',
  ),
  'transactions?': type(TransactionSchema).array().describe('List of returned transactions.'),
})

export type Search = typeof SearchSchema.infer

export const SecureTrading3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'SecureTrading 3DS Servers.',
)

export type SecureTrading3dsServers = typeof SecureTrading3dsServersSchema.infer

export const SecureTradingSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('SecureTrading web service password.'),
        username: type('string').describe('SecureTrading web service username.'),
        websiteId: type('string').describe('Website ID.'),
      }).describe('SecureTrading credentials object.'),
      'threeDSecureServer?': SecureTrading3dsServersSchema,
    }),
  )
  .describe('SecureTrading config.')

export type SecureTrading = typeof SecureTradingSchema.infer

export const SecureTrading3dsServerSchema = SecureTrading3dsServersSchema.describe(
  'SecureTrading 3DS Server.',
)

export type SecureTrading3dsServer = typeof SecureTrading3dsServerSchema.infer

export const SecurionPay3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'SecurionPay 3DS Servers.',
)

export type SecurionPay3dsServers = typeof SecurionPay3dsServersSchema.infer

export const SecurionPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ secretApiKey: 'string' }).describe('SecurionPay credentials object.'),
      'threeDSecureServer?': SecurionPay3dsServersSchema,
    }),
  )
  .describe('SecurionPay config.')

export type SecurionPay = typeof SecurionPaySchema.infer

export const ShippingZoneSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'countries?': type(
    type('string')
      .and(/^[A-Z]{2}$/)
      .describe('Country ISO Alpha-2 code.'),
  )
    .array()
    .describe(
      'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
    ),
  'createdTime?': ServerTimestampSchema.describe('The shipping zone created time.'),
  'id?': ResourceIdSchema.describe('The shipping zone identifier string.'),
  'isDefault?': type('unknown').describe('Is this Shipping Zone default.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The shipping zone name.'),
  'rates?': type(PriceBasedShippingRateSchema.describe('Price based shipping rate instruction.'))
    .array()
    .describe('Price-based shipping rate instructions.'),
  'updatedTime?': ServerTimestampSchema.describe('The shipping zone updated time.'),
})

export type ShippingZone = typeof ShippingZoneSchema.infer

export const SkrillSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        accountEmail: type('string').describe('Email address of your Skrill merchant account.'),
        'mqiPassword?': type('string').describe('Password used during MQI/API requests.'),
        secretWord: type('string').describe('Secret word used for MD5 signature verifications.'),
      }).describe('Skrill credentials object.'),
    }),
  )
  .describe('Skrill config.')

export type Skrill = typeof SkrillSchema.infer

export const SmartInvoice3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'SmartInvoice 3DS Servers.',
)

export type SmartInvoice3dsServers = typeof SmartInvoice3dsServersSchema.infer

export const SmartInvoiceSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        applicationId: type('string').describe('SmartInvoice application UID.'),
        merchantId: type('string').describe('SmartInvoice merchant account UID.'),
      }).describe('SmartInvoice credentials object.'),
      'threeDSecureServer?': SmartInvoice3dsServersSchema,
    }),
  )
  .describe('SmartInvoice config.')

export type SmartInvoice = typeof SmartInvoiceSchema.infer

export const SmartInvoice3dsServerSchema = SmartInvoice3dsServersSchema.describe(
  'SmartInvoice Integrated.',
)

export type SmartInvoice3dsServer = typeof SmartInvoice3dsServerSchema.infer

export const SofortSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        configKey: type('string').describe('Sofort configuration key.'),
        'nuaPayAccountId?': type('string').describe('NuaPay account ID for reconciliation.'),
        'nuaPayApiKey?': type('string').describe('NuaPay API Key for reconciliation.'),
      }).describe('Sofort credentials object.'),
    }),
  )
  .describe('Sofort config.')

export type Sofort = typeof SofortSchema.infer

export const SparkPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        secretKey: type('string').describe('SparkPay secret key.'),
        shopId: type('string').describe('SparkPay shop ID.'),
      }).describe('SparkPay credentials object.'),
    }),
  )
  .describe('SparkPay config.')

export type SparkPay = typeof SparkPaySchema.infer

export const StaticGatewaySchema = type(GatewayAccountSchema)
  .and(type({}))
  .describe('StaticGateway Gateway config.')

export type StaticGateway = typeof StaticGatewaySchema.infer

export const Stripe3dsServersSchema = type({ 'name?': ThreeDSecureServerNameSchema }).describe(
  'Stripe 3DS Servers.',
)

export type Stripe3dsServers = typeof Stripe3dsServersSchema.infer

export const StripeSchema = type(GatewayAccountSchema)
  .and(
    type({
      settings: type({
        'enforceOffSession?': type('boolean').describe(
          'If `true`, `off_session` param will always be `true` in Stripe requests.',
        ),
        redirectUrl: type('string.url').describe(
          'The URL where the user will be redirected after authorizing the account on Stripe.',
        ),
        'usePaymentIntents?': type('boolean').describe(
          'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
        ),
      }).describe('Stripe settings object.'),
      'threeDSecureServer?': Stripe3dsServersSchema,
    }),
  )
  .describe('Stripe Gateway config.')

export type Stripe = typeof StripeSchema.infer

export const Stripe3dsServerSchema = type(Stripe3dsServersSchema)
  .and(
    type({
      'enforceThreeDSecure?': type('boolean').describe(
        'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
      ),
    }),
  )
  .describe('Stripe Integrated.')

export type Stripe3dsServer = typeof Stripe3dsServerSchema.infer

export const SubscriptionCancellationSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'appliedInvoiceId?': ResourceIdSchema.describe(
    'The identifier of the invoice where the cancellation fees or credits are applied.',
  ),
  'canceledBy?': type("'merchant' | 'customer'").describe('Who did the cancellation.'),
  'canceledTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
  ),
  churnTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the subscription will be deactivated.'),
  'createdTime?': ServerTimestampSchema.describe(
    'The time of resource creation (when it is posted).',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Cancel reason description in free form.'),
  'id?': ResourceIdSchema.describe('Cancellation identifier.'),
  'lineItemSubtotal?': type('number').describe(
    "Subtotal of the line items which will be added after the subscription's cancellation.",
  ),
  'lineItems?': UpcomingInvoiceItemCollectionSchema.describe(
    'Items to be added to the new invoice. Proration item is generated and added automatically.',
  ),
  'prorated?': type('boolean').describe(
    "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
  ),
  'proratedInvoiceId?': ResourceIdSchema.describe(
    'Identifier of the invoice on which the cancellation proration is calculated.',
  ),
  'reason?': type(
    "'did-not-use' | 'did-not-want' | 'missing-features' | 'bugs-or-problems' | 'do-not-remember' | 'risk-warning' | 'contract-expired' | 'too-expensive' | 'other' | 'billing-failure'",
  ).describe('Cancellation reason.'),
  'status?': type("'draft' | 'confirmed' | 'completed' | 'revoked'").describe(
    '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
  ),
  subscriptionId: ResourceIdSchema.describe('Identifier of the canceled subscription order.'),
})

export type SubscriptionCancellation = typeof SubscriptionCancellationSchema.infer

export const SubscriptionCancellationStateSchema = type({
  'cancelCategory?': type(
    "'billing-failure' | 'did-not-use' | 'did-not-want' | 'missing-features' | 'bugs-or-problems' | 'do-not-remember' | 'risk-warning' | 'contract-expired' | 'too-expensive' | 'never-started' | 'switched-plan' | 'other'",
  ).describe('Cancel category.'),
  'cancelDescription?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Cancel reason description in free form.'),
  'canceledBy?': type("'merchant' | 'customer' | 'rebilly'").describe('Canceled by.'),
  'canceledTime?': ServerTimestampSchema.describe('Subscription order canceled time.'),
})

export type SubscriptionCancellationState = typeof SubscriptionCancellationStateSchema.infer

export const SubscriptionChangeSchema = type({
  'effectiveTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
  ),
  items: type(
    type(
      type({
        plan: FlexiblePlanSchema,
        quantity: type('number.integer').describe(
          'Number of units of the product on the given plan.',
        ),
      }).describe(
        'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
      ),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'keepTrial?': type('boolean').describe(
    "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
  ),
  'preview?': type('boolean').describe(
    'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
  ),
  prorated: type('boolean').describe(
    'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
  ),
  renewalPolicy: type("'reset' | 'retain'").describe(
    'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
  ),
})

export type SubscriptionChange = typeof SubscriptionChangeSchema.infer

export const SubscriptionInvoiceSchema = type({
  'transactionId?': ResourceIdSchema.describe(
    'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
  ),
})

export type SubscriptionInvoice = typeof SubscriptionInvoiceSchema.infer

export const SubscriptionOrderSchema = type(
  type(
    type(CommonSubscriptionOrderSchema).and(
      type({
        'customerId?': ResourceIdSchema.describe('The customer identifier string.'),
        'renewalReminderNumber?': type('number.integer').describe(
          'Number of renewal reminder events triggered.',
        ),
        'renewalReminderTime?': type(ServerTimestampSchema)
          .or('null')
          .describe('Time renewal reminder event will be triggered.'),
        'trialReminderNumber?': type('number.integer').describe(
          'Number of renewal reminder events triggered.',
        ),
        'trialReminderTime?': type(ServerTimestampSchema)
          .or('null')
          .describe('Time renewal reminder event will be triggered.'),
      }),
    ),
  ).and(SubscriptionCancellationStateSchema),
).and(SubscriptionMetadataSchema)

export type SubscriptionOrder = typeof SubscriptionOrderSchema.infer

export const SubscriptionReactivationSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'cancellationId?': ResourceIdSchema.describe('Identifier of the related cancellation.'),
  'createdTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of resource creation (when it is posted).'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Reactivation reason description in free form.'),
  'effectiveTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
  ),
  'id?': ResourceIdSchema.describe('Reactivation identifier.'),
  'renewalTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
  ),
  subscriptionId: ResourceIdSchema.describe('Identifier of the reactivated subscription.'),
})

export type SubscriptionReactivation = typeof SubscriptionReactivationSchema.infer

export const TWINTSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        cashRegisterId: type('string').describe('Cash register ID.'),
        keyPassphrase: type('string').describe("TWINT key's passphrase."),
        privateKey: type('string').describe('TWINT private key.'),
        publicKey: type('string').describe('TWINT public key.'),
        storeUuid: type('string').describe('TWINT store UUID.'),
      }).describe('TWINT credentials object.'),
      settings: type({
        cashRegisterType: type('string').describe('TWINT cash register type.'),
      }).describe('TWINT settings object.'),
    }),
  )
  .describe('TWINT config.')

export type TWINT = typeof TWINTSchema.infer

export const TestProcessor3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'TestProcessor3dsServers 3DS Servers.',
)

export type TestProcessor3dsServers = typeof TestProcessor3dsServersSchema.infer

export const TestProcessorSchema = type(GatewayAccountSchema)
  .and(type({ 'threeDSecureServer?': TestProcessor3dsServersSchema }))
  .describe('TestProcessor Gateway config.')

export type TestProcessor = typeof TestProcessorSchema.infer

export const TestProcessor3dsServerSchema = TestProcessor3dsServersSchema.describe(
  'TestProcessor Integrated.',
)

export type TestProcessor3dsServer = typeof TestProcessor3dsServerSchema.infer

export const ThreeDSecureSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  amount: type('number').describe('Transaction amount.'),
  'cavv?': type('string').describe(
    'The 3D Secure entry cardholder authentication verification value.',
  ),
  'createdTime?': ServerTimestampSchema.describe('The 3D Secure entry created time.'),
  currency: CurrencyCodeSchema,
  customerId: ResourceIdSchema.describe('Related customer ID.'),
  'eci?': type('number.integer').describe('The 3D Secure entry electronic commerce indicator.'),
  enrolled: type("'Y' | 'N' | 'U'").describe('Is the cardholder enrolled in 3DSecure.'),
  enrollmentEci: type('string').describe('The 3D Secure entry enrollment eci.'),
  gatewayAccountId: ResourceIdSchema.describe('Related gateway account ID.'),
  'id?': ResourceIdSchema.describe('The 3D Secure entry identifier string.'),
  'payerAuthResponseStatus?': type("'Y' | 'N' | 'U' | 'A'").describe(
    'The 3D Secure entry Auth Response Status.',
  ),
  paymentCardId: ResourceIdSchema.describe('Related payment card ID.'),
  'signatureVerification?': type("'Y' | 'N'").describe('If signature was verified.'),
  websiteId: ResourceIdSchema.describe('Related Website ID.'),
  'xid?': type('string').describe('The 3D Secure entry transaction Id.'),
})

export type ThreeDSecure = typeof ThreeDSecureSchema.infer

export const WorldlineAtosFrankfurt3dsServersSchema = type({
  name: ThreeDSecureServerNameSchema,
}).describe('WorldlineAtosFrankfurt 3DS Servers.')

export type WorldlineAtosFrankfurt3dsServers = typeof WorldlineAtosFrankfurt3dsServersSchema.infer

export const ThreeDSecureIO3dsServerSchema = type(
  type(type(WorldlineAtosFrankfurt3dsServersSchema).and(TestProcessor3dsServersSchema)).and(
    EMS3dsServersSchema,
  ),
)
  .and(
    type({
      merchantAcquirerBinMastercard: type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
        .describe('Mastercard Acquirer BIN.'),
      merchantAcquirerBinVisa: type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
        .describe('Visa Acquirer BIN.'),
      merchantCountry: type('string')
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('Merchant Country ISO Alpha-2 Code.'),
      merchantId: type('string')
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe('Merchant Id.'),
      merchantName: type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Merchant Name.'),
      merchantUrl: type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Merchant URL.'),
      'transactionType?': type("'01' | '03' | '10' | '11' | '28'").describe(
        '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
      ),
      'v1?': type('boolean').describe(
        'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
      ),
      'v2?': type('boolean').describe(
        'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
      ),
    }),
  )
  .describe('ThreeDSecureIO3dsServer.')

export type ThreeDSecureIO3dsServer = typeof ThreeDSecureIO3dsServerSchema.infer

export const TimeIso8601ExtendedSchema = type('string')
  .and(
    /^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$/,
  )
  .describe('Extended ISO-8601 format of time.')

export type TimeIso8601Extended = typeof TimeIso8601ExtendedSchema.infer

export const ToditoCashSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ apiKey: type('string').describe('ToditoCash API key.') }).describe(
        'ToditoCash credentials object.',
      ),
    }),
  )
  .describe('ToditoCash config.')

export type ToditoCash = typeof ToditoCashSchema.infer

export const TransactionQuerySchema = type({
  'amount?': type('number').describe("The transaction's amount."),
  'currency?': CurrencyCodeSchema,
  'result?': type("'abandoned' | 'approved' | 'canceled' | 'declined' | 'unknown'").describe(
    'Transaction result.',
  ),
  'status?': type(
    "'completed' | 'conn-error' | 'disputed' | 'never-sent' | 'offsite' | 'partially-refunded' | 'pending' | 'refunded' | 'sending' | 'suspended' | 'timeout' | 'voided' | 'waiting-approval' | 'waiting-capture' | 'waiting-gateway' | 'waiting-refund'",
  ).describe('Transaction status.'),
})

export type TransactionQuery = typeof TransactionQuerySchema.infer

export const TransactionRefundSchema = type({ amount: type('number').describe('Refund amount.') })

export type TransactionRefund = typeof TransactionRefundSchema.infer

export const TransactionRequestSchema = type(
  type(CommonTransactionRequestSchema).and('unknown'),
).and(
  type({
    'type?': type("'3ds-authentication' | 'sale' | 'authorize'").describe(
      'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
    ),
  }),
)

export type TransactionRequest = typeof TransactionRequestSchema.infer

export const TransactionTimelineSchema = type({
  '_links?': type(type(SelfLinkSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The links related to resource.'),
  'extraData?': TimelineExtraDataSchema,
  'id?': ResourceIdSchema.describe('The Timeline message identifier string.'),
  'message?': type('string').describe('The message that describes the message details.'),
  'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
  'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
    'Shows who or what triggered the Timeline message.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Timeline message type.'),
})

export type TransactionTimeline = typeof TransactionTimelineSchema.infer

export const TransactionUpdateSchema = type({
  'amount?': type('number').describe('The transaction amount.'),
  'currency?': CurrencyCodeSchema.describe('The transaction currency.'),
  result: type("'abandoned' | 'approved' | 'canceled' | 'declined'").describe(
    'Transaction result.',
  ),
}).describe(
  'Update a Transaction manually to completed status with given result with optional currency and amount.',
)

export type TransactionUpdate = typeof TransactionUpdateSchema.infer

export const TrustPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ accessToken: 'string', entityId: 'string' }).describe(
        'TrustPay credentials object.',
      ),
    }),
  )
  .describe('TrustPay config.')

export type TrustPay = typeof TrustPaySchema.infer

export const TrustlySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('Trustly password.'),
        privateKey: type('string').describe('Trustly private key.'),
        publicKey: type('string').describe('Trustly public key.'),
        'username?': type('string').describe('Trustly username.'),
        usernmae: 'unknown',
      }).describe('Trustly credentials object.'),
    }),
  )
  .describe('Trustly config.')

export type Trustly = typeof TrustlySchema.infer

export const TrustsPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ gatewayNo: 'string', merchantNo: 'string', signkey: 'string' }).describe(
        'TrustsPay credentials object.',
      ),
    }),
  )
  .describe('TrustsPay config.')

export type TrustsPay = typeof TrustsPaySchema.infer

export const UPayCardSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        key: type('string').describe('merchant key.'),
        receiver_account: type('string').describe('merchant receiver account.'),
        secret: type('string').describe('merchant secret.'),
      }),
      'settings?': type({ tolerancePercentage: AmountAdjustmentToleranceSchema }).describe(
        'UpayCard settings object.',
      ),
    }),
  )
  .describe('UPayCard Gateway config.')

export type UPayCard = typeof UPayCardSchema.infer

export const USAePaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        pin: type('string').describe('USAePay Gateway pin.'),
        sourceKey: type('string').describe('USAePay Gateway source key.'),
      }),
    }),
  )
  .describe('USAePay Gateway config.')

export type USAePay = typeof USAePaySchema.infer

export const VCreditosSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        publicKey: type('string').describe('VCreditos API public key.'),
        secretKey: type('string').describe('VCreditos API secret key.'),
      }).describe('VCreditos credentials object.'),
    }),
  )
  .describe('VCreditos config.')

export type VCreditos = typeof VCreditosSchema.infer

export const VantivLitleSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('VantivLitle Gateway merchant ID.'),
        password: type('string').describe('VantivLitle Gateway password.'),
        username: type('string').describe('VantivLitle Gateway username.'),
      }),
      'threeDSecureServer?': VantivLitle3dsServersSchema,
    }),
  )
  .describe('VantivLitle Gateway config.')

export type VantivLitle = typeof VantivLitleSchema.infer

export const Wallet88Schema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('Wallet88 API password.'),
        username: type('string').describe('Wallet88 API user.'),
      }).describe('Wallet88 credentials object.'),
    }),
  )
  .describe('Wallet88 config.')

export type Wallet88 = typeof Wallet88Schema.infer

export const WalpaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantName: type('string').describe('Walpay Gateway merchant name.'),
        merchantPin: type('string').describe('Walpay Gateway merchant pin.'),
      }),
      'threeDSecureServer?': Walpay3dsServersSchema,
    }),
  )
  .describe('Walpay Gateway config.')

export type Walpay = typeof WalpaySchema.infer

export const Wirecard3dsServersSchema = type({ name: ThreeDSecureServerNameSchema }).describe(
  'Wirecard 3DS Servers.',
)

export type Wirecard3dsServers = typeof Wirecard3dsServersSchema.infer

export const WirecardSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        businessSignature: type('string').describe(
          'Wirecard Gateway merchant business case signature.',
        ),
        delay: type('number.integer').describe('Wirecard Gateway delay.'),
        merchantPassword: type('string').describe('Wirecard Gateway merchant password.'),
        merchantUsername: type('string').describe('Wirecard Gateway merchant username.'),
        'sftpPrivateKey?': type('string').describe('Wirecard sftp private key.'),
        'sftpUsername?': type('string').describe('Wirecard sftp username.'),
      }),
      'threeDSecureServer?': Wirecard3dsServersSchema,
    }),
  )
  .describe('Wirecard Gateway config.')

export type Wirecard = typeof WirecardSchema.infer

export const Wirecard3dsServerSchema = Wirecard3dsServersSchema.describe('Wirecard Integrated.')

export type Wirecard3dsServer = typeof Wirecard3dsServerSchema.infer

export const WorldlineAtosFrankfurtSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        acquiringInstitutionIdentificationCode: type('string').describe(
          'Acquiring Institution Identification Code.',
        ),
        cardAcceptorIdCode: type('string').describe('Card Acceptor ID Code.'),
      }).describe('WorldlineAtosFrankfurt credentials.'),
      settings: type({
        cardAcceptorCountryCode: type('string').describe('Card Acceptor Country Code.'),
        cardAcceptorLocation: type('string').describe('Card Acceptor Location.'),
        cardAcceptorName: type('string').describe('Card Acceptor Name.'),
      }).describe('WorldlineAtosFrankfurt settings.'),
      'threeDSecureServer?': WorldlineAtosFrankfurt3dsServersSchema,
    }),
  )
  .describe('WorldlineAtosFrankfurt Gateway config.')

export type WorldlineAtosFrankfurt = typeof WorldlineAtosFrankfurtSchema.infer

export const WorldpaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantCode: type('string').describe('Worldpay Gateway merchant code.'),
        merchantPassword: type('string').describe('Worldpay Gateway merchant password.'),
        'payoutMerchantCode?': type('string').describe(
          'Optional alternate merchant code for payouts.',
        ),
        'payoutMerchantPassword?': type('string').describe(
          'Optional alternate merchant password for payouts.',
        ),
      }),
      'settings?': type({
        'delay?': type('number.integer >= 0').describe('Auto Capture delay (in hours).'),
        'enableStoredCredentials?': type('boolean').describe('True to enable Stored Credentials.'),
        'merchantInitiatedReason?': type(
          "'UNSCHEDULED' | 'RECURRING' | 'INSTALMENT' | 'REAUTH' | 'DELAYED' | 'INCREMENTAL' | 'RESUBMISSION' | 'NOSHOW'",
        ).describe(
          'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
        ),
      }),
      'threeDSecureServer?': Worldpay3dsServersSchema,
    }),
  )
  .describe('Worldpay Gateway config.')

export type Worldpay = typeof WorldpaySchema.infer

export const XPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ encryptionKey: 'string', merchantId: 'string' }).describe(
        'XPay credentials object.',
      ),
    }),
  )
  .describe('XPay config.')

export type XPay = typeof XPaySchema.infer

export const ZimplerSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiKey: type('string').describe('Zimpler API key.'),
        merchantId: type('string').describe('Zimpler merchant id.'),
      }).describe('Zimpler credentials object.'),
    }),
  )
  .describe('Zimpler config.')

export type Zimpler = typeof ZimplerSchema.infer

export const ZotapaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        endpointId: type('string').describe("Zotapay's endpoint ID."),
        merchantId: type('string').describe("Zotapay's merchant ID."),
        merchantSecretKey: type('string').describe("Zotapay's merchant secret key."),
      }),
    }),
  )
  .describe('Zotapay Gateway config.')

export type Zotapay = typeof ZotapaySchema.infer

export const AutoSchema = CommonScheduleInstructionSchema

export type Auto = typeof AutoSchema.infer

export const DLocalSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ secretKey: 'string', xLogin: 'string', xTransKey: 'string' }),
      'settings?': type({
        'createInstallmentPlan?': type('boolean').describe(
          'Create installment plan and use it for payment.',
        ),
      }).describe('dLocal settings object.'),
    }),
  )
  .describe('dLocal config.')

export type DLocal = typeof DLocalSchema.infer

export const DateIntervalSchema = type(
  type(type(CommonScheduleInstructionSchema).and(CustomEventScheduleInstructionSchema)).and(
    InvoiceRetryScheduleInstructionSchema,
  ),
).and(
  type({
    duration: type('number.integer >= 1').describe('The number of the units.'),
    unit: type(TimeUnitSchema).or(TimePluralUnitSchema),
  }),
)

export type DateInterval = typeof DateIntervalSchema.infer

export const DayOfMonthSchema = type(
  type(
    type(type(CommonScheduleInstructionSchema).and(CustomEventScheduleInstructionSchema)).and(
      ServicePeriodAnchorInstructionSchema,
    ),
  ).and(InvoiceRetryScheduleInstructionSchema),
).and(
  type({
    day: type('number.integer >= 1 & number.integer <= 31').describe(
      'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
    ),
    'time?': TimeIso8601ExtendedSchema,
  }),
)

export type DayOfMonth = typeof DayOfMonthSchema.infer

export const DayOfWeekSchema = type(
  type(
    type(type(CommonScheduleInstructionSchema).and(CustomEventScheduleInstructionSchema)).and(
      ServicePeriodAnchorInstructionSchema,
    ),
  ).and(InvoiceRetryScheduleInstructionSchema),
).and(
  type({
    day: DayOfWeekLongSchema,
    'time?': TimeIso8601ExtendedSchema,
    'week?': "'next' | 'first-in-month' | 'last-in-month'",
  }),
)

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const Discount2Schema = type(AmountAdjustmentSchema).and(
  type({
    type: type("'percent' | 'fixed'").describe('The payment amount discount type.'),
    value: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The payment amount discount.'),
  }),
)

export type Discount2 = typeof Discount2Schema.infer

export const DiscountsPerRedemptionSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ quantity: type('number.integer').describe('Restriction quantity.') }))
  .describe('discounts-per-redemption restrictions.')

export type DiscountsPerRedemption = typeof DiscountsPerRedemptionSchema.infer

export const EMerchantPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'apiKey?': type('string').describe('eMerchantPay Gateway api key.'),
        'clientId?': type('string').describe('eMerchantPay Gateway client ID.'),
        'password?': type('string').describe('eMerchantPay password for Genesis platform.'),
        'token?': type('string').describe('eMerchantPay token for Genesis platform.'),
        'username?': type('string').describe('eMerchantPay username for Genesis platform.'),
      }),
      'settings?': type({
        'platform?': type("'IPG' | 'Genesis'").describe(
          'eMerchantPay platform to process payment.',
        ),
      }).describe('eMerchantPay settings object.'),
      'threeDSecureServer?': EMerchantPay3dsServersSchema,
    }),
  )
  .describe('eMerchantPay Gateway config.')

export type EMerchantPay = typeof EMerchantPaySchema.infer

export const EMerchantPay3dsServerSchema = EMerchantPay3dsServersSchema.describe(
  'eMerchantPay 3DS Server.',
)

export type EMerchantPay3dsServer = typeof EMerchantPay3dsServerSchema.infer

export const EZeeWalletSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        apiPassword: type('string').describe('eZeeWallet API password.'),
        apiUsername: type('string').describe('eZeeWallet API username.'),
      }).describe('eZeeWallet credentials object.'),
    }),
  )
  .describe('eZeeWallet config.')

export type EZeeWallet = typeof EZeeWalletSchema.infer

export const EcoPayzSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantAccountNumber: type('string').describe('ecoPayz merchant account number.'),
        merchantPassword: type('string').describe('ecoPayz merchant password.'),
        paymentPageId: type('string').describe('ecoPayz payment page ID.'),
      }).describe('ecoPayz credentials object.'),
      'settings?': type({
        validCurrency: type("'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
          'Three letter currency code.',
        ),
      }).describe('ecoPayz settings object.'),
    }),
  )
  .describe('ecoPayz config.')

export type EcoPayz = typeof EcoPayzSchema.infer

export const EzyEFTSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ merchantId: 'string', merchantToken: 'string' }).describe(
        'ezyEFT credentials object.',
      ),
    }),
  )
  .describe('ezyEFT config.')

export type EzyEFT = typeof EzyEFTSchema.infer

export const FixedSchema = type(DiscountSchema)
  .and(
    type({ amount: type('number > 0').describe('Discount amount.'), currency: CurrencyCodeSchema }),
  )
  .describe('Coupon fixed amount discount.')

export type Fixed = typeof FixedSchema.infer

export const FixedFeeSchema = type(PlanPriceFormulaSchema).and(
  type({
    price: type('number').describe(
      "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
    ),
  }),
)

export type FixedFee = typeof FixedFeeSchema.infer

export const FlatRateSchema = type(PlanPriceFormulaSchema).and(
  type({
    'maxQuantity?': type('number.integer').describe(
      "If the value is `null`, it''s assumed to be infinite.",
    ),
    price: type('number').describe(
      "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
    ),
  }),
)

export type FlatRate = typeof FlatRateSchema.infer

export const ICanPaySchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        authenticateId: type('string').describe('iCanPay Gateway authenticate ID.'),
        authenticatePw: type('string').describe('iCanPay Gateway authenticate password.'),
        publicKey: type('string').describe('iCanPay Gateway API public key.'),
        secretKey: type('string').describe('iCanPay Gateway API secret key.'),
      }),
      'settings?': type({ 'use3DSEndpoint?': type('boolean').describe('Use 3DS endpoint.') }),
    }),
  )
  .describe('iCanPay Gateway config.')

export type ICanPay = typeof ICanPaySchema.infer

export const IChequeSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        'apiSecurityToken?': type('string').describe(
          'Hash of the password for the Alliance API (transaction reporting).',
        ),
        'apiUserId?': type('string').describe(
          'Username for the Alliance API (transaction reporting).',
        ),
        clientId: type('string').describe('iCheque Gateway client ID.'),
        secretWord: type('string').describe('iCheque Gateway secret word.'),
      }),
    }),
  )
  .describe('iCheque Gateway config.')

export type ICheque = typeof IChequeSchema.infer

export const IDebitSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        merchantId: type('string').describe('iDebit merchant account number.'),
        password: type('string').describe('iDebit merchant account password.'),
      }).describe('iDebit credentials object.'),
    }),
  )
  .describe('iDebit config.')

export type IDebit = typeof IDebitSchema.infer

export const ImmediatelySchema = type(
  type(CommonScheduleInstructionSchema).and(ServicePeriodAnchorInstructionSchema),
).and(InvoiceRetryScheduleInstructionSchema)

export type Immediately = typeof ImmediatelySchema.infer

export const IntelligentSchema = type(
  type(type(CommonScheduleInstructionSchema).and(CustomEventScheduleInstructionSchema)).and(
    InvoiceRetryScheduleInstructionSchema,
  ),
).and(
  type({
    duration: type('number.integer >= 1').describe('The number of the units.'),
    unit: type(TimeUnitSchema).or(TimePluralUnitSchema),
  }),
)

export type Intelligent = typeof IntelligentSchema.infer

export const ListSchema = type(TimelineTableSchema).and(
  type({ 'data?': type('string[]').describe('Table data. Each array element represents a line.') }),
)

export type List = typeof ListSchema.infer

export const LoonieSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({ merchantId: 'string', merchantToken: 'string' }).describe(
        'loonie credentials object.',
      ),
    }),
  )
  .describe('loonie config.')

export type Loonie = typeof LoonieSchema.infer

export const ManualSchema = type(InvoiceShippingSchema)
  .and(type({ amount: type('number.integer').describe("The invoice's shipping amount.") }))
  .describe('Manually set shipping amount.')

export type Manual = typeof ManualSchema.infer

export const Manual2Schema = type(InvoiceTaxSchema)
  .and(
    type({
      'items?': type(InvoiceTaxItemSchema).array().describe('Taxes applied to this invoice.'),
      amount: 'unknown',
    }),
  )
  .describe('Manually set tax items.')

export type Manual2 = typeof Manual2Schema.infer

export const MinimumOrderAmountSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(
    type({
      amount: type('number.integer').describe('Minimum order quantity.'),
      currency: CurrencyCodeSchema,
    }),
  )
  .describe('minimum-order-amount restrictions.')

export type MinimumOrderAmount = typeof MinimumOrderAmountSchema.infer

export const OneColumnSchema = type(TimelineTableSchema).and(
  type({
    'data?': type(type({ 'attribute?': 'string', 'value?': 'string' }))
      .array()
      .describe('Table data. Each array element represents a table row.'),
  }),
)

export type OneColumn = typeof OneColumnSchema.infer

export const PaidByTimeSchema = type(type(CouponRestrictionSchema).and(RedemptionRestrictionSchema))
  .and(
    type({
      time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
      ),
    }),
  )
  .describe('paid-by-time restrictions.')

export type PaidByTime = typeof PaidByTimeSchema.infer

export const PartialSchema = type(AmountAdjustmentSchema).and(
  type({
    type: type("'percent' | 'fixed'").describe('The payment amount type.'),
    value: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('The payment amount.'),
  }),
)

export type Partial = typeof PartialSchema.infer

export const PasswordSchema = type(
  type(AuthenticationTokenSchema).and(
    type({
      'customerId?': ResourceIdSchema.describe("The token's customer ID."),
      'password?': type('string').describe("The token's password."),
      'username?': type('string').describe("The token's username."),
    }),
  ),
).and(AuthenticationTokenMetadataSchema)

export type Password = typeof PasswordSchema.infer

export const PasswordlessSchema = type(
  type(AuthenticationTokenSchema).and(
    type({ 'customerId?': ResourceIdSchema.describe("The token's customer ID.") }),
  ),
).and(AuthenticationTokenMetadataSchema)

export type Passwordless = typeof PasswordlessSchema.infer

export const PercentSchema = type(DiscountSchema)
  .and(type({ value: type('number > 0 & number <= 100').describe('Discount percent.') }))
  .describe('Coupon percent discount.')

export type Percent = typeof PercentSchema.infer

export const RebillySchema = type(InvoiceShippingSchema)
  .and(
    type({
      'amount?': type('number.integer').describe(
        "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
      ),
    }),
  )
  .describe('Rebilly-based shipping which is calculated by shipping zones.')

export type Rebilly = typeof RebillySchema.infer

export const RebillyTaxjarSchema = type(InvoiceTaxSchema)
  .and(
    type({
      'items?': type(InvoiceTaxItemSchema)
        .array()
        .describe(
          "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
        ),
    }),
  )
  .describe('Taxjar-based taxes.')

export type RebillyTaxjar = typeof RebillyTaxjarSchema.infer

export const RedemptionCancelSchema = type(TimelineActionSchema)
  .and(type({ 'redemptionId?': ResourceIdSchema }))
  .describe('Cancel Redemption.')

export type RedemptionCancel = typeof RedemptionCancelSchema.infer

export const RedemptionsPerCustomerSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ quantity: type('number.integer').describe('Restriction value.') }))
  .describe('Quantity per Customer restrictions.')

export type RedemptionsPerCustomer = typeof RedemptionsPerCustomerSchema.infer

export const ResendEmailSchema = type(TimelineActionSchema)
  .and(type({ 'messageId?': ResourceIdSchema }))
  .describe('Resend Email action.')

export type ResendEmail = typeof ResendEmailSchema.infer

export const RestrictToInvoicesSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ invoiceIds: type('string[]').describe('Invoice IDs coupon can be applied to.') }))
  .describe('restrict-to-invoices restrictions.')

export type RestrictToInvoices = typeof RestrictToInvoicesSchema.infer

export const RestrictToPlansSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ planIds: type('string[]').describe('Plan IDs coupon can be applied to.') }))
  .describe('restrict-to-plans restrictions.')

export type RestrictToPlans = typeof RestrictToPlansSchema.infer

export const RestrictToProductsSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ productIds: type('string[]').describe('Product IDs coupon can be applied to.') }))
  .describe('restrict-to-products restrictions.')

export type RestrictToProducts = typeof RestrictToProductsSchema.infer

export const RestrictToSubscriptionsSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ subscriptionIds: type('string[]').describe('Order IDs coupon can be applied to.') }))
  .describe('restrict-to-subscriptions restrictions.')

export type RestrictToSubscriptions = typeof RestrictToSubscriptionsSchema.infer

export const RulesetRestoreSchema = type(TimelineActionSchema)
  .and(type({ 'version?': type('number.integer').describe('Rulset version to restore.') }))
  .describe('Restore ruleset version.')

export type RulesetRestore = typeof RulesetRestoreSchema.infer

export const StairstepSchema = type(PlanPriceFormulaSchema).and(
  type({
    brackets: type(
      type(
        type({
          'maxQuantity?': type('number.integer').describe(
            "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          ),
          'price?': type('number').describe('If the price is 0, it is free.'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
      ),
  }),
)

export type Stairstep = typeof StairstepSchema.infer

export const ThreeColumnsSchema = type(TimelineTableSchema).and(
  type({
    'data?': type(
      type({ 'attribute?': 'string', 'newValue?': 'string', 'previousValue?': 'string' }),
    )
      .array()
      .describe('Table data. Each array element represents a table row.'),
  }),
)

export type ThreeColumns = typeof ThreeColumnsSchema.infer

export const TieredSchema = type(PlanPriceFormulaSchema).and(
  type({
    brackets: type(
      type(
        type({
          'maxQuantity?': type('number.integer').describe(
            "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          ),
          'price?': type('number').describe('If the price is 0, it is free.'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
      ),
  }),
)

export type Tiered = typeof TieredSchema.infer

export const TotalRedemptionsSchema = type(
  type(CouponRestrictionSchema).and(RedemptionRestrictionSchema),
)
  .and(type({ quantity: type('number.integer').describe('Total redemptions quantity.') }))
  .describe('total-redemptions restrictions.')

export type TotalRedemptions = typeof TotalRedemptionsSchema.infer

export const TwoColumnsSchema = type(TimelineTableSchema).and(
  type({
    'data?': type(type({ 'attribute?': 'string', 'value?': 'string' }))
      .array()
      .describe('Table data. Each array element represents a table row.'),
  }),
)

export type TwoColumns = typeof TwoColumnsSchema.infer

export const VegaaHSchema = type(GatewayAccountSchema)
  .and(
    type({
      credentials: type({
        password: type('string').describe('vegaaH Gateway password.'),
        terminalId: type('string').describe('vegaaH Gateway terminal ID.'),
      }),
    }),
  )
  .describe('vegaaH Gateway config.')

export type VegaaH = typeof VegaaHSchema.infer

export const VolumeSchema = type(PlanPriceFormulaSchema).and(
  type({
    brackets: type(
      type(
        type({
          'maxQuantity?': type('number.integer').describe(
            "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          ),
          'price?': type('number').describe('If the price is 0, it is free.'),
        }),
      ).array(),
    )
      .and(type('unknown[] >= 1'))
      .describe(
        'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
      ),
  }),
)

export type Volume = typeof VolumeSchema.infer

export const CollectionExpandParamsSchema = type('string')
export const CollectionFieldsParamsSchema = type('string')
export const CollectionFilterParamsSchema = type('string')
export const CollectionLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 1000')
export const CollectionOffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const CollectionQueryParamsSchema = type('string')
export const CollectionSortParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const CustomFieldResourceParamsSchema = type(
  "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
)
export const CustomerIdParamsSchema = type('string')
  .and(/^[@~\-\.\w]+$/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
export const ImageSizeParamsSchema = type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)
export const MediaTypeJsonPdfParamsSchema = type("'application/json' | 'application/pdf'")
export const OrganizationIdParamsSchema = ResourceIdSchema
export const ResourceIdParamsSchema = type('string')
  .and(/^[@~\-\.\w]+$/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
export const SubscriptionExpandParamsSchema = type('string')
export const TagParamsSchema = type('string').and(/^[@~\-\.\w\s]+$/)

export const LocationHeaderSchema = type('string.url')
export const PaginationLimitHeaderSchema = type('number.integer')
export const PaginationOffsetHeaderSchema = type('number.integer')
export const PaginationTotalHeaderSchema = type('number.integer')
export const RateLimitLimitHeaderSchema = type('number.integer')
export const RateLimitRemainingHeaderSchema = type('number.integer')
export const RateLimitResetHeaderSchema = type('string')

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
      schema: type({
        '_embedded?': type({ 'customer?': CustomerSchema }),
        '_links?': type(type(CustomerLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'customerId?': type('string').describe('The customer ID.'),
        'eventType?': GlobalWebhookEventTypeSchema,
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
      schema: type({
        '_embedded?': type({ 'dispute?': DisputeSchema }),
        '_links?': type(type(DisputeLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'disputeId?': type('string').describe('The dispute ID.'),
        'eventType?': GlobalWebhookEventTypeSchema,
      }),
    },
  },
  description: 'Dispute webhook request body resource.',
}
export const ExperianCheckPerformedRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'customer?': CustomerSchema }).describe('Customer object.'),
        '_links?': type(type(CustomerLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'customerId?': type('string').describe('The ID of the checked customer.'),
        'errorCode?': type('string').describe('Error code produced by the Experian system.'),
        'errorMessage?': type('string').describe('Error message produced by the Experian system.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'outcome?': type('-1 | 0 | 1').describe(
          'The check decision where `1` - record matches, `0` - no matches found, `-1` - record mismatches.',
        ),
        'reason?': type('string').describe('The text representation of the outcome.'),
      }),
    },
  },
  description: 'Experian check performed webhook request body resource.',
}
export const GatewayAccountRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'gatewayAccount?': GatewayAccountSchema }),
        '_links?': type(type(GatewayAccountLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'gatewayAccountId?': type('string').describe('The gateway account ID.'),
      }),
    },
  },
  description: 'Gateway account limit was reached body resource.',
}
export const GatewayAccountAndGatewayAccountLimitRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({
          'gatewayAccount?': GatewayAccountSchema,
          'gatewayAccountLimit?': GatewayAccountLimitSchema,
        }),
        '_links?': type(
          type(type(GatewayAccountLinkSchema).or(GatewayAccountLimitLinkSchema)).array(),
        )
          .and(type('unknown[] >= 2'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'gatewayAccountId?': type('string').describe('The gateway account ID.'),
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
      schema: type({
        '_embedded?': type({ 'invoice?': InvoiceSchema }),
        '_links?': type(type(InvoiceLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'invoiceId?': type('string').describe('The invoice ID.'),
      }),
    },
  },
  description: 'Invoice webhook request body resource.',
}
export const InvoiceAndSubscriptionRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'invoice?': InvoiceSchema, 'subscription?': SubscriptionSchema }),
        '_links?': type(type(type(SubscriptionLinkSchema).or(InvoiceLinkSchema)).array())
          .and(type('unknown[] >= 2'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'invoiceId?': type('string').describe('The invoice ID.'),
        'subscriptionId?': type('string').describe('The order ID.'),
      }),
    },
  },
  description: 'Invoice and Order webhook request body resource.',
}
export const InvoiceAndTransactionRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'invoice?': InvoiceSchema, 'transaction?': TransactionSchema }),
        '_links?': type(type(type(TransactionLinkSchema).or(InvoiceLinkSchema)).array())
          .and(type('unknown[] >= 2'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'invoiceId?': type('string').describe('The invoice ID.'),
        'transactionId?': type('string').describe('The transaction ID.'),
      }),
    },
  },
  description: 'Invoice and Transaction webhook request body resource.',
}
export const KycDocumentRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'customer?': CustomerSchema, 'kycDocument?': KycDocument2Schema }),
        '_links?': type(
          type(type(type(CustomerLinkSchema).or(FileLinkSchema)).or(KycDocumentLinkSchema)).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'customerId?': type('string').describe('The customer ID.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'fileId?': type('string').describe('The file ID.'),
        'kycDocumentId?': type('string').describe('The KYC document ID.'),
      }),
    },
  },
  description: 'KYC document webhook request body resource.',
}
export const MergedCustomerRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'targetCustomer?': CustomerSchema }).describe('Customer object.'),
        '_links?': type(type(CustomerLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'duplicatedCustomer?': CustomerSchema,
        'eventType?': GlobalWebhookEventTypeSchema,
        'targetCustomerId?': type('string').describe(
          'The ID of the customer containing the merged data.',
        ),
      }),
    },
  },
  description: 'Merged customer webhook request body resource.',
}
export const PatchKycRequestRequestBody = {
  content: {
    'application/json': { schema: type(type({ 'customerId?': 'unknown' })).and(KycRequestSchema) },
  },
}
export const PatchPaymentInstrumentRequestBody = {
  content: {
    'application/json': {
      schema: type(type(PaymentInstrumentUpdateTokenSchema).or(PaymentCardUpdatePlainSchema)).or(
        BankAccountUpdatePlainSchema,
      ),
    },
  },
  description: 'PaymentInstrument resource.',
  required: true,
}
export const PatchTransactionRequestRequestBody = {
  content: {
    'application/json': { schema: type({ 'customFields?': ResourceCustomFieldsSchema }) },
  },
  description: 'Use the patch transaction request to modify custom fields.',
  required: true,
}
export const PaymentCardRequestBody = {
  content: {
    'application/json': {
      schema: type({
        '_embedded?': type({ 'paymentCard?': PaymentCardSchema }),
        '_links?': type(type(PaymentCardLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'paymentCardId?': type('string').describe('The payment card ID.'),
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
      schema: type(
        type(type(PaymentInstrumentCreateTokenSchema).or(PaymentCardCreatePlainSchema)).or(
          BankAccountCreatePlainSchema,
        ),
      ).or(PayPalAccountSchema),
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
      schema: type({
        '_embedded?': type({ 'subscription?': SubscriptionSchema }),
        '_links?': type(type(SubscriptionLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'subscriptionId?': type('string').describe('The order ID.'),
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
      schema: type({
        '_embedded?': type({ 'transaction?': TransactionSchema }),
        '_links?': type(type(TransactionLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'eventType?': GlobalWebhookEventTypeSchema,
        'transactionId?': type('string').describe('The transaction ID.'),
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
  headers: { Location: { schema: type('string') } },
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
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(ThreeDSecureSchema).array()['~standard'] },
})

export const post3dsecureHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ThreeDSecureSchema['~standard'] },
  response: { '~standard': ThreeDSecureSchema['~standard'] },
})

export const get3dsecureIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': ThreeDSecureSchema['~standard'] },
})

export const getAmlHandler = defineHandler({
  query: {
    '~standard': type({
      firstName: 'string',
      lastName: 'string',
      'dob?': 'string',
      'country?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(AMLSchema).array()['~standard'] },
})

export const getAttachmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'expand?': 'string',
      'fields?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const postAttachmentsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': AttachmentSchema['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const getAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const putAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': AttachmentSchema['~standard'] },
  response: { '~standard': AttachmentSchema['~standard'] },
})

export const deleteAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getAuthenticationOptionsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(AuthenticationOptionsSchema).array()['~standard'] },
})

export const putAuthenticationOptionsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': AuthenticationOptionsSchema['~standard'] },
  response: { '~standard': AuthenticationOptionsSchema['~standard'] },
})

export const getAuthenticationTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(AuthenticationTokenSchema).array()['~standard'] },
})

export const postAuthenticationTokensHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': AuthenticationTokenSchema['~standard'] },
  response: { '~standard': AuthenticationTokenSchema['~standard'] },
})

export const getAuthenticationTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': AuthenticationTokenSchema['~standard'] },
})

export const deleteAuthenticationTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const postAuthenticationTokensTokenExchangeHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomerJWTSchema['~standard'] },
  response: { '~standard': CustomerJWTSchema['~standard'] },
})

export const getBankAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(BankAccountSchema).array()['~standard'] },
})

export const postBankAccountsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(BankAccountCreateTokenSchema).or(BankAccountCreatePlainSchema)['~standard'],
  },
  response: { '~standard': BankAccountSchema['~standard'] },
})

export const getBankAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': BankAccountSchema['~standard'] },
})

export const putBankAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(BankAccountCreateTokenSchema).or(BankAccountCreatePlainSchema)['~standard'],
  },
  response: { '~standard': BankAccountSchema['~standard'] },
})

export const patchBankAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': BankAccountUpdatePlainSchema['~standard'] },
  response: { '~standard': BankAccountSchema['~standard'] },
})

export const postBankAccountsIdDeactivationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': BankAccountSchema['~standard'] },
})

export const getBlocklistsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(BlocklistSchema).array()['~standard'] },
})

export const postBlocklistsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': BlocklistSchema['~standard'] },
  response: { '~standard': BlocklistSchema['~standard'] },
})

export const getBlocklistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': BlocklistSchema['~standard'] },
})

export const putBlocklistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': BlocklistSchema['~standard'] },
  response: { '~standard': BlocklistSchema['~standard'] },
})

export const deleteBlocklistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCouponsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CouponSchema).array()['~standard'] },
})

export const postCouponsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CouponSchema['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const getCouponsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const putCouponsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CouponSchema['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const postCouponsIdExpirationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CouponExpirationSchema['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const getCouponsRedemptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CouponRedemptionSchema).array()['~standard'] },
})

export const postCouponsRedemptionsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CouponRedemptionSchema['~standard'] },
  response: { '~standard': CouponRedemptionSchema['~standard'] },
})

export const getCouponsRedemptionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CouponRedemptionSchema['~standard'] },
})

export const postCouponsRedemptionsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCredentialsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CredentialSchema).array()['~standard'] },
})

export const postCredentialsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CredentialSchema['~standard'] },
  response: { '~standard': CredentialSchema['~standard'] },
})

export const getCredentialsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CredentialSchema['~standard'] },
})

export const putCredentialsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CredentialSchema['~standard'] },
  response: { '~standard': CredentialSchema['~standard'] },
})

export const deleteCredentialsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCustomFieldsResourceHandler = defineHandler({
  param: {
    '~standard': type({
      resource:
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: {
    '~standard': type(CustomFieldSchema).array().describe('The list of custom fields.')[
      '~standard'
    ],
  },
})

export const getCustomFieldsResourceNameHandler = defineHandler({
  param: {
    '~standard': type({
      resource:
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      name: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const putCustomFieldsResourceNameHandler = defineHandler({
  param: {
    '~standard': type({
      resource:
        "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
      name: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomFieldSchema['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const getCustomerTimelineCustomEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CustomerTimelineCustomEventSchema).array()['~standard'] },
})

export const postCustomerTimelineCustomEventsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomerTimelineCustomEventSchema['~standard'] },
  response: { '~standard': CustomerTimelineCustomEventSchema['~standard'] },
})

export const getCustomerTimelineCustomEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CustomerTimelineCustomEventSchema['~standard'] },
})

export const getCustomerTimelineEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CustomerTimelineSchema).array()['~standard'] },
})

export const getCustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'expand?': 'string',
      'fields?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CustomerSchema).array()['~standard'] },
})

export const postCustomersHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getCustomersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string', 'fields?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const putCustomersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomerSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const deleteCustomersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ targetCustomerId: 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCustomersIdLeadSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': LeadSourceSchema['~standard'] },
})

export const putCustomersIdLeadSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': LeadSourceSchema['~standard'] },
  response: { '~standard': LeadSourceSchema['~standard'] },
})

export const deleteCustomersIdLeadSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCustomersIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CustomerTimelineSchema).array()['~standard'] },
})

export const postCustomersIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CustomerTimelineSchema['~standard'] },
  response: { '~standard': CustomerTimelineSchema['~standard'] },
})

export const getCustomersIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CustomerTimelineSchema['~standard'] },
})

export const deleteCustomersIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getCustomersIdUpcomingInvoicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const postDigitalWalletsValidationHandler = defineHandler({
  json: { '~standard': DigitalWalletValidationSchema['~standard'] },
  response: { '~standard': DigitalWalletValidationSchema['~standard'] },
})

export const getDisputesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(DisputeSchema).array()['~standard'] },
})

export const postDisputesHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': DisputeSchema['~standard'] },
  response: { '~standard': DisputeSchema['~standard'] },
})

export const getDisputesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': DisputeSchema['~standard'] },
})

export const putDisputesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': DisputeSchema['~standard'] },
  response: { '~standard': DisputeSchema['~standard'] },
})

export const getFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'expand?': 'string',
      'fields?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(FileSchema).array()['~standard'] },
})

export const postFilesHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': type(FileCreateFromInlineSchema).or(FileCreateFromUrlSchema)['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const getFilesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const putFilesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': FileSchema['~standard'] },
  response: { '~standard': FileSchema['~standard'] },
})

export const deleteFilesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getFilesIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'imageSize?': type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getFilesIdDownloadExtensionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      extension: "'.png' | '.jpg' | '.gif'",
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const getInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const postInvoicesHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getInvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'organization-id?': ResourceIdSchema,
      'accept?': "'application/json' | 'application/pdf'",
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putInvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesIdAbandonHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesIdIssueHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceIssueSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getInvoicesIdItemsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceItemSchema).array()['~standard'] },
})

export const postInvoicesIdItemsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceItemSchema['~standard'] },
  response: { '~standard': InvoiceItemSchema['~standard'] },
})

export const postInvoicesIdRecalculateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesIdReissueHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceReissueSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getInvoicesIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceTimelineSchema).array()['~standard'] },
})

export const postInvoicesIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceTimelineSchema['~standard'] },
  response: { '~standard': InvoiceTimelineSchema['~standard'] },
})

export const getInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': InvoiceTimelineSchema['~standard'] },
})

export const deleteInvoicesIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const postInvoicesIdTransactionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceTransactionSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getInvoicesIdTransactionAllocationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceTransactionAllocationSchema).array()['~standard'] },
})

export const postInvoicesIdVoidHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getKycDocumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(KycDocument2Schema).array()['~standard'] },
})

export const postKycDocumentsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': KycDocument2Schema['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const getKycDocumentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const putKycDocumentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': KycDocument2Schema['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const postKycDocumentsIdAcceptanceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const postKycDocumentsIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': type(IdentityMatchesSchema).or(AddressMatchesSchema)['~standard'] },
})

export const postKycDocumentsIdRejectionHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': KycDocumentRejectionSchema['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const postKycDocumentsIdReviewHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': KycDocument2Schema['~standard'] },
})

export const getKycRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(KycRequestSchema).array()['~standard'] },
})

export const postKycRequestsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': KycRequestSchema['~standard'] },
  response: { '~standard': KycRequestSchema['~standard'] },
})

export const getKycRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': KycRequestSchema['~standard'] },
})

export const deleteKycRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const patchKycRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(type({ 'customerId?': 'unknown' })).and(KycRequestSchema)['~standard'],
  },
  response: { '~standard': KycRequestSchema['~standard'] },
})

export const getPasswordTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(ResetPasswordTokenSchema).array()['~standard'] },
})

export const postPasswordTokensHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ResetPasswordTokenSchema['~standard'] },
  response: { '~standard': ResetPasswordTokenSchema['~standard'] },
})

export const getPasswordTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': ResetPasswordTokenSchema['~standard'] },
})

export const deletePasswordTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getPaymentCardsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(PaymentCardSchema).array()['~standard'] },
})

export const postPaymentCardsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema)['~standard'],
  },
  response: { '~standard': PaymentCardSchema['~standard'] },
})

export const getPaymentCardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PaymentCardSchema['~standard'] },
})

export const putPaymentCardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema)['~standard'],
  },
  response: { '~standard': PaymentCardSchema['~standard'] },
})

export const patchPaymentCardsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PaymentCardUpdatePlainSchema['~standard'] },
  response: { '~standard': PaymentCardSchema['~standard'] },
})

export const postPaymentCardsIdDeactivationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PaymentCardSchema['~standard'] },
})

export const getPaymentInstrumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(PaymentInstrument2Schema).array()['~standard'] },
})

export const postPaymentInstrumentsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(
      type(type(PaymentInstrumentCreateTokenSchema).or(PaymentCardCreatePlainSchema)).or(
        BankAccountCreatePlainSchema,
      ),
    ).or(PayPalAccountSchema)['~standard'],
  },
  response: { '~standard': PaymentInstrument2Schema['~standard'] },
})

export const getPaymentInstrumentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PaymentInstrument2Schema['~standard'] },
})

export const patchPaymentInstrumentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type(type(PaymentInstrumentUpdateTokenSchema).or(PaymentCardUpdatePlainSchema)).or(
      BankAccountUpdatePlainSchema,
    )['~standard'],
  },
  response: { '~standard': PaymentInstrument2Schema['~standard'] },
})

export const postPaymentInstrumentsIdDeactivationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PaymentInstrument2Schema['~standard'] },
})

export const postPayoutsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PayoutRequestSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getPaypalAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(PayPalAccountSchema).array()['~standard'] },
})

export const postPaypalAccountsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PayPalAccountSchema['~standard'] },
  response: { '~standard': PayPalAccountSchema['~standard'] },
})

export const getPaypalAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PayPalAccountSchema['~standard'] },
})

export const putPaypalAccountsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PayPalAccountSchema['~standard'] },
  response: { '~standard': PayPalAccountSchema['~standard'] },
})

export const postPaypalAccountsIdDeactivationHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PayPalAccountSchema['~standard'] },
})

export const getPlansHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(PlanSchema).array()['~standard'] },
})

export const postPlansHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PlanSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const getPlansIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const putPlansIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': PlanSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const deletePlansIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(ProductSchema).array()['~standard'] },
})

export const postProductsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ProductSchema['~standard'] },
  response: { '~standard': ProductSchema['~standard'] },
})

export const getProductsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': ProductSchema['~standard'] },
})

export const putProductsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ProductSchema['~standard'] },
  response: { '~standard': ProductSchema['~standard'] },
})

export const deleteProductsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const postReadyToPayHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CoreReadyToPaySchema['~standard'] },
  response: { '~standard': ReadyToPayMethodsSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(SearchSchema).array()['~standard'] },
})

export const getShippingZonesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(ShippingZoneSchema).array()['~standard'] },
})

export const postShippingZonesHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ShippingZoneSchema['~standard'] },
  response: { '~standard': ShippingZoneSchema['~standard'] },
})

export const getShippingZonesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': ShippingZoneSchema['~standard'] },
})

export const putShippingZonesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': ShippingZoneSchema['~standard'] },
  response: { '~standard': ShippingZoneSchema['~standard'] },
})

export const deleteShippingZonesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getSubscriptionCancellationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(SubscriptionCancellationSchema).array()['~standard'] },
})

export const postSubscriptionCancellationsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionCancellationSchema['~standard'] },
  response: { '~standard': SubscriptionCancellationSchema['~standard'] },
})

export const getSubscriptionCancellationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': SubscriptionCancellationSchema['~standard'] },
})

export const putSubscriptionCancellationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionCancellationSchema['~standard'] },
  response: { '~standard': SubscriptionCancellationSchema['~standard'] },
})

export const deleteSubscriptionCancellationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getSubscriptionReactivationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(SubscriptionReactivationSchema).array()['~standard'] },
})

export const postSubscriptionReactivationsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionReactivationSchema['~standard'] },
  response: { '~standard': SubscriptionReactivationSchema['~standard'] },
})

export const getSubscriptionReactivationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': SubscriptionReactivationSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': 'string',
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(SubscriptionSchema).array()['~standard'] },
})

export const postSubscriptionsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const getSubscriptionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const putSubscriptionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postSubscriptionsIdChangeItemsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionChangeSchema['~standard'] },
  response: { '~standard': SubscriptionSchema['~standard'] },
})

export const postSubscriptionsIdInterimInvoiceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': SubscriptionInvoiceSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getSubscriptionsIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(OrderTimelineSchema).array()['~standard'] },
})

export const postSubscriptionsIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': OrderTimelineSchema['~standard'] },
  response: { '~standard': OrderTimelineSchema['~standard'] },
})

export const getSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': OrderTimelineSchema['~standard'] },
})

export const deleteSubscriptionsIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getSubscriptionsIdUpcomingInvoicesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(InvoiceSchema).array()['~standard'] },
})

export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssueHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      invoiceId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': InvoiceIssueSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const postTagsHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const patchTagsTagHandler = defineHandler({
  param: { '~standard': type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postTagsTagCustomersHandler = defineHandler({
  param: { '~standard': type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type({
      customerIds: type('string[]')
        .and(type('1 <= unknown[] <= 1000'))
        .describe('The list of customer IDs.'),
    })['~standard'],
  },
})

export const deleteTagsTagCustomersHandler = defineHandler({
  param: { '~standard': type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: {
    '~standard': type({
      customerIds: type('string[]')
        .and(type('1 <= unknown[] <= 1000'))
        .describe('The list of customer IDs.'),
    })['~standard'],
  },
})

export const postTagsTagCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerId: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const deleteTagsTagCustomersCustomerIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag: type('string').and(/^[@~\-\.\w\s]+$/),
      customerId: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const getTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(CompositeTokenSchema).array()['~standard'] },
})

export const postTokensHandler = defineHandler({
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': CompositeTokenSchema['~standard'] },
  response: { '~standard': CompositeTokenSchema['~standard'] },
})

export const getTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': CompositeTokenSchema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
      'q?': 'string',
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(TransactionSchema).array()['~standard'] },
})

export const postTransactionsHandler = defineHandler({
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TransactionRequestSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getTransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'expand?': 'string' })['~standard'] },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const patchTransactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': type({ 'customFields?': ResourceCustomFieldsSchema })['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const postTransactionsIdQueryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': TransactionQuerySchema['~standard'] },
})

export const postTransactionsIdRefundHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TransactionRefundSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})

export const getTransactionsIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': type(TransactionTimelineSchema).array()['~standard'] },
})

export const postTransactionsIdTimelineHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TransactionTimelineSchema['~standard'] },
  response: { '~standard': TransactionTimelineSchema['~standard'] },
})

export const getTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  response: { '~standard': TransactionTimelineSchema['~standard'] },
})

export const deleteTransactionsIdTimelineMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      messageId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
})

export const postTransactionsIdUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  header: { '~standard': type({ 'organization-id?': ResourceIdSchema })['~standard'] },
  json: { '~standard': TransactionUpdateSchema['~standard'] },
  response: { '~standard': TransactionSchema['~standard'] },
})
